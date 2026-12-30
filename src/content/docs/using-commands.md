---
title: Using commands
description: Create, find, edit and cancel reminders. Everything you need for day to day use.
section: Start here
order: 2
tags: [basics]
---

## At a glance

| I want to…                      | Use                                                                               |
| ------------------------------- | --------------------------------------------------------------------------------- |
| create a reminder               | [`/remindme`](/docs/commands/remindme/), or a direct message to Chronos           |
| be reminded of a message        | [Right-click → Apps → Remind me about this](/docs/commands/remind-me-about-this/) |
| see all of my reminders         | [`/list-reminders`](/docs/commands/list-reminders/)                               |
| find a single reminder          | [`/show-reminder`](/docs/commands/show-reminder/)                                 |
| get an overview every day       | [`/daily-summary`](/docs/commands/daily-summary/)                                 |
| change all of my settings       | [`/settings`](/docs/commands/settings/)                                           |
| set my timezone                 | [`/timezone`](/docs/commands/timezone/)                                           |
| change my snooze buttons        | [`/snooze-presets`](/docs/commands/snooze-presets/)                               |
| change the settings of a server | [`/server-settings`](/docs/commands/server-settings/)                             |
| moderate reminders in a server  | [`/server-reminders`](/docs/commands/server-reminders/)                           |
| share an idea or a problem      | [`/feedback`](/docs/commands/feedback/)                                           |
| see or delete what's stored     | [`/privacy`](/docs/commands/privacy/)                                             |
| see a quick overview in Discord | [`/help`](/docs/commands/help/)                                                   |

## Create a reminder

There are three ways, all of which understand the same [dates and times](/docs/dates-and-times/):

- **Command:** `/remindme book flights tomorrow at 5pm`
- **Direct message:** open the chat with Chronos and write `book flights tomorrow at 5pm`
- **From a message:** right-click it (or press and hold on your phone), then choose _Apps → Remind me about this_

The order doesn't matter: `tomorrow at 5pm book flights` and `tomorrow book flights at 5pm` are the same. You can also start with "remind me to", Chronos removes it for you.

## Shortcuts in direct messages

Commands can be tedious to type on a phone. In direct messages to Chronos, some shorthands can be used:

| Send       | To see                                                                           |
| ---------- | -------------------------------------------------------------------------------- |
| `list`     | all of your reminders, like [`/list-reminders`](/docs/commands/list-reminders/)  |
| `upcoming` | what's planned this week, like [`/daily-summary`](/docs/commands/daily-summary/) |
| `recent`   | what was [done or canceled](#bring-a-reminder-back) in the last 7 days           |
| `settings` | [all of your settings](/docs/commands/settings/), including your timezone        |
| `help`     | a [quick overview](/docs/commands/help/)                                         |

`privacy` and `feedback` work too, and so do variations like `show my reminders` or `what's coming up?`. As soon as there's more than just the shortcut phrases on their own, like `list groceries tomorrow`, it will turn into a reminder.

## Change a reminder

After creating a reminder, you'll see a card with all details. To get back to it later, use `/list-reminders` and press _Open_.

| Button                                                     | What it does                                                                                                                                             |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ✏️ **Edit**                                                | Changes the text, the date or how often it repeats                                                                                                       |
| ✕ **Cancel**                                               | Cancels the reminder. Press _Undo_ if that was a mistake                                                                                                 |
| ⚙️ **More**                                                | Shows the options below. They stay open, so you can change several at once                                                                               |
| ✉️ **Send as DM instead** / 📢 **Send in channel instead** | Switches where the reminder is sent                                                                                                                      |
| 🔔 **Remind until done**                                   | Reminds you [again and again](/docs/receiving-reminders/#remind-until-done) until you press _Done_                                                       |
| ⏭️ **Skip next**                                           | Leaves out the next date of a [repeating reminder](/docs/repeating-reminders/#skip-a-date)                                                               |
| ⏱️ **Also remind…**                                        | Sends an [additional reminder](/docs/receiving-reminders/#remind-earlier) before it's due, e.g. 1 hour before. Choose it from the menu below the buttons |

Only the creator of a reminder can change it. In a channel, moderators can [cancel it](/docs/server-admins/#cancel-reminders-of-others).

## Bring a reminder back

Finished and canceled reminders are kept for 7 days. Open `/list-reminders`, press _Recently done_ and pick one to snooze it, or to restore it if it was canceled.
