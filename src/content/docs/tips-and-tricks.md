---
title: Tips and tricks
description: Small things that make your life easier.
section: Guides
order: 5
tags: [basics]
---

## Answer that message later

You read a message on the go and can't answer right now? Right-click it (or press and hold), choose _Apps → Remind me about this_ and write `tonight`. The reminder links back to the original message and nobody else can see it.

## Skip the command

Pin the chat with Chronos and use it like a notepad. `buy milk in 2 hours` is all it takes. Send `list` or `upcoming` to see what's planned, there are [more shortcuts](/docs/using-commands/#shortcuts-in-direct-messages).

## Snooze like you think

The default buttons are 10 minutes, 1 hour and 1 day. With [`/snooze-presets`](/docs/commands/snooze-presets/) they can be anything, for example:

- `tonight`
- `tomorrow morning`
- `monday at 9am`

## Start the day with an overview

`/daily-summary enable time:7:30` sends you everything that's planned for the day and the week. There's no message if there's nothing planned.

## Plan something together

Create a reminder in a channel, e.g. `/remindme board games friday at 8pm`. Everyone who's interested presses _Remind me as well_, and all of you are mentioned once it starts.

## Keep a surprise

`/remindme buy a gift for bob friday at 5pm private:True` works in any channel, even if Bob is reading along.

## Time to prepare

`/remindme dentist monday at 3pm remind-early:1 hour before` reminds you twice, so you're not late.

## Never forget a birthday

`/remindme birthday of bob every year on march 24th` and you're set forever.

## Only what's yours

`/list-reminders show:Only direct messages` leaves out everything that's sent in servers.

## Find it by date

[`/show-reminder`](/docs/commands/show-reminder/) doesn't only search the text. Type `mar 2027` to see what's planned for that month.

## Remind yourself about nothing in particular

`/remindme in 10 minutes` works without any text.
