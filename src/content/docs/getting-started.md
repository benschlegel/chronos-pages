---
title: Getting started
description: Add Chronos to your server or account, set your timezone and create your first reminder.
section: Start here
order: 1
featured: true
tags: [setup]
---

## 1. Add Chronos

**[Add Chronos to Discord](https://discord.com/oauth2/authorize?client_id=1585814307365462048)**

Discord asks you where to add it. You can add it to a server or your account, one after the other.

### To a server

- Everyone in the server can use it
- Reminders are sent via direct message or in a channel
- You need the permission _Manage Server_

### To your account

- Only you can use it, but everywhere, even in servers and group chats without the bot
- Reminders are always sent via direct message
- **Direct messages** to the bot allow you to **set reminders without using the [`/remindme`](/docs/commands/remindme/) command**

## 2. Create a reminder

Type `/remindme`, then write what you want to be reminded of and when, all in one go:

```txt
/remindme water plants tomorrow at 6pm
```

While you're typing, Discord shows the date Chronos understood. If there's no date yet, it suggests a few. Press enter, and you're done.

You can also skip the command and send the text to Chronos as a direct message.

## 3. Set your timezone

Chronos can't see where you live, so "9am" might not be _your_ 9am yet. Search for a city close to you or your country:

```txt
/timezone vienna
```

You only have to do this once. If you don't, Chronos asks you after your first reminder.

> **Already created a reminder?** Press _Move reminders_ after changing your timezone, so 9am becomes your 9am. More on that in [`/timezone`](/docs/commands/timezone/#existing-reminders).

## 4. Get reminded

Once the reminder is due, you get a direct message with a few buttons. _Snooze_ it if it's a bad moment, or press _✓ Done_. More on that in [Receiving reminders](/docs/receiving-reminders/).

## Where to go from here

- [Using commands](/docs/using-commands/) explains the basics in a few minutes
- [Dates and times](/docs/dates-and-times/) lists everything you can write
- [Repeating reminders](/docs/repeating-reminders/) are great for chores and meetings
- [`/settings`](/docs/commands/settings/) shows everything you can customize
- [For server admins](/docs/server-admins/) covers permissions and settings
