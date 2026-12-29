---
title: Repeating reminders
description: Daily, on specific days, every other week or once a year. Can be used with an end date.
section: Guides
order: 2
featured: true
tags: [repeating, reference]
---

Add _every_ to your reminder, and it repeats:

```txt
/remindme standup every weekday at 9:30
```

## What you can write

| Repeats                 | Examples                                                                      |
| ----------------------- | ----------------------------------------------------------------------------- |
| Daily                   | `vitamins every day at 8am`, `backup daily at 8am`, `vitamins every morning`  |
| Every few days          | `water plants every 3 days at 6pm`                                            |
| On certain days         | `gym every monday and thursday at 7pm`, `gym every monday to thursday at 7am` |
| On weekdays or weekends | `standup every weekday at 9:30`, `clean every weekend at 10am`                |
| Every other week        | `report every other friday at 4pm`, `report every 2 weeks on friday at 4pm`   |
| Monthly                 | `pay rent on the 1st of every month`, `pay rent monthly on the 5th`           |
| Every few months        | `check smoke detector every 3 months at 10am`                                 |
| Yearly                  | `birthday of bob every year on march 24th`                                     |
| Within a day            | `drink water every 2 hours`, `stretch every 90 minutes`                       |

Reminders can repeat every 15 minutes at most. In shorter months, a reminder on the 31st is sent on the last day.

## Default times

| You write                      | Time                          |
| ------------------------------ | ----------------------------- |
| `every day`, `every monday`, … | 9:00                          |
| `every morning`                | 8:00                          |
| `every afternoon`              | 15:00                         |
| `every evening`                | 19:00                         |
| `every night`                  | 22:00                         |
| `every 2 hours`                | For the first time in 2 hours |

## Set a start

Put the start right before the time: `gym every day starting next monday at 9am`.

## Set an end

Without an end, reminders repeat until you cancel them. Use _until_ or _for_ to change that:

| You write                                             | Last reminder                        |
| ----------------------------------------------------- | ------------------------------------ |
| `standup every weekday at 9:30 until 5 june`          | June 5th, or the last weekday before |
| `standup every weekday at 9:30 until june`            | End of May                           |
| `standup every weekday at 9:30 until the end of june` | End of June                          |
| `take antibiotics every day at 8am for 10 days`       | After 10 days                        |
| `drink water every hour until 5pm`                    | Today at 17:00                       |

Durations below a day belong to the text, so `meditate for 10 minutes every day at 7am` works like you'd expect.

## Skip a date

You're on vacation next week? Open the reminder using [`/list-reminders`](/docs/commands/list-reminders/) and press _⏭️ Skip next_. Everything after that stays the same. Press it several times to skip more.

## Change or stop

- Press _🔁 Edit or stop repeating_ below any repeating reminder you receive, or open it in `/list-reminders`
- **To change it**, press _Edit_. An empty _Repeat?_ field turns it into a one-time reminder
- **To stop it**, press _Cancel reminder_

Snoozing only affects the current reminder. The next one is sent at its usual time.

## What isn't supported

Chronos tells you if it doesn't understand how often to repeat something. These don't work, but there's often another way:

| Instead of                           | Use                                                     |
| ------------------------------------ | ------------------------------------------------------- |
| `every first monday of the month`    | `every 4 weeks on monday` comes close                   |
| `twice daily`                        | Two reminders, e.g. `every morning` and `every evening` |
| `on the 1st and 15th of every month` | Two reminders, one for each day                         |
| `every day except sunday`            | `every monday to saturday`                              |
| `every quarter`                      | `every 3 months`                                        |
| `every 1.5h`                         | `every 90 minutes`                                      |
