/* The four MCP tools, called by hand, to see what your agent sees. No packages.
 * Keys: NODNAY_CLIENT_ID, NODNAY_CLIENT_SECRET. Person: NODNAY_PERSON, the email of your own NodNay account. */
const { NODNAY_CLIENT_ID, NODNAY_CLIENT_SECRET, NODNAY_PERSON, NODNAY_API = "https://api.nodnay.ai" } = process.env;
const authorization = `Basic ${Buffer.from(`${NODNAY_CLIENT_ID}:${NODNAY_CLIENT_SECRET}`).toString("base64")}`;

let id = 0;
async function tool(name, args) {
  const r = await fetch(`${NODNAY_API}/mcp`, {
    method: "POST", headers: { "content-type": "application/json", authorization },
    body: JSON.stringify({ jsonrpc: "2.0", id: ++id, method: "tools/call", params: { name, arguments: args } }),
  });
  const { result, error } = await r.json();
  if (error || result.isError) throw new Error(error?.message ?? result.content[0].text);
  return JSON.parse(result.content[0].text);
}

await tool("nodnay_declare_agent", { agent: "clerk", name: "Shop clerk", description: "Looks after orders",
  abilities: [{ key: "order.refund", description: "Refund an order", severity: "HIGH" }] });

const found = await tool("nodnay_find_person", { email: NODNAY_PERSON });
if (found.status !== "linked") {
  console.log("Open NodNay and say yes to connecting this product, then run this again.");
  process.exit(0);
}

let said = await tool("nodnay_ask", { person: found.person, agent: "clerk", action: "order.refund",
  summary: "Refund 40 USD to Sam for order 1182", details: { amount: 40, order: "1182" },
  if_blocked: "Sam is told a person will look at it." });
while (said.answer === "wait") said = await tool("nodnay_check_answer", { request: said.request });

console.log(said.answer === "go" ? `Refunding ${said.use_details?.amount ?? 40} USD.` : "Not refunding.");
