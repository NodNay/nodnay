# SDK

For code that calls NodNay directly. No other packages needed. JavaScript (Node 18+) or Python (3.10+).

```bash
npm install github:nodnay/nodnay
pip install "git+https://github.com/nodnay/nodnay#subdirectory=sdk/python"
```

Put your keys in `NODNAY_CLIENT_ID` and `NODNAY_CLIENT_SECRET`, never in code.

## JavaScript

```js
import { NodNay } from "nodnay";

const nodnay = new NodNay({
  clientId: process.env.NODNAY_CLIENT_ID,
  clientSecret: process.env.NODNAY_CLIENT_SECRET,
});

await nodnay.declareAgent("clerk", {
  display_name: "Shop clerk",
  abilities: [{ key: "order.refund", description: "Refund an order", severity: "HIGH" }],
});

const user = await nodnay.resolveUser("email", "sam@example.com"); // null: not connected yet

const answer = await nodnay.guard({
  user, agent: "clerk", capability: "order.refund",
  summary: "Refund 40 USD to Sam for order 1182",
  details: { amount: 40, order: "1182" },
  wait: 120000, // milliseconds to wait for the person
});

if (answer.allowed) await refund(answer.details); // they may have changed the amount
```

## Python

```python
import os
from nodnay import NodNay

nodnay = NodNay(client_id=os.environ["NODNAY_CLIENT_ID"],
                client_secret=os.environ["NODNAY_CLIENT_SECRET"])

nodnay.declare_agent("clerk", display_name="Shop clerk", abilities=[
    {"key": "order.refund", "description": "Refund an order", "severity": "HIGH"}])

user = nodnay.resolve_user("email", "sam@example.com")  # None: not connected yet

answer = nodnay.guard(user, "clerk", "order.refund",
                      details={"amount": 40, "order": "1182"}, wait_ms=120000)

if answer.allowed:
    refund(answer.details)  # they may have changed the amount
```

## With your model's tool calls

Wrap your tools once. Each call asks first, and a refused call comes back as an ordinary tool result.

```js
import { createAnthropicGuard } from "nodnay/anthropic"; // also nodnay/openai, nodnay/gemini

const tools = createAnthropicGuard(nodnay, { user, agent: "clerk", wait: 120000 }).register([{
  name: "refund_order", description: "Refund an order", capability: "order.refund",
  input_schema: { type: "object", properties: { amount: { type: "number" } } },
  run: ({ amount }) => refund(amount),
}]);

// tools.anthropicTools goes into messages.create; then, for each tool_use block:
const result = await tools.dispatch(block);
```

Python has the same for Claude, OpenAI, Gemini, LangGraph and CrewAI in `nodnay.adapters`.
