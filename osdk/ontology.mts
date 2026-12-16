import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBrowseEntry = defineObject({
  apiName: "BrowseEntry",
  displayName: "Browse Entry",
  pluralDisplayName: "Browse Entrys",
  description: "A single row produced by an fs/browse provider, representing a file or directory visible to the browsing session before promotion to a catalog item.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    entryPath: str(),
    entryKind: str(),
    entrySizeBytes: int(),
    entryModifiedAt: ts(),
    entryIsHidden: bool(),
    catalogItemId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatalogItem = defineObject({
  apiName: "CatalogItem",
  displayName: "Catalog Item",
  pluralDisplayName: "Catalog Items",
  description: "A promoted, governed catalog entry that mokuroku can sort, filter, and select. Catalog items carry a validation digest binding them to a specific confinement policy.",
  primaryKeyPropertyApiName: "catalogItemId",
  titlePropertyApiName: "catalogItemId",
  implementsInterfaces: interfaceMapping,
  properties: {
    catalogItemId: str(),
    catalogDisplayName: str(),
    catalogSortKey: str(),
    catalogValidationDigest: str(),
    catalogExecutionMode: str(),
    catalogEgressPermitted: bool(),
    catalogPromotedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConfinementPolicy = defineObject({
  apiName: "ConfinementPolicy",
  displayName: "Confinement Policy",
  pluralDisplayName: "Confinement Policys",
  description: "A policy document (backed by files-confinement.edn) that constrains what a browse session may read, write, or execute within the app-fairu domain.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    policyAllowedRoots: str(),
    policyMaxDepth: int(),
    policyReadOnly: bool(),
    policyCreatedAt: ts(),
    catalogItemId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceProvider = defineObject({
  apiName: "SourceProvider",
  displayName: "Source Provider",
  pluralDisplayName: "Source Providers",
  description: "A registered fs/browse provider that supplies rows to app-fairu.model. Providers are capability-scoped and carry no fallback filesystem access.",
  primaryKeyPropertyApiName: "providerId",
  titlePropertyApiName: "providerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    providerId: str(),
    providerName: str(),
    providerEndpoint: str(),
    providerActive: bool(),
    providerRegisteredAt: ts(),
    providerLastHeartbeat: ts(),
    entryId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrowseCapabilityGrant = defineObject({
  apiName: "BrowseCapabilityGrant",
  displayName: "Browse Capability Grant",
  pluralDisplayName: "Browse Capability Grants",
  description: "A grant that authorizes a specific browse session to spend an fs/browse capability against a source provider under a confinement policy.",
  primaryKeyPropertyApiName: "grantId",
  titlePropertyApiName: "grantId",
  implementsInterfaces: interfaceMapping,
  properties: {
    grantId: str(),
    grantSessionToken: str(),
    grantScopePath: str(),
    grantRevoked: bool(),
    grantIssuedAt: ts(),
    grantExpiresAt: ts(),
    entryId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
  implementsInterfaces: interfaceMapping,
  properties: {
    suiteId: str(),
    suiteName: str(),
    suiteTestCount: int(),
    suiteLastRunAt: ts(),
    suiteAllPassed: bool(),
    suiteCoverageRatio: dbl(),
    policyId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPromotedFromEntry = defineLink({
  apiName: "promotedFromEntry",
  one: {
    object: objCatalogItem,
    metadata: {
      apiName: "sourceEntries",
      displayName: "sourceEntries",
      pluralDisplayName: "sourceEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowseEntry,
    metadata: {
      apiName: "promotedCatalogItems",
      displayName: "promotedCatalogItems",
      pluralDisplayName: "promotedCatalogItems",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "catalogItemId",
});

export const linkGovernedByPolicy = defineLink({
  apiName: "governedByPolicy",
  one: {
    object: objCatalogItem,
    metadata: {
      apiName: "governedCatalogItems",
      displayName: "governedCatalogItems",
      pluralDisplayName: "governedCatalogItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConfinementPolicy,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "catalogItemId",
});

export const linkSourcedFromProvider = defineLink({
  apiName: "sourcedFromProvider",
  one: {
    object: objBrowseEntry,
    metadata: {
      apiName: "providedEntries",
      displayName: "providedEntries",
      pluralDisplayName: "providedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceProvider,
    metadata: {
      apiName: "sourceProvider",
      displayName: "sourceProvider",
      pluralDisplayName: "sourceProvider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkAuthorizedByGrant = defineLink({
  apiName: "authorizedByGrant",
  one: {
    object: objBrowseEntry,
    metadata: {
      apiName: "authorizedEntries",
      displayName: "authorizedEntries",
      pluralDisplayName: "authorizedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowseCapabilityGrant,
    metadata: {
      apiName: "authorizingGrant",
      displayName: "authorizingGrant",
      pluralDisplayName: "authorizingGrant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkValidatedBySuite = defineLink({
  apiName: "validatedBySuite",
  one: {
    object: objConfinementPolicy,
    metadata: {
      apiName: "validationSuites",
      displayName: "validationSuites",
      pluralDisplayName: "validationSuites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConformanceTestSuite,
    metadata: {
      apiName: "validatedPolicy",
      displayName: "validatedPolicy",
      pluralDisplayName: "validatedPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "appFilesConfinementToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "appFilesConfinementGovernedRecords",
      displayName: "appFilesConfinementGovernedRecords",
      pluralDisplayName: "appFilesConfinementGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowseEntry,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "appFilesConfinementToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "appFilesConfinementDomainItems",
      displayName: "appFilesConfinementDomainItems",
      pluralDisplayName: "appFilesConfinementDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowseEntry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionEnforceConfinementPolicy = defineCreateObjectAction({
  objectType: objConfinementPolicy,
  apiName: "enforce-confinement-policy",
  displayName: "Enforce Confinement Policy",
  description: "Applies a confinement policy to all catalog items governed by it, validating that no entry exceeds allowed roots or depth limits.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyName: reqStr(),
    policyAllowedRoots: reqStr(),
    policyMaxDepth: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteEntryToCatalogItem = defineCreateObjectAction({
  objectType: objCatalogItem,
  apiName: "promote-entry-to-catalog-item",
  displayName: "Promote Entry to Catalog Item",
  description: "Promotes a browse entry into a governed catalog item, computing the validation digest and assigning an execution mode.",
  status: "active",
  parameterConfiguration: {
    catalogItemId: reqStr(),
    catalogDisplayName: reqStr(),
    catalogSortKey: reqStr(),
    catalogValidationDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterSourceProvider = defineCreateObjectAction({
  objectType: objSourceProvider,
  apiName: "register-source-provider",
  displayName: "Register Source Provider",
  description: "Registers a new fs/browse provider with its endpoint and capability metadata, marking it active for browse sessions.",
  status: "active",
  parameterConfiguration: {
    providerId: reqStr(),
    providerName: reqStr(),
    providerEndpoint: reqStr(),
    providerActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeBrowseGrant = defineCreateObjectAction({
  objectType: objBrowseCapabilityGrant,
  apiName: "revoke-browse-grant",
  displayName: "Revoke Browse Grant",
  description: "Revokes an active browse capability grant, immediately invalidating the session token and blocking further provider access.",
  status: "active",
  parameterConfiguration: {
    grantId: reqStr(),
    grantSessionToken: reqStr(),
    grantScopePath: reqStr(),
    grantRevoked: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunConformanceSuite = defineCreateObjectAction({
  objectType: objConformanceTestSuite,
  apiName: "run-conformance-suite",
  displayName: "Run Conformance Suite",
  description: "Executes all tests in a conformance suite against the current confinement policies and records pass/fail status and coverage.",
  status: "active",
  parameterConfiguration: {
    suiteId: reqStr(),
    suiteName: reqStr(),
    suiteTestCount: reqInt(),
    suiteLastRunAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
