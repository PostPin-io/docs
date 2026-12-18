---
title: Plugins
sidebar_position: 1
slug: /plugins
description: "How the PostPin plugins work in every editing program: render and upload a timeline or a range, sync markers side by side, history and undo."
---

# Plugins

Use PostPin to render a timeline for review, upload it as a new export and sync markers in
both directions. Choose your program below for setup instructions or go straight to
[Downloads](../downloads.md).

The plugins need **Editor** or **Manager** access to a project or timeline, or the right to
create projects (**Can create projects**), see [Roles](../guide/sharing.md#on-a-project-timeline-or-export).
Reviewers and viewers review in the browser.

## Plugin compatibility

<PluginCompatibility />

**Extra render to disk** saves a second file with a preset you choose, for example a delivery
master alongside the review upload.

**Range render** renders only a part of the timeline, see [Range](#range).

**Jump to marker** moves the playhead in your program to a marker you click in the
[Markers](#syncing-markers) tab.

**Local encoding** lets the plugin prepare the
[streaming versions](#render-and-upload) on your computer. Your server and organization
settings determine whether it does.

## Logging in

The first time you open the plugin, it asks you to log in.

![The plugin login screen](/img/screenshots/plugins/resolve-login.png)

1. Choose your server. **Use hosted PostPin server** is on by default. If your team
   [runs its own server](../self-hosting/index.md), turn it off and enter your server's URL under
   **PostPin Server URL**, for example `https://postpin.example.com`.

   ![Logging in to a self-hosted server](/img/screenshots/plugins/resolve-login-self-hosted.png)

2. Click **Login**, or press Enter in the server URL field. The plugin shows a code and opens your
   browser.

   ![The plugin waits for the approval in the browser](/img/screenshots/plugins/resolve-login-code.png)

3. In the browser, log in to PostPin if you aren't already. The page shows the plugin, your
   computer's name and the code. Check that the code matches and click **Allow access**.

   <Screenshot name="device-approve" alt="Approving the plugin in the browser" />

   If the browser didn't open, go to `<your server>/auth/device` and enter the code yourself.

4. The plugin logs in on its own after a few seconds. You can close the browser tab.

To stop while the plugin waits, click **Cancel** or press Escape. The plugin goes back to the
login screen and keeps your server. Approving the old code in the browser afterwards doesn't log
it in.

If you have no access a plugin may use, the page in the browser says so and offers **Go to your
projects** instead of **Allow access**. A plugin that is already logged in shows **The plugin
needs the Member role** with the reason once your access changes. Ask whoever manages your project
for Editor access, then click **Check again**.

The plugin stays logged in. To log out, open the profile menu at the top right (the circle with
your initials) and choose **Log out**. You can also end the plugin's session from your
[profile](../guide/account.md#active-sessions) in the browser. Switching to a different server logs
you out.

## The plugin window

![The plugin window](/img/screenshots/plugins/resolve-main.png)

The window is made for a docked panel. At the top is one line with the timeline open in your
program, with a dot for the connection: green when connected, red when not. The DaVinci Resolve
plugin and PostPin Desktop also show the program's logo and name. Click the line to see the
[Info](#info) dialog; in PostPin Desktop it opens the **Program** menu instead, see
[PostPin Desktop](#postpin-desktop).

The other buttons at the top:

- the PostPin logo and the globe open PostPin in your browser,
- ⟲ opens the [History](#history),
- the circle with your initials opens the profile menu, with your name and e-mail address,
  **Open in Browser**, **Settings** (PostPin Desktop only), **Info** and **Log out**.

Below are two tabs, **Render & Upload** and **Markers**. PostPin Desktop adds a third,
[Upload files](#uploading-video-files). The main button of a tab stays at the bottom of the window.

The plugin follows the timeline open in your program. When you open another one there, the plugin
switches to it as soon as you come back to the plugin, with that timeline's destinations. Render &
Upload and every marker action check first which timeline is open. If it isn't the one the plugin
shows, they stop before reading or writing anything, say which timeline is open now and switch to
it.

If the plugin can't reach your program, for example because it isn't running yet, a red bar below
the tabs says why and **Retrying every few seconds.** **Retry now** tries right away. Without an
open timeline it says, for example, **No timeline open in DaVinci Resolve. Open one to upload it or
sync its markers.**

When a button is disabled, a note below it says why, for example **Choose a destination
timeline.** or **Open a timeline in Premiere Pro first.**

What an action did shows in its tab. If you are in the other tab when it's done, a short message
shows at the bottom right for a few seconds, or until you click it.

If the plugin can't reach the PostPin server, because it's down, you're offline or the server URL
is wrong, it says **Can't reach the PostPin server at …** with **Retry** and **Logout**. Log out
to pick another server.

### Info

**Info** in the profile menu, a click on the timeline line at the top, or **Timeline details…** in
the **⋯** menu of your program's side in the **Markers** tab opens the Info dialog:

- the plugin's name and version, with links to these docs and to GitHub,
- **Signed in as** with your account, and the **Server** the plugin is logged in to,
- your program, **Connected** or **Disconnected**, with a frame of the open timeline and its
  **Current timeline** and **Current project**; while disconnected, the reason and **Retry now**,
- **Open source licenses**.

![The Info dialog](/img/screenshots/plugins/resolve-info.png)

### Choosing the timeline and export

The first time you upload a timeline, choose where it goes. In the **Render & Upload** tab, click
the field next to **To** (**Choose a PostPin timeline…**) and pick a project and timeline, or create
new ones with **+**. The projects and timelines changed last come first. Enter picks the
highlighted one. In the **Markers** tab, the field at the top of the PostPin side picks the export
the markers sync with (**Choose an export**).

![Choosing the PostPin timeline to upload to](/img/screenshots/plugins/resolve-choose-destination.png)

The button next to each field opens the timeline or export in your browser.

The plugin remembers both choices for each timeline in your program, also after a restart. When you
open a timeline again, it selects them again. If the remembered export no longer exists, it takes
the newest export of that timeline.

For a timeline you haven't chosen anything for yet, the plugin uses the PostPin timeline it's
linked to: after the first upload, the PostPin timeline is linked to the timeline in your program.
The **Markers** tab then starts at its latest export.

## Render and upload

The **Render & Upload** tab has these sections:

- **Destination:** **To** is the PostPin timeline the upload goes to. **Name** names the export.
  Leave it empty to name it after the timeline in your program with the date and time. The field is
  empty again after each upload.
- **Range:** which part of the timeline renders, see [Range](#range). Only in programs that can
  render a part.
- **Additional render:** **Also render to disk** shows whether the plugin also renders a file to
  disk, and opens its settings. Only in programs that can, see for example
  [DaVinci Resolve](./resolve.md#render-to-disk).

Click **Render & Upload** at the bottom, or press Cmd+Enter (macOS) or Ctrl+Enter (Windows). Enter
in the name or a timecode field only finishes the field. The plugin renders the timeline, uploads
it and opens the new export in your browser. While it runs, the progress of the render and the
upload takes the place of the button. On macOS the Dock icon shows it too. Afterwards, the tab says
**Uploaded “…”. PostPin is processing it.** with **Open in the browser**, and the **Markers** tab
switches to the new export.

![Rendering and uploading a new export](/img/screenshots/plugins/resolve-rendering.png)

The upload also shows on the website while it runs: the export list and the review page say what
the upload is doing, how far it is, its size and speed, and which program uploads it.

The upload goes straight to your server's storage, in four parallel parts. Every upload becomes a
new [export](../guide/concepts.md#exports) of the timeline, so earlier versions and their markers
stay as they are.

The upload starts as soon as the render is done. While it runs, the plugin encodes the streaming
versions (2160p for 4K timelines, 1080p, 720p and 480p) on your computer, with the ffmpeg it
brings along, and uploads them with the render. A separate bar shows the encoding progress. This
takes load off the server, and the review is ready sooner. If encoding fails, or your organization
[chose](../guide/organization.md#workers) to encode on the server, or the server is
[set up](../self-hosting/configuration.md#transcoding) to encode itself, the plugin leaves the
streaming versions out and the server encodes them. The [After Effects plugin](./aftereffects.md)
always leaves them to the server.

### Range

In DaVinci Resolve, Premiere Pro, After Effects, REAPER and Baselight, **Range** renders only a
part of the timeline:

- Turn on **Use In/Out from …** to render between the In and Out points set in your program. In
  After Effects that's the work area, in REAPER the time selection. In Baselight the switch is
  called **Use the selected shots from Baselight** and renders from the first selected shot to the
  end of the last. The fields show the points; when the program has none set, the whole timeline
  renders.
- Or type an **In** and an **Out** timecode (HH:MM:SS:FF). Out is the last frame that renders. An
  empty field stands for the timeline's start or end.

![The Range section in DaVinci Resolve, with Use In/Out from DaVinci Resolve turned on](/img/screenshots/plugins/resolve-render-range.png)

Below the fields, the plugin says what renders, for example **Renders 01:00:10:00 –
01:02:00:00 (1:50)**. A timecode outside the timeline is refused with where the timeline starts or
ends, for example **Out is after the timeline's end (01:04:59:23).**

The disk render covers the same range. Your program's own In and Out points stay as they were.
The plugin remembers the switch; typed timecodes stay for each timeline until you close the plugin.

## PostPin Desktop

[PostPin Desktop](../downloads.md) is the app for Pro Tools, REAPER, Baselight, FilmCraft,
EffectCraft and SoundCraft. Besides the sections above, it uploads video files and can process
your organizations' uploads.

The line at the top of the window opens the **Program** menu, which switches between the programs.
You can't switch while a render or a marker action runs. When the program isn't reachable, the
red bar has **Change program…**, which opens the same menu.

<PluginScreenshot name="desktop-programs" alt="The Program menu in PostPin Desktop, with Pro Tools chosen" />

### Uploading video files

PostPin Desktop also uploads video files without an editing program, for example a large file
you would otherwise upload in the browser. Drop video files on the window, which switches to the
**Upload files** tab, or click the box in that tab, and choose the timeline they go to. **Cuts**
sets how the cuts are [estimated](../guide/review.md#estimated-cuts), as for an upload in the
browser.

<PluginScreenshot name="desktop-upload-files" alt="The Upload files tab in PostPin Desktop" />

In the web app, the [upload dialog](../guide/projects.md#upload-from-the-browser) has **Upload it
with PostPin Desktop**, which opens PostPin Desktop with that timeline chosen.

PostPin Desktop encodes the streaming versions on your computer and uploads them first, so the
export can be reviewed while the original is still uploading: **Review** opens it in the browser.
An interrupted upload continues where it stopped, also after a restart (**Continue**). When it is
done, the file says "Uploaded, PostPin is processing it." **Clear finished** removes the finished
ones from the list.

### Processing uploads on your computer

PostPin Desktop can process your organizations' uploads on your computer instead of on the
server, as a [remote worker](../self-hosting/workers.md). Open the profile menu at the top right,
choose **Settings** and, under **Worker**, turn on **Process uploads on this machine**. It encodes
the streaming versions of your organizations' uploads, one at a time, with the graphics chip where
it can.

- **Organizations** lists the organizations where you may use the plugins: with Editor or
  Manager access to a project or timeline, with **Can create projects**, or as admin or owner.
  Tick those to process uploads for; until you tick
  one, it says "Choose an organization to process uploads for". An organization whose admins don't
  allow it is greyed out, see [Workers](../guide/organization.md#workers).
- **Upload limit** caps how much of your upload bandwidth it uses, from 10 to 250 Mbit/s, or
  **None**.
- **Pause on battery** (on by default) pauses it while a laptop runs on battery.

<PluginScreenshot name="desktop-settings" alt="The Settings dialog of PostPin Desktop with the worker turned on" />

Your computer only gets the uploads you can see yourself. Below the switch, the settings say what
it is doing, for example "Waiting for uploads", "Processing: …" with the step and its progress, or
"Paused on battery".

## Plugin and server versions

The plugin checks whether it fits the version of your PostPin server before it renders. Plugin
and server fit when they use the same API version, whatever their release numbers. If they don't,
the plugin shows **Plugin update required** (the plugin is older than the server) or **Server
update required** (the plugin is newer). **Download plugin for PostPin …** opens the download of
the plugin that matches your server. In PostPin Desktop, **Update to …** installs a matching
version instead, followed by **Restart to update**. **Try again** checks again, **Log out** logs
you out, for example to switch to another server.

## Syncing markers

The **Markers** tab shows both sides at once: your program on the left, PostPin on the right, one
row per marker, sorted by timecode. The field at the top of the PostPin side is the export the
markers sync with.

![The Markers tab with both sides](/img/screenshots/plugins/resolve-markers.png)

Each side of a row shows the marker's timecode, colour, name and note, and what's different:

- **only in PostPin** or **only in DaVinci Resolve**: the marker is new on that side.
- A pencil with what changed since the last sync, for example `Name: "A" → "B"`, **Moved** or
  `Category: VFX → Sound`.
- Struck through, **deleted here**: the marker was deleted on that side since the last sync.
- **done**: the marker is [closed](../guide/review.md#closing-markers) in PostPin. PostPin markers
  also show how many replies they have.
- **=** between the sides: the marker is the same on both.

### Moving markers across

Nothing changes until you click **Apply**. The arrows between the sides stage a move:

- **→** copies the marker to PostPin, **←** into your program. If the other side deleted it, it
  comes back.
- **→✕** deletes in PostPin a marker you deleted in your program, **✕←** deletes in your program a
  marker deleted in PostPin.
- The archive arrow takes a marker that is done in PostPin out of your program. It stays in
  PostPin, see [Done markers](#done-markers).

Click an arrow again to leave the marker as it is. A row takes one move at a time. The side the
marker goes to shows the result dashed: **will be added**, **will be updated**, **comes back**,
**will be deleted** or **taken out, stays in PostPin**.

**Send all →** above your program's side stages every marker that's new or changed in your
program, **← Get all** above PostPin's side every marker that's new or changed in PostPin. Get all
also takes done markers out of your program. Neither deletes anything. When there are deletions
they left out, a note above the bar at the bottom says so once something goes that way, for
example **1 marker deleted in DaVinci Resolve is still in PostPin. Include them in PostPin?**
**Include 1** stages those too, ✕ leaves them.

The bar at the bottom counts what is staged, for example **3 → PostPin** and **2 → DaVinci
Resolve**. **Discard** drops all staged moves. **Apply 5** writes both directions at once, with
one backup, and says what it did, for example **Synced. PostPin: 2 new, 1 updated · DaVinci
Resolve: 2 new.** **Undo** right below takes it all back. Click it twice: the second click
(**Really undo?**) runs it. If a staged marker changed in the meantime, Apply writes nothing,
shows the markers again and asks you to check the moves.

What a sync does with changes:

- A marker changed on one side offers the arrow to the other.
- A marker changed on both sides offers both arrows. The one you click decides which version wins;
  **Send all** takes your program's, **Get all** PostPin's.
- A marker deleted on one side is only deleted on the other with **→✕**, **✕←** or **Include**.
- [Closed](../guide/review.md#closing-markers) markers stay in PostPin only. Your program shows
  what is still open, see [Done markers](#done-markers).

The markers load when you open the tab, when the timeline or the export changes, after Apply, Undo
or a render, and when you come back to the plugin from your program. ↻ at the top loads them again.

### Filtering and finding markers

Above the rows, always in view:

- A **mini timeline** shows where the markers are on both sides. Markers that differ show as
  coloured diamonds, the same ones as faint ticks. Click a diamond to find its row. The program's
  logo or the PostPin logo at the start of a track shows only that side.
- The filter: **Both** sides or only one of them, to read its markers with their full notes; **All**
  markers or only the **Differences**; **Any** status, only open or only done markers; and the
  categories, as chips or, with many of them, under **Categories** with a search. **Reset filter**
  clears it.

The filter also limits what **Send all** and **Get all** take. A marker counts as in the filter
when it is in it on either side: one moved from "VFX" to "Sound" in your program still reaches
PostPin with the filter "VFX". The filter stays set until you close the plugin.

In DaVinci Resolve, Premiere Pro, After Effects, Pro Tools, REAPER and Baselight, a click on a
marker moves the playhead in your program there. A red line between the rows shows where the
playhead is, and the follow button keeps it in view while it moves. Scroll the rows to stop
following.

On a PostPin marker, ↗ (**Open it in the browser**) opens the review page with that marker
selected, and the circle ticks it off in PostPin, or opens it again.

### Into your program

- The marker lands on the same frame as in PostPin. A [range](../guide/review.md#ranges) keeps its
  length.
- The title and description become the marker's name and note. The category goes into the first
  line of the note as `#Category`, followed by a blank line, except for colour categories like
  "Resolve Blue", where the colour already says it.
- The marker colour is the program colour closest to the category colour. A category named after
  your program and one of its colours, like "Resolve Green", always gets exactly that colour.
- [Closed](../guide/review.md#closing-markers) markers are left out, and the ones your program
  still has can be taken out of it, see [Done markers](#done-markers).
- A marker synced before is updated in place instead of added twice.
- Replies stay in PostPin.

If markers couldn't be written, the plugin lists them with the reason, for example
**3 markers couldn't be written to Resolve:** and one line per reason with the markers' names.
The others are written anyway.

### Into PostPin

Markers go to the chosen export, ranges with their length. A marker whose note starts with a
`#Category` line goes into that category, if a blank line follows or a category of that name exists
in the project (upper and lower case don't matter). Other markers go into a category named after
their colour, for example "Resolve Blue". PostPin creates missing categories.

A marker with `#Done` in that first line is closed in PostPin, on its own (`#Done`) or after the
category (`#VFX #Done`). Type it in your program to close a marker. Applying it also takes it out
of your program, see [Done markers](#done-markers).

### Done markers

Markers [closed](../guide/review.md#closing-markers) in PostPin stay in PostPin only, so the
markers in your program are the ones still to do.

- A marker closed in PostPin that your program still has shows as **done** on the PostPin side,
  with the archive arrow to take it out of your program. **Get all** stages that too.
- A marker you marked `#Done` in your program is closed in PostPin and taken out of your program.
- Reopen a marker in PostPin, and it is offered to your program again.

Taking a done marker out deletes nothing in PostPin. A done marker missing from your program
doesn't count as deleted there. The [History](#history) can undo it.

### Exports that start at another timecode

An export [uploaded in the browser](../guide/projects.md#upload-from-the-browser) starts at the timecode given
there under **Start timecode**, often 00:00:00:00, while the timeline in your program starts at 01:00:00:00. The plugin
shifts the markers by the difference in both directions, so they land on the right frames, and
says so below the rows. Exports rendered by the plugin start where the timeline starts and need no
shift.

### History

Every Apply, clearing all markers and undo backs up the markers first. ⟲ at the top of the window,
**History…** in the **⋯** menu of your program's side, or **History** at the bottom of the
**Markers** tab opens the **History** of the timeline open in your program. It lists uploads and
marker actions together, newest first and grouped by day.

![The history with uploads and marker actions](/img/screenshots/plugins/resolve-marker-history.png)

- An upload opens its export in the browser.
- A marker action shows your program and PostPin with the direction in between, and how many
  markers were new, changed or deleted. Hover over it for the direction, for example **Sync from
  DaVinci Resolve to PostPin** or **Two-way sync between DaVinci Resolve and PostPin**.

Click a marker action to open it: **Sent to PostPin**, **Received from PostPin**, **Synced both
ways**, **Cleared all markers** or **Restored a backup**, with when and by whom, the export and
where it changed things. It lists each marker. Click a count, for example **2 new**, to see only
those; **All** shows all again. A changed marker shows its previous and new values: position,
duration, category, status and visibility. Older backups show only their counts.

**Restore to before …** brings back the markers as they were before that action. It asks first:
**Restore all markers in … to just before …?** **Restore** runs it. A restore always covers the
whole side or sides the action changed, also markers hidden by a filter, and replaces later changes
to them. A restore is backed up as well, so you can undo it in turn. To undo a change in your
program, open the timeline it was made in.

The backups are stored in the PostPin timeline of the export in the **Markers** tab, or in the
timeline under **To** if no export is chosen.

### Clearing all markers

The **⋯** menu of your program's side in the **Markers** tab has **Clear all timeline markers…**.
It asks first: **Clear all markers in DaVinci Resolve?** **Clear all markers** deletes every marker
in the timeline in your program, also markers hidden by a filter. PostPin stays as it is. The
plugin backs the markers up first, so you can restore them in the [History](#history). It needs a
PostPin timeline in the **Markers** tab or under **To** to store the backup in.
