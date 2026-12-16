# network-awai/app-fairu — Palantir OSDK & Kotoba OaC

User ontology for Awai Files, the counterpart of Files by Google. It describes
user data only; repository-management types live in a separate namespace.

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-fairu-v1`
- **Shape**: public Palantir OSDK (`@osdk/maker` object, link and action types; `QueryTypeV2` Functions emitted as `$Queries` by `@osdk/generator`)
- **Canonical interface**: `gov.DomainGovernedArtifact` (imported, not duplicated)

## Object types (user data)

| Object type | Primary key | What it is |
|---|---|---|
| `SourceProvider` | `providerId` | Local file system, Android document provider or Awai Drive (hozon) |
| `Volume` | `volumeId` | Internal storage, SD card, USB drive or hozon mount (`mountState`) |
| `Folder` | `folderId` | Directory on a volume, with parent folder and trash state |
| `Entry` | `entryId` | File with size, MIME type, category, content hash and trash state |
| `Grant` | `grantId` | Folder access another app holds (`read` / `read-write`, `active` / `revoked`) |

Trash is the `lifecycleState` (`active` / `trashed`) and `trashedAt` of folders and entries.

## Actions

Create, modify and delete actions with validation rules in `constants.mts`
(required parameters, closed vocabularies, state preconditions, reference
checks) and guards in `domain.mts` (unique names in a folder, folder on the
same volume, empty folder before deletion, grant expiry after issue).
Moving, copying and deleting are `move-entry`, `copy-entry`, `trash-entry`,
`restore-entry` and `delete-entry` (only from the trash).

## Functions

`listFolder`, `listSubfolders`, `largeFiles`, `duplicateFiles` (same content
hash and size), `trashedEntries`.

## Links to other apps

`Entry.hozonFile` references `hozon.File` (PK `fileId`, owned by
`network-awai/app-hozon`) by api name; the type is not copied.

## Repository-management ontology

`repo-meta.mts` compiles to `repo-meta.ontology.json` under the `repometa`
namespace: `CatalogItem`, `ConfinementPolicy`, `ConformanceTestSuite`. It is
not part of the generated user SDK.

## Commands

```bash
pnpm install --frozen-lockfile
pnpm run generate-sdk   # maker IR, SDK, repo-meta IR and Kotoba companions
pnpm run check          # byte-for-byte verification, typecheck, tests, fixture dry run
```

All fixtures are synthetic. Every action runs VALIDATE_ONLY before
VALIDATE_AND_EXECUTE, `egressPermitted=true` is rejected (ADR-2608130100) and
credential-shaped values are rejected (ADR-0093).
