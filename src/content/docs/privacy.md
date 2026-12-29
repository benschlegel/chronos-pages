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

| What                 | Contains                                                                                                                                                      | Kept until                            |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| Your reminders       | Text, date, the server and channel, who takes part or is mentioned (IDs, not names/account info) and a link to the message if you used _Remind me about this_ | 7 days after they're done or canceled |
| Your settings        | Timezone, snooze buttons, daily summary, whether you can receive direct messages and whether you were already asked for your timezone                         | You ask for them to be deleted        |
| Settings of a server | The reminder channel and who can mention roles                                                                                                                | An admin asks for them to be deleted  |
| List of users        | Your user ID, to count how many people use Chronos                                                                                                            | You ask for it to be deleted          |

Chronos also keeps logs to find problems and errors. They can contain your user ID and which commands you used, but not the text of your reminders.

## What the bot can see

Chronos can't read the messages in your server. It only sees:

- Commands and buttons you use, and what you enter there
- Direct messages you send to it
- Messages you use _Remind me about this_ on

Reminders in a channel can be seen by everyone in that channel. If you use `/remindme` in a server with Chronos, others can also see the confirmation with the text of your reminder, even if the reminder itself is sent via direct message. For something private, send Chronos a direct message or use [Remind me about this](/docs/commands/remind-me-about-this/).

## This website

Visits are counted using [Plausible](https://plausible.io/data-policy), which runs on my own server. It doesn't use cookies and only shows totals, like the number of visits per page, the country, the type of device and which links were visited.

If you change the theme, your browser remembers it. This isn't sent anywhere.

The website is hosted by [Cloudflare](https://www.cloudflare.com/privacypolicy/), and Discord has its own [privacy policy](https://discord.com/privacy).

## Delete your data

Cancel your reminders using [`/list-reminders`](/docs/commands/list-reminders/) and they're deleted 7 days later. For everything else, or if you'd like to know what's stored about you, send an email to [me@bschlegel.dev](mailto:me@bschlegel.dev) with your [Discord user ID](https://support.discord.com/hc/en-us/articles/206346498).

If you [host Chronos yourself](/docs/self-hosting/), your data is only stored in your own database.
