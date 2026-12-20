/* A shop agent that asks before it refunds.
 * Keys: NODNAY_CLIENT_ID, NODNAY_CLIENT_SECRET. Person: NODNAY_PERSON, the email of your own NodNay account. */
import { NodNay } from "../sdk/js/index.mjs"; // in your project: from "nodnay"

const { NODNAY_CLIENT_ID, NODNAY_CLIENT_SECRET, NODNAY_PERSON, NODNAY_API } = process.env;
const nodnay = new NodNay({ clientId: NODNAY_CLIENT_ID, clientSecret: NODNAY_CLIENT_SECRET, apiBase: NODNAY_API });

await nodnay.declareAgent("clerk", {
  display_name: "Shop clerk",
  description: "Looks after orders",
  abilities: [
    { key: "order.read", description: "Read an order", severity: "LOW" },
    { key: "order.refund", description: "Refund an order", severity: "HIGH" },
  ],
});

const user = await nodnay.resolveUser("email", NODNAY_PERSON);
if (!user) {
  console.log("Open NodNay and say yes to connecting this product, then run this again.");
  process.exit(0);
}

const answer = await nodnay.guard({
  user, agent: "clerk", capability: "order.refund",
  summary: "Refund 40 USD to Sam for order 1182",
  if_blocked: "Sam is told a person will look at it.",
  details: { amount: 40, order: "1182" },
  wait: 120000,
});

console.log(answer.allowed ? `Refunding ${answer.details.amount} USD.` : `Not refunding: ${answer.state}.`);
