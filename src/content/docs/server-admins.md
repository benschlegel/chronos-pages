---
title: For server admins
description: Permissions, a channel for reminders and who can mention roles.
section: Guides
order: 4
tags: [servers, permissions]
---

Chronos works right after adding it to your server. This page explains how to tweak settings and customize Chronos for your server.

## Permissions

Chronos asks for everything it needs when you add it. This is what the permissions are for:

| Permission                                | Why                                                                                    |
| ----------------------------------------- | -------------------------------------------------------------------------------------- |
| View Channels, Send Messages, Embed Links | To send reminders in channels                                                          |
| Send Messages in Threads                  | To send reminders in threads                                                           |
| Mention Everyone                          | To mention roles that can't be mentioned by everyone. Remove it if you don't need that |

If Chronos isn't allowed to write in a channel, members can still use it there. Their reminders are sent via direct message.

## Send all reminders to one channel

To keep other channels tidy, choose a channel for reminders:

```txt
/server-settings channel channel:#reminders
```

This only affects new reminders that are sent in a channel. Direct messages still work like before. Run the command without a channel to undo it.

Members can have reminders sent to this channel even if they're not allowed to write there.

## Who can mention roles

By default, members can only mention the roles they're able to mention in Discord. There are two ways to change that:

| Goal                             | Command                                                          |
| -------------------------------- | ---------------------------------------------------------------- |
| No role mentions in reminders    | `/server-settings role-mentions allowed:Nobody`                  |
| Only a certain role can use them | `/server-settings role-mentions allowed:Nobody role:@Moderators` |

Nobody can use this to mention `@everyone` without the permission to do so.

## Restrict commands

Discord has settings for this: go to _Server Settings → Integrations → Chronos_ to choose which roles and channels can use which commands. `/server-settings` is only available to members with _Manage Server_, unless you change it there.
