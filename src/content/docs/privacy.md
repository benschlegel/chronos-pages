---
title: Privacy
description: What Chronos and this website store, how it's used and how to delete it.
section: Help
order: 3
tags: [help]
---

Chronos only stores what it needs to remind you and a few numbers that are used to get an estimate of how much it's used. Your data isn't sold or used for ads.

## What the bot stores

Discord identifies users, servers, channels and messages by a number (ID). Chronos saves these IDs, not your name or email address.

| What                 | Contains                                                                                                                                                                                                   | Kept until                                |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| Your reminders       | Text, date and its timezone, when to remind you earlier, the server and channel, who takes part or is mentioned (IDs, not names/account info) and a link to the message if you used _Remind me about this_ | 7 days after they're done or canceled     |
| Your settings        | Timezone, snooze buttons, daily summary, what you chose in [`/settings`](/docs/commands/settings/), whether you can receive direct messages and whether you were already asked for your timezone           | You [delete your data](#delete-your-data) |
| Settings of a server | The reminder channel and who can mention roles                                                                                                                                                             | An admin asks for them to be deleted      |
| Your feedback        | Text, date and your user ID, if you used [`/feedback`](/docs/commands/feedback/)                                                                                                                           | You [delete your data](#delete-your-data) |
| List of users        | Your user ID, to count how many people use Chronos                                                                                                                                                         | You [delete your data](#delete-your-data) |

Attachments are never stored. If you use _Remind me about this_ on a message that only has a file, its name is used as the text. While you're typing a long reminder, the text is kept in memory for the preview, but not saved in the database.

## Logs and statistics

Chronos keeps logs to find problems and errors. They contain which commands were used, but not by whom: your user ID, the text of your reminders and your account information are left out. If a reminder can't be sent, the ID of that reminder is logged to find out why.

To see which features are useful, Chronos counts how often each command is used and how many people use it per day. These are only totals. To not count anyone twice, user IDs are kept in memory until the end of the day, but who was active isn't saved.

## What the bot can see

Chronos can't read the messages in your server. It only sees:

- Commands and buttons you use, and what you enter there
- Direct messages you send to it
- Messages you use _Remind me about this_ on

Reminders in a channel can be seen by everyone in that channel. If you use `/remindme` in a server with Chronos, others can also see the confirmation with the text of your reminder, even if the reminder itself is sent via direct message. To avoid that, set `private` to _True_, send Chronos a direct message or use [Remind me about this](/docs/commands/remind-me-about-this/).

## No AI

Chronos doesn't use AI to parse reminders. Your text is being understood by fixed rules, using the open source library [chrono](https://github.com/wanasit/chrono) to find dates, with some further custom additions to support more dates and phrases. This happens in the bot itself, so your reminders are never sent to an AI service or used to train one.

Don't want to take my word for it? The [code is on GitHub](https://github.com/benschlegel/Chronos).

## This website

Visits are counted using [Plausible](https://plausible.io/data-policy), which runs on my own server. It doesn't use cookies and only shows totals, like the number of visits per page, the country, the type of device and which links were visited.

If you change the theme, your browser remembers it. This isn't sent anywhere.

The website is hosted by [Cloudflare](https://www.cloudflare.com/privacypolicy/), and Discord has its own [privacy policy](https://discord.com/privacy).

## Delete your data

Use [`/privacy`](/docs/commands/privacy/) to see what's stored about you. _Delete my data_ removes everything in the list above immediately. Reminders you share are handed over to the next person who joined. This doesn't include the settings of servers, or what others wrote about you in their own reminders.

If you only want to get rid of single reminders, cancel them using [`/list-reminders`](/docs/commands/list-reminders/) and they're deleted 7 days later.

Do you have a question, or can't you use Discord anymore? Send an email to [me@bschlegel.dev](mailto:me@bschlegel.dev).

If you [host Chronos yourself](/docs/self-hosting/), your data is only stored in your own database.
