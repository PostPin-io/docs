---
title: Reviewing an export
sidebar_position: 5
description: "Review a cut in PostPin: frame-accurate markers on the player and timeline, replies, categories, keyboard shortcuts and PDF, Excel or CSV exports."
---

# Reviewing an export

The review screen has the player and the timeline on the left and the markers on the right. Drag
the divider between them to resize the panes. PostPin remembers the layout in your browser.

<Screenshot name="review" alt="The review screen" />

Changes from other reviewers, and from your own other tabs, appear without a reload: new, moved and
deleted markers, replies and category changes.

Members, admins and owners can drop a video file on the review screen to upload it as a new export
of the same timeline. See [Upload from the browser](./projects.md#upload-from-the-browser).

## Player

The bar under the video has, from left to right:

- the current timecode. Click it and type a timecode to jump there. Click **TC** in front of it to
  show frame numbers instead, and **F** to switch back. The choice applies to every timecode in
  PostPin, also in the marker list, and your browser remembers it.
- the playback speed. Click it to step through 0.25×, 0.5×, 1×, 1.5×, 2× and 4×.
- **Add marker at playhead** (◇+), in the colour of the category new markers get
- **Jump to previous/next Marker**, and play/pause
- while processing runs, the [processing](#processing) indicator
- for [web uploads](#estimated-cuts), the scissors button for the estimated cuts. For uploads from
  a plugin, the document button to [import markers](#importing-an-edl-or-fcpxml).
- the timeline size. The button cycles through **Compact Timeline** (one lane for video and one
  for audio), **Hide Timeline** and **Show Timeline** (all tracks).
- the quality: **Auto** picks the streaming version that fits your connection and the size of the
  player, or choose one yourself: 1080p, 720p or 480p, and 2160p for uploads in 4K. An upload
  doesn't get versions larger than itself.
- mute, **Fullscreen** and **Show Shot Grid**

Pausing the video sets the speed back to 1×.

When a jump or a seek takes longer than 150 ms, or playback waits for data, the picture dims and a
loading animation shows until the new frame is there.

**Show Shot Grid** replaces the video with one thumbnail per shot, with the name of its clip and
its timecode. Click a shot to jump to it. The slider in the corner sets how many shots fit in a
row; with few of them, the tiles get large and sharp. **Search shots** shows only the shots whose
name matches.

Below the grid, a colour strip of the whole video frames the shots in view. Drag the frame to
scroll, click beside it to jump there, and drag its edges to show more or fewer shots per row.
The shots a search finds stand out in the strip. For timelines from a plugin or an imported EDL or FCPXML, the switch next to it chooses what
counts as a shot:

- **Every cut** (the default): a shot starts at every cut on any video track, also under an
  adjustment layer or a title that runs over the whole timeline. The shot is named after the clip
  the cut brings in.
- **Top clip**: one shot per clip on top. A cut under a clip that covers it doesn't start a new
  shot, so a timeline under an adjustment layer is one shot.

Uploads with [estimated cuts](#estimated-cuts) have one shot per cut, without the switch. Your
browser remembers the choice.

When the timeline is hidden, by you or in a share link without it, markers appear on the scrub
bar instead.

PostPin remembers the playhead position of each export in your browser. When you reload the page
or come back to an export, the player starts where you left it.

### Processing

Until a new upload can play, the video area shows "Processing video" with its progress and the
steps PostPin works through. After that, a small round indicator in the bar under the video shows
the remaining steps, and a red cross if a step failed. Click it to see the steps and the reason a
step failed. You can start reviewing before processing has finished.

## Timeline

Under the player, PostPin draws the timeline as it was in your editor when you uploaded it, with
the track names on the left. Clips have the clip colour from your editor. Clips without one are
blue (video) or green (audio). Click a clip to jump to its first frame. Hover over the ruler to see
a preview image, and drag on it to scrub. The **Zoom** slider zooms the timeline, and so does
scrolling with <kbd>⌘</kbd>/<kbd>Ctrl</kbd> held.

Markers appear on the ruler as diamonds in their category colour. Click one to jump to it and
select it in the marker list. Drag a marker to move it to another frame.

Above the marker list, a thin strip shows the colours of the whole video from start to end. Phones
don't show it, and [share link](./sharing.md#share-links) guests only see it if the link shows the
timeline.

### Ranges

A marker can cover a range of frames instead of a single one, for example a whole shot or a line
of dialogue. On the ruler, a range is a bar with a light tint across the tracks.

- Press <kbd>I</kbd> and <kbd>O</kbd> to set an in and an out point at the playhead, then
  <kbd>M</kbd> to create a range from in to out. <kbd>C</kbd> or <kbd>Shift</kbd> + <kbd>X</kbd>
  clears the points.
- Hold <kbd>⌥</kbd>/<kbd>Alt</kbd> and drag a marker on the ruler to pull out a range.
- Drag a range to move it, or drag its ends to change its start or end. With
  <kbd>⌥</kbd>/<kbd>Alt</kbd> held, dragging the diamond at a range's start or end on the ruler
  changes that end instead of moving the range.
- The ↔ button (**Make it a range**) in the marker's editor turns a marker into a one-second
  range, and back into a point marker.

The plugins sync ranges with their length, see [Syncing markers](../plugins/index.md#syncing-markers).

### Estimated cuts

A [web upload](./projects.md#upload-from-the-browser) without timeline data has no timeline from an
editor. PostPin estimates one from the picture: one video track, split into shots where the picture
changes. The scissors button under the video says so. Its window, **Estimate Cuts**, sets how
**Sensitive**, **Medium** or **Insensitive** the detection is, or **No cuts** for one clip over
the whole video. PostPin then rebuilds the shots and their images. Members, admins and owners can
change this once processing is done. If cut detection was off for the upload, only **No cuts** is
available.

If the upload came with an EDL or FCPXML, the timeline comes from that file instead. The button
then shows a document icon, and its window, **Import Timeline or Markers**, says how many clips and
tracks the timeline has. If it was the wrong file, members, admins and owners can go back to
estimated cuts there: pick a sensitivity under **Or detect the cuts from the video** and confirm
with **Replace**. Markers imported from the file stay.

### Importing an EDL or FCPXML

You can bring the timeline or the markers of an editing software into an export later, for example
from a colleague who works without a plugin. PostPin reads CMX3600 EDLs and FCPXML files (also
`.fcpxmld` bundles). The import is not available on phones or in share links.

- On a **web upload**, the window of the scissors or document button has a drop zone: **Drop an EDL
  or FCPXML here or click to choose one**. A file with video clips replaces the timeline, and its
  markers come along. Only members, admins and owners can replace the timeline; for everyone else,
  only the markers of the file are imported.
- On an **upload from a plugin**, the document button under the video (**Import markers from an EDL
  or FCPXML**) imports the markers of a file. The timeline from your editor stays as it is.

You can also drop a file on the button itself, which imports it right away. Everyone who can add
markers can import them.

<Screenshot name="marker-import" alt="Importing markers from an EDL or FCPXML" />

Imported markers keep their position, length, name and note. Their category follows their colour or
type in the file, for example "Resolve Blue", "Avid Red" or "Final Cut To-do"; PostPin creates
missing categories. Importing the same file again skips the markers that are already there. The
window then shows how many markers it added.

## Markers

Press <kbd>M</kbd> or click **Add marker at playhead** (◇+) to add a marker at the current frame.
With an in and an out point set, it becomes a [range](#ranges) and the in and out points are
cleared. It gets the category you used last and is selected in the editor below the marker list.

<Screenshot name="review-marker" alt="Editing a marker, with a box pointer on the picture" />

In the editor (**Edit Marker**) you set the **Title**, the **Description** and the category of the
selected marker. Changes save as you type. <kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>Enter</kbd> saves and
deselects the marker; outside the fields, <kbd>Esc</kbd> deselects it. The button next to the title field ("When
creating a new marker, you can immediately start typing the title") puts the cursor into the title
of every new marker, so you can type right after pressing <kbd>M</kbd>. Your browser remembers the
setting. The bin (**Delete marker**) deletes the marker right away. Markers you may not edit open
as **View Marker**, read-only. In a narrow marker panel, the category shrinks to its colour dot.
Without a selected marker, the editor says **No marker selected**.

To read markers without the editor, fold it away: click its title (**Fold the editor away (E)**)
or press <kbd>E</kbd>. It becomes a bar below the list with the selected marker's title and
category colour. Click the bar (**Open the editor (E)**) or press <kbd>E</kbd> again to open it.
Your browser remembers whether it's folded. While it is, a new marker only opens it when the
button for typing the title right away is on.

### Pointers

A pointer is an arrow or a box on the picture that shows what a marker is about, for example the
shot's background or a logo in the corner. A marker has up to 20 pointers.

1. Open the marker and pause the video on a frame of the marker.
2. Click the pointer button in the editor (**Add a pointer on the picture (P)**) or press
   <kbd>P</kbd>. A hint over the video says what to do.
3. Click on the picture to place an arrow there, or drag to draw a box. Hold <kbd>Shift</kbd> to
   draw several in a row. <kbd>Esc</kbd> stops drawing.

PostPin shows the pointers of the selected markers while the playhead is on the marker's frame, or
inside its range. Drag a pointer to move it, and the corners of a box to resize it. Click a pointer
to select it; <kbd>Delete</kbd> or <kbd>Backspace</kbd> deletes it.

The number next to the pointer button opens the list of the marker's pointers, numbered as "Arrow 1",
"Box 1" and so on. Click one to show it on the picture, pick one of six colours, or delete it with
the bin. Who may edit a marker may edit its pointers; everyone else only sees them. Pointers stay
in PostPin; the plugins don't sync them.

### The marker list

Each card in the list shows a circle to [close](#closing-markers) the marker, its title, the number
of replies and its category, with a bar in the category colour on the left. While the video plays,
the card of the range under the playhead, or of the last marker the playhead passed, is outlined in
red, and the list scrolls along to it. When you scroll the list yourself, it stops following for a
few seconds.

- Click a card to select it and show it in the editor. The playhead stays where it is, so you can
  look through the markers while you watch. <kbd>⌥</kbd>/<kbd>Alt</kbd> + click jumps to the marker.
- The target button on the card (**Jump to the marker**) jumps to it.
- Click the selected card once more, or press <kbd>Enter</kbd>, to open it. It stays open until you
  click it again. An open card shows who closed it, if it's closed, the description, the replies
  under **Responses** with their number (click to fold them in or out), the author, the date,
  **Reply** and the timecode. Markers of [share link](./sharing.md#share-links) guests show the
  guest's name as the author.
- To move a marker, click its timecode in the open card and type a new one. <kbd>Enter</kbd>
  saves it, <kbd>Esc</kbd> cancels. Only the people who may edit the marker can change it.
- A range shows one end at a time. Click the half diamond in front of the timecode to switch
  between its start and its end. Changing the end changes the range's length.

When you select a marker on the timeline, the list scrolls to its card. <kbd>Space</kbd> still
plays and pauses while a card has the focus.

The header of the list has a **Search** field. It finds markers by title, description, replies,
author or guest name, and creation date. The arrow button next to it flips the sort order. When a
search or a category filter is active, a button next to it clears all filters. The **⋯** menu has:

- **Filter for Category** shows only markers of the chosen categories.
- **Sort by** sorts by **Timecode** (the default), **Updated at**, **Created at** or **User**.
- **Expand All / Collapse All** opens or closes every card.
- **Export…** saves the markers as a file, see [Exporting markers](#exporting-markers).

### Closing markers

When a marker is taken care of, close it with the circle in front of its title (**Close marker
(done)**). Closed markers leave the list, and a message says so: "Marker closed · show them with
the archive button". The archive button next to the search shows how many markers are closed.
Click it (**Show closed markers**) to show them in the list and on the timeline, faded, with a green
tint and their title struck through. Click it again to hide them. Your browser remembers the
choice. When all markers are closed, the list says so and has a **Show closed markers** button.

The circle of a closed marker is ticked. Its tooltip, and the open card, say who closed it ("Closed
by …"). Click the circle to reopen the marker. <kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>Z</kbd> undoes
closing and reopening like any other marker change.

A reply opens a closed marker again, unless it comes from the person who closed it, for example to
note "fixed in v3", or from someone who may not reopen it.

Members, admins and owners can close and reopen any marker, reviewers only their own.
[Share link](./sharing.md#share-links) guests close and reopen their own markers, and see "Closed by
the team" when someone of the team closed one. On a phone, **Close** and **Reopen** are at the top
of an opened marker.

The plugins sync closed markers with a `#Done` tag, see
[Syncing markers](../plugins/index.md#syncing-markers).

### Exporting markers

**Export…** in the **⋯** menu of the marker list opens **Export markers**:

- **Format**: **PDF**, **Excel** or **CSV**. Each marker is a row with timecode in, out and
  duration (for ranges), category, title, description and author. Excel and CSV add a **Status**
  column, "Open" or "Closed"; in a PDF, the title of a closed marker starts with "[Closed]".
- **Thumbnails**: **Frame with its pointers** adds a picture of each marker's frame, with its
  [pointers](#pointers) drawn on it, in **Small**, **Medium** or **Large**. CSV has no pictures.
  For a PDF, the size sets how many markers fit on a page.
- **Markers**: **All, by timecode**, **As in the panel** (with its search, filters and sorting),
  or **Only selected** when markers are selected.

**Export** grabs the frames from the video in your browser and downloads the file. Your browser
remembers the choices for the next export.

### Selecting, copying and deleting markers

| Action                              | Keys                                                      |
| ----------------------------------- | --------------------------------------------------------- |
| Select a marker                     | Click                                                     |
| Select a range                      | <kbd>Shift</kbd> + click                                  |
| Add or remove one from the selection | <kbd>⌘</kbd>/<kbd>Ctrl</kbd> + click                      |
| Select all / clear selection        | <kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>A</kbd> / <kbd>Esc</kbd> |
| Delete selected markers             | <kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>Backspace</kbd> or <kbd>Delete</kbd> |
| Copy, cut, paste                    | <kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>C</kbd> / <kbd>X</kbd> / <kbd>V</kbd> |
| Undo a marker change                | <kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>Z</kbd>                |
| Redo a marker change                | <kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Z</kbd>, or <kbd>Ctrl</kbd> + <kbd>Y</kbd> on Windows and Linux |

<kbd>⌘</kbd> on a Mac, <kbd>Ctrl</kbd> on Windows and Linux.

Pasted markers land at the current frame, keeping their distance to each other. Copy and paste also
works between exports and browser windows, for example to carry open notes over to the next
version: PostPin keeps what you copied, not your browser. Cut markers are shown faded until you
paste them; <kbd>Esc</kbd> cancels the cut.

With two or more markers selected, the editor changes them together, for example
**3 markers selected** (team only, not on share links):

- **Category** puts them all into one category. The button next to it creates a new one.
- **Move** shifts them all: the arrows by a frame or a second, or type a number of frames (`-12`)
  or a timecode (`+00:00:01:00`) and press <kbd>Enter</kbd>.
- The arrows button opens the selected markers in the list (**Expand the 3 markers**), or closes
  them if some are open.
- The tick button closes them as done (**Close 3 markers (done)**). When all of them are closed, it
  reopens them (**Reopen 3 markers**).
- The bin deletes them, **✕** (**Deselect (Esc)**) clears the selection.

Like the editor, this pane folds away with its title or <kbd>E</kbd>.

Markers you may not change stay as they are; the pane says how many. It also says how many of the
selected markers the list's filters hide.

### Undo and redo

<kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>Z</kbd> undoes your last change to markers: adding, editing,
moving, deleting, pasting, and changes to several markers at once. A message at the bottom says
what was undone, with a link when it happened on another export. Redo brings it back.

PostPin keeps your last 100 changes for 30 days, across exports and browser windows. Each person
undoes only their own changes. If someone else changed the same markers since, PostPin asks before
undoing yours.

## Replies

Click **Reply** in an open marker card to open its thread below the list. Type your reply and send
it with the button or <kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>Enter</kbd>. The arrow button (**Back to
editor**) goes back to the editor. The open marker card lists the replies under **Responses** with
their number. Click **Responses** to fold them in or out.

<Screenshot name="review-responses" alt="The replies of a marker" />

Replies can't be edited or deleted. They stay in PostPin and are not pulled into your editor.

## Categories

Every marker has a category. Categories belong to the project and give markers their colour, in
PostPin and in your editor.

A new project starts with the categories of the PostPin preset: "Important", "QC", "VFX", "Edit",
"Color", "Sound", "Music", "Graphics", "Subtitles" and "Client Feedback". If a project has no
categories at all, PostPin creates a "General" category with the first marker.

The markers of [share link](./sharing.md#share-links) guests go into a "Guest" category, and those
of a [screening](./screening.md) into a category of their own. These are normal categories: you can
use them for your own markers, rename them, change their colour and delete them.

To manage categories, open a marker and click **New category** next to the category selector. The
**Categories** dialog opens.

<Screenshot name="categories" alt="The categories of a project" />

- **Search categories** filters the list.
- No category can be called "Done", in any case: in the plugins, a `#Done` tag closes a marker.
- Type a name under **New category name** and click **Add** to add a category.
- Click the colour swatch to change the colour, the pencil to rename a category and the bin to
  delete it. If markers still use the category, PostPin asks which category to move them to:
  choose one under **Merge markers into** and click **Merge & delete**.
- **Delete unused** deletes all categories without markers in this project, after showing which
  ones.
- **Presets** opens the [category presets](#category-presets).

Everyone in the team can add categories. Reviewers can edit and delete the categories they added;
members, admins and owners can edit and delete all of them, and add categories from a
[preset](#category-presets). Reviewers don't see **Presets**.

### Category presets

A preset is a set of categories you can add to a project in one go. **Presets** in the
**Categories** dialog lists them. Pick one to see its categories, then click **Add _n_ categories**.
Categories the project already has are marked "in project" and are skipped.

<Screenshot name="category-presets" alt="The category presets" />

PostPin has these built-in presets:

| Preset                  | Categories                                                                              |
| ----------------------- | --------------------------------------------------------------------------------------- |
| **PostPin**             | Common review categories, from "Important" to "Client Feedback". New projects start with these. |
| **DaVinci Resolve**     | One category per Resolve marker colour, like "Resolve Blue", as the Resolve plugin syncs them. |
| **Premiere Pro**        | One category per Premiere marker colour, like "Premiere Pro Green".                     |
| **Avid Media Composer** | One category per Avid locator colour, like "Avid Red", as imported EDLs use them.       |
| **Final Cut Pro**       | One category per Final Cut marker type, like "Final Cut To-do", as imported FCPXMLs use them. |

Under **Your organization**, the dialog lists the presets saved in your organization. To save the
categories of a project as a preset, click **New preset**, select the categories and click
**Save**, then enter a **Preset name** and click **Save preset**. The preset is available in every
project of the organization.

Members, admins and owners can save presets. Members can delete the presets they saved, admins and
owners any of them: select the preset and click the bin twice. Built-in presets can't be changed
or deleted.

## Keyboard shortcuts

These work anywhere on the review screen, except while you type in a field. <kbd>?</kbd>, or
**Keyboard shortcuts** in the account menu, shows the list in PostPin. Where the table says
<kbd>⌘</kbd>, use <kbd>Ctrl</kbd> on Windows and Linux.

| Key                                                 | Action                                     |
| --------------------------------------------------- | ------------------------------------------ |
| <kbd>Space</kbd>                                    | Play / pause                               |
| <kbd>+</kbd> / <kbd>-</kbd>                         | Faster / slower                            |
| <kbd>F</kbd>                                        | Fullscreen                                 |
| <kbd>←</kbd> / <kbd>→</kbd>                         | Previous / next marker                     |
| <kbd>↑</kbd> / <kbd>↓</kbd>                         | Previous / next cut                        |
| <kbd>⌘</kbd> + <kbd>←</kbd> / <kbd>→</kbd>          | One frame back / forward                   |
| <kbd>⌘</kbd> + <kbd>Shift</kbd> + <kbd>←</kbd> / <kbd>→</kbd> | One second back / forward        |
| <kbd>Home</kbd> / <kbd>End</kbd>                    | Start / end                                |
| <kbd>M</kbd>                                        | New marker at the current frame            |
| <kbd>I</kbd> / <kbd>O</kbd>                         | Set in / out point for the next marker     |
| <kbd>C</kbd> or <kbd>Shift</kbd> + <kbd>X</kbd>     | Clear in and out point                     |
| <kbd>P</kbd>                                        | Draw a [pointer](#pointers) for the open marker |
| <kbd>E</kbd>                                        | Show or fold away the marker editor        |
| <kbd>⌘</kbd> + scroll                               | Zoom the timeline                          |
| <kbd>?</kbd>                                        | Show the list of shortcuts                 |

For selecting, copying, deleting, undoing and redoing marker changes, see
[Selecting, copying and deleting markers](#selecting-copying-and-deleting-markers) and
[Undo and redo](#undo-and-redo).

## On a phone

On a phone, and in browser windows narrower than 1024 pixels, the review screen shows the video on
top and the markers below it. There is no timeline and no shot grid; markers sit on the scrub bar
instead, and a tap close to one jumps to it.

<Screenshot name="review-phone" alt="The review screen on a phone: the video on top, the marker list below it" />
<Screenshot name="review-phone-marker" alt="A marker opened full screen on a phone, with its edit pane" />

- The clock button opens **Jump to time**, where you enter a timecode or frame number.
- Tap a marker to jump to it. The circle in front of it closes it. The pencil opens it full screen with its edit pane, its replies and
  **Change position**, which moves it to a typed timecode or to the playhead. Swipe left or right
  to go to the next or previous marker, and swipe down to close it.
- Turn the phone sideways to fill the screen with the video. On an iPhone, **Fullscreen** opens
  the system player, which doesn't show markers.
