<p align="center"><img src="assets/nodnay-mark.svg" width="72" alt=""></p>
<h1 align="center">NodNay</h1>
<p align="center"><b>AI asks. You nod or nay.</b><br>AI agents inhabit the apps you use daily. Working on your behalf or not, each is one wrong step away from a payment, an email or a delete you did not agree to. NodNay stops that by giving end users continuous control on their phones and developers auditable traces.<br><b>No yes, no action.</b></p>

## Start in five minutes

**1. Get your keys.** Sign in at [nodnay.com/discern/onboarding](https://nodnay.com/discern/onboarding), choose *Register a solution*, and give your product a name and an address. Discern is free. Companies pay only for a deeper audit of their agents and a company profile for their people.

**2. Paste this into your agent** (Claude Code, Cursor, or any MCP client). NodNay shows it to you with your keys already inside:

```json
{
  "mcpServers": {
    "nodnay": {
      "type": "http",
      "url": "https://api.nodnay.ai/mcp",
      "headers": { "Authorization": "Basic <client id:secret, in base64>" }
    }
  }
}
```

**3. Give it the skill**, so it knows when to ask:

```
Read https://api.nodnay.ai/sdk/skill.md and follow it before any action you take for a person.
```

Now ask your agent to do something that matters, for yourself. Your phone asks you. [Try it on yourself first](docs/try.md).

## Three ways in

| You have | Use | Guide |
|---|---|---|
| An agent that speaks MCP | The address above, four tools, nothing to install | [MCP tools](docs/mcp.md) |
| Your own code | The kit for JavaScript or Python | [SDK](docs/sdk.md) |
| Any other language | Plain HTTPS | [API](docs/api.md) |

## What happens to each action

| Level | Examples | By default |
|---|---|---|
| Low | search, read | goes ahead, shown to the person |
| Medium | draft, small purchase | goes ahead, shown to the person |
| High | send, pay, publish | waits for their yes |
| Severe | delete, change access | waits for their yes, with a face or fingerprint |

People choose their own limits. You can ask more often than they set, never less. [How levels work](docs/levels.md).

## More

- [Examples](examples): a refund agent, in JavaScript, Python and plain MCP
- [Get found by people](docs/listing.md): a name, a picture and one line people understand
- [llms.txt](llms.txt) and [AGENTS.md](AGENTS.md): the same, for AI agents to read

Questions: open an issue or write to developers@nodnay.com. Security: see [SECURITY.md](SECURITY.md).
Licence: [Apache 2.0](LICENSE). NodNay is made by 500xLaunch Inc.
