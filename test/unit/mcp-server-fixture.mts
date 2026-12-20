// Test-only stdio MCP host fixture pinned to awai-os
// packages/itonami-mcp-app/server.mts (protocol 2025-11-25). It loads the
// operations module named by ITONAMI_MCP_APPS_JSON and exposes its MCP tools,
// app-only visibility, ui:// screens, and elicitation-gated writes.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createInterface } from "node:readline";

const registration = JSON.parse(readFileSync(process.env.ITONAMI_MCP_APPS_JSON!, "utf8"));
const apps: Array<{ prefix: string; mod: any }> = [];
for (const app of registration.apps) {
  const mod = await import(app.operations);
  if (mod.app.appId !== app.appId) throw new Error(`apps.json ${app.appId} does not match module ${mod.app.appId}`);
  apps.push({ prefix: app.prefix, mod });
}
const uri = (mod: any, screen: any) => `ui://${mod.app.appId}/${screen.id}`;
const tools = apps.flatMap(({ prefix, mod }) => mod.operations.map((operation: any) => ({
  name: `${prefix}_${operation.name}`,
  title: `${mod.app.title}: ${operation.title}`,
  inputSchema: operation.input,
  annotations: { readOnlyHint: operation.readOnly, destructiveHint: operation.destructive, openWorldHint: operation.openWorld },
  ...(operation.screen || operation.visibility ? { _meta: { ui: { ...(operation.screen ? { resourceUri: uri(mod, { id: operation.screen }) } : {}), ...(operation.visibility ? { visibility: operation.visibility } : {}) } } } : {}),
})));
const findTool = (name: string) => {
  for (const { prefix, mod } of apps) for (const operation of mod.operations) {
    if (`${prefix}_${operation.name}` === name) return { mod, operation };
  }
  return null;
};

let clientElicits = false;
let nextId = 1;
const pending = new Map<number, (message: any) => void>();
const send = (message: unknown) => process.stdout.write(`${JSON.stringify(message)}\n`);
const ask = (method: string, params: unknown) => new Promise<any>((resolveAsk) => {
  const id = nextId++;
  pending.set(id, resolveAsk);
  send({ jsonrpc: "2.0", id: `srv-${id}`, method, params });
});
const consent = async (mod: any, operation: any, args: any) => {
  if (!clientElicits) return false;
  const response = await ask("elicitation/create", {
    message: `${operation.consent ? operation.consent(args) : `${mod.app.title}: ${operation.title}`}\n（アプリ: ${mod.app.appId}、操作: ${operation.name}、今回の 1 回だけ）`,
    requestedSchema: { type: "object", properties: { approve: { type: "boolean" } }, required: ["approve"] },
  });
  return response?.result?.action === "accept" && response.result.content?.approve === true;
};
const handle = async (message: any) => {
  if (message.method === "initialize") {
    clientElicits = Boolean(message.params?.capabilities?.elicitation);
    return { protocolVersion: "2025-11-25", capabilities: { tools: {}, resources: {} }, serverInfo: { name: "itonami", title: "Itonami", version: "0.1.0" } };
  }
  if (message.method === "ping") return {};
  if (message.method === "tools/list") return { tools };
  if (message.method === "resources/list") return { resources: apps.flatMap(({ mod }) => mod.screens.map((screen: any) => ({ uri: uri(mod, screen), name: `${mod.app.appId}/${screen.id}`, title: screen.title, mimeType: "text/html;profile=mcp-app" }))) };
  if (message.method === "resources/read") {
    for (const { mod } of apps) for (const screen of mod.screens) if (uri(mod, screen) === message.params?.uri) {
      return { contents: [{ uri: uri(mod, screen), mimeType: "text/html;profile=mcp-app", text: screen.html(), _meta: { ui: { csp: { connectDomains: screen.connectDomains, resourceDomains: [] }, prefersBorder: true } } }] };
    }
    throw Object.assign(new Error("unknown resource"), { code: -32002 });
  }
  if (message.method === "tools/call") {
    const found = findTool(message.params?.name);
    if (!found) throw Object.assign(new Error(`unknown tool ${message.params?.name}`), { code: -32602 });
    const args = message.params?.arguments ?? {};
    if (!found.operation.readOnly && !(await consent(found.mod, found.operation, args))) {
      return { isError: true, structuredContent: { code: "consent-declined" }, content: [{ type: "text", text: clientElicits ? "declined" : "host-cannot-ask" }] };
    }
    try {
      const result = found.mod.call(found.operation.name, args);
      return { content: [{ type: "text", text: result.text }], structuredContent: result.structured };
    } catch (error: any) {
      return { isError: true, content: [{ type: "text", text: String(error.message) }], ...(error.code ? { structuredContent: { code: error.code } } : {}) };
    }
  }
  throw Object.assign(new Error(`method not found: ${message.method}`), { code: -32601 });
};

createInterface({ input: process.stdin }).on("line", async (line) => {
  if (!line.trim()) return;
  let message: any;
  try { message = JSON.parse(line); } catch { send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "parse error" } }); return; }
  if (typeof message.id === "string" && message.id.startsWith("srv-") && !message.method) {
    const key = Number(message.id.slice(4));
    pending.get(key)?.(message);
    pending.delete(key);
    return;
  }
  if (message.id === undefined) return;
  try { send({ jsonrpc: "2.0", id: message.id, result: await handle(message) }); }
  catch (error: any) { send({ jsonrpc: "2.0", id: message.id, error: { code: error.code ?? -32603, message: String(error.message) } }); }
});
