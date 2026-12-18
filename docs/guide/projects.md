---
title: Projects, timelines and exports
sidebar_position: 4
description: "Organize video review in PostPin: the dashboard, projects, timelines and exports, and how to upload a cut from the browser."
---

# Projects, timelines and exports

## Dashboard

The dashboard lists the projects of your active organization. Each card shows a thumbnail of the
latest export, and when the project was last updated and when it was created.

"Updated" is the last real change to a project or anything in it: a new or edited marker, a reply,
a finished upload, a rename, a new category. Syncing a plugin without changes doesn't count. A
project only counts the timelines you can see. The same goes for timelines (their exports) and
exports (their markers and replies). Tables show the day and time, like "Today, 14:32" or
"28 Nov, 10:00", cards how long ago, like "5 h" or "3 d". Hover over it for the exact moment.

<Screenshot name="dashboard" alt="The dashboard with three projects" />

- **+** creates a new project. Projects also appear on their own when you upload from a
  plugin into a new project.
- **Search projects** filters by name.
- The **Table / Cards** toggle switches between the card grid and a list. Phones always show
  cards.
- **⋯ › Sort by** sorts by **Name**, **Updated** or **Created**. The arrow button next to it flips
  the order. Your browser remembers the choice.

A click on a project's thumbnail, its name or **Open** opens it. The **⋯** menu of a project card
has **Open project**, [**Access**](./sharing.md#give-access), **Rename project** and **Delete
project**. **Access** is there for managers of the project, admins and owners. Deleting a project
deletes all its timelines, exports and markers.

Members only see the projects they were [given access to](./sharing.md#give-access), and the
projects in which they have access to a timeline or an export. Admins and owners see all projects
of the organization. When you may manage who has access, the table has an **Access** column and
each card shows at its bottom left the faces of the people with access to the whole project; a
click opens the [Access dialog](./sharing.md#give-access).

## Timelines

Open a project to see its timelines. A click on a timeline's thumbnail, its name or **Open** opens
its [exports](#exports). **Open latest** next to it opens the newest export for review right away.
Timelines without uploads show "No exports yet". **+** creates a new timeline. **Search
timelines**, the **Table / Cards** toggle and **⋯ › Sort by** work like on the dashboard.

<Screenshot name="project" alt="The timelines of a project" />

The **⋯** menu of a timeline has **Open timeline**, **Open latest export**,
[**Access**](./sharing.md#give-access), **Share links of latest export**, **Rename timeline** and
**Delete timeline**. **Access** is there for managers, admins and owners, **Share links of latest
export** also for editors. Timelines show the faces of the people with access like projects do.

## Exports

A timeline's page lists every upload of it, sorted by last update, the most recent first. A click
on an export's thumbnail, its name or **Open** opens it for review.
**Search exports**, the **Table / Cards** toggle and **⋯ › Sort by** work like on the dashboard.

<Screenshot name="exports" alt="The exports of a timeline, newest first" />

The **⋯** menu of an export has:

- **Open export** opens it for review.
- **Info** shows how much storage it takes up: the original, each streaming version, the images and
  the total.
- **Share links** opens the [share links](./sharing.md#share-links) of the export.
- **Rename export** and **Delete export**. Deleting an export also deletes its markers and media.

While an export is still uploading or processing, its thumbnail says so ("Uploading", "Processing",
"Detecting cuts"), and "Processing failed" if something went wrong. The
[review screen](./review.md#processing) shows which step failed and why.

An upload from a plugin or [PostPin Desktop](../plugins/index.md#postpin-desktop) shows its progress
while it runs: in the export list, on the project page and the dashboard, and on the review screen
of the export. It says what holds the upload up ("Uploading", "Encoding proxies", "Uploading
proxies" or "Finishing"), how far it is, the size and the speed ("8.4 GB of 12 GB · 38 MB/s"), and
which program uploads ("from Premiere Pro"). When the program hasn't reported for a minute, the bar
turns yellow and says for how long, for example "No word from Premiere Pro for 3 min": the program
may be busy, closed or offline. [Share link](./sharing.md#share-links) guests see the progress, but
not the program.

<Screenshot name="exports-uploading" alt="An export in the list while a plugin uploads it, with its progress, size and speed" />

## Navigation

Inside a project, the header shows where you are: project › timeline › export. Each name links to
its page. The arrow in front of a name opens a list of the other projects, timelines or exports at
that level, so you can switch, for example, to another version of the same timeline.

The people icons next to the names of the project, the timeline and the export (**Access to this
project**, **Access to this timeline**, **Access to this export**) open the
[Access dialog](./sharing.md#give-access). Admins and owners also have one next to the
organization's name (**Members of this organization**), which opens the
[Members](./organization.md#members) page. On an export, the
share arrow at the right end of the header opens its [share links](./sharing.md#share-links), with
the number of active links.

On a phone, the header shows only the current name, with a back arrow to the level above.

## Upload from the browser

The plugins are the recommended way to upload, because they send the real timeline with its clips,
names and timecode. Without a plugin, editors, managers, admins and owners can upload a video file in the
browser. Reviewers and viewers can't.

- On a timeline's export list, click the upload button (**Upload a video**) next to **Your
  Exports**. PostPin first recommends the plugins. Click **I want to upload manually** to go on,
  or **Download plugins** to get one.
- Or drag a video file from your computer onto the page. "Drop your video to upload" covers the
  page; drop the file to open the upload dialog. This works on the export list, on the
  [review screen](./review.md) (the video becomes a new export of the same timeline, the open
  export stays as it is), and on the dashboard and a project's page. There, PostPin holds the video
  in a card at the bottom and highlights the projects, then the timelines, you may upload to. Click
  one to go on, or **Upload here** on a timeline. The **×** on the card discards the video. If you
  drop several files, PostPin takes the first video.

<Screenshot name="upload" alt="Uploading a video in the browser" />

1. Drop a video into the dialog or click to choose one. MP4, MOV, WebM and MXF with H.264, HEVC,
   ProRes, VP9 or MPEG-2 work. If the server limits the file size, the dialog says how large a file
   may be. For a large file, **Upload it with PostPin Desktop** (not on phones) opens
   [PostPin Desktop](../plugins/index.md#uploading-video-files) with this timeline chosen. It
   prepares the streaming versions on your computer, so the export can be reviewed sooner, and
   continues after a break. **Get it** opens the download.
2. PostPin reads the file in the browser and fills in the **Name**, the **Frame rate** and the
   **Start timecode** (from the timecode track of MOV and MP4 files). These values are marked
   _estimated_; check them and change them if they're wrong. Phone videos often have a variable
   frame rate, which the dialog points out. MXF files can't be read in the browser, so their frame
   rate and timecode are filled in after the upload.
3. **Cuts** sets where the timeline's cuts come from. The section is closed and shows the current
   setting, by default "Detect · Medium". Open it to change it:
   - **Detect cuts** splits the timeline into shots where the picture changes. Choose how
     **Sensitive**, **Medium** or **Insensitive** it is. You can change this later on the
     [review screen](./review.md#estimated-cuts).
   - **Import EDL** takes the timeline from your editing software, as a CMX3600 EDL or an FCPXML
     file (also a `.fcpxmld` bundle). Drop it on the field or click to choose one. The dialog shows
     what it found. Its clips become the cuts and tracks of the timeline, and its markers are added
     to the export, in one category per colour. If the file's frame rate differs from the video's,
     the dialog says so and the clips are placed by time. The **×** next to the file removes it.
     Without a file, the timeline is one clip over the whole video.
4. Click **Upload**.

The upload keeps running while you move around in PostPin. A progress card at the bottom right
links back to the export list, and the browser asks before you close the tab. If the upload is
interrupted, for example by a reload or a lost connection, the export offers **Resume**: choose the
same file again, and PostPin uploads only what's missing. **Cancel** gives up the upload.

If your [storage](./account.md#storage) or the organization's is full, the dialog says so before
the upload starts.
