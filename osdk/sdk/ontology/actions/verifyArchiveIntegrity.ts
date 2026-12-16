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
    archivePath: {
      displayName: 'ArchivePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    archiveType: {
      displayName: 'ArchiveType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    entityId: {
      displayName: 'EntityId';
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
    gitAnnexBackend: {
      displayName: 'GitAnnexBackend';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ingestionTimestamp: {
      displayName: 'IngestionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sha256Digest: {
      displayName: 'Sha256Digest';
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
   * Recompute the SHA-256 digest of a source archive and compare against the recorded value in source-catalog.edn.
   */
  export interface Params {
    readonly archivePath: ActionParam.PrimitiveType<'string'>;

    readonly archiveType: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gitAnnexBackend?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sha256Digest: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recompute the SHA-256 digest of a source archive and compare against the recorded value in source-catalog.edn.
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
 * Recompute the SHA-256 digest of a source archive and compare against the recorded value in source-catalog.edn.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} archivePath
 * @param {ActionParam.PrimitiveType<"string">} archiveType
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [gitAnnexBackend]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestionTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sha256Digest
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyArchiveIntegrity extends ActionDefinition<verifyArchiveIntegrity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyArchiveIntegrity';
    description: 'Recompute the SHA-256 digest of a source archive and compare against the recorded value in source-catalog.edn.';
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
