---
title: Version 2.3
description: All settings in one place, earlier reminders, reminders in any channel and more dates that are understood.
author: Ben Schlegel
pubDatetime: 2026-12-30T18:00:00Z
tags: [release]
---

Version 2.3 adds more customizability. All settings are in one place, reminders can be sent earlier and to any channel. New parser improvements also support more dates being understood.

## New features

- [`/settings`](/docs/commands/settings/) allows you to customize everything with one command: timezone, snooze buttons, daily summary, new defaults for private reminders and _Remind until done_
- [Additional reminder](/docs/receiving-reminders/#remind-earlier) before it's due, e.g. 1 hour before. Available via the `remind-early` option of `/remindme` or behind _More_
- `channel` option for [`/remindme`](/docs/commands/remindme/), to send a reminder in a different channel
- [`/server-reminders`](/docs/commands/server-reminders/) for moderators, to see and cancel reminders in the channels they moderate
- [Several times per day](/docs/repeating-reminders/#several-times-per-day), e.g. `stretch every day at 9am and 9pm`
- Days of the month, e.g. `pay rent on the first monday of every month` or `on the last day of every month`
- Discord formatted timestamps like `<t:1798800000:F>` can be used as a date
- 12-hour clock for suggestions and when editing. On by default for timezones in the US and the Philippines
- Short welcome/info message after the bot was added to a server

## Improvements

- Timezones can be found by city, country or abbreviation, e.g. `austin`, `germany` or `EST`
- Preview while typing for long reminders
- _Remind me as well_ now mentions if the reminder is sent in the channel instead of via direct message
- _Remind me about this_ uses the file name for messages that only contain a file

## Fixes

- `every day at 9am and 9pm` ignoring the second time and adding it to the text
- `on the third of every month` ignoring the day
- `between 9am and 5pm` and several times without repeating, e.g. `tomorrow at 9am and 9pm`, lead to an explanation. Before, only the first time was used
- Moderators are no longer able to see and cancel reminders in private threads they don't have access to

## Known limitations

- Additional reminders have to fit between two repetitions, e.g. 1 day before doesn't work for `every hour`
- Additional reminders are skipped if the bot was offline for more than 5 minutes at that time
- Several times per day and days like _first monday_ can't be combined with a different timezone, e.g. `9am and 9pm EST`
