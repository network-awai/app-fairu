import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Entry } from '../objects/Entry.js';

export namespace duplicateFiles {
  export interface Signature {
    /**
     * Active entries whose content hash and size match at least one other active entry, grouped by hash.
     */
    (): Promise<duplicateFiles.ReturnType>;
  }

  export type ReturnType = QueryResult.ObjectSetType<Entry>;
}

/**
 * Active entries whose content hash and size match at least one other active entry, grouped by hash.
 */
export interface duplicateFiles
  extends QueryDefinition<duplicateFiles.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'duplicateFiles';
    description: 'Active entries whose content hash and size match at least one other active entry, grouped by hash.';
    displayName: 'Duplicate Files';
    rid: 'ri.function-registry.main.function.networkAwaiAppFairu.duplicateFiles';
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
    signature: duplicateFiles.Signature;
  };
  apiName: 'duplicateFiles';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Active entries whose content hash and size match at least one other active entry, grouped by hash.
 */
export const duplicateFiles: duplicateFiles = {
  apiName: 'duplicateFiles',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};
