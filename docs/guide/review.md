---
title: Reviewing an export
sidebar_position: 5
description: "Review a cut in PostPin: frame-accurate markers, replies, vertical video with Reels and TikTok safe zones, subtitles, and PDF, Excel, EDL or SRT exports."
---

# Reviewing an export

The review screen has the player and the timeline on the left and the markers on the right. Drag
the divider between them to resize the panes. PostPin remembers the layout in your browser.
[Vertical video](#vertical-video) gets a layout of its own, with the video on the left.

<Screenshot name="review" alt="The review screen" />

Changes from other reviewers, and from your own other tabs, appear without a reload: new, moved and
deleted markers, replies and category changes.

With [Viewer](./sharing.md#on-a-project-timeline-or-export) access you only watch: there is no
marker editor, a selected marker opens in the list, and the keys that add or edit markers and
pasting do nothing.

Editors and up can drop a video file on the review screen to upload it as a new export
of the same timeline. See [Upload from the browser](./projects.md#upload-from-the-browser).

A link to the review screen with `?marker=<id>` at the end, as the plugins open it, selects that
marker and pauses the video on it.

## Player

The bar under the video has, from left to right:

- the current timecode. Click it and type a timecode to jump there. Click **TC** in front of it to
  show frame numbers instead, and **F** to switch back. The choice applies to every timecode in
  PostPin, also in the marker list, and your browser remembers it.
- the playback speed. Click it to step through 0.25×, 0.5×, 1×, 1.5×, 2× and 4×.
- **Add marker at playhead** (◇+), in the colour of the category new markers get
- **Jump to previous/next Marker**, and play/pause
- while processing runs, the [processing](#processing) indicator
- **Mute** / **Unmute** (not on phones)
- the gear (**Playback settings**), see below
- the **⋯** (**Cuts and import**): the [cut detection](#estimated-cuts) and the imports of a
  [timeline, markers](#importing-an-edl-or-fcpxml) or [subtitles](#subtitles). Not in share links.
- **Fullscreen**
- the timeline size. The button cycles through **Compact Timeline** (one lane for video and one
  for audio), **Hide Timeline** and **Show Timeline** (all tracks).
- **Show Shot Grid**, or <kbd>G</kbd>

**Playback settings** only change what you see and hear, in your browser. A setting that doesn't
apply right now stays in the popover, greyed out with the reason. While the quality, the subtitles
or the safe zone isn't on its default, the gear is tinted.

- **Volume**: a slider, and the speaker button to mute. On phones, use the phone's buttons. During
  a [screening](./screening.md), only mute reaches the screening window.
- **Quality**: **Auto** picks the streaming version that fits your connection and the size of the
  player, or choose one yourself: 1080p, 720p or 480p, and 2160p for uploads in 4K. An upload
  doesn't get versions larger than itself. The versions are named by the short side, so a vertical
  1080×1920 video plays in 1080p.
- **Subtitles**: **Off**, or **On** to show the export's [subtitles](#subtitles) over the video.
  With several subtitle tracks, pick one by its name.
- **Safe zone**: **Off**, **Reels** or **TikTok** draws the app's interface over a
  [vertical video](#safe-zones). Only for vertical video.

Your browser remembers the volume, the quality, the safe zone and whether subtitles are on.

Pausing the video sets the speed back to 1×.

Hover over the scrub bar above these buttons to see the frame a click there lands on, with its
timecode. This works in fullscreen and in share links without a timeline, too. On a phone, the
frame shows above your finger while you drag along the bar.

When a jump or a seek takes longer than 150 ms, the player shows a soft preview of the frame it goes
to, with a small loading animation, until the frame itself is there. Paused, a seek lands exactly
on the frame it goes to.

**Show Shot Grid** (or <kbd>G</kbd>) replaces the video with one thumbnail per shot, with the name
of its clip and its timecode. Click a shot to jump to it. The slider in the corner sets how many shots fit in a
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
step failed. You can start reviewing before processing has finished. Uploads from
[PostPin Desktop](../plugins/index.md#postpin-desktop) can be reviewed on the streaming versions
while the original is still uploading.

An export whose upload hasn't finished has no timeline yet. Opened, it shows the upload status
instead, the same as its thumbnail in the [export list](./projects.md#exports): the progress of an
upload from a plugin or PostPin Desktop, **Resume** for an interrupted upload from your browser, or
"Upload incomplete".

## Vertical video

PostPin reviews vertical video, for example for Reels, TikTok or Shorts, upright. Phone videos are
turned by the rotation the phone saved with them. The thumbnails on the export list, the preview
images on the ruler and the shots in the shot grid are in portrait, too.

On a computer, exports with a portrait picture (narrower than 9:10, so 9:16 and 4:5 but not
square) open in a layout of their own: the video takes the full height on the left, and the markers and the timeline
share the column beside it. The bar under the video sits on top of the timeline there. With enough
room, the marker list and the editor stand side by side, and the editor folds away to the right.

The layout button in the header switches between video on the left and video on top, and so does
<kbd>L</kbd>. Its tooltip says which layout is on, for example "Video on the left. Switch to video on
top (L)". Landscape video can use the layout with the video on the left as well. Your browser
remembers the choice separately for vertical and landscape video. [Share link](./sharing.md#share-links) guests can switch too, for their visit. The
button isn't there on phones or while you run a [screening](./screening.md).

On a phone held upright, vertical video fills the screen, see [On a phone](#on-a-phone).

### Safe zones

To check what the apps' buttons and captions cover, the player draws Instagram's or TikTok's
interface over a vertical video: choose **Reels** or **TikTok** under **Safe zone** in the
[playback settings](#player), or press <kbd>S</kbd> to step through **Off**, **Reels** and
**TikTok**. The picture then sits in a 9:16 phone screen as the app would show it, with the app's
header, action buttons, caption and tab bar, and the safe zone outlined. Keep text and faces inside
it. Your browser remembers the choice for the next vertical video. Landscape video has no safe
zones.

## Timeline

Under the player, PostPin draws the timeline as it was in your editor when you uploaded it, with
the track names on the left. Clips have the clip colour from your editor. Clips without one are
blue (video) or green (audio). Click a clip to jump to its first frame, and drag on the ruler to
scrub. The **Zoom** slider zooms the timeline, and so does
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
- The ↔ button (**Make it a range**) in the marker's editor asks for the **Length of the range** in
  seconds, for example `2` or `1.5` (`1,5` works too). **Make range** or <kbd>Enter</kbd> turns the
  marker into a range of that length, or shorter where the timeline ends. Your browser remembers
  the length for the next range. On a range, the same button (**Make it a point marker**) turns it
  back into a point marker.

The plugins sync ranges with their length, see [Syncing markers](../plugins/index.md#syncing-markers).

### Estimated cuts

A [web upload](./projects.md#upload-from-the-browser) without timeline data has no timeline from an
editor. PostPin estimates one from the picture: one video track, split into shots where the picture
changes. The **⋯** under the video (**Cuts and import**) shows it under **Cut detection**: how many
video clips on how many tracks, and how **Sensitive**, **Medium** or **Insensitive** the detection
is, or **No cuts** for one clip over the whole video. Pick another one, and PostPin rebuilds the
shots and their images. Editors and up can change this once processing is done. If cut
detection was off for the upload, only **No cuts** is available ("Cut detection was off.").

If the upload came with an EDL or FCPXML, the timeline comes from that file instead, and the section
is called **Timeline from the EDL** (or FCPXML). If it was the wrong file, editors and up
can go back to estimated cuts there: pick a sensitivity under "Or detect the cuts from the video"
and confirm with **Replace**. Markers imported from the file stay. If PostPin couldn't use the file
that came with the upload, a dot on the **⋯** says so, and the menu gives the reason.

For uploads from a plugin, the timeline comes from your editor, and the cut detection is greyed out
("The plugin brings the timeline").

### Importing an EDL or FCPXML

You can bring the timeline or the markers of an editing software into an export later, for example
from a colleague who works without a plugin. PostPin reads CMX3600 EDLs and FCPXML files (also
`.fcpxmld` bundles). **Import from a file** in the **⋯** menu has:

- **Timeline**: the clips of the file become the timeline of a web upload, exact cuts instead of
  estimated ones, and its markers come along. Editors and up, once the video is
  processed. Uploads from a plugin keep the timeline from your editor.
- **Markers**: only the markers of the file are added to the export, on any upload. Everyone who
  can add markers can import them.
- **Subtitles**: see [Subtitles](#subtitles).

Each opens a window with a drop zone: **Drop an EDL or FCPXML here or click to choose one**. You can
also drop a file on the **⋯** itself, which imports it right away: a file with video clips as the
timeline, where you may replace it, otherwise its markers. An entry you can't use right now is
greyed out with the reason, for example "Needs the upload right" or "Once the video is processed".
The import is not available on phones or in share links.

<Screenshot name="marker-import" alt="The ⋯ menu with cut detection and the import of a timeline, markers or subtitles" />

Imported markers keep their position, length, name and note. Their category follows their colour or
type in the file, for example "Resolve Blue", "Avid Red" or "Final Cut To-do"; PostPin creates
missing categories. Importing the same file again skips the markers that are already there. The
window then shows how many markers it added.

### Subtitles

**Subtitles** under **Import from a file** in the **⋯** menu reads an SRT or WebVTT file, from web
uploads and plugin uploads alike. Drop it on **Drop an SRT or WebVTT here or click to choose one**
(or on the **⋯**). The window shows the file with the number of subtitles and the timecodes of the
first and the last one before anything is imported. **Choose another** picks a different file.
**Import as** decides what the subtitles become:

- **Subtitles**: a subtitle track of the export, shown over the bottom of the picture. Switch them
  on under **Subtitles** in the [playback settings](#player). Everyone who watches the export sees
  them, [share link](./sharing.md#share-links) guests too. In the full timeline, each track gets a
  lane of its own above the video tracks; click a subtitle there to jump to it. Subtitles past the
  end of the video are left out. Editors and up add subtitle tracks, once the video is
  processed. The window lists the tracks under **Subtitles on this export**; the bin (**Remove these
  subtitles**) takes one off the export for everyone.
- **Markers**: every subtitle becomes a marker. **Markers as** **Points** sets a marker at the
  start of each subtitle, **Ranges** one from its in to its out. A subtitle that starts with a
  category in brackets, like "[Color] Warmer", goes into that category, as the
  [marker export](#exporting-markers) writes it; the others go into a "Subtitles" category. A
  subtitle without a category becomes the title of its marker; a long one is cut short, with the
  whole text in the description. Everyone who can add markers can import them, and importing the
  same file again adds nothing twice.

**Add _n_ subtitles** or **Add _n_ markers** imports them. Subtitles timed from 00:00:00 land at the
start of the timeline, also when it starts at 01:00:00:00. Files in Windows-1252 keep their umlauts.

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
as **View Marker**, with the title and the description as text. In a narrow marker panel, the category shrinks to its colour dot.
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

The marker list is a table, one row per marker. Every row starts with an arrow to open it and a
circle to [close](#closing-markers) the marker, then the title and the columns you picked. A stroke
on the left has the category's colour, every other row is a shade lighter, and the selected one
lighter still. A marker without a title shows the first line of its description, or "Untitled".
The target button at the end of the row (**Jump to the marker**) jumps to it.

- Click a row to select it and show it in the editor. The playhead stays where it is, so you can
  look through the markers while you watch. <kbd>⌥</kbd>/<kbd>Alt</kbd> + click jumps to the marker.
- The arrow at the row's left edge (**Open** / **Close**) opens and closes a marker with one click,
  whether it's selected or not. It shows when you hover over a row, and on the selected and the
  open ones. Clicking the selected row once more, or pressing <kbd>Enter</kbd>, opens it too. A
  double-click opens a marker that isn't selected yet. It stays open until you close it again.
- An open marker shows the whole title, with the author and the date below it, and on the right the
  number of replies and the category when no column shows them. When the marker was edited shows in
  the date's tooltip. Below that come who closed it, if it's closed, the description and the replies
  under **Responses** with their number (click to fold them in or out). At the bottom are the
  timecode on the left and **Share** and **Reply** on the right. Markers of
  [share link](./sharing.md#share-links) guests show the guest's name as the author.
- To move a marker, click its timecode in the open marker and type a new one. <kbd>Enter</kbd>
  saves it, <kbd>Esc</kbd> cancels. Only the people who may edit the marker can change it.
- A range shows one end at a time. Click the half diamond in front of the timecode to switch
  between its start and its end. Changing the end changes the range's length.

When you select a marker on the timeline, the list scrolls to its row. <kbd>Space</kbd> still
plays and pauses while a row has the focus.

#### Columns and row size

The button at the end of the headings (**Columns and row size**), or a right-click on the headings,
opens a menu:

<Screenshot name="review-marker-list" alt="The menu for the marker list's row size, columns and sort order" />

- **Row size**: four buttons, from **Small rows** for many markers at once over **Medium rows** to
  **Large rows** with a line of the description under the title and **Extra large rows** with two.
  The team starts at medium, [share link](./sharing.md#share-links) guests at large.
- **Columns**: the title is always there. Tick the others you want:

  | Column        | Shows                                                       |
  | ------------- | ----------------------------------------------------------- |
  | **Timecode**  | where the marker starts, in front of the title              |
  | **Duration**  | the length of a range, "–" for a point marker               |
  | **Shared**    | a globe on markers [shared with guests](#sharing-markers-with-guests). Not for guests. |
  | **Author**    | who wrote it, as initials in their colour; the name is in the tooltip |
  | **Responses** | the number of replies                                       |
  | **Category**  | the category's name                                         |
  | **Created**   | the day it was made; the tooltip has the time               |
  | **Updated**   | the day it was last changed                                 |
  | **Closed**    | the day it was closed, "–" while it's open; the tooltip says by whom |

  Shared, Author, Responses and Category are on at first. Their headings are icons; hover over one
  for its name.
- **Sort by**, see below.
- **Reset columns** goes back to the first choice.

Your browser remembers the columns and the row size, for every export. Columns that don't fit a
narrow list drop out from the right and come back when the list is wider. The menu marks them
"doesn't fit", and the button shows how many.

#### Sorting

Click a heading to sort by it, and again to sort the other way round. A chevron marks the column the
list is sorted by. You can sort by **Timecode** (the default), **Title**, **Category**,
**Responses**, **Author**, **Created**, **Updated** and **Closed**, also under **Sort by** in the
column menu, for a column that isn't shown. Markers that are alike, for example in the same
category, stay in timeline order. Markers without a value, an untitled one by title or an open one
by **Closed**, come last either way round.

#### The playhead in the list

While the list is sorted by timecode, a thin red line between the rows shows where the playhead is.
The timecode of the marker it's on, the range it's in or the last marker it passed, turns red.
Without the Timecode column, or sorted by something else, a small red flag at the left edge marks
that row instead. While the video plays, the list scrolls along. When you scroll it yourself, it
stops following for a few seconds.

#### Search and filters

The header of the list has a **Search** field. It finds markers by title, description, replies,
author or guest name, and creation date, also names with umlauts.

Below the header, **Filter** opens the filters:

- **Shared with guests** shows only the markers [shared with guests](#sharing-markers-with-guests).
  It's there once a marker of the export is shared.
- Under the categories, pick the ones to show, or **All**. **Search categories** narrows the list.
  PostPin remembers the categories you filter for in each project.

Each active filter shows as a chip next to the button; its **×** removes it. The funnel at the end
of the bar (**Clear all filters**) clears them all, the search included. The category and shared
filters also apply to the markers on the timeline and the scrub bar.

The **⋯** menu has:

- **Expand All / Collapse All** opens or closes every marker.
- **Export…** saves the markers as a file, see [Exporting markers](#exporting-markers).

### Closing markers

When a marker is taken care of, close it with the circle in front of its title (**Close marker
(done)**). Closed markers leave the list, and a message says so: "Marker closed · show them with
the archive button". The archive button next to the search shows how many markers are closed.
Click it (**Show closed markers**) to show them in the list and on the timeline, faded and with their
title struck through. Click it again to hide them. Your browser remembers the
choice. When all markers are closed, the list says so and has a **Show closed markers** button.

The circle of a closed marker is ticked. Its tooltip, and the open marker, say who closed it ("Closed
by …"). Click the circle to reopen the marker. <kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>Z</kbd> undoes
closing and reopening like any other marker change.

A reply opens a closed marker again, unless it comes from the person who closed it, for example to
note "fixed in v3", or from someone who may not reopen it.

Editors and up can close and reopen any marker, reviewers only their own.
[Share link](./sharing.md#share-links) guests close and reopen their own markers, and see "Closed by
the team" when someone of the team closed one. On a phone, the same circle stands in front of the
marker in the list and of its title when you open it.

Closed markers stay in PostPin only: a plugin sync takes them out of your editor, and a `#Done`
tag in your editor closes a marker in PostPin. See [Done markers](../plugins/index.md#done-markers).

### Sharing markers with guests

Guests of a [share link](./sharing.md#share-links) see their own markers. To show them one of the
team's markers too, for example to ask a client about a shot, click **Share** next to **Reply** in
the open marker. It then says **Shared**, and a click on it stops sharing. The **Shared** column of the
[marker list](#columns-and-row-size) shows a globe on shared markers. To share several markers at once, select them and use the globe in the
[batch pane](#selecting-copying-and-deleting-markers).

The guests of all share links of the export then see the marker, marked "Team", and can reply to
it. **Shared with guests** under **Filter** shows only the shared markers. A
[screening](./screening.md) shows no shared markers.

Sharing a marker and replying to guests need Editor access or higher, like creating share links.

### Exporting markers

**Export…** in the **⋯** menu of the marker list opens **Export markers**:

- **Format**, in two groups:
  - **List**, to read and pass around: **PDF**, **Excel** or **CSV**. Each marker is a row with
    timecode in, out and duration (for ranges), category, title, description and author. Excel and
    CSV add a **Status** column, "Open" or "Closed"; in a PDF, the title of a closed marker starts
    with "[Closed]".
  - **For the NLE**: **EDL**, **SRT** or **WebVTT**, see below.
- **Thumbnails**: **Frame with its pointers** adds a picture of each marker's frame, with its
  [pointers](#pointers) drawn on it, in **Small**, **Medium** or **Large**. Only PDF and Excel have
  pictures. For a PDF, the size sets how many markers fit on a page.
- **Markers**: **All, by timecode**, **As in the panel** (with its search, filters and sorting),
  or **Only selected** when markers are selected. EDL and subtitles are always in timecode order,
  so only the panel's search and filters count for them.

**Export _n_ markers** grabs the frames from the video in your browser and downloads the file. Your
browser remembers the choices for the next export.

**EDL** writes the markers as timeline markers for DaVinci Resolve, without a plugin: in Resolve's
Media Pool, right-click the timeline → **Timelines** → **Import** → **Timeline Markers from EDL**.
The markers land in that timeline at their timecode. Each one takes the Resolve marker colour
closest to its category, the same one the [Resolve plugin](../plugins/resolve.md) picks, and its
name carries the category, title and description, as such an EDL has no notes. Markers past 24
hours of timecode are left out.

**SRT** and **WebVTT** write the markers as subtitles, for a player or an editor that shows them
over the picture. Every marker becomes a subtitle with "[Category] Title" over its description,
timed from 00:00:00 of the video, whatever timecode the timeline starts at: a point marker for a
second, a range from its in to its out. Overlapping markers stay overlapping. Markers outside the
video are left out, and the dialog says how many. The button then says **Export _n_ subtitles**.
[Imported as markers](#subtitles) again, the file brings the markers back on the same frames, in
the same categories, with the same titles and descriptions.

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

When the markers don't all fit, PostPin asks before it pastes. Each answer is a card with a small
sketch of what happens to the markers; **Cancel** pastes nothing.

- **Different frame rates**: the markers come from a video at another frame rate. **Same moments**
  puts them at the same moments in the video as before. **Same frame numbers** keeps their
  distances in frames, so they end up further apart or closer together, and ranges get longer or
  shorter.
- **The markers don't fit** or **Some markers don't fit**: markers would land after the end of the
  video. **Put them at the end** puts them on the last frame; ranges keep their length and end
  there. **Leave them out** (**Don't paste** when it's all of them) skips them.
- **A range runs past the end** or **Some ranges run past the end**: ranges start in the video but
  end after it. **Cut them off at the end** keeps their start and ends them on the last frame.
  **Leave them out** skips them.

Markers you cut and left out stay where they were, still cut, so you can paste them somewhere else.

With two or more markers selected, the editor changes them together, for example
**3 markers selected** (team only, not on share links):

- **Category** puts them all into one category. The button next to it creates a new one.
- **Move** shifts them all: the arrows by a frame or a second, or type a number of frames (`-12`)
  or a timecode (`+00:00:01:00`) and press <kbd>Enter</kbd>.
- The arrows button opens the selected markers in the list (**Expand the 3 markers**), or closes
  them if some are open.
- The globe shares them with the guests of the share links (**Share 3 markers with guests**), or
  stops sharing them when all are shared. Only for editors and up.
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

Click **Reply** in an open marker to open its thread below the list. Type your reply and send
it with the button or <kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>Enter</kbd>. The reply field grows with the
pane. The arrow button (**Back to editor**) goes back to the editor. The open marker lists the
replies under **Responses** with their number. Click **Responses** to fold them in or out.

<Screenshot name="review-responses" alt="The replies of a marker" />

On a marker that guests see, a [shared](#sharing-markers-with-guests) one or one a guest left, two
tabs above the field say who reads the reply:

- **Reply to guests** (or **Reply to** the guest's name, on a guest's marker that isn't shared): the
  guests see the reply.
- **Internal**: only the team sees it. The field turns yellow and asks for an internal note.

In the thread, internal notes are yellow, with a lock and "Internal" after the date. Reviewers
can't reply to guests, so their replies on these markers are always internal notes ("Internal note:
only the team sees it"). On markers guests don't see, every reply stays in the team and there are
no tabs. Replies written before a marker was shared stay internal.

The bin next to a reply you wrote (**Delete response**) deletes it, after asking. There is no undo,
and guests may have read a reply that went to them already. Replies can't be edited. They stay in
PostPin and are not pulled into your editor.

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
editors and up can edit and delete all of them, and add categories from a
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

Editors and up can save presets. Editors and managers can delete the presets they saved, admins and
owners any of them: select the preset and click the bin twice. Built-in presets can't be changed
or deleted.

## Keyboard shortcuts

These work anywhere on the review screen, except while you type in a field. <kbd>?</kbd>, or
**Keyboard shortcuts** in the account menu, shows the list in PostPin. It leaves out the shortcuts
that do nothing for you, for example the marker shortcuts on a share link without markers. Where
the table says <kbd>⌘</kbd>, use <kbd>Ctrl</kbd> on Windows and Linux.

| Key                                                 | Action                                     |
| --------------------------------------------------- | ------------------------------------------ |
| <kbd>Space</kbd>                                    | Play / pause                               |
| <kbd>+</kbd> / <kbd>-</kbd>                         | Faster / slower                            |
| <kbd>F</kbd>                                        | Fullscreen                                 |
| <kbd>L</kbd>                                        | Video on top / on the left ([layout](#vertical-video)) |
| <kbd>S</kbd>                                        | [Safe zones](#safe-zones) for Reels / TikTok (vertical video) |
| <kbd>G</kbd>                                        | Shot grid / video                          |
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
<Screenshot name="review-phone-marker" alt="A marker opened full screen on a phone, to be read, with its replies" />

- The clock button opens **Jump to time**, where you enter a timecode or frame number.
- The markers are rows: the title, and under it the category and who wrote it, when it wasn't you.
  Tap a row to jump to the marker. The circle in front of it closes it. The playhead line shows
  between the rows here too. The sort button next to the search flips the order and says what the
  list is sorted by, unless it's the timecode; **Sort by** in the **⋯** menu picks it.
- The chevron at the end of a row (**Open marker**) opens the marker full screen to be read: the
  category, the timecode, who wrote it and when, the title and the description, then the replies
  like a chat, oldest first. The reply field stays at the bottom, and a sent reply shows right
  above it. The circle in front of the title closes the marker or opens it again. The globe at the
  top shares it with guests. Swipe left or right to go to the next or previous marker, and swipe
  down to close it.
- **Edit** in the top right corner, or a tap on the title, switches to the editor (**Edit
  Marker**), with **Change position**, which moves the marker to a typed timecode or to the
  playhead, and the bin to delete it. **Done** in the same corner, or swiping down, goes back to
  reading. While you edit, swiping to the next marker is off. A marker you just added opens in the
  editor, ready for its title.
- The gear opens the [playback settings](#player) as a sheet along the bottom. The volume is the
  phone's own. The imports in the **⋯** menu need a computer.
- Turn the phone sideways to fill the screen with the video. On an iPhone, **Fullscreen** opens
  the system player, which doesn't show markers.

### Vertical video on a phone

A [vertical video](#vertical-video) on a phone held upright fills the screen, like in the apps it
is made for. The header, the marker at the playhead, a slim scrub bar with the markers on it and a
column of buttons float over the picture, and fade while the video plays until you touch the
screen. A tap on the picture plays and pauses. Drag along the scrub bar to see preview images.

The buttons on the right, from top to bottom:

- **Add marker at playhead** sets a marker without opening it, so you can set the next one right
  away.
- **Add marker with note** sets a marker and opens it, ready to type its title.
- **Markers**, with the number of open markers, draws the marker list up from the bottom as a
  sheet, while the video keeps playing above it. Drag the handle to make it full height or smaller,
  tap the handle to switch between half and full height, and tap the picture above it to put it
  away. A play button over the picture plays and pauses while the sheet is open.
- the gear, the [playback settings](#player)
- **Fullscreen**

Tap the marker at the playhead to open it. With a [safe zone](#safe-zones) on, only the safe area
is outlined here, as PostPin's own buttons stand where the app's would.
