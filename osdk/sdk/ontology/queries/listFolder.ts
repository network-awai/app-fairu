import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Entry } from '../objects/Entry.js';

export namespace listFolder {
  export interface Signature {
    /**
     * Active entries in a folder, sorted by name. Hidden entries are left out unless includeHidden is true.
     */
    (query: listFolder.Parameters): Promise<listFolder.ReturnType>;
  }

  export interface Parameters {
    /**
     *   description: Folder to list
     */
    readonly folderId: QueryParam.PrimitiveType<'string'>;

    /**
     *   description: Include hidden entries
     */
    readonly includeHidden: QueryParam.PrimitiveType<'boolean'>;
  }

  export type ReturnType = QueryResult.ObjectSetType<Entry>;
}

/**
 * Active entries in a folder, sorted by name. Hidden entries are left out unless includeHidden is true.
 */
export interface listFolder extends QueryDefinition<listFolder.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'listFolder';
    description: 'Active entries in a folder, sorted by name. Hidden entries are left out unless includeHidden is true.';
    displayName: 'List Folder';
    rid: 'ri.function-registry.main.function.networkAwaiAppFairu.listFolder';
    type: 'query';
    version: '1.0.0';
    isFixedVersion: false;
    parameters: {
      /**
       *   description: Folder to list
       */
      folderId: {
        description: 'Folder to list';
        nullable: false;
        type: 'string';
      };
      /**
       *   description: Include hidden entries
       */
      includeHidden: {
        description: 'Include hidden entries';
        nullable: false;
        type: 'boolean';
      };
    };
    output: {
      nullable: false;
      objectSet: 'Entry';
      type: 'objectSet';
      __OsdkTargetType?: Entry;
    };
    signature: listFolder.Signature;
  };
  apiName: 'listFolder';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Active entries in a folder, sorted by name. Hidden entries are left out unless includeHidden is true.
 */
export const listFolder: listFolder = {
  apiName: 'listFolder',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};
