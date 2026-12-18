---
title: Baselight (PostPin Desktop)
sidebar_label: Baselight
sidebar_position: 6
description: "Connect FilmLight Baselight to PostPin with PostPin Desktop: upload your scene for review and sync the notes back as Baselight marks."
---

# PostPin Desktop for Baselight

[PostPin Desktop](./protools.md) also works with FilmLight's Baselight. Pick **Baselight** in the
**Program** menu on the host card. The window and the buttons are the same as for Pro Tools and the
[Resolve plugin](./resolve.md).

## Requirements

- Baselight on the same computer, macOS or Linux. PostPin is tried with Baselight LOOK 7.0.3 on
  macOS; on Linux PostPin Desktop uses Baselight's usual folders (`/usr/fl/scripts`,
  `~/.filmlight`) but hasn't been tried with it yet.
- [PostPin Desktop](./protools.md#install).

## Plugin features

<PluginCompatibility program="baselight" />

## Setting up Baselight

PostPin talks to the running Baselight through FilmLight's scripting interface, FLAPI. To find
Baselight, PostPin puts a small script, `postpin_baselight.py`, into
`/Library/Application Support/FilmLight/scripts`. Baselight loads it when it starts, and the script
tells PostPin where to reach it.

So the first time you pick Baselight, PostPin sets it up and then asks you to start Baselight
again: "PostPin has set Baselight up. Quit Baselight and start it again." Quit Baselight, start
it, and open a scene. The host card connects. PostPin updates the script itself with new versions
of PostPin Desktop.

:::note

PostPin signs in to Baselight with your FLAPI token in `~/Library/Preferences/FilmLight/flapi-token`,
the one FilmLight's own scripts use. If PostPin says "Baselight didn't let PostPin in", check that
this file exists.

:::

## Differences to the Resolve plugin

- **A scene is the timeline, its job is the project.** PostPin links the scene that's open in
  Baselight. The host card shows the scene's name as the timeline and the job's name as the project.
  Without an open scene the host card says "Open a scene in Baselight first".
- **Render & Upload renders the whole scene** as an H.264 QuickTime movie with AAC sound, on
  Baselight's local render queue. It takes the format and colour space from the scene's first
  deliverable that isn't disabled. The scene's deliverables stay as they were.
- **Markers are marks.** PostPin markers become point marks on the scene's timeline. Ranges
  keep only their start frame. Each mark gets the scene's mark category that matches the
  marker colour. A PostPin category named
  "Baselight" and a mark category, like "Baselight VFX", always gets that mark category. If the
  scene doesn't have it yet, PostPin adds it in the category's colour from PostPin. A name the scene
  already uses, also for a strip category, is never overwritten. If a category can't be added, the
  marks carry it in their note as `#Baselight VFX`, and the plugin warns about it. The title is the first
  line of the mark's note, the description the lines after it. Baselight can't edit a mark, so
  PostPin replaces it when the marker changes. A marker before the start of the scene can't be pushed.
- Each push or removal of markers is one undo step in Baselight.
- The timeline view on the review screen shows the scene's shots on one track.
