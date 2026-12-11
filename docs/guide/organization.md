---
title: Organization
sidebar_position: 8
description: "Manage a PostPin organization: invite members, change roles, choose where uploads are encoded, add workers, and switch between organizations."
---

# Organization

Open **Settings** from the account menu at the top right (on a phone, the **☰** menu). The
organization settings have the tabs **General** and **Members**, and for admins and owners
**Workers**.

## Members

**Members** lists everyone in the organization with their role.

<Screenshot name="members" alt="The members page of an organization" />

- Change a member's role with the role selector, if your own role allows it.
- **Access** shows which projects and timelines a member or reviewer can see, and removes access.
- **Remove** removes someone from the organization. They lose access to everything in it.
- **Invite by E-Mail** sends an invitation to the whole organization: enter the address, pick the
  role and click **Invite**. Pending invitations are listed with **Resend** and **Revoke**.
- **Invite links** has one join link per role. Anyone with a link joins with its role. They work
  like the [invite links of a project](./sharing.md#invite-links): **Turn on**, **Copy**, **New
  link** to replace a link, **Turn off** to end it for good.

Only admins and owners can invite to the whole organization. They can also do it with the people
icon next to the organization's name in the header (not on a phone), see
[Invite to the whole organization](./sharing.md#invite-to-the-whole-organization). Members invite
people to single projects or timelines from the
[Invitations dialog](./sharing.md#share-a-project-or-timeline).

## General

<Screenshot name="organization-settings" alt="The organization settings" />

**About** links **About PostPin**, a page on what PostPin does and its plugins, and the
**Documentation**. Members and reviewers only see this section; the others are for admins
and owners.

Owners can rename the organization here.

**Storage** shows how much space the organization's exports take up, with their streaming versions
and images, and how much of its limit that is, if the server sets one. The tables break it down by
project and by who uploaded it. See [Storage limits](../self-hosting/storage.md#storage-limits). The **Danger zone** has **Delete organization**: type the
organization's name to confirm, then click **Delete forever**. This deletes all projects,
timelines, exports, markers and videos of the organization and can't be undone.

## Workers

**Workers** decides where the organization's uploads are processed. Only admins and owners see
this tab.

**Review versions on the editor's machine** sets who encodes the streaming versions of uploads
from the [plugins](../plugins/index.md#render-and-upload) and PostPin Desktop:

- **Encode on the editor's machine, the server takes over if that fails** (the default)
- **Always encode on the editor's machine, editors can't hand it to the server**. If encoding
  fails on a machine anyway, the server takes over, so no upload is lost.
- **Always encode on the server**

Uploads from the browser are always encoded by the server or its workers. On a
[self-hosted server](../self-hosting/configuration.md#transcoding) set up to encode everything
itself, the page says so, and the choice has no effect.

**PostPin Desktop as a worker**: with **Members may let their PostPin Desktop process this
organization's uploads** on, members can offer their computer to process the organization's
uploads, see [Processing uploads on your computer](../plugins/index.md#processing-uploads-on-your-computer).
Each member turns it on in PostPin Desktop, and their machine only gets the uploads they can see
themselves.

Below, the page lists the organization's **Workers** and **Worker keys**. A worker key lets a
machine of your own, for example a render box in the office, process the organization's uploads
with the worker program or its Docker image. The organization's own workers get its uploads before
the server's. **Add worker key** creates one and shows it once, with the commands to start a
worker. See [Remote workers](../self-hosting/workers.md) for how to run one, what the list shows
and which graphics cards they use.

<Screenshot name="organization-workers" alt="The workers tab of an organization: its workers and worker keys" />

## Several organizations

You can create more organizations from your [profile](./account.md#organizations), and be invited
to others. While you aren't a member of any, the dashboard offers **Create organization** once the
[Your first upload](./getting-started.md#your-first-upload) tutorial is completed or skipped;
before that, its **Get started** button starts the tutorial, which creates the organization. The account menu at the top right lists them under **Organizations**.
Click one to switch to it.
