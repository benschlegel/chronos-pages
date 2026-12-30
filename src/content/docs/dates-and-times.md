---
title: Dates and times
metaTitle: Dates and times for Discord reminders
description: Every way you can tell Chronos when to remind you and how it's understood.
section: Guides
order: 1
featured: true
tags: [dates, reference]
---

Write the date like you'd say it out loud, in plain English. It works the same in [`/remindme`](/docs/commands/remindme/), in direct messages and when you edit or snooze a reminder.

Parsing works [without AI](/docs/privacy/#no-ai). Chronos follows fixed rules, so you don't need to be worried about your reminders being sent anywhere else to be understood correctly.

## In a while

| You write                           | You're reminded                  |
| ----------------------------------- | -------------------------------- |
| `stretch in 45 minutes`             | 45 minutes from now              |
| `stretch in half an hour`           | 30 minutes from now              |
| `leave in 2h45` or `leave in 2h45m` | 2 hours and 45 minutes from now  |
| `book flights in 3 days`            | In 3 days, at the current time   |
| `renew passport in 6 months`        | In 6 months, at the current time |

## On a day

| You write                             | You're reminded                                   |
| ------------------------------------- | ------------------------------------------------- |
| `book flights at 5pm`                 | Today at 17:00, or tomorrow if it's already later |
| `book flights tomorrow at 9am`        | Tomorrow at 9:00                                  |
| `book flights friday at 18:00`        | On the next Friday at 18:00                       |
| `book flights next monday at 9am`     | On Monday of the next week at 9:00                |
| `book flights on 24 march at 10:00`   | On the next March 24th at 10:00                   |
| `book flights on 24.3.2027 at 10:00`  | On March 24th, 2027 at 10:00                      |
| `book flights on 2027-03-24 at 10:00` | On March 24th, 2027 at 10:00                      |

Both `6pm` and `18:00` work. The day and the time don't have to be next to each other: `friday book flights at 6pm` is the same as `book flights friday at 6pm`.

Timestamps in the Discord format work as well, e.g. `game night <t:1798800000:F>`.

## Without a time

If you only write a day, Chronos has to pick a time. Add one if it has to be specific.

| You write                 | Time                 |
| ------------------------- | -------------------- |
| `tomorrow`                | The same time as now |
| `friday` or `on 24 march` | 12:00                |
| `tomorrow morning`        | 8:00                 |
| `at noon`                 | 12:00                |
| `tomorrow afternoon`      | 15:00                |
| `tomorrow evening`        | 20:00                |
| `tonight`                 | 22:00                |

[Repeating reminders](/docs/repeating-reminders/#default-times) use 9:00 unless you say otherwise.

## Common pitfalls

- **`3/4` depends on your timezone.** It's April 3rd almost everywhere, but March 4th if your [timezone](/docs/commands/timezone/) is in the US or the Philippines, where the month comes first. Write `3 april` or `3.4.2027` to be safe. Dates separated by dots always start with the day
- **Dates with dots need a year.** `24.3.2027` works, `24.3.` doesn't
- **English only.** `morgen um 9` isn't understood
- **One exact time.** `between 9am and 5pm` and `tomorrow at 9am and 9pm` are rejected. Only [repeating reminders](/docs/repeating-reminders/#several-times-per-day) can have several times
- **Reminder in the past.** `yesterday at 9am` is rejected
- **A time of day needs a bit more.** `game night friday at 8pm` is a reminder for "game night", so `evening` on its own belongs to the text as well. Write `this evening`, `in the evening` or `friday evening`
- **Some times are part of the text.** `friday book a table for 8pm` reminds you on Friday to book a table for 8pm. If you want to be reminded at that time, use `at 8pm`

> **Not sure?** Have a look at the preview above the text field while you're typing `/remindme`. It shows the exact date and what's left of your text.

## Other timezones

Times are always in [your timezone](/docs/commands/timezone/). To use a different one only once, you can add it to the time: `call with the team at 9am EST tomorrow`.
