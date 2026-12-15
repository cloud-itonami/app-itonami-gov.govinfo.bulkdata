import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestBillVersion {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    measureId: {
      displayName: 'MeasureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retrievedAt: {
      displayName: 'RetrievedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    uslmFilePath: {
      displayName: 'UslmFilePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    versionCode: {
      displayName: 'VersionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    versionId: {
      displayName: 'VersionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record a new bill version extracted from a source archive zip, computing its SHA-256 and linking it to the parent measure.
   */
  export interface Params {
    readonly contentSha256?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measureId: ActionParam.PrimitiveType<'string'>;

    readonly retrievedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly uslmFilePath: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly versionCode: ActionParam.PrimitiveType<'string'>;

    readonly versionId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new bill version extracted from a source archive zip, computing its SHA-256 and linking it to the parent measure.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestBillVersion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestBillVersion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new bill version extracted from a source archive zip, computing its SHA-256 and linking it to the parent measure.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [contentSha256]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} measureId
 * @param {ActionParam.PrimitiveType<"timestamp">} [retrievedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} uslmFilePath
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} versionCode
 * @param {ActionParam.PrimitiveType<"string">} versionId
 */
export interface ingestBillVersion extends ActionDefinition<ingestBillVersion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestBillVersion';
    description: 'Record a new bill version extracted from a source archive zip, computing its SHA-256 and linking it to the parent measure.';
    displayName: 'Ingest Bill Version';
    modifiedEntities: {
      BillVersion: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestBillVersion.ParamsDefinition;
    rid: 'ri.action.ingest-bill-version';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-bill-version';

    signatures: ingestBillVersion.Signatures;
  };
  apiName: 'ingestBillVersion';
  type: 'action';
  unsanitizedApiName: 'ingest-bill-version';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestBillVersion: ingestBillVersion = {
  apiName: 'ingestBillVersion',
  type: 'action',
  unsanitizedApiName: 'ingest-bill-version',
  osdkMetadata: $osdkMetadata,
};
