import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-files under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBrowseEntry = defineObject({
  apiName: "BrowseEntry",
  displayName: "Browse Entry",
  pluralDisplayName: "Browse Entrys",
  description: "A single file or directory entry produced by a browse-fn provider, representing one row in a directory listing before catalog transformation.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    entryName: str(),
    entryPath: str(),
    entryKind: str(),
    entrySizeBytes: int(),
    entryModifiedAt: ts(),
    providerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatalogItem = defineObject({
  apiName: "CatalogItem",
  displayName: "Catalog Item",
  pluralDisplayName: "Catalog Items",
  description: "A mokuroku catalog item derived from a BrowseEntry, carrying sort keys, display metadata, and selection state for the mokuroku-ui window.",
  primaryKeyPropertyApiName: "itemId",
  titlePropertyApiName: "itemId",
  implementsInterfaces: interfaceMapping,
  properties: {
    itemId: str(),
    sortKey: str(),
    displayLabel: str(),
    isSelected: bool(),
    columnWidth: int(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConfinementPolicy = defineObject({
  apiName: "ConfinementPolicy",
  displayName: "Confinement Policy",
  pluralDisplayName: "Confinement Policys",
  description: "A confinement rule governing which paths a browse-fn may access, enforced by the aiueos/files-confinement WASM module.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    allowedRoot: str(),
    denyPatterns: str(),
    enforcementEnabled: bool(),
    policyVersion: str(),
    suiteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrowseCapabilityGrant = defineObject({
  apiName: "BrowseCapabilityGrant",
  displayName: "Browse Capability Grant",
  pluralDisplayName: "Browse Capability Grants",
  description: "A host-supplied fs/browse capability grant that authorizes a browse-fn to access a directory tree.",
  primaryKeyPropertyApiName: "grantId",
  titlePropertyApiName: "grantId",
  implementsInterfaces: interfaceMapping,
  properties: {
    grantId: str(),
    capabilityName: str(),
    grantedScope: str(),
    grantStatus: str(),
    issuedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceProvider = defineObject({
  apiName: "SourceProvider",
  displayName: "Source Provider",
  pluralDisplayName: "Source Providers",
  description: "A browse-fn provider that app-files.source wraps, producing entries from a host capability without any fallback filesystem read.",
  primaryKeyPropertyApiName: "providerId",
  titlePropertyApiName: "providerId",
  implementsInterfaces: interfaceMapping,
  properties: {
    providerId: str(),
    providerName: str(),
    browseFnRef: str(),
    deniedOnMissingGrant: bool(),
    lastInvokedAt: ts(),
    grantId: str(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConformanceTestSuite = defineObject({
  apiName: "ConformanceTestSuite",
  displayName: "Conformance Test Suite",
  pluralDisplayName: "Conformance Test Suites",
  description: "A kotoba test suite that validates bounded model behavior, confinement parity, and design quality gates.",
  primaryKeyPropertyApiName: "suiteId",
  titlePropertyApiName: "suiteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    suiteId: str(),
    suiteName: str(),
    testCount: int(),
    allPassed: bool(),
    lastRunAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntryBecomesCatalogItem = defineLink({
  apiName: "entryBecomesCatalogItem",
  one: {
    object: objBrowseEntry,
    metadata: {
      apiName: "catalogItems",
      displayName: "catalogItems",
      pluralDisplayName: "catalogItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogItem,
    metadata: {
      apiName: "sourceEntry",
      displayName: "sourceEntry",
      pluralDisplayName: "sourceEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkGrantAuthorizesProvider = defineLink({
  apiName: "grantAuthorizesProvider",
  one: {
    object: objBrowseCapabilityGrant,
    metadata: {
      apiName: "authorizedProviders",
      displayName: "authorizedProviders",
      pluralDisplayName: "authorizedProviders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceProvider,
    metadata: {
      apiName: "authorizingGrant",
      displayName: "authorizingGrant",
      pluralDisplayName: "authorizingGrant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "grantId",
});

export const linkPolicyConstrainsProvider = defineLink({
  apiName: "policyConstrainsProvider",
  one: {
    object: objConfinementPolicy,
    metadata: {
      apiName: "constrainedProviders",
      displayName: "constrainedProviders",
      pluralDisplayName: "constrainedProviders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceProvider,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkProviderProducesEntries = defineLink({
  apiName: "providerProducesEntries",
  one: {
    object: objSourceProvider,
    metadata: {
      apiName: "producedEntries",
      displayName: "producedEntries",
      pluralDisplayName: "producedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowseEntry,
    metadata: {
      apiName: "producingProvider",
      displayName: "producingProvider",
      pluralDisplayName: "producingProvider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "providerId",
});

export const linkSuiteValidatesPolicy = defineLink({
  apiName: "suiteValidatesPolicy",
  one: {
    object: objConformanceTestSuite,
    metadata: {
      apiName: "validatedPolicies",
      displayName: "validatedPolicies",
      pluralDisplayName: "validatedPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConfinementPolicy,
    metadata: {
      apiName: "validatingSuite",
      displayName: "validatingSuite",
      pluralDisplayName: "validatingSuite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "suiteId",
});

export const actionPromoteEntryToCatalogItem = defineCreateObjectAction({
  objectType: objCatalogItem,
  apiName: "promote-entry-to-catalog-item",
  displayName: "Promote Entry to Catalog Item",
  description: "Transforms a BrowseEntry into a CatalogItem by computing sort keys, display labels, and column widths per the app-files.model pipeline.",
  status: "active",
  parameterConfiguration: {
    itemId: reqStr(),
    sortKey: reqStr(),
    displayLabel: reqStr(),
    isSelected: reqBool(),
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
  description: "Sets the grantStatus to 'revoked' and records the revocation timestamp, ensuring no browse-fn can use this capability.",
  status: "active",
  parameterConfiguration: {
    grantId: reqStr(),
    capabilityName: reqStr(),
    grantedScope: reqStr(),
    grantStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceConfinementPolicy = defineCreateObjectAction({
  objectType: objConfinementPolicy,
  apiName: "enforce-confinement-policy",
  displayName: "Enforce Confinement Policy",
  description: "Toggles enforcementEnabled and validates that denyPatterns are well-formed glob expressions before activation.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    allowedRoot: reqStr(),
    denyPatterns: reqStr(),
    enforcementEnabled: reqBool(),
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
  description: "Registers a new browse-fn provider with its browseFnRef, setting deniedOnMissingGrant to true by default.",
  status: "active",
  parameterConfiguration: {
    providerId: reqStr(),
    providerName: reqStr(),
    browseFnRef: reqStr(),
    deniedOnMissingGrant: reqBool(),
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
  description: "Executes the kotoba test suite, updating allPassed and lastRunAt based on test results.",
  status: "active",
  parameterConfiguration: {
    suiteId: reqStr(),
    suiteName: reqStr(),
    testCount: reqInt(),
    allPassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
