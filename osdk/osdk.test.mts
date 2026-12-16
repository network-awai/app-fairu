import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { evaluateConsentScope } from "./consent.mts";
import {
  ACTION_BINDINGS,
  CROSS_APP_REFERENCES,
  CROSS_ONTOLOGY_MODE,
  OBJECT_TYPE_PRIMARY_KEYS,
  ONTOLOGY_RID,
  REPO_META_NAMESPACE,
  REPO_META_OBJECT_TYPES,
  type ActionApiName,
} from "./constants.mts";
import { QUERIES } from "./domain.mts";
import { computeValidationDigest, createDomainOsdkRuntime, getSchemaSummary } from "./runtime.mts";

const osdkDir = import.meta.dirname;
const readJson = (name: string) => JSON.parse(readFileSync(join(osdkDir, name), "utf8"));

describe("network-awai/app-fairu Palantir OSDK & Kotoba OaC", () => {
  it("matches compiled ontology IR, generated SDK manifest, and Kotoba OaC companion", () => {
    const manifest = readJson("sdk-manifest.json") as {
      ontologyRid: string;
      ontologySha256: string;
      repoMetaOntologySha256: string;
      sdkTreeSha256: string;
      fileCount: number;
    };
    const summary = getSchemaSummary();

    assert.equal(manifest.ontologyRid, ONTOLOGY_RID);
    assert.match(manifest.ontologySha256, /^[0-9a-f]{64}$/);
    assert.match(manifest.repoMetaOntologySha256, /^[0-9a-f]{64}$/);
    assert.match(manifest.sdkTreeSha256, /^[0-9a-f]{64}$/);
    assert.equal(summary.kotobaOacPresent, true);

    const oacTxt = readFileSync(join(osdkDir, "ontology.oac.kotoba"), "utf8");
    assert.match(oacTxt, /\(:schema-version "kotoba\/oac\/v1"\)/);
    for (const objectType of Object.keys(OBJECT_TYPE_PRIMARY_KEYS)) {
      assert.match(oacTxt, new RegExp(`\\(class :[a-z-]+/${objectType}\\b`), `Kotoba companion declares ${objectType}`);
    }

    if (CROSS_ONTOLOGY_MODE) {
      assert.equal(summary.interfaceTypes.length, 0, "Zero duplicate local interfaces in cross-ontology mode");
      assert.ok(summary.importedInterfaceTypes.includes("gov.DomainGovernedArtifact"));
      assert.ok(summary.importedObjectTypes.includes("gov.RepositoryAnchor"));
      assert.ok(summary.crossOntologyLinks.length >= 2, "Expected >= 2 cross-ontology defineLinks");
      assert.equal(summary.docsManifestPresent, true);
      assert.match(oacTxt, /\(:imports \[/);
    }
  });

  it("keeps the user ontology, action rules and Functions in sync with the IR", () => {
    const summary = getSchemaSummary();
    assert.deepEqual([...summary.objectTypes].sort(), Object.keys(OBJECT_TYPE_PRIMARY_KEYS).sort());
    assert.deepEqual([...summary.actionTypes].sort(), Object.keys(ACTION_BINDINGS).sort());
    const ir = readJson("ontology.json").ontology.objectTypes as Record<string, { objectType: { primaryKeys: string[] } }>;
    for (const [action, rule] of Object.entries(ACTION_BINDINGS)) {
      assert.ok(rule.objectType in OBJECT_TYPE_PRIMARY_KEYS, `${action} targets a user object type`);
      assert.equal(OBJECT_TYPE_PRIMARY_KEYS[rule.objectType as keyof typeof OBJECT_TYPE_PRIMARY_KEYS], rule.primaryKey);
      assert.deepEqual(ir[rule.objectType].objectType.primaryKeys, [rule.primaryKey]);
    }
    const metadataQueries = Object.keys(readJson("ontology-metadata.json").queryTypes ?? {});
    assert.deepEqual(metadataQueries.sort(), QUERIES.map((q) => q.apiName).sort());
    for (const q of QUERIES) {
      if (q.output.type === "objectSet") assert.ok(q.output.objectTypeApiName in OBJECT_TYPE_PRIMARY_KEYS);
    }
  });

  it("moves repository-management types to the repo-meta namespace", () => {
    const summary = getSchemaSummary();
    for (const name of REPO_META_OBJECT_TYPES) {
      assert.ok(!summary.objectTypes.includes(name), `${name} is not in the user ontology`);
      assert.ok(summary.repoMetaObjectTypes.includes(`${REPO_META_NAMESPACE}.${name}`), `${name} is in repo-meta`);
    }
  });

  it("links other apps' object types by reference only", () => {
    const summary = getSchemaSummary();
    for (const ref of CROSS_APP_REFERENCES) {
      assert.ok(summary.importedObjectTypes.includes(ref.apiName), `${ref.apiName} imported`);
      assert.ok(!summary.objectTypes.includes(ref.ownerApiName), `${ref.ownerApiName} is not copied locally`);
      assert.ok(summary.crossOntologyLinks.includes(ref.apiName), `a link reaches ${ref.apiName}`);
    }
  });

  it("computes the KOTOBA-164 consent scope deterministically", () => {
    assert.equal(evaluateConsentScope({ reversible: true, impactScope: "device", externalTransmission: false, personalData: false }).scope, "none");
    assert.equal(evaluateConsentScope({ reversible: true, impactScope: "named-recipients", externalTransmission: true, personalData: false }).scope, "confirm");
    const pub = evaluateConsentScope({ reversible: true, impactScope: "public", externalTransmission: true, personalData: false });
    assert.equal(pub.scope, "owner");
    assert.equal(pub.requiresOwner, true);
    assert.equal(evaluateConsentScope({ reversible: false, impactScope: "named-recipients", externalTransmission: true, personalData: false }).scope, "owner");
  });

  it("enforces VALIDATE_ONLY -> VALIDATE_AND_EXECUTE and Green-Cross fail-closed", () => {
    const runtime = createDomainOsdkRuntime();
    const action: ActionApiName = "register-source-provider";
    const binding = ACTION_BINDINGS[action];

    assert.equal(runtime.executeAction(action, "VALIDATE_ONLY", { egressPermitted: false }).ok, false);
    assert.equal(runtime.executeAction(action, "VALIDATE_ONLY", { [binding.primaryKey]: "id-1", egressPermitted: true }).ok, false);
    assert.equal(
      runtime.executeAction(action, "VALIDATE_ONLY", { [binding.primaryKey]: "id-secret-key", egressPermitted: false, token: "synthetic-redacted-key" }).ok,
      false,
    );
    assert.equal(
      runtime.executeAction(action, "VALIDATE_ONLY", {
        [binding.primaryKey]: "id-secret-val",
        egressPermitted: false,
        providerName: ["ghp", "syntheticTest00000000000000000"].join("_"),
      }).ok,
      false,
    );

    const payload: Record<string, unknown> = {
      [binding.primaryKey]: "id-valid-001",
      providerName: "Synthetic provider",
      providerKind: "local-fs",
      registeredAt: "2026-12-15T00:00:00.000Z",
      egressPermitted: false,
      executionMode: "VALIDATE_ONLY",
      governanceStatus: "admitted",
      createdAt: "2026-12-15T00:00:00.000Z",
    };
    payload.validationDigest = computeValidationDigest(payload);

    const dry = runtime.executeAction(action, "VALIDATE_ONLY", payload);
    assert.equal(dry.ok, true, dry.reason);
    assert.equal(runtime.listObjects(binding.objectType).length, 0);

    const exec = runtime.executeAction(action, "VALIDATE_AND_EXECUTE", { ...payload, executionMode: "VALIDATE_AND_EXECUTE" });
    assert.equal(exec.ok, true, exec.reason);
    assert.equal(runtime.listObjects(binding.objectType).length, 1);

    assert.equal(runtime.executeAction(action, "VALIDATE_AND_EXECUTE", payload).ok, false, "duplicate rejected");
    assert.equal(
      runtime.executeAction(action, "VALIDATE_AND_EXECUTE", { ...payload, providerName: "tampered" }).ok,
      false,
      "digest mismatch rejected",
    );
  });
});
