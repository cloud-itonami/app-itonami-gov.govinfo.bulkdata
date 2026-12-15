import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyArchiveIntegrity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annexBackend: {
      displayName: 'AnnexBackend';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    archiveCategory: {
      displayName: 'ArchiveCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    archiveId: {
      displayName: 'ArchiveId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    archivePath: {
      displayName: 'ArchivePath';
      multiplicity: false;
      nullable: false;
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
    entryCount: {
      displayName: 'EntryCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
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
    sha256Checksum: {
      displayName: 'Sha256Checksum';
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
   * Recompute the SHA-256 checksum of a source archive and compare against the recorded value in source-catalog.edn.
   */
  export interface Params {
    readonly annexBackend?: ActionParam.PrimitiveType<'string'> | null;

    readonly archiveCategory: ActionParam.PrimitiveType<'string'>;

    readonly archiveId: ActionParam.PrimitiveType<'string'>;

    readonly archivePath: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sha256Checksum: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recompute the SHA-256 checksum of a source archive and compare against the recorded value in source-catalog.edn.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyArchiveIntegrity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyArchiveIntegrity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recompute the SHA-256 checksum of a source archive and compare against the recorded value in source-catalog.edn.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [annexBackend]
 * @param {ActionParam.PrimitiveType<"string">} archiveCategory
 * @param {ActionParam.PrimitiveType<"string">} archiveId
 * @param {ActionParam.PrimitiveType<"string">} archivePath
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} [entryCount]
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} sha256Checksum
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyArchiveIntegrity extends ActionDefinition<verifyArchiveIntegrity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyArchiveIntegrity';
    description: 'Recompute the SHA-256 checksum of a source archive and compare against the recorded value in source-catalog.edn.';
    displayName: 'Verify Archive Integrity';
    modifiedEntities: {
      SourceArchive: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyArchiveIntegrity.ParamsDefinition;
    rid: 'ri.action.verify-archive-integrity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-archive-integrity';

    signatures: verifyArchiveIntegrity.Signatures;
  };
  apiName: 'verifyArchiveIntegrity';
  type: 'action';
  unsanitizedApiName: 'verify-archive-integrity';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyArchiveIntegrity: verifyArchiveIntegrity = {
  apiName: 'verifyArchiveIntegrity',
  type: 'action',
  unsanitizedApiName: 'verify-archive-integrity',
  osdkMetadata: $osdkMetadata,
};
