// Screenshots of the web app. Expects a seeded instance (seed.ts) and writes PNGs to
// static/img/screenshots/web/. Each shot is a named step, so a single one can be re-run with
// `node screenshots/web.ts review`.
import { chromium, type Page } from "playwright";
import fs from "node:fs";
import path from "node:path";
import { BASE, OUT, PASSWORD, WORK, api, sleep } from "./lib.ts";
import { webShot } from "./webshot.ts";
import { DEMO_VIDEO } from "./demo-video.ts";

const dir = path.join(OUT, "web");
fs.mkdirSync(dir, { recursive: true });
const ids = () => JSON.parse(fs.readFileSync(path.join(WORK, "seed.json"), "utf8"));

const browser = await chromium.launch();
// the dev server compiles pages on first visit, which can take a while
const TIMEOUT = 60_000;

// one login per user, reused by all steps
const sessions = new Map<string, any>();

// a phone (iPhone 15 size) for the shots of the phone layout
const PHONE = { viewport: { width: 393, height: 852 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true };

async function newPage(email?: string, device: Partial<typeof PHONE> = {}) {
	const options = {
		viewport: { width: 1440, height: 900 },
		deviceScaleFactor: 2,
		colorScheme: "light" as const,
		reducedMotion: "reduce" as const,
		...device,
	};
	if (email && !sessions.has(email)) {
		const context = await browser.newContext(options);
		const page = await context.newPage();
		for (let attempt = 1; ; attempt++) {
			await page.goto(`${BASE}/auth/login`);
			await page.getByLabel("Email").fill(email);
			await page.getByLabel("Password").fill(PASSWORD);
			await page.getByRole("button", { name: "Log in" }).click();
			try {
				await page.waitForURL(/\/dashboard/, { timeout: 10_000 });
				break;
			} catch (e) {
				if (attempt === 3) throw e;
			}
		}
		sessions.set(email, await context.storageState());
		await context.close();
	}
	const context = await browser.newContext({ ...options, storageState: email ? sessions.get(email) : undefined });
	const page = await context.newPage();
	page.setDefaultTimeout(TIMEOUT);
	if (email) await page.goto(`${BASE}/dashboard`);
	return page;
}

const shot = webShot;

/** Screenshot of a dialog (daisyUI modal) plus some padding; `top` for one opened over another. */
async function shotDialog(page: Page, name: string, which: "first" | "top" = "first") {
	const boxes = page.locator(".modal-box:visible");
	const box = which === "top" ? boxes.last() : boxes.first();
	await box.waitFor();
	await sleep(300);
	const pad = 24;
	await shot(page, name, {
		clip: async () => {
			const b = (await box.boundingBox())!;
			return { x: b.x - pad, y: b.y - pad, width: b.width + 2 * pad, height: b.height + 2 * pad };
		},
	});
}

/**
 * Clicks a button that opens a dialog. On a fresh dev server the page reloads once when Vite
 * optimizes new dependencies, which closes the dialog again, so click until it stays open.
 */
async function openDialog(page: Page, button: ReturnType<Page["getByRole"]>) {
	await page.waitForLoadState("networkidle");
	for (let attempt = 1; ; attempt++) {
		await button.click();
		try {
			await page.locator(".modal-box:visible").first().waitFor({ timeout: 5_000 });
			await sleep(1500);
			if (await page.locator(".modal-box:visible").first().isVisible()) return;
		} catch (e) {
			if (attempt === 5) throw e;
		}
		await page.waitForLoadState("networkidle");
	}
}

const reviewUrl = () => {
	const s = ids();
	return `${BASE}/projects/${s.harbor}/timelines/${s.trailer}/exports/${s.trailerV3}`;
};

const steps: Record<string, () => Promise<void>> = {
	async login() {
		const page = await newPage();
		await page.goto(`${BASE}/auth/login`);
		await shot(page, "login");
		await page.goto(`${BASE}/auth/signup`);
		await shot(page, "signup");
		await page.close();
	},

	async onboarding() {
		// a brand-new account: the "Your first upload" tutorial starts on the dashboard
		const email = `new-${Date.now()}@example.com`;
		await api("POST", "/api/auth/sign-up/email", { name: "Robin Novak", email, password: PASSWORD });
		const page = await newPage(email);
		await page.getByRole("button", { name: "Let's go" }).click();
		await page.getByRole("textbox").first().fill("Robin Novak Post");
		await sleep(500);
		await shot(page, "first-upload");
		await page.close();
	},

	async guides() {
		// the PostPin Guides page; the seed marked the automatic guides as done, the others are new
		const page = await newPage("alex@example.com");
		await page.goto(`${BASE}/guides`);
		await sleep(500);
		await shot(page, "guides", { fullPage: true });
		await page.close();
		// a reviewer sees the guides for members (plugin, share links) locked
		const reviewer = await newPage("sam@example.com");
		await reviewer.goto(`${BASE}/guides`);
		await sleep(500);
		await shot(reviewer, "guides-reviewer", { fullPage: true });
		await reviewer.close();
	},

	async dashboard() {
		const page = await newPage("alex@example.com");
		await shot(page, "dashboard");
		const s = ids();
		await page.goto(`${BASE}/projects/${s.harbor}`);
		await shot(page, "project");
		await page.goto(`${BASE}/projects/${s.harbor}/timelines/${s.trailer}/exports`);
		await shot(page, "exports");
		await page.close();
	},

	async upload() {
		// the web upload dialog with the demo render chosen; closed again before uploading
		const page = await newPage("alex@example.com");
		const s = ids();
		await page.goto(`${BASE}/projects/${s.harbor}/timelines/${s.trailer}/exports`);
		await openDialog(page, page.getByRole("button", { name: "Upload a video" }));
		await page.getByRole("button", { name: "I want to upload manually" }).click();
		await page.locator("input[type=file]").first().setInputFiles(DEMO_VIDEO);
		await page.getByText("estimated").first().waitFor();
		await page.locator(".modal-box:visible").getByLabel("Name", { exact: true }).fill("Trailer v4 – client cut");
		await shotDialog(page, "upload");
		await page.close();
	},

	async review() {
		const page = await newPage("alex@example.com");
		await page.goto(reviewUrl());
		await page.locator("video").first().waitFor();
		await page.getByText("Grade doesn't match").first().waitFor();
		await sleep(3000); // HLS + thumbnails
		// → jumps to the next marker; the third one is "Grade doesn't match" in a nicer shot
		for (let i = 0; i < 3; i++) {
			await page.keyboard.press("ArrowRight");
			await sleep(300);
		}
		await sleep(1500);
		await shot(page, "review");

		// open a marker: the edit pane
		await page.getByText("Grade doesn't match").first().click();
		await sleep(800);
		await shot(page, "review-marker");
		await page.close();

		// the marker with the longest thread
		const thread = await newPage("alex@example.com");
		await thread.goto(reviewUrl());
		// a click selects the card, one more opens it; Reply is in the open card's footer
		const card = thread.locator("article", { hasText: "Hold on the title a beat longer" }).first();
		await card.getByText("Hold on the title a beat longer").first().click();
		await sleep(300);
		await card.getByText("Hold on the title a beat longer").first().click();
		await card.getByRole("button", { name: "Reply", exact: true }).click();
		await thread.getByPlaceholder("Write a response…").fill("Looks great now, approved from our side.");
		await sleep(800);
		await shot(thread, "review-responses");
		await thread.close();
	},

	async phone() {
		// the review screen on a phone: video on top, markers below, a marker opened full screen
		const page = await newPage("alex@example.com", PHONE);
		await page.goto(reviewUrl());
		await page.locator("video").first().waitFor();
		const marker = page.locator("article", { hasText: "Grade doesn't match" }).first();
		await marker.waitFor();
		await sleep(3000); // HLS + thumbnails
		// a tap jumps to the marker
		await marker.getByText("Grade doesn't match").click();
		await sleep(1500);
		await shot(page, "review-phone", { phone: true });
		await marker.getByRole("button", { name: "Edit marker" }).click();
		await page.getByTitle("Change position").first().waitFor();
		await sleep(800);
		await shot(page, "review-phone-marker", { phone: true });
		await page.close();
	},

	async categories() {
		const page = await newPage("alex@example.com");
		await page.goto(reviewUrl());
		await page.getByText("Grade doesn't match").first().click();
		await page.getByRole("button", { name: /New category/i }).first().click();
		await shotDialog(page, "categories");
		// the presets, opened from the categories dialog
		await page.locator(".modal-box:visible").getByRole("button", { name: "Presets" }).click();
		await page.getByText("Category presets").waitFor();
		await sleep(800);
		await shotDialog(page, "category-presets", "top");
		await page.close();
	},

	async markerImport() {
		// the import of markers from an EDL or FCPXML, a dropdown under the player
		const page = await newPage("alex@example.com");
		await page.goto(reviewUrl());
		await page.locator("video").first().waitFor();
		// a <summary>, which has no button role
		await page.locator('summary[aria-label="Import markers"]').click();
		const panel = page.locator("details[open] .dropdown-content");
		await panel.waitFor();
		await sleep(500);
		const pad = 24;
		await shot(page, "marker-import", {
			clip: async () => {
				const b = (await panel.boundingBox())!;
				return { x: b.x - pad, y: b.y - pad, width: b.width + 2 * pad, height: b.height + 2 * pad };
			},
		});
		await page.close();
	},

	async screening() {
		const page = await newPage("alex@example.com");
		await page.goto(reviewUrl());
		await page.locator("video").first().waitFor();
		await sleep(3000); // the button waits until the video can stream
		await openDialog(page, page.getByRole("button", { name: "Start a screening" }));
		await page.getByText("How does a screening work?").click();
		await sleep(500);
		await shotDialog(page, "screening-start");

		// Start opens the screening window, which shows the QR code until the video starts
		const [screen] = await Promise.all([
			page.context().waitForEvent("page"),
			// "Continue screening" when a screening link of this export is still active
			page.locator(".modal-box:visible").getByRole("button", { name: /^(Start|Continue screening)$/ }).click(),
		]);
		await screen.setViewportSize({ width: 1280, height: 720 });
		await screen.getByAltText("QR code to join the review").waitFor();
		await sleep(1500);
		await shot(screen, "screening-slate");

		// the export view becomes the remote control
		await page.getByText("Screening is running").waitFor();
		// without the success toast, which goes away after a few seconds
		await page.locator(".toast").waitFor({ state: "detached", timeout: 15_000 }).catch(() => {});
		await sleep(1000);
		await shot(page, "screening-remote");

		await page.getByRole("button", { name: "End screening" }).last().click();
		await page.getByText("End the screening?").waitFor();
		await page.getByText("Delete the link now").click();
		await shotDialog(page, "screening-end");
		await page.locator(".modal-box:visible").getByRole("button", { name: "End & delete link" }).click();
		await page.close();
	},

	async sharing() {
		const page = await newPage("alex@example.com");
		const s = ids();
		await page.goto(`${BASE}/projects/${s.harbor}`);
		// one "Invitations" dialog with tabs, opened from the people icon next to the project's name
		await openDialog(page, page.getByRole("button", { name: "Invitations for this project" }).first());
		const dialog = page.locator(".modal-box:visible");
		// "Add people" with an address typed in: everyone in the demo organization already has
		// access to Harbor Lights, so it offers the e-mail invitation
		await dialog.getByLabel("Name or e-mail address").fill("colorist@example.com");
		const send = dialog.getByRole("button", { name: "Send", exact: true });
		await send.waitFor();
		await shotDialog(page, "share-project");

		// a pending invitation for the Access tab. On a retry it exists already, which shows an error.
		await send.click();
		await dialog.locator("p.text-success, p.text-error").waitFor();

		// the reviewer invite link turned on
		await dialog.getByRole("tab", { name: "Invite links" }).click();
		const turnOn = dialog.getByRole("button", { name: "Turn on the Reviewer invite link" });
		const linkField = dialog.getByLabel("Reviewer invite link URL");
		await turnOn.or(linkField).first().waitFor();
		if (await turnOn.isVisible()) await turnOn.click();
		await linkField.waitFor();
		await sleep(500);
		await shotDialog(page, "invite-links");

		await dialog.getByRole("tab", { name: "Access" }).click();
		await dialog.getByText("colorist@example.com").waitFor();
		await sleep(500);
		await shotDialog(page, "share-access");
		await page.close();
	},

	async shareLinks() {
		const page = await newPage("alex@example.com");
		await page.goto(reviewUrl());
		await page.locator("video").first().waitFor();
		await openDialog(page, page.getByRole("button", { name: /^Share links/ }).first());
		// without links the form for a new one opens on its own (not on a retry, the link exists then)
		const note = page.getByPlaceholder("Note: shown in the player and added to the e-mail");
		await page.getByText("Share links").first().waitFor();
		await sleep(1000);
		if (!(await note.isVisible())) await page.getByRole("button", { name: "New link" }).click();
		await page
			.getByPlaceholder("Note: shown in the player and added to the e-mail")
			.fill("Hi Sam, here is the new cut of the trailer.\nPlease mark anything that stands out, especially in the last third.");
		await shotDialog(page, "share-link-new");
		await page.getByRole("button", { name: "Create link" }).click();
		await page.getByRole("button", { name: "QR code" }).first().waitFor();
		// the QR dialog shows the link's URL under the code
		await page.getByRole("button", { name: "QR code" }).first().click();
		// the QR dialog is nested in the share dialog; Escape closes only the top one
		const qr = page.getByAltText("QR code for the share link");
		await qr.waitFor();
		const url = (await page.locator("p.break-all:visible").last().textContent())!.trim();
		await page.keyboard.press("Escape");
		await qr.waitFor({ state: "hidden" });
		await page.getByRole("button", { name: "Details" }).first().click();
		await shotDialog(page, "share-links");
		await page.close();

		// the guest's side, in a browser without a PostPin login
		const guest = await newPage();
		await guest.goto(url);
		await guest.getByPlaceholder("Your name").fill("Sam Lee");
		await shot(guest, "share-join");
		await guest.getByRole("button", { name: "Continue" }).click();
		await guest.locator("video").first().waitFor();
		await sleep(3000); // HLS
		await guest.keyboard.press("m");
		await guest.getByPlaceholder("Title").first().fill("Logo comes in too early");
		await sleep(800);
		await shot(guest, "share-view");
		await guest.close();
	},

	async organization() {
		const page = await newPage("alex@example.com");
		await page.goto(`${BASE}/organizations/northlight-studio/settings/members`);
		// a pending invitation and an enabled invite link, so the page doesn't look empty.
		// Settle first: a reload of the fresh dev server would clear the field. On a retry the
		// invitation is there already.
		await page.waitForLoadState("networkidle");
		await sleep(2000);
		if (!(await page.getByText("client@example.com").isVisible())) {
			await page.getByPlaceholder("name@example.com").fill("client@example.com");
			await page.getByRole("button", { name: "Invite", exact: true }).click();
		}
		await page.getByText("client@example.com").waitFor();
		// the reviewer invite link turned on; on a retry it is on already
		const turnOn = page.getByRole("button", { name: "Turn on the Reviewer invite link" });
		const linkField = page.getByLabel("Reviewer invite link URL");
		await turnOn.or(linkField).first().waitFor();
		if (await turnOn.isVisible()) await turnOn.click();
		await linkField.waitFor();
		await sleep(1000);
		await shot(page, "members", { fullPage: true });
		await page.goto(`${BASE}/organizations/northlight-studio/settings`);
		await shot(page, "organization-settings");
		await page.goto(`${BASE}/profile`);
		await shot(page, "profile", { fullPage: true });
		await page.close();
	},

	async admin() {
		const page = await newPage("alex@example.com");
		await page.goto(`${BASE}/admin`);
		await shot(page, "admin", { fullPage: true });
		await page.goto(`${BASE}/admin/storage`);
		await page.getByText("Total allocated").waitFor();
		await shot(page, "admin-storage", { fullPage: true });
		await page.goto(`${BASE}/admin/users`);
		await shot(page, "admin-users", { fullPage: true });
		await page.close();
	},
};

const only = process.argv.slice(2);
const unknown = only.filter((name) => !(name in steps));
if (unknown.length) throw new Error(`unknown web steps: ${unknown.join(", ")} (known: ${Object.keys(steps).join(", ")})`);
for (const [name, step] of Object.entries(steps)) {
	if (only.length && !only.includes(name)) continue;
	console.log(`web: ${name}`);
	try {
		await step();
	} catch (e) {
		// The dev server re-optimizes dependencies the first time a page needs new ones and
		// reloads that page, which can break a step on a fresh instance. The second try works.
		console.log(`  retrying ${name}: ${(e as Error).message.split("\n")[0]}`);
		await step();
	}
}
await browser.close();
