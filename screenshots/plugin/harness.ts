// Electron main process for plugin screenshots: the real PostPin plugin window, UI, preload and
// host bridge (login, API, settings) from the source checkout, with a fake program behind it so no
// DaVinci Resolve, Premiere Pro, After Effects, Pro Tools, … is needed. Bundled by
// screenshots/plugin.ts with esbuild.
//
// The plugins (Resolve, Premiere Pro, After Effects) share the Resolve build's UI. PostPin Desktop
// runs its own UI (program menu, Upload files tab, worker settings) with its own preload; its
// program menu switches between the fake programs like the app switches between its adapters.
//
// Env: HARNESS_HOST (a key of HOSTS: the plugin, or the program PostPin Desktop starts with),
// HARNESS_DIST (built plugin-resolve dist), HARNESS_DESKTOP_UI and HARNESS_DESKTOP_PRELOAD (built
// PostPin Desktop UI and preload), HARNESS_USERDATA (fresh dir), HARNESS_SERVER (PostPin URL),
// HARNESS_THUMB (jpeg data URL file), HARNESS_VIDEO (file "rendered" by the fake program).
import { app, shell } from "electron";
import fs from "node:fs";
import path from "node:path";
import { createWindow, exposeHostBridge, exposeNleBridge } from "@postpin-io/plugin-electron/main";
import type { Capabilities, NleBridge, NleMarker, PaletteColor } from "@postpin-io/plugin-core/bridge";
import { DesktopAPI, UpdaterAPI, WorkerAPI } from "desktop-ipc";

const env = (name: string) => {
	const value = process.env[name];
	if (!value) throw new Error(`${name} is not set`);
	return value;
};
app.setPath("userData", env("HARNESS_USERDATA"));

// The device login opens the approval page in the default browser. The screenshot script
// approves it in Playwright instead, so only report the URL.
Object.defineProperty(shell, "openExternal", {
	value: async (url: string) => console.log(`HARNESS_OPEN ${url}`),
});

const named = (names: string[]) => names.map((name, i) => ({ id: String(i), hex: "#888888", name }));
const numbered = (n: number) => Array.from({ length: n }, (_, i) => ({ id: String(i + 1), hex: "#888888", name: `Color ${i + 1}` }));

type Host = {
	/** PostPin Desktop's adapter id; plugins have none */
	desktopId?: string;
	title: string;
	clientId: string;
	timeline: string;
	project: string;
	thumbnail: boolean;
	width?: number;
	height?: number;
	palette: PaletteColor[] | "rgb";
	/** as the program's adapter reports them (getCapabilities in the checkout) */
	caps: Omit<Capabilities, "hostName" | "palette">;
};

const DESKTOP = { title: "PostPin Desktop", clientId: "io.postpin.desktop", project: "Harbor Lights", thumbnail: false };

// What each program shows and can. Pro Tools names the timeline after the session; the docked
// panels (Premiere Pro, After Effects) are narrow.
const HOSTS: Record<string, Host> = {
	Resolve: {
		title: "PostPin for DaVinci Resolve", clientId: "io.postpin.plugin.resolve", timeline: "Trailer", project: "Harbor Lights", thumbnail: true,
		palette: ["Blue", "Cyan", "Green", "Yellow", "Red", "Pink", "Purple", "Fuchsia", "Rose", "Lavender", "Sky", "Mint", "Lemon", "Sand", "Cocoa", "Cream"].map((id) => ({ id, hex: "#888888" })),
		caps: { renderPresets: true, renderToDisk: true, snapshotClips: true, customMarkerData: true, seeks: true, readsPlayhead: true, rendersRange: true },
	},
	"Premiere Pro": {
		title: "PostPin", clientId: "io.postpin.plugin.premiere", timeline: "Trailer", project: "Harbor Lights", thumbnail: false, width: 400, height: 1000,
		palette: named(["Green", "Red", "Purple", "Orange", "Yellow", "White", "Blue", "Cyan"]),
		caps: { renderPresets: false, renderToDisk: false, snapshotClips: true, customMarkerData: false, seeks: true, readsPlayhead: true, rendersRange: true },
	},
	"After Effects": {
		title: "PostPin", clientId: "io.postpin.plugin.aftereffects", timeline: "Trailer", project: "Harbor Lights", thumbnail: false, width: 400, height: 1000,
		palette: named(["Red", "Yellow", "Aqua", "Pink", "Lavender", "Peach", "Sea Foam", "Blue", "Green", "Purple", "Orange", "Brown", "Fuchsia", "Cyan", "Sandstone", "Dark Green"]),
		caps: { renderPresets: true, renderToDisk: true, snapshotClips: true, customMarkerData: true, seeks: true, readsPlayhead: true, rendersRange: true },
	},
	"Pro Tools": {
		...DESKTOP, desktopId: "pro-tools", timeline: "Trailer_Mix_v3", palette: numbered(16),
		caps: { renderPresets: false, renderToDisk: false, snapshotClips: false, customMarkerData: false, seeks: true, readsPlayhead: true },
	},
	REAPER: {
		...DESKTOP, desktopId: "reaper", timeline: "Trailer_Mix_v3", palette: "rgb",
		caps: { renderPresets: false, renderToDisk: false, snapshotClips: true, customMarkerData: true, seeks: true, readsPlayhead: true, rendersRange: true },
	},
	Baselight: {
		...DESKTOP, desktopId: "baselight", timeline: "Trailer_Grade", palette: numbered(8),
		caps: { renderPresets: false, renderToDisk: false, snapshotClips: true, customMarkerData: true, createsCategories: true, seeks: true, readsPlayhead: true, rendersRange: true },
	},
	FilmCraft: {
		...DESKTOP, desktopId: "filmcraft", timeline: "Trailer", palette: numbered(8),
		caps: { renderPresets: false, renderToDisk: false, snapshotClips: true, customMarkerData: false },
	},
	EffectCraft: {
		...DESKTOP, desktopId: "effectcraft", timeline: "Trailer_VFX", palette: numbered(8),
		caps: { renderPresets: true, renderToDisk: true, snapshotClips: true, customMarkerData: true },
	},
	SoundCraft: {
		...DESKTOP, desktopId: "soundcraft", timeline: "Trailer_Mix", palette: "rgb",
		caps: { renderPresets: false, renderToDisk: false, snapshotClips: true, customMarkerData: false },
	},
};

let hostName = env("HARNESS_HOST");
if (!HOSTS[hostName]) throw new Error(`unknown HARNESS_HOST ${hostName}`);
const desktop = !!HOSTS[hostName].desktopId;
const info = () => HOSTS[hostName];

const colorOf = (i: number) => {
	const palette = info().palette;
	return palette === "rgb" ? ["#3d7fff", "#31b86a"][i] : palette[i === 0 ? 0 : 2].id;
};

// The program's own markers; the same two in every program
const markersOf = (): NleMarker[] => [
	{ nleId: "1", title: "Jump cut", description: "#Edit\nTrim the head of HL_020.", frame: 86400 + 5 * 24 + 2, color: colorOf(0), customData: null },
	{ nleId: "2", title: "Music dips", description: "#Sound\nGap between two music edits.", frame: 86400 + 17 * 24 + 15, color: colorOf(1), customData: null },
];
let markers = markersOf();

// on "Grade doesn't match", so the lanes show the playhead between the markers
let playhead = 86400 + 13 * 24;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const bridge: NleBridge = {
	getCapabilities: async () => ({ hostName, palette: info().palette, ...info().caps }) as Capabilities,
	seekTo: async (frame) => {
		playhead = frame;
	},
	getPlayhead: async () => playhead,
	// In and Out around the middle of the trailer, so "Use In/Out" has something to show
	getRenderRange: async () => ({
		frameRate: { fpsNumerator: 24, fpsDenominator: 1, dropFrame: false },
		timeline: { start: 86400, end: 86400 + 30 * 24 },
		inOut: { start: 86400 + 5 * 24, end: 86400 + 20 * 24 },
	}),
	getProjectId: async () => "nle-project-harbor",
	getTimelineInfo: async () => ({
		name: info().timeline,
		id: "resolve-Trailer",
		projectId: "nle-project-harbor",
		projectName: info().project,
		thumbnailDataUrl: info().thumbnail ? fs.readFileSync(env("HARNESS_THUMB"), "utf8") : undefined,
		startFrame: 86400,
	}),
	getMarkers: async () => markers,
	// writes like a real program: updates the markers it has by nleId, adds the others
	setMarkers: async (list) => {
		const ids = list.map((m, i) => m.nleId ?? String(100 + markers.length + i));
		const written = list.map((m, i) => ({ ...m, nleId: ids[i] }));
		markers = [...markers.filter((m) => !ids.includes(m.nleId!)), ...written];
		return ids.map((nleId) => ({ nleId }));
	},
	removeMarkers: async (nleIds) => {
		markers = markers.filter((m) => !nleIds.includes(m.nleId!));
	},
	clearMarkers: async () => {
		markers = [];
	},
	ensureCategories: async () => (info().palette === "rgb" ? [] : (info().palette as PaletteColor[])),
	getRenderPresets: async () => ["H.264 Master", "ProRes 422 HQ", "YouTube 1080p"],
	// A slow fake render, so the screenshot can catch the progress bar
	renderPreview: async (onProgress) => {
		for (let percent = 0; percent <= 100; percent += 1) {
			onProgress({ percent, estimatedTimeRemainingMs: (100 - percent) * 600 });
			await sleep(600);
		}
		return env("HARNESS_VIDEO");
	},
	buildTimelineSnapshot: async () => ({
		id: "resolve-Trailer",
		name: "Trailer",
		tracks: [],
		mediaItems: [],
		frameRate: { fpsNumerator: 24, fpsDenominator: 1, dropFrame: false },
		startFrameIndex: 86400,
		durationFrameCount: 30 * 24,
		metadata: {},
	}),
} as NleBridge;

/** PostPin Desktop's own IPC: the program menu, updates (none) and the worker settings */
function exposeDesktop(win: Electron.BrowserWindow) {
	const programs = Object.entries(HOSTS).filter(([, h]) => h.desktopId);
	DesktopAPI.for(win.webContents).setImplementation({
		listHosts: () => programs.map(([name, h]) => ({ id: h.desktopId!, name })),
		getSelectedHost: () => info().desktopId!,
		selectHost: (id: string) => {
			hostName = programs.find(([, h]) => h.desktopId === id)![0];
			markers = markersOf();
			return true;
		},
		pickVideoFiles: async () => [],
		takeUploadRequest: () => null,
	});
	UpdaterAPI.for(win.webContents).setImplementation({
		checkForUpdate: async () => null,
		downloadUpdate: async () => true,
		installUpdate: () => true,
	});
	// a worker that is on and busy with an upload of the demo organization
	let settings = { enabled: true, organizationIds: ["northlight"], uploadLimitMbit: 100, pauseOnBattery: true };
	const status = () => ({
		enabled: settings.enabled,
		state: settings.enabled ? "running" : "off",
		media: settings.enabled ? 1 : 0,
		...(settings.enabled && { step: "transcode", progress: 0.42 }),
		encoder: "h264_videotoolbox",
		uploadLimitMbit: settings.uploadLimitMbit,
		pauseOnBattery: settings.pauseOnBattery,
	});
	WorkerAPI.for(win.webContents).setImplementation({
		getWorkerStatus: async () => status(),
		getWorkerOrganizations: async () => [
			{ id: "northlight", name: "Northlight Studio", allowed: true, offered: settings.organizationIds.includes("northlight") },
			{ id: "fernweh", name: "Fernweh Films", allowed: false, offered: false },
		],
		saveWorkerSettings: async (s: typeof settings) => {
			settings = s;
			return status();
		},
	});
}

app.whenReady().then(() => {
	const win = createWindow({
		title: info().title,
		preloadPath: desktop ? env("HARNESS_DESKTOP_PRELOAD") : path.join(env("HARNESS_DIST"), "preload.js"),
		devServerUrl: "",
		url: desktop ? path.join(env("HARNESS_DESKTOP_UI"), "index.html") : path.join(env("HARNESS_DIST"), "ui/index.html"),
		width: info().width,
		height: info().height,
	});
	exposeHostBridge(win, {
		clientId: info().clientId,
		defaultServerUrl: env("HARNESS_SERVER"),
	});
	exposeNleBridge(win, bridge);
	if (desktop) exposeDesktop(win);
});

app.on("window-all-closed", () => app.quit());
