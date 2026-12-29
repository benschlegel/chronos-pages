---
title: Version 2.0
description: Repeating reminders, timezones, snoozing, editing, daily summaries and much more reliable delivery.
author: Ben Schlegel
pubDatetime: 2026-12-25
tags: [release]
---

Version 2 turns Chronos from a work in progress into a reliable, feature rich reminder bot. The main goals were to never silently lose a reminder, to support local time zones, improve natural language parsing, and to make reminders easy to manage after they've been created.

## New features

- Repeating reminders, e.g. `standup every weekday at 9:30`
- Personal timezones via `/timezone`
- Snoozing of due reminders, with presets or a custom time
- Editing of text, date and repetition
- Undo for canceled reminders
- "Remind me about this" in the context menu of messages
- `/daily-summary` with upcoming reminders, optionally as a daily DM
- `/server-settings` for a default reminder channel and role mention rules
- Installation to a user account, for use in servers and group chats without the bot
- Date preview and suggested times while typing in `/remindme`
- `deliver-in-dm` option for `/remindme`
- Reminder search in `/show-reminder`
- Reminder selection directly from `/list-reminders`

## Improvements

- Check for due reminders every 5 seconds instead of every minute
- Retries for up to 24 hours during temporary outages
- DM as fallback for unavailable channels, and the other way around
- Note on reminders that are sent late
- Clearer error messages, with examples for dates that aren't understood
- Redesigned reminder messages and lists, with dates in the viewer's local time
- Graceful shutdown, without interrupting reminders that are being sent
- Database indexes for faster lookups

## Fixes

- One unavailable channel blocking other due reminders
- Missing reminders for some recipients after a partially failed DM delivery
- Reminders accepted for dates in the past
- Wrong times for reminders scheduled across a daylight saving change
- Broken role mentions
- Startup failure if the metrics port is unavailable
- Error details missing from logs

## Privacy and permissions

- `/list-reminders` and `/show-reminder` only visible to the user
- Role mentions limited to members with permission to use them
- Channel delivery only selectable by members with write access, except for the server's default channel
- Reminders for several people only removable by their creator
- No more privileged intents (message content, server members)

## Migration

- No manual database migration, existing reminders and buttons still supported
- Bun 1.3 or newer and MongoDB 4.4 or newer required
- `CLIENT_ID` no longer needed
- Metrics off by default, `METRICS_PORT=80` for the previous behavior
- Default timezone taken from the host, `DEFAULT_TIMEZONE` or `TZ` to override
- _User Install_ to be enabled in the Discord developer portal for use without the bot in the server
- `.env.development` no longer copied into the Docker image, variables to be passed at runtime (see `docker-compose.example.yml`)
- App files moved to `/app` in the Docker image, relevant for custom volume mounts

## Known limitations

- No end date for repeating reminders
- At least 15 minutes between repetitions
- Up to 50 people per reminder

## Development

- Major dependency upgrades, including MongoDB driver, ESLint, TypeScript and Vitest
- New tests for date parsing, repetition, delivery and Discord interactions
- New `typecheck` and `lint` scripts
- `.env.example` and `docker-compose.example.yml` as setup templates
- Smaller production Docker image without development dependencies
- Bun lockfile only, `yarn.lock` removed
