# API

Base address: `https://api.nodnay.ai`. JSON in, JSON out.

| Call | What it does |
|---|---|
| `POST /oauth/token` | your keys for a short-lived token |
| `PUT /v1/agents/{agent}` | declare an agent and its abilities |
| `POST /v1/discovery/users` | find a person, or ask them to connect |
| `POST /v1/intents` | ask before an action |
| `GET /v1/intents/{id}/await?timeout=30000` | wait for the answer, up to 30 seconds |

```bash
TOKEN=$(curl -s https://api.nodnay.ai/oauth/token -H "content-type: application/json" \
  -d "{\"client_id\":\"$NODNAY_CLIENT_ID\",\"client_secret\":\"$NODNAY_CLIENT_SECRET\"}" | jq -r .access_token)

curl -s -X PUT https://api.nodnay.ai/v1/agents/clerk -H "authorization: Bearer $TOKEN" \
  -H "content-type: application/json" \
  -d '{"display_name":"Shop clerk","abilities":[{"key":"order.refund","description":"Refund an order","severity":"HIGH"}]}'

curl -s https://api.nodnay.ai/v1/discovery/users -H "authorization: Bearer $TOKEN" \
  -H "content-type: application/json" -d '{"user_ref":{"type":"email","value":"sam@example.com"}}'

curl -s https://api.nodnay.ai/v1/intents -H "authorization: Bearer $TOKEN" \
  -H "content-type: application/json" \
  -d '{"user":"xid_...","agent":"clerk","capability":"order.refund","summary":"Refund 40 USD to Sam for order 1182","details":{"amount":40,"order":"1182"}}'
```

`state` in the answer:

| State | Meaning |
|---|---|
| `allowed` | within the person's own limits: go ahead |
| `approved`, `edited` | they said yes; `edited` carries their values |
| `pending` | no answer yet |
| `denied`, `expired` | do not do it |

Too many calls answers `429` with how long to wait. Wait, then try again.
