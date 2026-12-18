// Screenshots of the PostPin plugins (DaVinci Resolve, Premiere Pro, After Effects) and of PostPin
// Desktop with each of its programs (Pro Tools, REAPER, Baselight, FilmCraft, EffectCraft,
// SoundCraft). The plugins' panel is the same plugin-core UI, so it runs from the Resolve build, in a
// narrow window for the docked panels. PostPin Desktop runs its own UI with its own preload.
// Runs the real UI and host bridge from the source checkout in Electron, with fake programs
// (plugin/harness.ts), and logs in through the real device flow against the seeded instance.
//
// Usage: node screenshots/plugin.ts <postpin-checkout>
// Needs `pnpm --filter @postpin-io/resolve-plugin build` in the checkout (run.ts does it).
import { _electron, chromium } from "playwright";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { BASE, DOCS_ROOT, OUT, PASSWORD, WORK, sleep } from "./lib.ts";
import { webShot } from "./webshot.ts";

const src = path.resolve(process.argv[2] ?? "");
const pluginDir = path.join(src, "packages/plugin-resolve");
const desktopDir = path.join(src, "packages/desktop");
const dist = path.join(pluginDir, "dist");
if (!fs.existsSync(path.join(dist, "ui/index.html"))) throw new Error(`build the Resolve plugin first: ${dist}`);
const outDir = path.join(OUT, "plugins");
fs.mkdirSync(outDir, { recursive: true });
const esbuild = path.join(pluginDir, "node_modules/.bin/esbuild");

// Bundle the harness against the checkout's plugin packages, and PostPin Desktop's IPC
const harness = path.join(WORK, "harness.cjs");
execFileSync(
	esbuild,
	[
		path.join(DOCS_ROOT, "screenshots/plugin/harness.ts"), "--bundle", "--platform=node", "--format=cjs", "--external:electron",
		`--alias:desktop-ipc=${path.join(desktopDir, "src/ipc/browser/PostPinDesktop.ts")}`, `--outfile=${harness}`,
	],
	{ stdio: "inherit", env: { ...process.env, NODE_PATH: [pluginDir, desktopDir].map((d) => path.join(d, "node_modules")).join(path.delimiter) } },
);

// PostPin Desktop's UI and preload. Not its build script: its main process needs the Pro Tools SDK,
// which the harness replaces anyway.
const desktopUi = path.join(desktopDir, "dist/ui");
const desktopPreload = path.join(WORK, "desktop-preload.cjs");
execFileSync(path.join(desktopDir, "node_modules/.bin/vite"), ["build", "--logLevel", "warn"], { cwd: desktopDir, stdio: "inherit" });
execFileSync(esbuild, [path.join(desktopDir, "src/electron/preload.ts"), "--bundle", "--platform=node", "--format=cjs", "--external:electron", `--outfile=${desktopPreload}`], {
	cwd: desktopDir,
	stdio: "inherit",
});

// Timeline thumbnail the fake Resolve shows on its host card
const thumbFile = path.join(WORK, "thumb.txt");
const jpg = execFileSync("ffmpeg", ["-v", "error", "-ss", "12", "-i", path.join(WORK, "demo.mp4"), "-frames:v", "1", "-vf", "scale=480:-1", "-f", "image2", "-c:v", "mjpeg", "-"]);
fs.writeFileSync(thumbFile, `data:image/jpeg;base64,${jpg.toString("base64")}`);

const electronBin = path.join(pluginDir, "node_modules/electron/dist/Electron.app/Contents/MacOS/Electron");

// browser session of the user approving the device login
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
const web = await ctx.newPage();
// a fresh dev server may reload the login page while optimizing dependencies, so retry
for (let attempt = 1; ; attempt++) {
	await web.goto(`${BASE}/auth/login`);
	await web.getByLabel("Email").fill("jordan@example.com");
	await web.getByLabel("Password").fill(PASSWORD);
	await web.getByRole("button", { name: "Log in" }).click();
	try {
		await web.waitForURL(/\/dashboard/, { timeout: 10_000 });
		break;
	} catch (e) {
		if (attempt === 3) throw e;
	}
}

/**
 * Starts the harness for a plugin, or PostPin Desktop with this program, and logs in. The plugins
 * are always dark. PostPin Desktop follows the system's theme: `light` shoots it light, and
 * `dark` shoots it dark into `<name>-dark.png`, the pair the PluginScreenshot component shows.
 */
async function start(host: string, slug: string, loginShots: boolean, theme: "plugin" | "light" | "dark" = "plugin") {
	const suffix = theme === "dark" ? "-dark" : "";
	console.log(`plugin: ${slug}`);
	const userData = fs.mkdtempSync(path.join(WORK, `userdata-${slug}-`));
	const app = await _electron.launch({
		executablePath: electronBin,
		args: [harness, "--lang=en-US"],
		// Playwright emulates a light scheme unless told otherwise
		colorScheme: theme === "light" ? "light" : "dark",
		env: {
			...process.env,
			HARNESS_HOST: host,
			HARNESS_DIST: dist,
			HARNESS_DESKTOP_UI: desktopUi,
			HARNESS_DESKTOP_PRELOAD: desktopPreload,
			HARNESS_USERDATA: userData,
			HARNESS_SERVER: BASE,
			HARNESS_THUMB: thumbFile,
			HARNESS_VIDEO: path.join(WORK, "demo.mp4"),
		},
	});
	let openedUrl: string | null = null;
	app.process().stdout?.on("data", (d: Buffer) => {
		const m = d.toString().match(/HARNESS_OPEN (\S+)/);
		if (m) openedUrl = m[1];
	});
	const win = await app.firstWindow();
	await win.waitForLoadState("domcontentloaded");

	// The login screens are cropped to their centered card plus some margin, the rest is the window
	const shot = async (name: string, card = false) => {
		await sleep(600);
		const box = card
			? await win.evaluate(() => {
					const r = document.querySelector("main .shadow-lg")?.getBoundingClientRect();
					return r ? { top: r.top, bottom: r.bottom } : null;
				})
			: null;
		const { width, height } = win.viewportSize() ?? (await win.evaluate(() => ({ width: innerWidth, height: innerHeight })));
		const clip = box ? { x: 0, y: Math.max(0, box.top - 64), width, height: Math.min(height, box.bottom + 64) - Math.max(0, box.top - 64) } : undefined;
		await win.screenshot({ path: path.join(outDir, `${name}${suffix}.png`), clip });
		console.log(`  plugins/${name}${suffix}.png`);
	};
	/** The open dialog plus some padding */
	const shotDialog = async (name: string) => {
		const box = (await win.locator(".modal-box:visible").last().boundingBox())!;
		const pad = 24;
		await win.screenshot({
			path: path.join(outDir, `${name}${suffix}.png`),
			clip: { x: Math.max(0, box.x - pad), y: Math.max(0, box.y - pad), width: box.width + 2 * pad, height: box.height + 2 * pad },
		});
		console.log(`  plugins/${name}${suffix}.png`);
	};
	const tab = (name: string) => win.getByRole("tab", { name });
	const ready = async () => {
		// the plugin polls every few seconds; the Render & Upload tab opens first
		await tab("Markers").waitFor({ timeout: 30_000 });
		await win.getByText("Harbor Lights").first().waitFor({ timeout: 15_000 }).catch(() => {});
	};

	await win.getByRole("button", { name: "Login" }).waitFor();
	if (loginShots) await shot(`${slug}-login`, true);
	if (slug === "resolve") {
		await win.locator("input.toggle").uncheck();
		await win.getByPlaceholder("PostPin Server URL").fill("https://postpin.example.com");
		await shot("resolve-login-self-hosted", true);
		await win.getByPlaceholder("PostPin Server URL").fill("");
		await win.locator("input.toggle").check();
	}
	await win.getByRole("button", { name: "Login" }).click();
	await win.getByText("Continue in your browser").waitFor();
	if (loginShots) await shot(`${slug}-login-code`, true);
	while (!openedUrl) await sleep(100);

	await web.goto(openedUrl);
	await web.getByRole("button", { name: "Allow access" }).waitFor();
	if (slug === "resolve") {
		await sleep(500);
		await webShot(web, "device-approve");
	}
	await web.getByRole("button", { name: "Allow access" }).click();
	await web.getByText("You can close this tab").waitFor();
	await ready();

	const close = async () => {
		await app.close();
		fs.rmSync(userData, { recursive: true, force: true });
	};
	return { win, shot, shotDialog, tab, ready, close };
}

/** The Markers tab: the program on the left, PostPin on the right, one row per marker */
async function markersTab(s: Awaited<ReturnType<typeof start>>) {
	await s.tab("Markers").click();
	await s.win.getByText("Grade doesn't match").first().waitFor({ timeout: 15_000 });
	await sleep(1000);
}

// The docked panels. Resolve comes last: its Apply changes the markers the others would show.
for (const [host, slug] of [["Premiere Pro", "premiere"], ["After Effects", "aftereffects"]]) {
	const s = await start(host, slug, false);
	await s.shot(`${slug}-main`);
	await markersTab(s);
	await s.shot(`${slug}-markers`);
	await s.close();
}

// PostPin Desktop, light and dark: one login, then each program from the program menu, which
// reloads the UI
for (const theme of ["light", "dark"] as const) {
	const s = await start("Pro Tools", "desktop", false, theme);
	const { win } = s;
	await s.shot("protools-main");
	// the program menu on the top line
	await win.getByTitle(/^Change program/).click();
	await win.getByText("Program", { exact: true }).waitFor();
	await sleep(500);
	await s.shot("desktop-programs");
	await win.keyboard.press("Escape");
	await win.locator("body").click({ position: { x: 5, y: 400 } });
	await markersTab(s);
	await s.shot("protools-markers");

	// Upload files: video files without an editing program
	await s.tab("Upload files").click();
	await win.getByText("Drop video files on the window, or click to choose").waitFor();
	await sleep(500);
	await s.shot("desktop-upload-files");

	// Settings from the account menu, with the worker controls
	await win.getByRole("button", { name: "Account" }).click();
	await win.getByRole("button", { name: "Settings" }).click();
	await win.getByText("Process uploads on this machine").waitFor();
	await sleep(800);
	await s.shotDialog("desktop-settings");
	await win.keyboard.press("Escape");
	await sleep(500);

	for (const [program, slug] of [["REAPER", "reaper"], ["Baselight", "baselight"], ["FilmCraft", "filmcraft"], ["EffectCraft", "effectcraft"], ["SoundCraft", "soundcraft"]]) {
		// the menu opens on focus; each item's name is the logo's alt text plus the program name
		await win.getByTitle(/^Change program/).focus();
		const item = win.locator("button[aria-current]").filter({ hasText: new RegExp(`^\\s*${program}\\s*$`) });
		await item.waitFor();
		await item.click();
		await win.waitForLoadState("domcontentloaded");
		await sleep(1500);
		await s.ready();
		await s.shot(`${slug}-main`);
	}
	await s.close();
}

// DaVinci Resolve, with the login and the dialogs, which look the same in every plugin
{
	const s = await start("Resolve", "resolve", true);
	const { win } = s;
	await s.shot("resolve-main");

	// the PostPin timeline the upload goes to
	await win.getByRole("button", { name: "Choose timeline" }).first().click();
	await win.locator(".modal-box:visible").waitFor();
	await s.shot("resolve-choose-destination");
	await win.keyboard.press("Escape");
	await win.locator(".modal-box:visible").waitFor({ state: "hidden" }).catch(() => {});

	// Range: the program's In and Out points
	const useInOut = win.getByText(/Use .* from /).first();
	await useInOut.click();
	await sleep(600);
	await s.shot("resolve-render-range");
	await useInOut.click();

	// the render to disk dialog, turned on with a preset and a folder, so the whole form shows
	await win.getByRole("button", { name: "Render to disk settings" }).click();
	const toggle = win.getByText("Additionally render to disk");
	await toggle.click();
	await win.getByLabel("Folder").fill("/Volumes/Deliveries/Harbor Lights");
	await sleep(600);
	await s.shotDialog("resolve-render-to-disk");
	// off again: the render below shows the plain upload
	await toggle.click();
	await win.getByRole("button", { name: "Done" }).click();

	// Send all stages the program's markers for PostPin, Get all PostPin's for the program; the
	// targets show the result dashed until Apply. Applied, so the history has an entry.
	await markersTab(s);
	await win.getByRole("button", { name: /Send all/ }).click();
	await win.getByRole("button", { name: /Get all/ }).click();
	await sleep(800);
	await s.shot("resolve-markers");
	await win.getByRole("button", { name: /^Apply/ }).click();
	await win.getByTitle("Brings back the markers on both sides as they were before").waitFor({ timeout: 30_000 }).catch(() => {});
	await sleep(1000);

	const history = win.getByRole("button", { name: "History", exact: true }).first();
	await history.and(win.locator(":enabled")).waitFor({ timeout: 30_000 });
	await history.click();
	await win.locator(".modal-box:visible li").first().waitFor({ timeout: 15_000 });
	await sleep(800);
	await s.shotDialog("resolve-marker-history");
	await win.keyboard.press("Escape");
	await sleep(500);

	// Info from the account menu: the plugin, server, account and links
	await win.getByRole("button", { name: "Account" }).click();
	await win.getByRole("button", { name: "Info" }).click();
	await win.locator(".modal-box:visible").waitFor();
	await sleep(600);
	await s.shotDialog("resolve-info");
	await win.keyboard.press("Escape");
	await sleep(500);

	// the fake render takes a minute; the export is only created after it, so closing the
	// window here leaves the seeded data untouched
	await s.tab("Render & Upload").click();
	await win.getByTitle(/^Render & Upload \(/).click();
	await sleep(20_000);
	await s.shot("resolve-rendering");
	await s.close();
}

await browser.close();
