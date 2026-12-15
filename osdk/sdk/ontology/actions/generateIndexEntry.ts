import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateIndexEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    archiveId: {
      displayName: 'ArchiveId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contentSha256: {
      displayName: 'ContentSha256';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entryPath: {
      displayName: 'EntryPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    indexedAt: {
      displayName: 'IndexedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    measureId: {
      displayName: 'MeasureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create an index entry in laws.edn or relations.edn that maps a measure to its archive location and content hash for consumer navigation.
   */
  export interface Params {
    readonly archiveId: ActionParam.PrimitiveType<'string'>;

    readonly contentSha256?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly entryPath: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly indexedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly measureId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create an index entry in laws.edn or relations.edn that maps a measure to its archive location and content hash for consumer navigation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateIndexEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateIndexEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create an index entry in laws.edn or relations.edn that maps a measure to its archive location and content hash for consumer navigation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} archiveId
 * @param {ActionParam.PrimitiveType<"string">} [contentSha256]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} entryPath
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [indexedAt]
 * @param {ActionParam.PrimitiveType<"string">} measureId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateIndexEntry extends ActionDefinition<generateIndexEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateIndexEntry';
    description: 'Create an index entry in laws.edn or relations.edn that maps a measure to its archive location and content hash for consumer navigation.';
    displayName: 'Generate Index Entry';
    modifiedEntities: {
      IndexEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: generateIndexEntry.ParamsDefinition;
    rid: 'ri.action.generate-index-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-index-entry';

    signatures: generateIndexEntry.Signatures;
  };
  apiName: 'generateIndexEntry';
  type: 'action';
  unsanitizedApiName: 'generate-index-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateIndexEntry: generateIndexEntry = {
  apiName: 'generateIndexEntry',
  type: 'action',
  unsanitizedApiName: 'generate-index-entry',
  osdkMetadata: $osdkMetadata,
};
