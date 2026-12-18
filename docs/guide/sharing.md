---
title: Sharing and access
sidebar_position: 6
description: "Give your team access to PostPin projects, timelines and exports as Manager, Editor, Reviewer or Viewer, and send clients a share link without an account."
---

# Sharing and access

Your team works in PostPin with an account and a place in your organization. Each member gets
access to the projects, timelines or single exports they work on, with a role that says what they
may do there. To show a single export to someone outside the team, like a client, send a
[share link](#share-links). It needs no account.

## Roles

PostPin has two kinds of roles: one in the organization, and one on each project, timeline or
export someone has access to.

### In the organization

| Role       | Can                                                                                                                                                                                                                       |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Member** | See only the projects, timelines and exports they were given access to, and do there what their [access role](#on-a-project-timeline-or-export) allows. With **Can create projects**, also create projects of their own. |
| **Admin**  | See every project and do everything a Manager can, everywhere. Also change roles, switch **Can create projects**, remove members, invite to the whole organization, revoke anyone's invitations and access, edit or delete anyone's share links, delete anyone's category presets, and change the organization's settings. |
| **Owner**  | Everything an admin can, plus rename and delete the organization.                                                                                                                                                         |

**Can create projects** is a switch for each member on the
[Members](./organization.md#members) page. Owners and admins can always create projects. Whoever
creates a project becomes its Manager. The switch is on for people who join the organization
itself, and off for people invited to a single project, timeline or export, like a freelancer or
a client.

Nobody can hand out a role above their own, and the owner role can't be given by invitation. An
organization always keeps at least one owner.

Earlier versions of PostPin had an organization role **Reviewer**. Reviewers became members
without **Can create projects**, with Reviewer access where they had access, so nobody gained or
lost a right.

### On a project, timeline or export

| Role         | Can                                                                                                                                                                                                                                  |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Viewer**   | Watch exports and read markers. Can't leave markers.                                                                                                                                                                                 |
| **Reviewer** | Everything a viewer can, plus add markers and replies, edit, delete and close their own markers, add categories and edit or delete the ones they added. Can't use the [plugins](../plugins/index.md).                              |
| **Editor**   | Everything a reviewer can, plus use the plugins, upload, create timelines, rename and delete projects, timelines and exports, edit, delete and close anyone's markers, edit and delete anyone's categories, add categories from presets, save category presets and delete their own, create share links and edit or delete their own, [share markers with guests](#sharing-markers-with-guests) and reply to guests, and run [screenings](./screening.md). |
| **Manager**  | Everything an editor can, plus give people access, invite new people by e-mail and change or revoke their own invitations, and change or remove the access they gave.                                                               |

Access to a project includes all its timelines and exports, also the ones added later. Access to
a timeline includes all its exports. Access to a single export includes only that export: the
project and the timeline then show up in the dashboard and the header, but inside the timeline
only that export.

Owners and admins have access to everything and need no access role.

## Give access

Managers, admins and owners give access in the **Access** dialog of a project, timeline or
export. To open it:

- choose **Access** in the **⋯** menu of a project on the dashboard, of a timeline on the project
  page, or of an export in the export list,
- click the people icon next to the name in the [header](./projects.md#navigation) (**Access to
  this project**, **Access to this timeline**, **Access to this export**), or
- click the faces in the **Access** column of the table, or at the bottom left of a card. They
  show the first three people with access, then **+N** for the rest.

<Screenshot name="share-access" alt="The Access dialog of a project, with the people who have access, their roles and a pending invitation" />

The top of the dialog shows the way down to where you opened it, like **Project › Timeline ›
Export**. The level whose list you see is highlighted; click another one to switch to its list.
Below, a line says what access at this level opens up.

### People

**People** lists everyone who can get in, with the role they have here at the right:

- owners and admins first, with their organization role. They always have access.
- everyone with access to the whole project, timeline or export, with their role. On a timeline
  or export, access that comes from further up shows "via" and the project or timeline under the
  name. A click on it switches to the list of that project or timeline.
- people who see only some timelines or exports inside, with **N items** at the right, see
  [Access to some items](#access-to-some-items).
- e-mail invitations nobody has accepted yet, with a mail icon and **Invited**, or **Invitation
  expired**. **Resend** sends the invitation again and makes an expired one valid again.

Click a role to change it: the menu lists **Manager**, **Editor**, **Reviewer** and **Viewer**,
each with a line on what it allows. Below them, on a project or timeline, **Limit to some
timelines…** (or **exports…**) narrows the access, see
[Limit access to some timelines or exports](#limit-access-to-some-timelines-or-exports), and
**Remove access** comes last. Managers can change and remove the access they gave, admins and
owners anyone's. Everyone else sees the role as text.

<Screenshot name="share-role-menu" alt="The role menu of a person in the Access dialog, with the four roles, Limit to some timelines… and Remove access" />

**Manage all members** at the bottom opens the [Members](./organization.md#members) page.

### Add people and invite

<Screenshot name="share-project" alt="The search field of the Access dialog, offering to invite colorist@example.com as Editor" />

Click the search field (**Search people or invite by email**) to see everyone in the organization
you can add, pending invitations for other places included. Type a name or an e-mail address to
filter the list and the people above.

- Pick a role next to a name and click **Add**. No e-mail is sent. The role is preselected:
  Editor for people who can create projects, Reviewer for everyone else. Someone with a pending
  invitation gets the access when they accept it.
- For someone who isn't in the organization yet, type their e-mail address. The list offers
  **Invite … as** with a role: pick it and click **Send invite**. They get an e-mail invitation,
  join the organization as a member without **Can create projects**, and get access here once they
  accept.

People added to an export never see the rest of its timeline. People added to a timeline see the
project it's in, but not its other timelines.

### Access to some items

Someone who sees only some timelines or exports inside a project or timeline shows **N items** at
the right. Click it to open the items under their name: each with its path, its icon and its
role. A click on the path switches to the list of that timeline or export. You can open several
people at once.

- **Give project access** (on a timeline: **Give timeline access**) gives them access to the
  whole thing, with a role you pick. It replaces their items and also opens what's added later.
- **Remove access to all N items** takes away all their items here. It's only there if you may
  remove each of them.

Both ask once more.

### Limit access to some timelines or exports

To take one timeline out of someone's access to a whole project, open the menu of their role and
choose **Limit to some timelines…** (on a timeline: **Limit to some exports…**). It lists every
timeline or export with a check box and a role, at first all checked with the role they have.
Uncheck what they shouldn't see, change roles if needed, and click **Keep N of M**. Timelines or
exports added later stay closed to them. **All** and **None** check or uncheck everything.

### Change access for one place only

Access that comes from further up ("via" a project or timeline) can be changed for one timeline
or export, where you may change the access above. Its role menu says that a role picked there
applies to this timeline or export only.

- Pick another role to give them that role here only. Confirm with **Make Editor** (or the role
  you picked).
- **Remove from this timeline** (or **Remove from this export**) takes them out of this place.
  Confirm with **Remove from timeline**.

PostPin splits their access above into the places around it: they keep the other timelines of the
project, or the other exports of the timeline, with the role they had. What's added to the
project or timeline later stays closed to them. The confirmation says how many items they keep.

### Your own access

Lowering your own role, removing your own access or limiting it always asks first, with what you
lose: **Keep my access** keeps it. Only an admin or owner can give it back.

## Share links

A share link lets anyone watch one export and leave markers, without an account. Editors,
managers, admins and owners can create them. Share links have a dialog of their own, apart from
[who on the team has access](#give-access).

Open the export and click **Share links** (the share arrow) at the right end of the
[header](./projects.md#navigation). **Share links** in the export's **⋯** menu in the export list
and **Share links of latest export** in the timeline's menu open the same dialog. It is titled
**Share link for** and the export's name, and lists the export's share links.
Click **+** (**New link**) to create one. If the export has no links yet, the form for the first
one is already open.

<Screenshot name="share-link-new" alt="Creating a share link" />

- **Panels:** the video is always shown. Click **Timeline** or **Markers** to show or hide those
  panels for the guest. New links show the markers but not the timeline. Without the marker panel,
  guests can only watch.
- **Note:** an optional text the guest sees over the video. It also goes into the e-mail when you
  send the link.
- **Expiry:** 24 hours (**24h**), 7 days (**7d**, the default), 30 days (**30d**),
  **infinitely** (the link then works until it is deleted) or a day of your choice: click the
  calendar and pick a day, at most a year ahead. The link works until the end of that day, in your
  time zone, and the button shows the day.

Click the check mark to create the link. The share button in the header then shows the number of
active links of the export.

<Screenshot name="share-links" alt="The share links of an export" />

Each link in the list shows its panels, the first line of its note and the time left, or ∞ for a
link without expiry.
[Screening](./screening.md) links also have a projector icon. Its buttons:

- **Edit** (the gear) changes the panels and the note. A click on the panels icon opens the same
  form. The expiry keeps its time left unless you pick a new one; a preset then counts from now.
  Expired links stay in the list, greyed out, and editing them with a new expiry makes them work
  again.
- **Details** shows the link itself, the visits and guests, when it was last opened, the exact
  expiry (or "Never expires"), who created it, the whole note, and the category its guests' markers go into. Screening
  links also show their guest limit.
- **Copy link** copies the link, **QR code** shows it as a QR code you can download.
- **Send by e-mail** sends the link to up to 20 addresses at once. Each recipient gets their own
  e-mail with the link, the note and the expiry date. Replies go to your address. You can send a
  link to at most 50 people a day.
- **Delete** (the bin) asks for a second click and ends the link at once, also for guests who
  have it open.

### What guests see

If the link shows the markers, a guest who opens it enters their name first, so the team knows who
left which marker. Links that only show the video need no name.

<Screenshot name="share-join" alt="A guest enters their name" />

Then they get the review screen with the panels the link shows and the note over the video.
**Note** in the header shows or hides it.

<Screenshot name="share-view" alt="The review screen of a share link" />

- Guests add markers with <kbd>M</kbd> or **Add marker at playhead** like the team, and edit,
  move, delete and [close](./review.md#closing-markers) their own markers, ranges included. Besides
  their own, they only see the markers the team [shared with guests](#sharing-markers-with-guests),
  marked "Team", or with the name of the guest who left it. When someone of the team closed one of
  their markers, it says "Closed by the team".
- Guests reply to their own markers and to shared ones with **Reply**. Under the field, PostPin says
  who reads it: "The team sees your reply", or "The team and the other guests see your reply" on a
  shared marker. They can delete their own replies.
- Their markers go into the link's category. They can't pick a category. They can copy, cut and
  paste their markers within the link's export, and undo and redo their changes. If the team renames the category, changes its colour or merges it into another, guests
  see it without a reload.
- Guests see the export's [subtitles](./review.md#subtitles) and can switch them on in the
  player's settings. The layout button in the header switches between video on top and video on
  the left, the layout for [vertical video](./review.md#vertical-video), for their visit. The **⋯** menu with
  the cut detection and the imports is for the team only.
- The team sees guest markers on the export with the guest's name as the author.
- The button with the sun, moon or screen at the right of the header switches between **System**,
  **Light** and **Dark**, like the account menu for the team. The browser remembers the choice.
- The browser remembers the guest, so opening the link again continues with the same name. A link
  accepts at most 500 guests, a screening link only as many as its guest limit.

The category of a share link is the project's "Guest" category. PostPin creates it with the first
link if the project doesn't have one. It is a normal category, so the team can rename it, change
its colour or delete it. A link keeps its category when the category is renamed. If it is deleted, or for new
links after a rename, PostPin creates a new "Guest" category. Screening links have a
[category of their own](./screening.md#start-a-screening).

When a link expires or is deleted, guests who have it open see "This link is no longer active"
right away, not only with their next click.

### Sharing markers with guests

The team's markers stay with the team unless someone shares them. A shared marker is shown to the
guests of every share link of the export, and they can reply to it. Use it to ask a client about a
shot, or to tell them a note of theirs was taken care of.

- **Share** next to **Reply** in an open marker, or the globe in the batch pane, shares markers.
  See [Sharing markers with guests](./review.md#sharing-markers-with-guests).
- Replies on a marker guests see, a shared one or a guest's own, go to the guests unless you pick
  **Internal**. Internal notes are yellow, with a lock, and guests never see them. See
  [Replies](./review.md#replies).
- A guest's reply opens a closed marker again.

Editors, managers, admins and owners can share markers and reply to guests. Reviewers' replies
on these markers are internal notes. [Screening](./screening.md) links show no shared markers.

## Invite to the whole organization

Admins and owners invite people to the whole organization on the
[Members](./organization.md#members) page: by e-mail with the role **Admin** or **Member**, or with
an [invite link](./organization.md#invite-links). The people icon next to the organization's name
at the top left of the header (**Members of this organization**, not on a phone) opens the page.
Members invited to the whole organization can create projects unless you switch it off.

## Accept an invitation

An email invitation links to a page that says which organization invited you and with which role.

- Without an account, click **Create an account**. With an account, click **Log in**.
- You need to sign in with the address the invitation was sent to. If you are signed in with a
  different account, PostPin offers **Sign in with a different account**.
- Click **Accept invitation** to join, or **Decline**.

Email invitations are valid for 48 hours. An invite link stays valid until someone replaces it
with **New link** or turns it off. Opening one shows the role you'll get, whether you can create
projects, and a **Join organization** button. Without a login it offers **Create an account**
and **Log in** instead, and brings you back to the page afterwards.

<Screenshot name="invite-join" alt="An organization's invite link opened without a login: Join Northlight Studio, as Member who can create projects" />
