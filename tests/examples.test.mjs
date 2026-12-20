/* Every example, played from start to end against the stand-in: yes, yes with a changed amount, and no. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { standIn } from "./stand-in.mjs";

const ROOT = new URL("..", import.meta.url).pathname;
const run = (cmd, file, s) => new Promise((done) => execFile(cmd, [`examples/${file}`], {
  cwd: ROOT, timeout: 30000,
  env: { ...process.env, NODNAY_CLIENT_ID: s.id, NODNAY_CLIENT_SECRET: s.secret, NODNAY_PERSON: s.email, NODNAY_API: s.base },
}, (_e, out, err) => done(`${out}${err}`.trim())));

const SAID = [
  ["approve", () => "approve", /^Refunding 40 USD\.$/],
  ["approve with a changed amount", () => ({ decision: "approve", edited_details: { amount: 25, order: "1182" } }), /^Refunding 25 USD\.$/],
  ["refuse", () => "deny", /^Not refunding/],
];
for (const [cmd, file] of [["node", "refund.mjs"], ["python3", "refund.py"], ["node", "mcp.mjs"]]) {
  for (const [name, answer, want] of SAID) {
    test(`${file}: ${name}`, async (t) => {
      const s = await standIn({ answer }); t.after(() => s.close());
      assert.match(await run(cmd, file, s), /say yes to connecting/, "the first run asks the person to connect");
      assert.match(await run(cmd, file, s), want);
      assert.equal([...s.asks.values()][0].asked.summary, "Refund 40 USD to Sam for order 1182", "the person reads the agent's own sentence");
    });
  }
}

test("the Python adapters keep their promise", async () => {
  const out = await new Promise((done) => execFile("python3", ["tests/adapters.py"], { cwd: ROOT }, (e, o, x) => done(`${e ? "FAILED " : ""}${o}${x}`)));
  assert.match(out, /ALL ADAPTER CONTRACT CHECKS PASSED/);
});
