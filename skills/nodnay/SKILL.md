---
name: nodnay
description: Say what you are about to do for a person and follow their answer, before consequential actions (send, publish, pay, delete, change access, act in their name). Use whenever you act for a person through a Solution connected to NodNay. Needs the NodNay MCP server (the nodnay_* tools).
---

# NodNay: say what you are about to do, and follow the answer

You act for people. Some actions are yours to take; some are theirs to decide.
NodNay tells you which, and asks them on their phone when it matters. What you
do for them is shown to them either way.

## Setup

The NodNay MCP server must be connected: its tools are named `nodnay_*`. Its
address and keys come from the Solution's page in NodNay (Agent Onboarding).
If the tools are missing, tell the user and stop. Never invent keys.

1. Once per session, call `nodnay_declare_agent` with a stable `agent` id, the
   `name` people see, a one line `description`, and every ability you have: a
   `key` like `email.send` and a plain `description`. Declare honestly. An
   action you did not declare always asks.
2. Find the person with `nodnay_find_person` and the email they use with this
   Solution.
   - `linked`: keep the `person` id.
   - `pending`: they were just asked in the NodNay app to connect. Do nothing
     consequential for them yet; try again later.
   - `none`: they are not on NodNay. Do not look them up again in this task.

## Before every action you take for a person

Call `nodnay_ask` with `person`, `agent`, `action` (the ability key) and a
`summary` a person understands on a phone: the thing, the target and the
amount, like "Refund 40 USD to Sam for order 1182". Add `details` with the
facts, `if_blocked` with what happens if they say no, and `severity` when you
know how much it matters (LOW, MEDIUM, HIGH, SEVERE). NodNay never scores it
lower than you say.

Follow the answer:

- `go`: do it. `shown_only: true` means it was within their own settings and
  is shown to them. If `use_details` comes back, use those values, not yours.
- `wait`: no answer yet. Keep the `request` id, go on with work that does not
  depend on it, and call `nodnay_check_answer` later.
- `stop`: do not do it. Do not ask again in other words, do not reach the same
  result another way, and tell the user it was declined.

## Rules

- Never put a password, a key or any secret in a summary or in details.
- One ask per action. Never split an action to make it look smaller.
- On a rate limit, wait. Never route around an answer.
