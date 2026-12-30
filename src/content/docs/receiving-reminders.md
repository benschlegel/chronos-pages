---
title: Receiving reminders
description: Snooze, finish or keep being reminded. How to handle due reminders.
section: Guides
order: 2
tags: [snooze, delivery]
---

## Where reminders are sent

By default, you get a direct message. To send a reminder in a channel instead, set `send-to` to _This channel_ in [`/remindme`](/docs/commands/remindme/), or press _⚙️ More → 📢 Send in channel instead_ afterwards. The `channel` option sends it in a different channel.

If that doesn't work out, Chronos tries the other way. Did someone delete the channel? You get a direct message. Did you turn off direct messages? You're mentioned in the channel the reminder was created in (if there is one), without revealing the text of private reminders.

## What you get

A short text, which is also what you see in the notification of your phone, and a card with the details:

- Your text and when it was due
- 🔁 How often it repeats and the next date, or whether this was the last time
- 🔔 Whether you're reminded again until it's done
- 🔗 The message it's about

## Snooze

Bad moment? Choose one of the buttons below the reminder: _Snooze 10 min_, _1 hour_, _1 day_, or _Custom..._ to enter any [date](/docs/dates-and-times/).

Always use the same ones? Pick your own with [`/snooze-presets`](/docs/commands/snooze-presets/), e.g. _tomorrow morning_.

If several people were reminded, press _💤 Snooze_ to see your own buttons. Nobody else can see them, and snoozing only affects you.

## Done

_✓ Done_ removes the message. If that was too quick, press _Undo_ within 30 seconds. After that, you'll still find it in [`/list-reminders`](/docs/commands/list-reminders/) under _Recently done_ for 7 days.

If several people were reminded in a channel, only the creator can remove the message.

## Remind until done

For things you really can't forget:

1. Set `until-done` to _True_ in [`/remindme`](/docs/commands/remindme/), or press _⚙️ More → 🔔 Remind until done_ on an existing reminder
2. Once it's due, Chronos reminds you every 10 minutes, for up to two hours
3. It stops as soon as you press _✓ Done_ or snooze it

Only the latest message is kept, so your chat doesn't fill up. If several people take part, everyone can press _Done_ for themselves. In a channel, it's done for all once the creator presses it.

## Remind earlier

Need some time to prepare? Get an additional reminder 10 minutes, 30 minutes, 1 hour, 1 day or 1 week before it's due:

- Use `remind-early` in [`/remindme`](/docs/commands/remindme/)
- For existing reminders, or those created via direct message or _Remind me about this_, press _⚙️ More_ and choose one from the menu

It has to fit between two repetitions, so 1 day before doesn't work for `every hour`.

## If something goes wrong

- **Discord has an outage:** Chronos tries again every minute, for up to 24 hours
- **Chronos was offline:** you get the reminder as soon as it's back, with a note that it's late. Repeating reminders aren't sent several times to catch up, and [earlier reminders](#remind-earlier) are skipped after 5 minutes
