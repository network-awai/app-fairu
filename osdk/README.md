<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-fairu — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-fairu-v1`
- **Display Name**: App Files Confinement Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `appFilesConfinementToRepositoryAnchor` -> `gov.RepositoryAnchor`, `appFilesConfinementToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BrowseEntry` (PK: `entryId`) — A single row produced by an fs/browse provider, representing a file or directory visible to the browsing session before promotion to a catalog item.
- `CatalogItem` (PK: `catalogItemId`) — A promoted, governed catalog entry that mokuroku can sort, filter, and select. Catalog items carry a validation digest binding them to a specific confinement policy.
- `ConfinementPolicy` (PK: `policyId`) — A policy document (backed by files-confinement.edn) that constrains what a browse session may read, write, or execute within the app-fairu domain.
- `SourceProvider` (PK: `providerId`) — A registered fs/browse provider that supplies rows to app-fairu.model. Providers are capability-scoped and carry no fallback filesystem access.
- `BrowseCapabilityGrant` (PK: `grantId`) — A grant that authorizes a specific browse session to spend an fs/browse capability against a source provider under a confinement policy.
- `ConformanceTestSuite` (PK: `suiteId`) — A versioned suite of conformance tests (e.g., bounded_conformance.kotoba, confinement_parity_test.cljk) that validates policy enforcement and confinement parity.
