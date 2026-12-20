# For AI agents

If you act for a person, ask before actions that matter. Read [skills/nodnay/SKILL.md](skills/nodnay/SKILL.md) and follow it.

If you are adding NodNay to a project:

1. MCP client: add `https://api.nodnay.ai/mcp` as in [README.md](README.md). Own code: use the [SDK](docs/sdk.md).
2. Read keys from `NODNAY_CLIENT_ID` and `NODNAY_CLIENT_SECRET`. Never write them into a file. If they are missing, ask the person to make them at https://nodnay.com/discern/onboarding.
3. Declare every ability the agent has, in plain words.
4. Put the ask directly before the action, not at the start of the task.
5. Act only on `go` (or `allowed`), with the details that came back.
6. Tests: `npm test`.
