---
title: SoundCraft (PostPin Desktop)
sidebar_label: SoundCraft
sidebar_position: 9
description: "Connect the SoundCraft DAW to PostPin with PostPin Desktop: upload your session's picture with the mix for review and sync the notes back as markers."
---

# PostPin Desktop for SoundCraft

[PostPin Desktop](./protools.md) also works with SoundCraft, the audio workstation from
[ArtCraft](https://getartcraft.com). Pick **SoundCraft** in the **Program** menu, which the line at
the top of the window opens. The window and the buttons are the same as for Pro Tools and the
[Resolve plugin](./resolve.md).

<PluginScreenshot name="soundcraft-main" alt="PostPin Desktop with SoundCraft" />

## Requirements

- SoundCraft installed on the same computer, in the default location: `/Applications` or
  `~/Applications` on macOS, `%LOCALAPPDATA%\Programs\ArtCraft\SoundCraft` on Windows.
- [PostPin Desktop](./protools.md#install).

## Plugin features

<PluginCompatibility program="soundcraft" />

## Connecting

SoundCraft only accepts remote control when it was started for it, so PostPin Desktop starts
SoundCraft itself. Quit SoundCraft first, then pick **SoundCraft** in PostPin Desktop. SoundCraft
opens, and you can open your session in it. While that SoundCraft keeps running, PostPin Desktop
reconnects to it, also after a restart of PostPin Desktop.

If SoundCraft is already running, started the usual way, PostPin Desktop shows "SoundCraft is running
without remote control. Quit SoundCraft, then PostPin starts it with remote control." If PostPin
Desktop can't find SoundCraft, it shows "SoundCraft isn't installed".

## Differences to the Resolve plugin

- **A session is the timeline.** PostPin links the session that is open in SoundCraft. Its session
  start counts, so marker times match the timecode SoundCraft shows.
- **Save the session first.** PostPin tells sessions apart by their file, so an unsaved session
  can't be linked. A session saved under a new name counts as a new session.
- **Render & Upload uploads the picture with the mix.** SoundCraft bounces the mix over the range of
  the session's video clips, from the first to the end of the last, and PostPin Desktop puts the
  picture together from those clips: gaps are black, and the top video track covers the ones below.
  A session without video uploads the whole session on a black picture.
- **Markers** become memory locations: markers, and ranges as selections. The note and its tags go
  into the comments. SoundCraft takes any colour, so the marker colour is the category colour. A
  marker before the session start can't be pushed. SoundCraft can't change the length of a
  location, so a range whose length changed is replaced by a new one.
- The timeline view on the review screen shows the session's video and audio tracks with their
  clips.
