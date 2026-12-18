---
title: Organization
sidebar_position: 8
description: "Manage a PostPin organization: invite members, change roles, see what each member can access, choose where uploads are encoded, and add workers."
---

# Organization

Open **Settings** from the account menu at the top right (on a phone, the **☰** menu). The
organization settings have the tabs **General** and **Members**, and for admins and owners
**Workers**.

## Members

**Members** lists everyone in the organization you can see, with their role and whether they
**Can create projects**. Every member can open it, from **Members** in the account menu or the
people icon next to the organization's name in the header (**Members of this organization**, for
admins and owners, not on a phone). Members see only the colleagues in the projects, timelines or
exports they see themselves, and owners and admins; only admins and owners change anything.

<Screenshot name="members" alt="The members page of an organization: members with their role and the Can create projects switch, a pending invitation and the invite links" />

- **Search members** filters by name or e-mail. A click on a column heading (**Name**, **Email**,
  **Role**, **Can create projects**) sorts by it, a second click turns the order around. The list
  starts with the owners.
- Click a member's role to change it: the menu lists **Owner**, **Admin** and **Member**, each with
  a line on what it allows, as far as your own role allows. See [Roles](./sharing.md#roles).
- **Can create projects** is a switch for members. Owners and admins show **Always**.
- **Access** shows what a member has access to, see [A member's access](#a-members-access).
- **Remove** removes someone from the organization. They lose access to everything in it.

Lowering your own role always asks first, with what you lose: **Keep my role** keeps it. Only an
admin or owner (for an owner, another owner) can give it back.

### A member's access

**Access** in a member's row opens **Access of** and their name: their role, whether they can
create projects, how many places in how many projects they have access to, and the roles they
have there. Below is a tree by project: project, timeline, export, each sorted by name.

<Screenshot name="member-access" alt="The access of a member by project: Manager of one whole project, Editor on another" />

- Where they have access to a whole project or timeline, it says **Whole project** or **Whole
  timeline** with their role. Otherwise the project and timeline are only the way to what they
  see, greyed out.
- A click on a name opens that project, timeline or export.
- Where you may change the access, click the role to change it, choose **Limit to some
  timelines…** or **Limit to some exports…**, or **Remove access**, like in the
  [Access dialog](./sharing.md#people). Elsewhere the role is shown as text.
- **Remove all access** takes away everything, after asking once more. It's only there if you may
  remove each of it.
- With many projects, a search field filters projects, timelines and exports.

Members only see the access in what they can open themselves. To give someone access, use
[**Access**](./sharing.md#give-access) in the menu of a project, timeline or export.

### Invite by e-mail

Admins and owners invite people to the whole organization under **Invite by E-Mail**: enter the
address, pick the role, **Admin** or **Member**, leave **Can create projects** on or switch it off
for a member, and click **Invite**. Pending invitations are listed with their role, **Can create
projects** and when they were sent, with **Resend** and **Revoke**. Managers see the pending
invitations into their projects under **Pending invitations**, without the form.

### Invite links

Admins and owners also have one join link per role, **Admin** and **Member**. Anyone with a link
joins the organization with its role. **Turn on** creates the link, **Copy** copies it. The link
doesn't expire and works for any number of people, so only send it to people you trust.

- The **Member** link has its own **Can create projects** switch, for who joins from now on.
  Members who already joined keep their own settings.
- **New link** replaces the link. Confirm with **Replace**; the old link stops working.
- **Turn off** ends the link for good. **Turn on** later gives a new link, so a link you turned
  off never works again.

Only the person who turned a link on, an admin or an owner can replace it or turn it off;
everyone else sees who created it. People who joined with a link keep their access when it
changes.

## General

<Screenshot name="organization-settings" alt="The organization settings" />

**About** links **About PostPin**, a page on what PostPin does and its plugins, and the
**Documentation**. Members only see this section; the others are for admins and owners.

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
Each member turns it on in PostPin Desktop. It's offered to members who may use the plugins here:
with Editor or Manager access to a project or timeline, or with **Can create projects**. Their
machine only gets the uploads they can see themselves.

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
