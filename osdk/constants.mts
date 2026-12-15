export const REPO_FULL_NAME = "network-awai/app-files" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-files-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appfilesfinder" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppFiles" as const;
export const ONTOLOGY_DISPLAY_NAME = "App Files Finder Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the app-files repository: file listing entries, browse capability grants, confinement policies, and catalog items flowing through the mokuroku pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/app-files-finder-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BrowseEntry": "entryId",
  "CatalogItem": "itemId",
  "ConfinementPolicy": "policyId",
  "BrowseCapabilityGrant": "grantId",
  "SourceProvider": "providerId",
  "ConformanceTestSuite": "suiteId"
} as const;
export const ACTION_BINDINGS = {
  "promote-entry-to-catalog-item": {
    "objectType": "CatalogItem",
    "primaryKey": "itemId"
  },
  "revoke-browse-grant": {
    "objectType": "BrowseCapabilityGrant",
    "primaryKey": "grantId"
  },
  "enforce-confinement-policy": {
    "objectType": "ConfinementPolicy",
    "primaryKey": "policyId"
  },
  "register-source-provider": {
    "objectType": "SourceProvider",
    "primaryKey": "providerId"
  },
  "run-conformance-suite": {
    "objectType": "ConformanceTestSuite",
    "primaryKey": "suiteId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
