---
title: After Effects
sidebar_position: 3.5
description: "The PostPin panel for Adobe After Effects: render and upload a composition or its work area for review and sync the notes back as composition markers."
---

# After Effects plugin

The plugin is a UXP panel for Adobe After Effects, like the [Premiere Pro plugin](./premiere.md).
It docks into After Effects like any other panel and has the same
[window](./index.md#the-plugin-window) as the [Resolve plugin](./resolve.md).

{/* a docked panel is tall and narrow: shown at its real width instead of the full column */}
<img
  src="/img/screenshots/plugins/aftereffects-main.png"
  alt="The PostPin panel in After Effects"
  width="340"
/>

## Requirements

- After Effects (Beta) 27.1 or newer. Plugins like this one run in the beta of After Effects until
  Adobe releases them for the regular version.
- The Creative Cloud desktop app, signed in.
- macOS or Windows. The plugin is one file for both.

## Plugin features

<PluginCompatibility program="aftereffects" />

## Install

1. Download **PostPin for After Effects** from the [Downloads](/downloads?program=aftereffects) page,
   `PostPin-AfterEffects-<version>.ccx`.
2. Double-click the file. The Creative Cloud desktop app opens and warns that the plugin doesn't
   come from the Adobe Marketplace. Click **Install**.
3. Start After Effects (Beta), or restart it if it was running.
4. Open the panel from **Window › UXP Plugins › PostPin**.

To update, install the newer `.ccx` the same way.

If double-clicking does nothing, check that the Creative Cloud desktop app is running and signed
in. If PostPin isn't in the **Window › UXP Plugins** menu, check under **Help › About After
Effects** that it's the beta in version 27.1 or newer, and that PostPin is listed among your
installed plugins in the Creative Cloud app.

<details>
<summary>Building the plugin from source</summary>

From a checkout of the [PostPin repository](https://github.com/PostPin-io/postpin):

```sh
pnpm install
pnpm --filter @postpin-io/aftereffects-plugin build
```

To run it, load `packages/plugin-aftereffects/dist/manifest.json` in Adobe's UXP Developer Tool.
`pnpm --filter @postpin-io/aftereffects-plugin dev` rebuilds on every change.
`pnpm --filter @postpin-io/aftereffects-plugin dist` packages the build as
`release/PostPin-AfterEffects-<version>.ccx`.

</details>

## Using the plugin

[Log in](./index.md#logging-in), then open the composition you want to send for review. The plugin
shows up as **PostPin for After Effects** on the approval page and in your
[active sessions](../guide/account.md#active-sessions).

- **A composition is the timeline.** PostPin links the active composition. Its start timecode
  counts, so marker times match what After Effects shows. Without an open composition the plugin
  says "Open a composition in After Effects first".
- **Save the project first.** After Effects projects have no id, so PostPin tells them apart by
  their file, and an unsaved project can't be linked. A project saved under a new name counts as a
  new project. The [Info](./index.md#info) dialog shows the file name as the project.
- **Render & Upload renders the whole composition** with Best Settings and After Effects' H.264
  output module, through the Render Queue. To render only the work area, turn on **Use In/Out
  from After Effects** under [Range](./index.md#range), or type the timecodes there. A work area
  over the whole composition counts as none. Your own items stay in the queue,
  but don't render along. The file goes to a `PostPin` folder in your Movies folder (macOS) or
  Videos folder (Windows). The progress bar only moves once the render is done.
- **Media Encoder:** by default the render runs in Adobe Media Encoder. Turn off **Render with
  Media Encoder** in the panel's **☰** menu to render in After Effects itself. Without Media Encoder,
  the plugin always renders in After Effects.
- **The server encodes the streaming versions.** The After Effects plugin uploads only the render,
  without [encoding](./index.md#render-and-upload) the streaming versions on your computer. Your
  PostPin server encodes them.
- **Render to disk** uses After Effects' output module templates as the presets, and always
  renders in After Effects. It covers the same range as the upload.
- **Markers** are composition markers, see [Syncing markers](./index.md#syncing-markers). The
  marker's comment holds the title in its first line, the description follows after a blank line.
  Ranges become markers with a duration. The 16 labels (with the names and colours from your
  preferences) and None are the marker colours. A marker before the start of the composition, or
  on a frame that already has another marker, can't be sent to After Effects. A click on a
  marker in the **Markers** tab moves the current time indicator to it.
- **Marker ids.** Composition markers have no id, so PostPin keeps one in each marker's cue point
  parameters, under `postpin`. Markers you add in After Effects get it the first time PostPin reads
  them, in one undo step called "PostPin: Marker IDs". A sync shows up as "PostPin: Sync markers".
- The timeline view on the review screen shows every layer that renders as a track of its own,
  from its In to its Out point and in its label colour, as for
  [EffectCraft](./effectcraft.md#differences-to-the-resolve-plugin).

<img
  src="/img/screenshots/plugins/aftereffects-markers.png"
  alt="The Markers tab in the After Effects panel"
  width="340"
/>
