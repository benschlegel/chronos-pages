---
title: Version 2.1
description: End dates, skipping reminders, undo, reminders that repeat until completed and customizable snooze buttons.
author: Ben Schlegel
pubDatetime: 2026-12-26
tags: [release]
---

Version 2.1 adds further improvements to the experience post reminder creation: repeating reminders can end or skip a date, important ones keep asking until they're completed and finished ones can be brought back.

## New features

- End dates for repeating reminders, e.g. `standup every weekday at 9:30 until june` or `take antibiotics every day for 2 weeks`
- _Skip next_ for repeating reminders without canceling the rest
- _Remind until done_: sends a reminder again every 10 minutes until _Done_ is pressed, for up to two hours. Available as button or via the `until-done` option of `/remindme`
- Undo for _Done_
- _Recently done_ in `/list-reminders`, to snooze or restore reminders of the last 7 days
- `/snooze-presets` for personal snooze buttons, e.g. `tomorrow morning`
- `/help` with an overview of the main features, also by sending `help` as a direct message
- Welcome message after the first reminder, which also prompts for a timezone

## Improvements

- Much faster suggestions while typing, dates are calculated in under a millisecond
- Fewer database queries; reminders and settings are kept in memory for a short time, so typing and browsing lists rarely need the database
- New layout for reminders and lists, with a button next to each reminder instead of a menu
- Readable icons on the _Done_ and _Cancel_ buttons
- `tomorrow morning` now means 8am instead of 6am, the same as `every morning`

## Fixes

- `/show-reminder` opening the wrong reminder if another one was sent while choosing

## Migration

- No manual steps required, existing reminders and buttons still work
- The bot has to be the only one changing its database while it's running. Manual changes can take up to 10 minutes to be noticed

## Known limitations

- Personal snooze buttons are only used for messages to a single person
