// Repository-management ontology for network-awai/app-fairu, kept apart from the
// user ontology (ontology.mts) so the user ontology only describes user data.
// Compiled to repo-meta.ontology.json under the "repometa" namespace; not part
// of the generated user SDK.
import { defineObject } from "@osdk/maker";
import { bool, dbl, fkLink, int, str, ts } from "./maker-helpers.mts";

export const objCatalogItem = defineObject({
  apiName: "CatalogItem",
  displayName: "Catalog Item",
  pluralDisplayName: "Catalog Items",
  description: "A promoted, governed catalog entry that mokuroku can sort, filter, and select. Catalog items carry a validation digest binding them to a specific confinement policy.",
  primaryKeyPropertyApiName: "catalogItemId",
  titlePropertyApiName: "catalogItemId",
  properties: {
    catalogItemId: str(),
    catalogDisplayName: str(),
    catalogSortKey: str(),
    catalogValidationDigest: str(),
    catalogExecutionMode: str(),
    catalogEgressPermitted: bool(),
    catalogPromotedAt: ts(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConfinementPolicy = defineObject({
  apiName: "ConfinementPolicy",
  displayName: "Confinement Policy",
  pluralDisplayName: "Confinement Policies",
  description: "A policy document (backed by files-confinement.edn) that constrains what a browse session may read, write, or execute within the app-fairu domain.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  properties: {
    policyId: str(),
    policyName: str(),
    policyAllowedRoots: str(),
    policyMaxDepth: int(),
    policyReadOnly: bool(),
    policyCreatedAt: ts(),
    catalogItemId: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConformanceTestSuite = defineObject({
  apiName: "ConformanceTestSuite",
  displayName: "Conformance Test Suite",
  pluralDisplayName: "Conformance Test Suites",
  description: "A versioned suite of conformance tests (e.g., bounded_conformance.kotoba, confinement_parity_test.cljk) that validates policy enforcement and confinement parity.",
  primaryKeyPropertyApiName: "suiteId",
  titlePropertyApiName: "suiteId",
  properties: {
    suiteId: str(),
    suiteName: str(),
    suiteTestCount: int(),
    suiteLastRunAt: ts(),
    suiteAllPassed: bool(),
    suiteCoverageRatio: dbl(),
    policyId: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernedByPolicy = fkLink({
  apiName: "catalogItemGovernedByPolicy",
  one: objCatalogItem,
  oneSideName: "governingPolicies",
  many: objConfinementPolicy,
  manySideName: "governedCatalogItem",
  foreignKey: "catalogItemId",
});
export const linkValidatedBySuite = fkLink({
  apiName: "policyValidatedBySuite",
  one: objConfinementPolicy,
  oneSideName: "validationSuites",
  many: objConformanceTestSuite,
  manySideName: "validatedPolicy",
  foreignKey: "policyId",
});
