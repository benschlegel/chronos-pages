---
title: Troubleshooting
description: Solutions for common problems, error messages and limits.
section: Help
order: 1
tags: [help, permissions]
---

## The reminder came at the wrong time

Most likely, your timezone isn't set. Use [`/timezone`](/docs/commands/timezone/) without any options to see the current one and use it with a city to change it. If necessary, press _Move reminders_ to [correct your existing ones](/docs/commands/timezone/#existing-reminders).

If the timezone is right, compare your reminder with [Dates and times](/docs/dates-and-times/). A common example is something like `3/4`, which is April 3rd or March 4th [depending on your timezone](/docs/dates-and-times/#common-pitfalls).

## I don't get direct messages

Chronos can only message you if you allow it:

1. Right-click a server you share with Chronos and open _Privacy Settings_
2. Turn on _Direct Messages_
3. Make sure you haven't blocked Chronos

If you don't share a server, [add Chronos to your account](/docs/getting-started/#1-add-chronos).

## What the error messages mean

| Message                                                                  | What to do                                                                                                                                          |
| ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| _I couldn't find out when to remind you_                                 | Add a date, e.g. `in 2 hours`. Make sure your reminder is in English and follows the [Dates and times](/docs/dates-and-times/) format               |
| _That's in the past_                                                     | Choose a later date, or add the year                                                                                                                |
| _I don't understand how often to repeat this_                            | See [what isn't supported](/docs/repeating-reminders/#what-isnt-supported)                                                                          |
| _I need an exact time_                                                   | Write a single time instead of `between 9am and 5pm`. Only [repeating reminders](/docs/repeating-reminders/#several-times-per-day) can have several |
| _That's a bit too often_                                                 | Reminders can repeat every 15 minutes at most                                                                                                       |
| _I don't understand when this should end_                                | Use a date like `until 5 june`. `until 5pm` only works for hourly reminders                                                                         |
| _That would end before it repeats even once_                             | Choose a later end, or leave it out                                                                                                                 |
| _This reminder is due too soon for that_ or _repeats too often for that_ | Choose a shorter time for the [earlier reminder](/docs/receiving-reminders/#remind-earlier)                                                         |
| _I'm not allowed to send messages in this channel_                       | Ask an admin to check the [permissions](/docs/server-admins/#permissions), or use a direct message                                                  |
| _You're not allowed to send messages in this channel_                    | Reminders can't be used to write where you can't. Use a direct message                                                                              |
| _Private reminders are always sent via DM_                               | Leave out `private` to send a reminder in the channel or to mention someone                                                                         |
| _I'm not a member of this server or chat_                                | Only direct messages work here. [Add Chronos to the server](/docs/getting-started/#1-add-chronos) to use channels and mentions                      |
| _You already have 200 reminders_                                         | Cancel some of them, or wait until they're done                                                                                                     |
| _This reminder isn't active anymore_                                     | It was already sent or canceled. Look for it in _Recently done_                                                                                     |
| _Canceled by a moderator_                                                | Somebody who can manage messages in the channel [canceled it](/docs/server-admins/#cancel-reminders-of-others). Ask them why                        |

## The commands don't show up

- Restart Discord, new commands sometimes take a moment to update
- Ask an admin if the commands are [restricted](/docs/server-admins/#restrict-commands) to certain channels or roles
- Make sure that you have the permission _Use Application Commands_

## Limits

|                          |                                       |
| ------------------------ | ------------------------------------- |
| Length of a reminder     | 1000 characters                       |
| People per reminder      | 50                                    |
| Active reminders         | 200 for each user                     |
| Feedback                 | 3 times a day                         |
| Times per day            | 10 for each repeating reminder        |
| Time between repetitions | At least 15 minutes                   |
| _Remind until done_      | Every 10 minutes, for up to two hours |
| Earlier reminder         | 10 minutes to 1 week before           |
| Snooze buttons           | 3, plus _Custom…_                     |
| _Recently done_          | 7 days                                |

## What Chronos stores

Your reminders, your settings and a few IDs from Discord. Reminders are deleted 7 days after they're done or canceled.

Chronos can't read the messages in your server. It only sees what you send to it, and messages you use _Remind me about this_ on. The [source code](https://github.com/benschlegel/Chronos) is public if you want to check.

Use [`/privacy`](/docs/commands/privacy/) to see what's stored about you, or read more on the [privacy](/docs/privacy/) page.

## Still stuck?

Join the <a href="/discord" data-astro-prefetch="false">support server</a> and ask your question there.

You can also report a problem using [`/feedback`](/docs/commands/feedback/), but you won't get an answer to it. If you'd rather not join a server, open an [issue on GitHub](https://github.com/benschlegel/Chronos/issues) or send an email to [me@bschlegel.dev](mailto:me@bschlegel.dev).
