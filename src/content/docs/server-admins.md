---
title: For server admins
metaTitle: Set up reminders in your Discord server
description: Permissions, a channel for reminders, who can mention roles and how to cancel reminders of others.
section: Guides
order: 4
tags: [servers, permissions]
---

Chronos works right after adding it to your server. After you add it, it introduces itself in the channel for system messages. This page explains how to tweak settings and customize Chronos for your server.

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

Members can have reminders sent to this channel even if they're not allowed to write there. With the `channel` option of [`/remindme`](/docs/commands/remindme/), they can still choose a different one that they're allowed to write in.

## Who can mention roles

By default, members can only mention the roles they're able to mention in Discord. There are two ways to change that:

| Goal                             | Command                                                          |
| -------------------------------- | ---------------------------------------------------------------- |
| No role mentions in reminders    | `/server-settings role-mentions allowed:Nobody`                  |
| Only a certain role can use them | `/server-settings role-mentions allowed:Nobody role:@Moderators` |

Nobody can use this to mention `@everyone` without the permission to do so.

## Cancel reminders of others

Is somebody spamming, or did a member leave whose reminder still repeats every day? Everyone with the permission _Manage Messages_ in a channel can cancel the reminders that are sent there. [`/server-reminders`](/docs/commands/server-reminders/) lists all of them, or use the message itself:

1. Press _✕ Cancel / leave_ below the reminder, or _🔁 Edit or stop repeating_ once it was sent
2. Confirm it with _✕ Cancel for everyone_

If you take part in the reminder yourself, the first press only removes you. Press the button again to cancel it for the others.

The creator gets a short message and can't restore the reminder. Reminders that are sent via direct message aren't affected, because nobody else gets them. For private threads, you also need _Manage Threads_, unless you do it inside of the thread.

If somebody uses [Remind until done](/docs/receiving-reminders/#remind-until-done), press _✓ Done_ on their message and confirm it, instead of just deleting the message, otherwise it's sent again after 10 minutes.

## Restrict commands

Discord has settings for this: go to _Server Settings → Integrations → Chronos_ to choose which roles and channels can use which commands.

[`/server-settings`](/docs/commands/server-settings/) is only available to members with the _Manage Server_ permission

 [`/server-reminders`](/docs/commands/server-reminders/) to those with the _Manage Messages_ permission, unless you change it there
