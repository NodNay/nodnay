/* A small stand-in for NodNay, for tests on your own computer: the same addresses and the same answers, with one
 * pretend person who answers. Nothing leaves your computer. `answer(ask)` returns "approve", "deny", or
 * { decision: "approve", edited_details }. */
import { createServer } from "node:http";

const ORDER = ["LOW", "MEDIUM", "HIGH", "SEVERE"];
const tool = (name) => ({ name, description: name, inputSchema: { type: "object" } });

export async function standIn({ email = "sam@example.com", answer = () => "approve", id = "cli_test", secret = "test" } = {}) {
  const basic = `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`;
  const agents = new Map(), asks = new Map();
  let linked = false, n = 0;

  const declare = (agent, abilities) => {
    const list = abilities.map((a) => ({ key: a.key, description: a.description, severity: a.severity ?? "MEDIUM" }));
    agents.set(agent, list); return list;
  };
  // the first look asks the person to connect; they say yes
  const find = (who) => { if (who !== email) return { status: "none" }; if (linked) return { status: "linked", user: "xid_test" }; linked = true; return { status: "pending" }; };
  const ask = (a) => {
    const known = agents.get(a.agent)?.find((x) => x.key === a.capability);
    const severity = ORDER[Math.max(ORDER.indexOf(known?.severity ?? "HIGH"), ORDER.indexOf(a.severity ?? "LOW"))];
    const i = { id: `int_${++n}`, severity, reasons: [], risk: {}, state: ORDER.indexOf(severity) < 2 ? "allowed" : "pending", asked: a };
    asks.set(i.id, i); return i;
  };
  const decide = (i) => {
    if (i.state !== "pending") return i;
    const said = answer(i.asked), d = typeof said === "string" ? { decision: said } : said;
    i.state = d.decision === "deny" ? "denied" : d.edited_details ? "edited" : "approved"; i.decision = d; return i;
  };
  const word = (i) => ({ answer: i.state === "pending" ? "wait" : i.state === "denied" ? "stop" : "go", request: i.id, state: i.state, severity: i.severity,
    shown_only: i.state === "allowed", ...(i.decision?.edited_details ? { use_details: i.decision.edited_details } : {}) });

  const server = createServer(async (req, res) => {
    let raw = ""; for await (const c of req) raw += c;
    const b = raw ? JSON.parse(raw) : {}, path = new URL(req.url, "http://x").pathname, auth = req.headers.authorization;
    const send = (status, body) => { res.writeHead(status, { "content-type": "application/json" }); res.end(JSON.stringify(body)); };
    if (path === "/oauth/token") return b.client_id === id && b.client_secret === secret ? send(200, { access_token: "tok", token_type: "Bearer", expires_in: 900 }) : send(401, { error: "invalid_client" });
    if (auth !== basic && auth !== "Bearer tok") return send(401, { error: "invalid_token" });
    if (path === "/mcp") {
      const ok = (result) => send(200, { jsonrpc: "2.0", id: b.id, result });
      if (b.method === "initialize") return ok({ protocolVersion: "2025-06-18", capabilities: { tools: {} }, serverInfo: { name: "nodnay", version: "stand-in" } });
      if (b.method === "tools/list") return ok({ tools: ["nodnay_declare_agent", "nodnay_find_person", "nodnay_ask", "nodnay_check_answer"].map(tool) });
      const a = b.params?.arguments ?? {}; let out;
      if (b.params?.name === "nodnay_declare_agent") out = { agent: a.agent, abilities: declare(a.agent, a.abilities) };
      else if (b.params?.name === "nodnay_find_person") { const f = find(a.email); out = { status: f.status, ...(f.user ? { person: f.user } : {}) }; }
      else if (b.params?.name === "nodnay_ask") { const i = ask({ user: a.person, agent: a.agent, capability: a.action, summary: a.summary, details: a.details, severity: a.severity }); out = word(a.wait_seconds === 0 ? i : decide(i)); }
      else out = word(decide(asks.get(a.request)));
      return ok({ content: [{ type: "text", text: JSON.stringify(out) }], isError: false });
    }
    const m = /^\/v1\/(agents|discovery\/users|intents)(?:\/([\w-]+))?(?:\/(push|await))?$/.exec(path);
    if (m?.[1] === "agents") return send(200, { id: m[2], abilities: declare(m[2], b.abilities) });
    if (m?.[1] === "discovery/users") return send(200, find(b.user_ref?.value));
    if (m?.[1] === "intents" && !m[2]) return send(200, ask(b));
    if (m?.[3] === "push") return send(200, {});
    if (m?.[3] === "await") return send(200, decide(asks.get(m[2])));
    send(404, { error: "not_found" });
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  return { base: `http://127.0.0.1:${server.address().port}`, id, secret, email, asks, close: () => server.close() };
}
