# MCP tools

Address: `https://api.nodnay.ai/mcp` (HTTP). Sign in with `Authorization: Basic <client id:secret, in base64>`.

| Tool | Say | Get back |
|---|---|---|
| `nodnay_declare_agent` | `agent`, `name`, `description`, `abilities` | each ability with its level |
| `nodnay_find_person` | `email` | `linked` with a `person` id, `pending` or `none` |
| `nodnay_ask` | `person`, `agent`, `action`, `summary` | `go`, `wait` or `stop`, and a `request` id |
| `nodnay_check_answer` | `request` | `go`, `wait` or `stop` |

## Declare, once when the agent starts

```json
{
  "agent": "clerk",
  "name": "Shop clerk",
  "description": "Looks after orders",
  "abilities": [
    { "key": "order.read", "description": "Read an order" },
    { "key": "order.refund", "description": "Refund an order", "severity": "HIGH" }
  ]
}
```

List everything the agent can do. Anything you did not list always asks.

## Ask, before each action that matters

```json
{
  "person": "xid_...",
  "agent": "clerk",
  "action": "order.refund",
  "summary": "Refund 40 USD to Sam for order 1182",
  "details": { "amount": 40, "order": "1182" },
  "if_blocked": "Sam is told a person will look at it.",
  "wait_seconds": 25
}
```

- **go**: do it. If `use_details` comes back, use those values.
- **wait**: no answer yet. Keep `request` and call `nodnay_check_answer` later. `wait_seconds` is 0 to 30.
- **stop**: do not do it, and do not ask again in other words.

Never put a password or a key in `summary` or `details`.
