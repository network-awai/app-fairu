import { describe, expect, it } from "vitest";
import { Entry, Folder, largeFiles, listFolder, renameEntry, trashedEntries, trashEntry } from "@app/osdk";
import metadata from "../../osdk/ontology-metadata.json";
import { FIXTURE_STEPS } from "../../osdk/fixtures.mts";
import { LocalOntologyEngine, type OntologyMetadataJson, type RecordStore } from "../../src/osdk/localOntologyEngine";
import { $Actions } from "@app/osdk";

function memoryStore(): RecordStore & { saved: unknown } {
  const s = { revision: 0, data: null as unknown, saved: null as unknown };
  return {
    get saved() { return s.data; },
    async read() { return { revision: s.revision, data: s.data }; },
    async write({ expectedRevision, data }) {
      if (expectedRevision !== s.revision) throw new Error("state-conflict");
      s.revision += 1; s.data = JSON.parse(JSON.stringify(data)); return { revision: s.revision };
    },
  } as RecordStore & { saved: unknown };
}

async function seeded() {
  const store = memoryStore();
  const engine = new LocalOntologyEngine({ metadata: metadata as unknown as OntologyMetadataJson, store });
  await engine.load();
  const client = engine.createClient();
  const byApi = Object.fromEntries(Object.values($Actions).map((a) => [a.apiName.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()), a]));
  for (const [api, params] of FIXTURE_STEPS) await (client as any)(byApi[api]).applyAction(params);
  return { engine, client, store };
}

describe("LocalOntologyEngine through @osdk/client", () => {
  it("loads objects, links and Functions", async () => {
    const { client } = await seeded();
    const page = await client(Entry).fetchPage();
    expect(page.data.length).toBe(5);
    const folder = await client(Folder).fetchOne("fld-download");
    expect(folder.folderName).toBe("Download");
    const entries = await folder.$link.entries.fetchPage();
    expect(entries.data.map((e) => e.entryId).sort()).toContain("ent-clip");
    const set = await client(listFolder).executeFunction({ folderId: "fld-download", includeHidden: false });
    const listed = await set.fetchPage();
    expect(listed.data.map((e) => e.entryName)).toEqual(["sample-clip.mp4", "sample-manual.pdf", "sample-photo (1).jpg"]);
    const big = await (await client(largeFiles).executeFunction({ minSizeBytes: 100_000_000, volumeId: "", limit: 10 })).fetchPage();
    expect(big.data.map((e) => e.entryId)).toEqual(["ent-clip"]);
  });

  it("validates, executes, persists and reports invalid actions", async () => {
    const { client, engine, store } = await seeded();
    const v = await client(renameEntry).applyAction({ objectToModifyParameter: "ent-clip", entryName: "x.mp4" } as never, { $validateOnly: true });
    expect(v.result).toBe("VALID");
    await client(trashEntry).applyAction({ objectToModifyParameter: "ent-clip", lifecycleState: "trashed" } as never);
    const trash = await (await client(trashedEntries).executeFunction()).fetchPage();
    expect(trash.data.map((e) => e.entryId)).toEqual(["ent-clip"]);
    await expect(client(renameEntry).applyAction({ objectToModifyParameter: "ent-clip", entryName: "y" } as never)).rejects.toThrow();
    const again = new LocalOntologyEngine({ metadata: metadata as unknown as OntologyMetadataJson, store });
    await again.load();
    const restored = await again.createClient()(Entry).fetchOne("ent-clip");
    expect(restored.lifecycleState).toBe("trashed");
    expect(engine.events.some((e) => e.mode === "VALIDATE_ONLY")).toBe(true);
  });
});
