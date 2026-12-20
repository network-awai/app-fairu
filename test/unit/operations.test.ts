import { spawn } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createInterface } from "node:readline";
import { beforeAll, describe, expect, it } from "vitest";
import {
  A2UI_CATALOG_ID,
  A2UI_PROTOCOL_VERSION,
  AG_UI_PROTOCOL_VERSION,
  a2UiActionsSurface,
  a2UiFunctionResultSurface,
  a2UiMappings,
  a2UiMessages,
  a2UiObjectsSurface,
  agUiActionRequest,
  agUiMappings,
  agUiStateSnapshot,
  APP,
  app,
  applyOperation,
  call,
  catalog,
  contract,
  createLocalRuntime,
  objectCatalog,
  operations,
  protocolEvidence,
  resetRuntime,
  snapshot,
} from "../../operations/fairu.mts";
import { buildScreen } from "../../operations/screen.mts";
import { FIXTURE_STEPS } from "../../osdk/fixtures.mts";

const root = resolve(import.meta.dirname, "../..");
const now = () => new Date("2026-12-20T03:00:00.000Z");

function seedRuntime() {
  const runtime = createLocalRuntime();
  for (const [action, params] of FIXTURE_STEPS) {
    const result = runtime.submit(action, params);
    if (!result.ok) throw new Error(`seed failed: ${action}: ${result.reason}`);
  }
  return runtime;
}

beforeAll(() => {
  resetRuntime();
});

describe("Fairu app-local operations module", () => {
  it("keeps the app and screen identity aligned with the app body", () => {
    const tauri = JSON.parse(readFileSync(resolve(root, "src-tauri/tauri.conf.json"), "utf8"));
    expect(APP.appId).toBe(tauri.identifier);
    expect(APP.appId).toBe("network.awai.fairu");
    expect(APP.resourceUri).toBe("ui://network.awai.fairu/app");
    expect(app).toMatchObject({ appId: "network.awai.fairu", title: "Fairu" });
    expect(contract.schema).toBe("awai.app.operations.v1");
    expect(protocolEvidence().screens).toEqual([{ id: "app", resourceUri: APP.resourceUri, sameAsAppBody: true }]);
  });

  it("derives every object, action, and Function from the checked-in ontology", () => {
    const ir = JSON.parse(readFileSync(resolve(root, "osdk/ontology.json"), "utf8"));
    const metadata = JSON.parse(readFileSync(resolve(root, "osdk/ontology-metadata.json"), "utf8"));
    expect(catalog.objects).toEqual(["Entry", "Folder", "Grant", "SourceProvider", "Volume"]);
    expect(catalog.actions).toHaveLength(19);
    expect(catalog.functions).toEqual(["duplicateFiles", "largeFiles", "listFolder", "listSubfolders", "trashedEntries"]);
    expect(objectCatalog.map((object) => object.apiName)).toEqual(catalog.objects);
    for (const object of objectCatalog) {
      expect(ir.ontology.objectTypes[object.apiName]).toBeTruthy();
      expect(object.primaryKey).toBe(metadata.objectTypes[object.apiName].objectType.primaryKey);
      expect(object.properties).toEqual(Object.keys(metadata.objectTypes[object.apiName].objectType.properties));
    }
    expect(Object.keys(ir.ontology.actionTypes).sort()).toEqual([...catalog.actions].sort());
    expect(Object.keys(metadata.queryTypes).sort()).toEqual([...catalog.functions].sort());
    expect(operations.filter((operation) => operation.sourceKind === "object")).toHaveLength(5);
    expect(operations.filter((operation) => operation.sourceKind === "action")).toHaveLength(19);
    expect(operations.filter((operation) => operation.sourceKind === "function")).toHaveLength(5);
    expect(operations.filter((operation) => "visibility" in operation && operation.visibility?.includes("app"))).toHaveLength(2);
    expect(protocolEvidence().mcpTools).toHaveLength(29);
    expect(protocolEvidence().screenTools).toHaveLength(2);
  });

  it("implements AG-UI STATE_SNAPSHOT for reads and ACTION_REQUEST for actions", () => {
    expect(AG_UI_PROTOCOL_VERSION).toBe("1.0");
    expect(agUiMappings).toHaveLength(29);
    expect(agUiMappings.filter((mapping) => mapping.eventName === "STATE_SNAPSHOT")).toHaveLength(10);
    expect(agUiMappings.filter((mapping) => mapping.eventName === "ACTION_REQUEST")).toHaveLength(19);
    expect(agUiMappings.every((mapping) => mapping.mappingStatus === "implemented")).toBe(true);

    const runtime = seedRuntime();
    const state = snapshot(runtime);
    const event = agUiStateSnapshot(state, { threadId: "thread-1", runId: "run-1", now });
    expect(event).toMatchObject({ type: "STATE_SNAPSHOT", name: "STATE_SNAPSHOT", threadId: "thread-1", runId: "run-1", timestamp: "2026-12-20T03:00:00.000Z" });
    expect(event.state.Entry).toHaveLength(5);

    const request = agUiActionRequest("create_folder", { folderId: "fld-op", folderName: "操作", volumeId: "vol-internal", parentFolderId: "fld-root" }, { threadId: "thread-1", runId: "run-2", now });
    expect(request).toMatchObject({ type: "ACTION_REQUEST", name: "ACTION_REQUEST", action: { name: "create_folder", arguments: { folderName: "操作" } } });
  });

  it("implements A2UI List, Button, and Text surfaces", () => {
    expect(A2UI_PROTOCOL_VERSION).toBe("1.0");
    expect(A2UI_CATALOG_ID).toBe("https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json");
    expect(a2UiMappings.filter((mapping) => mapping.componentType === "List")).toHaveLength(5);
    expect(a2UiMappings.filter((mapping) => mapping.componentType === "Button")).toHaveLength(19);
    expect(a2UiMappings.filter((mapping) => mapping.componentType === "Text")).toHaveLength(5);
    expect(a2UiMappings.every((mapping) => mapping.mappingStatus === "implemented")).toBe(true);

    const list = a2UiObjectsSurface("Entry", [{ entryId: "ent-1", entryName: "sample.pdf" }]);
    expect(list.surfaceId).toBe("fairu-entry");
    expect(list.catalogId).toBe(A2UI_CATALOG_ID);
    expect(list.components[0].component).toMatchObject({ component: "List" });
    expect(list.dataModel.Entry).toEqual([{ entryId: "ent-1", entryName: "sample.pdf" }]);

    const actions = a2UiActionsSurface();
    expect(actions.components.filter((component) => component.component.component === "Button")).toHaveLength(19);
    expect(actions.dataModel.actions).toMatchObject({ create_folder: { consentRequired: true }, delete_entry: { consentRequired: true } });

    const text = a2UiFunctionResultSurface([{ entryId: "ent-1" }]);
    expect(text.components[0].component).toMatchObject({ component: "Text", text: "[{\"entryId\":\"ent-1\"}]" });

    const messages = a2UiMessages(list);
    expect(messages.map((message) => Object.keys(message).filter((key) => key !== "version"))).toEqual([["createSurface"], ["updateComponents"], ["updateDataModel"]]);
    expect(messages.every((message) => message.version === A2UI_PROTOCOL_VERSION)).toBe(true);
  });

  it("reads objects and Functions through the shared OSDK runtime", () => {
    const runtime = seedRuntime();
    const entries = applyOperation(runtime, "list_entry", {});
    expect(entries.ok).toBe(true);
    expect(entries.ok && entries.records).toHaveLength(5);

    const duplicates = applyOperation(runtime, "run_duplicate_files", {});
    expect(duplicates.ok).toBe(true);
    expect(duplicates.ok && duplicates.records.map((row) => row.entryId)).toEqual(["ent-photo-dup", "ent-photo"]);

    const listed = applyOperation(runtime, "run_list_folder", { folderId: "fld-download", includeHidden: false });
    expect(listed.ok).toBe(true);
    expect(listed.ok && listed.records.map((row) => row.entryName)).toEqual(["sample-clip.mp4", "sample-manual.pdf", "sample-photo (1).jpg"]);
  });

  it("requires operation-specific consent and validates writes before execution", () => {
    resetRuntime();
    const denied = applyOperation(createLocalRuntime(), "create_folder", { folderId: "fld-op", folderName: "操作", volumeId: "vol-internal", parentFolderId: "fld-root" });
    expect(denied).toEqual({ ok: false, code: "consent-required" });
    expect(call("list_folder", {})).toMatchObject({ structured: { count: 0 } });

    const dry = call("get_state", {});
    expect(dry.structured).toMatchObject({ schema: "awai.shell.host.v1", revision: 0, data: null });

    const seeded = createLocalRuntime();
    const created = applyOperation(seeded, "create_folder", { folderId: "fld-op", folderName: "操作", volumeId: "vol-internal", parentFolderId: "fld-root" }, { consent: true });
    expect(created.ok).toBe(false);
    const state = call("get_state", {}).structured as { revision: number; data: { schema: string; records: Record<string, unknown[]> } };
    expect(state.revision).toBe(0);
    expect(state.data).toBeNull();

    const fixture = seedRuntime().exportRecords();
    const saved = call("put_state", { expectedRevision: 0, data: { schema: "awai.ontology.records.v1", records: fixture } });
    expect(saved.structured).toMatchObject({ schema: "awai.shell.host.v1", revision: 1 });
    expect(() => call("put_state", { expectedRevision: 0, data: { schema: "awai.ontology.records.v1", records: fixture } })).toThrow(/state-conflict/);
  });

  it("executes a consent-gated write through the real MCP stdio server", async () => {
    const workspace = mkdtempSync(join(tmpdir(), "fairu-mcp-"));
    const modulePath = join(workspace, "apps/fairu/operations/fairu.mts");
    mkdirSync(join(workspace, "apps/fairu/operations"), { recursive: true });
    const moduleSource = readFileSync(resolve(root, "operations/fairu.mts"), "utf8")
      .replace("../osdk/runtime.mts", resolve(root, "osdk/runtime.mts"))
      .replace("../osdk/constants.mts", resolve(root, "osdk/constants.mts"))
      .replace("../osdk/fixtures.mts", resolve(root, "osdk/fixtures.mts"))
      .replace("../osdk/ontology-metadata.json", resolve(root, "osdk/ontology-metadata.json"))
      .replaceAll("./descriptor.json", resolve(root, "operations/descriptor.json"))
      .replaceAll("./screen.mts", resolve(root, "operations/screen.mts"));
    writeFileSync(modulePath, moduleSource);
    const appsJson = join(workspace, "apps.json");
    writeFileSync(appsJson, JSON.stringify({ schema: "itonami.mcp-app.apps.v1", apps: [{ appId: "network.awai.fairu", prefix: "fairu", operations: modulePath }] }));

    const p = spawn(process.execPath, [resolve(root, "test/unit/mcp-server-fixture.mts")], { stdio: ["pipe", "pipe", "inherit"], env: { ...process.env, ITONAMI_MCP_APPS_JSON: appsJson } });
    const waiters = new Map<number, (message: any) => void>();
    const asked: any[] = [];
    createInterface({ input: p.stdout! }).on("line", (line) => {
      const message = JSON.parse(line);
      if (message.method === "elicitation/create") {
        asked.push(message.params);
        p.stdin!.write(JSON.stringify({ jsonrpc: "2.0", id: message.id, result: { action: "accept", content: { approve: true } } }) + "\n");
        return;
      }
      waiters.get(message.id)?.(message);
    });
    let nextId = 0;
    const rpc = (method: string, params: any = {}) => new Promise<any>((resolveRpc) => {
      const id = ++nextId;
      waiters.set(id, resolveRpc);
      p.stdin!.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
    });
    try {
      await rpc("initialize", { protocolVersion: "2025-11-25", capabilities: { elicitation: {} }, clientInfo: { name: "test", version: "1" } });
      const tools = (await rpc("tools/list")).result.tools;
      expect(tools.filter((tool: any) => tool.name.startsWith("fairu_"))).toHaveLength(31);
      expect(tools.find((tool: any) => tool.name === "fairu_get_state")._meta.ui.visibility).toEqual(["app"]);
      expect(tools.find((tool: any) => tool.name === "fairu_create_folder")._meta.ui.resourceUri).toBe("ui://network.awai.fairu/app");
      const resources = (await rpc("resources/list")).result.resources;
      expect(resources.find((resource: any) => resource.uri === "ui://network.awai.fairu/app")).toBeTruthy();
      const html = (await rpc("resources/read", { uri: "ui://network.awai.fairu/app" })).result.contents[0].text;
      expect(html).toContain("default-src 'none'");
      expect(html).toContain("fairu_get_state");
      expect(html).toContain("fairu_put_state");
      const stateData = { schema: "awai.ontology.records.v1", records: seedRuntime().exportRecords() };
      const saved = await rpc("tools/call", { name: "fairu_put_state", arguments: { expectedRevision: 0, data: stateData } });
      expect(saved.result.isError).toBeUndefined();
      expect(saved.result.structuredContent).toMatchObject({ schema: "awai.shell.host.v1", revision: 1 });
      expect(asked).toHaveLength(1);
      const created = await rpc("tools/call", { name: "fairu_create_folder", arguments: { folderId: "fld-mcp", folderName: "MCP", volumeId: "vol-internal", parentFolderId: "fld-root" } });
      expect(created.result.isError).toBeUndefined();
      expect(created.result.structuredContent.action).toBe("create-folder");
      const state = await rpc("tools/call", { name: "fairu_get_state", arguments: {} });
      expect(state.result.structuredContent).toMatchObject({ schema: "awai.shell.host.v1", revision: 2 });
      expect(asked).toHaveLength(2);
      expect(asked[0].message).toContain("network.awai.fairu");
      expect(asked[0].message).toContain("put_state");
      expect(asked[1].message).toContain("create_folder");
    } finally {
      p.kill();
    }
  });

  it("serves the actual production app body as the MCP screen", () => {
    const html = buildScreen("mcp");
    expect(html).toContain("<!doctype html>");
    expect(html).toContain("default-src 'none'");
    expect(html).toContain("<div id=\"root\"></div>");
    expect(html).toContain("fairu_get_state");
    expect(html).toContain("fairu_put_state");
    expect(html).toContain("network.awai.fairu");
  });

  it("emits bridge evidence with MCP tools and both protocol mapping families", () => {
    const evidence = protocolEvidence();
    expect(evidence.packageId).toBe("network.awai.fairu");
    expect(evidence.operationsModule).toBe("operations/fairu.mts");
    expect(evidence.mcpTools).toHaveLength(29);
    expect(evidence.mcpTools.filter((tool) => tool.readOnly)).toHaveLength(10);
    expect(evidence.mcpTools.filter((tool) => !tool.readOnly)).toHaveLength(19);
    expect(evidence.mcpTools.every((tool) => tool.resourceUri === "ui://network.awai.fairu/app")).toBe(true);
    expect(evidence.agUiMappings).toHaveLength(29);
    expect(evidence.a2UiMappings).toHaveLength(29);
    expect(JSON.stringify(evidence)).not.toMatch(/password|token|secret/i);
  });
});
