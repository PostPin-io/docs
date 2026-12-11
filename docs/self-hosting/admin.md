---
title: System admin
sidebar_position: 10
description: "The PostPin admin area: server status, background jobs and queues, storage usage, and managing organizations, users and their quotas."
---

# System admin

The admin area at `/admin` shows the state of your PostPin server and its background jobs, and
how much storage it uses. It has five tabs: **System**, **Storage**, **Workers**,
**Organizations** and **Users**.

<Screenshot name="admin" alt="The system admin page" />

## Access

Add your email address to `ADMIN_EMAILS` in `.env` and restart the app. Several addresses are
separated by commas. The address must also be verified: open your
[profile](../guide/account.md#email), click **Send verification email** and follow the link.

System admins see **System** in the header (on a phone, in the **☰** menu). For everyone else, `/admin` answers with 404.

Being a system admin doesn't grant access to any organization. It only opens the admin area.

## System

The top row shows the version and whether the app can reach the database, storage and Redis, with
the response time of each. **send test** next to Email sends a test mail to your own address, which
is a quick way to check your [SMTP settings](./configuration.md#email). **Refresh** checks again.

## Queues and jobs

The worker processes uploads in two queues. `heavy` runs transcoding and other long jobs, `light`
runs short ones. A third queue, `maintenance`, runs the daily cleanup and the
[data migrations](#data-migrations). For each queue the page shows how many workers are connected and how many jobs are
active, waiting, delayed, failed and completed.

**Jobs** lists jobs by state, starting with **Active**. Click a job to see its data and, for failed
jobs, the error. **Retry** runs a failed job again. For a step of processing an upload, it starts
the upload's whole processing again, with the options the upload chose, so the steps that waited
for the failed one run too. **Remove** deletes a job.

A step that fails, for example because the storage or its DNS doesn't answer for a few minutes, is
tried five times, after 1, 2, 4 and 8 minutes, before it counts as failed.

If uploads stay at "processing", check here first: no connected worker means the worker container
isn't running, and failed jobs show why processing stopped. While a [remote
worker](./workers.md) processes an upload, its jobs wait under **Delayed** until the remote worker
is done; the **Workers** tab shows who works on what.

Once a day at 3:00 (Europe/Berlin), the worker also deletes expired sessions, plugin login codes
and verification links, and invitations that expired more than 30 days ago.

### Data migrations

Some updates change existing data in a way that needs more than a database migration, for example
computing the blurred placeholders of thumbnails made before PostPin had them. The worker runs
these data migrations when it starts, once however many workers you run. **Data migrations** lists
each with its state (done, running or failed), when it started and how long it took. A failed one
shows its error; click it to see all of it. It runs again on the next start of the worker. While
one runs, its progress shows as the `dataMigrations` job in the job list.

## Workers

**Workers** lists the [remote workers](./workers.md) connected to this server and the worker keys
for the whole instance. See [Worker keys](./workers.md#worker-keys).

<Screenshot name="admin-workers" alt="The workers tab of the admin area" />

## Storage

<Screenshot name="admin-storage" alt="The storage tab of the admin area" />

**Usage** shows how much of the storage is used by originals, streaming versions and images, as a
chart if `STORAGE_CAPACITY` or `STORAGE_DISK_PATH` is set (see
[Storage limits](./configuration.md#storage-limits)). Exports processed before PostPin recorded
the size of their images are missing from it until you click **Measure now**.

**Quotas** shows the default quota per organization and per user and the **Total allocated** to
all organizations. If the organization quotas add up to more than the storage there is, a warning
points out that uploads can fail before an organization reaches its quota.

## Organizations and users

**Organizations** lists every organization with its members, the storage it uses and its quota.
**Users** lists every user with their organizations, the storage of their uploads and their quota.

<Screenshot name="admin-users" alt="The users tab of the admin area" />

Click a quota to change it for that organization or user, for example to `200 GB`. Leave it empty
to go back to the default. See [Storage limits](./storage.md#storage-limits) for how the two
quotas work together.
