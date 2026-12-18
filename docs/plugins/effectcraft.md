---
title: EffectCraft (PostPin Desktop)
sidebar_label: EffectCraft
sidebar_position: 8
description: "Connect the EffectCraft compositor to PostPin with PostPin Desktop: upload your composition for review and sync the notes back as composition markers."
---

# PostPin Desktop for EffectCraft

[PostPin Desktop](./protools.md) also works with EffectCraft, the motion graphics and compositing app
from [ArtCraft](https://getartcraft.com). Pick **EffectCraft** in the **Program** menu, which the
line at the top of the window opens. The window and the buttons are the same as for Pro Tools and
the [Resolve plugin](./resolve.md).

<PluginScreenshot name="effectcraft-main" alt="PostPin Desktop with EffectCraft" />

## Requirements

- EffectCraft installed on the same computer, in the default location: `/Applications` or
  `~/Applications` on macOS, `%LOCALAPPDATA%\Programs\ArtCraft\EffectCraft` on Windows.
- [PostPin Desktop](./protools.md#install).

## Plugin features

<PluginCompatibility program="effectcraft" />

## Connecting

EffectCraft only accepts remote control when it was started for it, so PostPin Desktop starts
EffectCraft itself. Quit EffectCraft first, then pick **EffectCraft** in PostPin Desktop.
EffectCraft opens, and you can open your project in it. While that EffectCraft keeps running,
PostPin Desktop reconnects to it, also after a restart of PostPin Desktop.

If EffectCraft is already running, started the usual way, PostPin Desktop shows "EffectCraft is
running without remote control. Quit EffectCraft, then PostPin starts it with remote control." If
PostPin Desktop can't find EffectCraft, it shows "EffectCraft isn't installed".

## Differences to the Resolve plugin

- **A composition is the timeline.** PostPin links the active composition in EffectCraft. Its
  start timecode counts, so marker times match what EffectCraft shows.
- **Save the project first.** PostPin tells EffectCraft projects apart by their file, so an unsaved
  project can't be linked. A project saved under a new name counts as a new project.
- **Render & Upload renders the whole composition** (Length of Comp, not the work area) as an H.264
  MP4 through EffectCraft's render queue. Other items in the queue stay where they are and don't
  render along.
- **Render to disk** uses EffectCraft's output module templates as the presets.
- **Markers** are composition markers. A marker in EffectCraft has only a comment: its first line is
  the marker title, the description follows after a blank line. Ranges become markers with a
  duration. EffectCraft's 16 labels (with the names and colours from its settings) and None are the
  marker colours. A marker before the start of the composition can't be pushed.
- **Marker ids.** EffectCraft markers have no id, so PostPin keeps one in each marker's cue point
  parameters, under `postpin`. You don't see it in the timeline, and it moves with the marker.
  Markers you add in EffectCraft get it the first time PostPin reads them, all in one undo step
  called "PostPin Marker IDs".
- The timeline view on the review screen shows every layer that renders as a track of its own,
  from its In to its Out point and in its label color: footage, text, shapes, solids, nested
  compositions and adjustment layers. Guide layers, nulls, cameras, lights and layers whose video
  is off (track matte sources too) are left out; an audio layer shows up as an audio track.
