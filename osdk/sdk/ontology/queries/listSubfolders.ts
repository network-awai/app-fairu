import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Folder } from '../objects/Folder.js';

export namespace listSubfolders {
  export interface Signature {
    /**
     * Active folders directly inside a folder, sorted by name.
     */
    (query: listSubfolders.Parameters): Promise<listSubfolders.ReturnType>;
  }

  export interface Parameters {
    /**
     *   description: Parent folder
     */
    readonly folderId: QueryParam.PrimitiveType<'string'>;
  }

  export type ReturnType = QueryResult.ObjectSetType<Folder>;
}

/**
 * Active folders directly inside a folder, sorted by name.
 */
export interface listSubfolders
  extends QueryDefinition<listSubfolders.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'listSubfolders';
    description: 'Active folders directly inside a folder, sorted by name.';
    displayName: 'List Subfolders';
    rid: 'ri.function-registry.main.function.networkAwaiAppFairu.listSubfolders';
    type: 'query';
    version: '1.0.0';
    isFixedVersion: false;
    parameters: {
      /**
       *   description: Parent folder
       */
      folderId: {
        description: 'Parent folder';
        nullable: false;
        type: 'string';
      };
    };
    output: {
      nullable: false;
      objectSet: 'Folder';
      type: 'objectSet';
      __OsdkTargetType?: Folder;
    };
    signature: listSubfolders.Signature;
  };
  apiName: 'listSubfolders';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Active folders directly inside a folder, sorted by name.
 */
export const listSubfolders: listSubfolders = {
  apiName: 'listSubfolders',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};
