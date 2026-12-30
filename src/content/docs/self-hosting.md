---
title: Self-hosting
metaTitle: Self-host a Discord reminder bot
description: Run your own Chronos bot using Docker or Bun.
section: Help
order: 2
tags: [setup, hosting]
---

Chronos is open source (AGPL-3.0), so you can run your own copy of it.

## What you need

- A Discord application (free)
- Either [Docker](https://docs.docker.com/get-started/get-docker/), or [Bun](https://bun.sh) 1.3 or newer and a MongoDB server 4.4 or newer

## Create the application

1. Create an application in the [developer portal](https://discord.com/developers/applications)
2. On the page _Installation_, enable _User Install_ and _Guild Install_, and choose _Discord Provided Link_
3. Set the default install settings:
   - **User Install:** the scope `applications.commands`
   - **Guild Install:** the scopes `applications.commands` and `bot`, with the permissions _View Channels_, _Send Messages_, _Send Messages in Threads_ and _Embed Links_. Add _Mention Everyone_ if reminders should be able to mention all roles
4. On the page _Bot_, press _Reset Token_ and copy the token
5. Open the install link to add the bot to your server or account

Privileged intents aren't required. The description on the page _General Information_ is also the bio of your bot.

## Run it with Docker

```bash
git clone https://github.com/benschlegel/Chronos.git
cd Chronos
cp .env.example .env
cp docker-compose.example.yml docker-compose.yml
```

Add your token to `.env`, and change `TZ` in `docker-compose.yml` to your timezone. Then start the bot along with its database:

```bash
docker compose up -d --build
```

The commands are registered automatically.

> **Already have a database?** Remove `MONGO_URI` from `docker-compose.yml` to use the one in your `.env`.

## Run it with Bun

```bash
git clone https://github.com/benschlegel/Chronos.git
cd Chronos
bun install
cp .env.example .env
```

Add your token and the address of your database to `.env`, then start the bot:

```bash
bun run bot
```

For development, copy the file to `.env.development` and use `bun start` instead.

## Settings

| Variable           | Meaning                                                                                                          |
| ------------------ | ---------------------------------------------------------------------------------------------------------------- |
| `TOKEN`            | Token of your bot                                                                                                |
| `MONGO_URI`        | Address of the database, e.g. `mongodb://localhost:27017`                                                        |
| `DEFAULT_TIMEZONE` | _Optional._ For everyone who hasn't used `/timezone`, e.g. `Europe/Vienna`. Defaults to the timezone of the host    |
| `DEV`              | _Optional._ `true` uses a separate database. Never set this in production                                        |

## Update

```bash
git pull
docker compose up -d --build
```

Without Docker, run `bun install` and restart the bot. Have a look at the [changelog](/changelog/) before updating to a new major version.

> **One bot per database.** Don't change the database manually while the bot is running. It keeps data in memory, so changes can take up to 10 minutes to be noticed.

## Scalability

A small server should be enough, even for a few hundred users:

- **No open ports.** The bot connects to Discord by itself, so you don't need port forwarding, and people who use it can't see your IP address. Don't open the port of the database either
- **Short outages are fine.** Without internet or power, nothing is sent. Once it's back, overdue reminders are sent with a note that they're late. Only if the bot keeps running without internet for more than 24 hours, it gives up on the reminders it couldn't send
- **Back up the database.** It contains every reminder, so a broken disk would lose all of them

## Read feedback

Everything sent using [`/feedback`](/docs/commands/feedback/) is saved in your database:

```bash
docker exec chronos-mongo mongosh Chronos --quiet --eval "db.feedback.find().sort({ createdAt: -1 })"
```

## Common problems

- **`missing environment variables`:** `TOKEN` or `MONGO_URI` is missing. `bun run bot` uses `.env`, while `bun start` uses `.env.development`
- **`could not log in, check TOKEN`:** create a new token in the developer portal
- **`could not connect to MongoDB`:** check the address, and whether the database is running
