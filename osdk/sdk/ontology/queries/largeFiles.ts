import type { ObjectSpecifier, QueryDefinition, QueryParam, QueryResult, VersionBound } from '@osdk/client';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Entry } from '../objects/Entry.js';

export namespace largeFiles {
  export interface Signature {
    /**
     * Active entries at or above a size, largest first, optionally limited to one volume and a count.
     */
    (query: largeFiles.Parameters): Promise<largeFiles.ReturnType>;
  }

  export interface Parameters {
    /**
     *   description: Maximum number of entries
     */
    readonly limit: QueryParam.PrimitiveType<'integer'>;

    /**
     *   description: Smallest size to include, in bytes
     */
    readonly minSizeBytes: QueryParam.PrimitiveType<'long'>;

    /**
     *   description: Only this volume
     */
    readonly volumeId: QueryParam.PrimitiveType<'string'>;
  }

  export type ReturnType = QueryResult.ObjectSetType<Entry>;
}

/**
 * Active entries at or above a size, largest first, optionally limited to one volume and a count.
 */
export interface largeFiles extends QueryDefinition<largeFiles.Signature>, VersionBound<$ExpectedClientVersion> {
  __DefinitionMetadata?: {
    apiName: 'largeFiles';
    description: 'Active entries at or above a size, largest first, optionally limited to one volume and a count.';
    displayName: 'Large Files';
    rid: 'ri.function-registry.main.function.networkAwaiAppFairu.largeFiles';
    type: 'query';
    version: '1.0.0';
    isFixedVersion: false;
    parameters: {
      /**
       *   description: Maximum number of entries
       */
      limit: {
        description: 'Maximum number of entries';
        nullable: false;
        type: 'integer';
      };
      /**
       *   description: Smallest size to include, in bytes
       */
      minSizeBytes: {
        description: 'Smallest size to include, in bytes';
        nullable: false;
        type: 'long';
      };
      /**
       *   description: Only this volume
       */
      volumeId: {
        description: 'Only this volume';
        nullable: false;
        type: 'string';
      };
    };
    output: {
      nullable: false;
      objectSet: 'Entry';
      type: 'objectSet';
      __OsdkTargetType?: Entry;
    };
    signature: largeFiles.Signature;
  };
  apiName: 'largeFiles';
  type: 'query';
  version: '1.0.0';
  osdkMetadata: typeof $osdkMetadata;
}

/**
 * Active entries at or above a size, largest first, optionally limited to one volume and a count.
 */
export const largeFiles: largeFiles = {
  apiName: 'largeFiles',
  type: 'query',
  version: '1.0.0',
  isFixedVersion: false,
  osdkMetadata: $osdkMetadata,
};
