export const REPO_FULL_NAME = "network-awai/app-files" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-files-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appfilesconfinement" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppFiles" as const;
export const ONTOLOGY_DISPLAY_NAME = "App Files Confinement Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the app-files Finder-on-mokuroku domain, modelling file-browsing entries, catalog items, confinement policies, source providers, browse grants, and conformance suites under a sha" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "appFilesConfinementToRepositoryAnchor",
    "fromObject": "BrowseEntry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "appFilesConfinementToCanonicalParent",
    "fromObject": "BrowseEntry",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/app-files-confinement-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BrowseEntry": "entryId",
  "CatalogItem": "catalogItemId",
  "ConfinementPolicy": "policyId",
  "SourceProvider": "providerId",
  "BrowseCapabilityGrant": "grantId",
  "ConformanceTestSuite": "suiteId"
} as const;
export const ACTION_BINDINGS = {
  "enforce-confinement-policy": {
    "objectType": "ConfinementPolicy",
    "primaryKey": "policyId"
  },
  "promote-entry-to-catalog-item": {
    "objectType": "CatalogItem",
    "primaryKey": "catalogItemId"
  },
  "register-source-provider": {
    "objectType": "SourceProvider",
    "primaryKey": "providerId"
  },
  "revoke-browse-grant": {
    "objectType": "BrowseCapabilityGrant",
    "primaryKey": "grantId"
  },
  "run-conformance-suite": {
    "objectType": "ConformanceTestSuite",
    "primaryKey": "suiteId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
