---
title: Version 2.2
description: Cleaner reminders with fewer buttons, better understanding of dates and an easy way to send feedback.
author: Ben Schlegel
pubDatetime: 2026-12-28
tags: [release]
---

Version 2.2 improves clarity. Reminders are easier to read, messages only show the buttons you need most of the time, and dates are understood in more cases.

## New features

- `private` option for [`/remindme`](/docs/commands/remindme/), to hide a reminder from everyone else in the channel
- Moderators with the permission _Manage Messages_ can [cancel reminders of others](/docs/server-admins/#cancel-reminders-of-others) in their channels
- [`/privacy`](/docs/commands/privacy/) to see what's stored about you. You can also request to delte your data
- [`/feedback`](/docs/commands/feedback/) to share ideas and problems, also as a button in `/help`
- [Move existing reminders](/docs/commands/timezone/#existing-reminders) along with your timezone, so 9am stays 9am
- `show` option for [`/list-reminders`](/docs/commands/list-reminders/), to filter by direct messages or reminders in channels
- Links to this wiki where you need it, like when a date isn't understood, below the options of a reminder, in an empty list and in the welcome message, `/help` and `/server-settings`
- Durations like `in 2h45` being parsed correctly

## Improvements

- Due reminders got a new look. They now look like a card more similar to the one after you create a reminder, including larger text for the reminder itself and containing the next date if it repeats.
- Cleaner button layout for due reminders. _Done_ comes first, followed by _Snooze 10 min_ and the other snooze options
- Date and time can be separated by text, e.g. `friday game night at 8pm`
- Fewer buttons: _Edit_ and _Cancel_ are always visible, everything else is visible after clicking _More_
- A single _Snooze_ button if several people are reminded, with which you can use your own [snooze presets](/docs/commands/snooze-presets/)
- Exact remaining time in direct messages and private messages, e.g. `in 2 hours 45 minutes` instead of `in 3 hours`
- `send-to` option for `/remindme` with the choices _Direct message_ and _This channel_, instead of `deliver-in-dm`
- Exact date on reminders that are late
- If a date isn't understood, the error message contains what you wrote, so it isn't lost

## Fixes

- `night`, `morning`, `afternoon` and `evening` being used as date if they are part of the text, e.g. `game night friday at 8pm`
- `3/4` is April 3rd now, unless your timezone is in the US or the Philippines
- `4.3.2027` being parsed as April 3rd instead of March 4th
- `today call mom at 5pm` being rejected, because only `today` was used as date
- Leftover words after `in the evening` and punctuation around dates

## Known limitations

- Up to 200 active reminders per user
- The remaining time in direct messages doesn't change after the message was sent
