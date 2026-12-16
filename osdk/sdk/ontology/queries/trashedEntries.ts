import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Entry } from '../objects/Entry.js';

export namespace trashedEntries {
  export interface Signature {
    /**
     * Entries in the trash, most recently trashed first.
     */
    (): Promise<trashedEntries.ReturnType>;
  }

  export type ReturnType = QueryResult.ObjectSetType<Entry>;
}

/**
 * Entries in the trash, most recently trashed first.
 */
export interface trashedEntries
  extends QueryDefinition<trashedEntries.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'trashedEntries';
    description: 'Entries in the trash, most recently trashed first.';
    displayName: 'Trash';
    rid: 'ri.function-registry.main.function.networkAwaiAppFairu.trashedEntries';
    type: 'query';
    version: '1.0.0';
    isFixedVersion: false;
    parameters: {};
    output: {
      nullable: false;
      objectSet: 'Entry';
      type: 'objectSet';
      __OsdkTargetType?: Entry;
    };
    signature: trashedEntries.Signature;
  };
  apiName: 'trashedEntries';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Entries in the trash, most recently trashed first.
 */
export const trashedEntries: trashedEntries = {
  apiName: 'trashedEntries',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};
