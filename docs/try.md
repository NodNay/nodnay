# Try it on yourself first

You are the first person your agent asks. No test data, no extra setup.

1. Make your free account at [nodnay.com](https://nodnay.com) and connect your agent ([README](../README.md)).
2. Tell your agent:

   ```
   Use NodNay. Declare yourself, find me by my email <the one you use on nodnay.com>,
   then ask me before you refund 40 USD for order 1182. Mark it HIGH.
   ```

3. The first time, NodNay asks you to connect your own product. Say yes, then have the agent look you up again.
4. The refund appears under **Waiting for you**. Say yes or no. Your agent gets the answer within seconds.

What to check:

| You do | Your agent gets | It should |
|---|---|---|
| Approve | `go` | do it |
| Approve with a changed amount | `go` with `use_details` | use your values, not its own |
| Refuse | `stop` | not do it, and say so |
| Nothing | `wait`, later `stop` | carry on with other work |

## Without any account

`npm test` in this repository plays the whole conversation against a small stand-in on your computer. Nothing is sent anywhere.
