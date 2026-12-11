---
title: Remote workers
sidebar_position: 6.5
description: "Process PostPin uploads on other machines: run the worker Docker image or the postpin-worker program with a worker key, with NVENC, VAAPI or VideoToolbox."
---

# Remote workers

The worker in `compose.yml` processes every upload on the server: it probes the file, makes
thumbnails, finds the cuts of a web upload and, when no plugin did, encodes the streaming
versions. On a server without much CPU, encoding is the slow part.

Remote workers take this work off the server. They are other machines that ask the server for
uploads, download the file, process it and upload the results. They need no database, Redis or
bucket credentials, only a [worker key](#worker-keys). They reach the server and the storage the
same way the editor plugins do, so `S3_PUBLIC_ENDPOINT` must be reachable from them (see
[Storage](./storage.md)).

There are three kinds:

- [the worker image](#the-worker-image), on a machine with more cores or a graphics card
- [the `postpin-worker` program](#the-postpin-worker-program) for macOS, Windows and Linux
- [PostPin Desktop](#postpin-desktop) on the editors' computers

## Which machine processes an upload

- An organization's own workers come first. A worker of the whole instance only takes an
  organization's upload after 30 seconds, or right away when none of the organization's workers
  is online.
- When no remote worker is online, or none took the upload within `REMOTE_WORKER_TIMEOUT` (120
  seconds, see [Configuration](./configuration.md#transcoding)), the server's own worker processes
  it. `REMOTE_WORKER_TIMEOUT=0` turns remote workers off.
- A remote worker that stops answering loses the upload after 90 seconds, and the server takes
  over. Steps it finished count; the rest runs on the server.

The server checks what a remote worker uploads. If a result doesn't check out, or a step fails on
the remote worker, the server runs that step itself.

## Worker keys

A worker signs in with a worker key, which starts with `ppw_`:

- **Instance keys**, created by a [system admin](./admin.md) under **Admin → Workers**: the
  worker processes the uploads of every organization.
- **Organization keys**, created by an organization's owners and admins under **Settings →
  Workers**: the worker only processes that organization's uploads. Use these when a team brings
  its own machine, for example a render box in the office. See
  [Organization](../guide/organization.md#workers).

Click **Add worker key**, enter a **Name** (for example "Render box") and click **Create key**.
The key is shown once: "Copy the key now: it isn't shown again." The dialog also has the commands
to start a worker with it, with Docker and with the `postpin-worker` program, ready to copy.

**Worker keys** lists each key with its prefix, how many workers use it, when it was last used and
who created it. **Delete** deletes a key: its workers stop getting work at their next request, and
the server processes what they held.

## The list of workers

**Workers** lists the workers, with their **Machine**, what they are **Connected with** (a key's
name, or PostPin Desktop and whose it is), their **Status**, **Encoder**, **Version** and when
they were **Last seen**. Under **Admin → Workers**, the list has every worker connected to the
server, with **For** saying which organizations it works for. An organization's page only lists
its own. The lists refresh every 10 seconds while they are open.

The status is one of:

- **Idle**: online, waiting for uploads
- **Working on _n_**: processing _n_ uploads
- **Paused**: a PostPin Desktop that paused, for example on battery
- **Offline**: no request for a minute
- **Update needed**: the worker speaks another version of the server's worker API and gets no
  work. Update it to the server's version.

A warning sign next to the encoder means the worker tried a hardware encoder that didn't work and
encodes on the CPU. Click the worker's name for the details: what it encodes with, how many
uploads it takes at once, how it runs, its system, CPU, memory, ffmpeg, graphics, and every
hardware encoder it tried, with the error when one failed.

<Screenshot name="worker-details" alt="The details of a worker whose hardware encoders failed, so it encodes on the CPU" />

## Hardware encoders

When it starts, a worker tries the hardware encoders of its machine with the options the
streaming versions need, and uses the first one that works. Without one, it encodes with x264 on
the CPU, which is much slower.

| System  | Encoders                                                                       |
| ------- | ------------------------------------------------------------------------------ |
| macOS   | VideoToolbox                                                                   |
| Windows | NVENC (NVIDIA), AMF (AMD) and Quick Sync (Intel)                               |
| Linux   | NVENC (NVIDIA) and VAAPI (AMD and Intel), in the image and the program alike   |

## The worker image

The worker image, `ghcr.io/postpin-io/postpin-worker`, is the same one the server runs. With
`POSTPIN_WORKER_KEY` set, it runs as a remote worker instead of the server's own:

```sh
docker run -d --restart unless-stopped --name postpin-worker \
  -e POSTPIN_URL=https://postpin.example.com \
  -e POSTPIN_WORKER_KEY=ppw_… \
  -v postpin-worker:/home/node/.config/postpin-worker \
  ghcr.io/postpin-io/postpin-worker:latest
```

The volume keeps the worker's id, so it stays the same worker in the list after a restart. Use the
same version as the server, and update it together with the server, see
[Updates](./updates.md).

To encode on a graphics card, give the container the GPU:

- **NVIDIA** (NVENC): install the NVIDIA driver and the
  [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)
  on the host, then add `--gpus all`.
- **AMD and Intel** (VAAPI): add `--device /dev/dri --group-add "$(getent group render | cut -d: -f3)"`.
  The image brings the VA drivers. With rootless Docker, the host's `render` group doesn't reach
  the container: add `--user root` instead of `--group-add` (root in the container is your own
  user on the host there).

To check a machine without a server, run `diagnose` with the same GPU options. It lists what it
finds and encodes a test clip with every encoder that works:

```sh
docker run --rm --gpus all --device /dev/dri --group-add "$(getent group render | cut -d: -f3)" \
  ghcr.io/postpin-io/postpin-worker:latest diagnose
```

Docker on a Mac runs in a Linux VM without the Mac's GPU. Use the `postpin-worker` program or
PostPin Desktop there.

The image is based on Debian (trixie), not Alpine as before, because the GPU drivers are glibc
libraries.

## The postpin-worker program

The `postpin-worker` program runs on macOS (Apple silicon and Intel), Windows (x64) and Linux (x64
and arm64). Get it from the [Downloads](../downloads.md) page or the
[releases](https://github.com/PostPin-io/postpin/releases) as `postpin-worker-<os>-<arch>`, unpack
it and start it with the server and a key:

```sh
postpin-worker --url https://postpin.example.com --key ppw_…
```

It brings its own ffmpeg and uses the machine's [hardware encoder](#hardware-encoders). It updates
itself to the server's version, checked against the release's checksums.

| Option          | Variable                     | Description                                                                 |
| --------------- | ---------------------------- | --------------------------------------------------------------------------- |
| `--url`         | `POSTPIN_URL`                | The PostPin server.                                                         |
| `--key`         | `POSTPIN_WORKER_KEY`         | A [worker key](#worker-keys).                                               |
| `--concurrency` | `POSTPIN_WORKER_CONCURRENCY` | Uploads processed at once. Default: from the machine's cores.               |
| `--name`        | `POSTPIN_WORKER_NAME`        | Shown in the list of workers. Default: the host name.                       |
| `--no-update`   | `POSTPIN_WORKER_NO_UPDATE=1` | Stay on this version.                                                       |
| `--diagnose`    |                              | Show what it finds on this machine, encode a test clip, exit. No server.    |
|                 | `POSTPIN_WORKER_DIR`         | Where the worker keeps its id, so it stays the same worker after a restart. |

On Linux it needs glibc 2.28 or newer (any distribution since about 2019, not Alpine) and
`libatomic1`, which minimal installs lack (`apt install libatomic1`, `dnf install libatomic`). For
VAAPI, the user it runs as must be in the `render` group.

## PostPin Desktop

Members can offer their computer to their organizations in [PostPin
Desktop](../plugins/index.md#processing-uploads-on-your-computer). It then gets the uploads of
those organizations that the member can see, one at a time. Owners and admins turn this off for
their organization under **Settings → Workers**. PostPin Desktop needs no worker key.
