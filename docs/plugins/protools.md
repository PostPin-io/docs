---
title: Pro Tools (PostPin Desktop)
sidebar_label: Pro Tools
sidebar_position: 4
description: "PostPin Desktop connects Avid Pro Tools to PostPin: bounce and upload a mix for review and sync the notes back as Pro Tools markers."
---

# PostPin Desktop for Pro Tools

PostPin Desktop is a standalone app that talks to Pro Tools through its scripting interface (PTSL).
It has the same [window](./index.md#the-plugin-window) as the [Resolve plugin](./resolve.md), plus
an **Upload files** tab and a **Program** menu, which the line at the top of the window opens, for
the program the app works with: Pro Tools, [REAPER](./reaper.md),
[Baselight](./baselight.md), [FilmCraft](./filmcraft.md), [EffectCraft](./effectcraft.md) or
[SoundCraft](./soundcraft.md). The app remembers the choice, and you can't switch while it renders or syncs markers.

<PluginScreenshot name="protools-main" alt="PostPin Desktop with Pro Tools" />

## Requirements

- Pro Tools 2025.10 or newer, running on the same computer.
- macOS (Apple silicon or Intel) or Windows (x64).

If Pro Tools isn't running, or its scripting interface is turned off, the line at the top says
**Not connected**, and a red bar below the tabs says "Pro Tools is not running, or its scripting
interface is disabled". The app
tries again every few seconds, so you can start Pro Tools afterwards.

## Plugin features

<PluginCompatibility program="protools" />

## Install

Download PostPin Desktop for your system from the [Downloads](/downloads?program=protools) page.

**macOS:** open `PostPin-Desktop-<version>-universal.dmg` and drag PostPin Desktop into your
Applications folder. The app is signed and notarized.

**Windows:** run `PostPin-Desktop-<version>-x64.exe`. It installs PostPin Desktop for your user
right away, without further questions, and starts it.

:::note

The Windows installer isn't code-signed yet. On first start Windows SmartScreen shows
"Windows protected your PC". Click **More info**, then **Run anyway**.

:::

**Linux** (for [REAPER](./reaper.md), [Baselight](./baselight.md) and
[FilmCraft](./filmcraft.md); Pro Tools has no Linux version): make
`PostPin-Desktop-<version>-x86_64.AppImage` executable, in its properties or with
`chmod +x PostPin-Desktop-<version>-x86_64.AppImage`, and open it. It runs without installing.
Instead of the AppImage there is a `.deb` for Debian and Ubuntu and an `.rpm` for Fedora and Rocky
Linux; install it with your package manager and start PostPin Desktop from your apps. All three
are for x64.

PostPin Desktop only shows the programs that run on your system in its **Program** menu: on
Linux REAPER, Baselight and FilmCraft; on Windows everything but Baselight, which has no Windows
version.

Then start Pro Tools, open your session, start PostPin Desktop and
[log in](./index.md#logging-in).

### Updates

After you log in, PostPin Desktop checks for a new version that fits your PostPin server. It
downloads the update in the background and installs it the next time you quit the app.
**Update …** at the top of the window restarts the app and installs it right away. A server that
runs an older release keeps the Desktop version that matches it, see
[Plugin and server versions](./index.md#plugin-and-server-versions).

<details>
<summary>Building the app from source</summary>

Building needs `PTSL.proto` from the [Avid Pro Tools scripting SDK](https://developer.avid.com/scripting/),
which can't be redistributed. Copy it to
`packages/desktop/src/third-party/protools-sdk/PTSL.proto` in a checkout of the
[PostPin repository](https://github.com/PostPin-io/postpin), then:

```sh
pnpm install
pnpm --filter @postpin-io/desktop setup   # generates the PTSL client from the proto
pnpm --filter @postpin-io/desktop build
npx electron packages/desktop
```

`pnpm --filter @postpin-io/desktop dist` builds the installer for the current system with
electron-builder.

</details>

## Differences to the Resolve plugin

- **A session is the timeline.** PostPin links the Pro Tools session itself, not a playlist or a
  selection. The link survives **Save As**. The line at the top shows the session's name as the
  timeline, and the [Info](./index.md#info) dialog its folder's name as the project, because the
  folder keeps its name when you save the session under a new one.
- **Render & Upload bounces the edit selection.** Select the range to review in the timeline
  first. Without an edit selection, the app selects everything from the first to the last clip on
  the audio and video tracks, so you see in Pro Tools what gets bounced. The bounce is an offline
  bounce of the first output to a MOV file with the session's video and 24-bit PCM audio. The
  edit selection is the range, so the **Render & Upload** tab has no **Range** section for Pro
  Tools.
- **No clips in the timeline view.** PostPin shows the session's tracks on the review screen, but
  without clips.
- **Markers are memory locations.** Pull and push work with memory locations of type Marker, and
  with memory locations of type Selection on a marker ruler, which are
  [ranges](../guide/review.md#ranges) in PostPin. Selections that belong to a track are left alone.
  Pulling a range creates a Selection, a point marker a Marker. If a marker turns into a range or
  back, PostPin changes the memory location's type and keeps its number.
- Markers without a `#Category` line go into a category named after their colour, for example
  "Pro Tools Color 3". Pulled markers that already exist stay on their marker ruler, except track
  markers that become a range. New ones, and those, go on the ruler most of the session's markers
  are on, or on the default "Markers" ruler.
- **The edit cursor is the playhead.** A click on a marker in the **Markers** tab puts the edit
  cursor there, as an empty edit selection, because the scripting interface can't move the
  playback position. The red line in the **Markers** tab follows the edit cursor too, so while Pro
  Tools plays it stays where playback started.

<PluginScreenshot name="protools-markers" alt="The Markers tab in PostPin Desktop for Pro Tools: the session's markers on the left, the PostPin timeline's on the right" />
