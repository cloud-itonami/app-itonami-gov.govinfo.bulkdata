import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace extractDependencyEdge {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    edgeId: {
      displayName: 'EdgeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    extractedAt: {
      displayName: 'ExtractedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relationType: {
      displayName: 'RelationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceMeasureId: {
      displayName: 'SourceMeasureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetMeasureId: {
      displayName: 'TargetMeasureId';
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
   * Create a directed dependency edge between two measures from structured BILLSTATUS XML cross-reference data.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly edgeId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extractedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly relationType: ActionParam.PrimitiveType<'string'>;

    readonly sourceMeasureId: ActionParam.PrimitiveType<'string'>;

    readonly targetMeasureId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a directed dependency edge between two measures from structured BILLSTATUS XML cross-reference data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: extractDependencyEdge.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<extractDependencyEdge.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a directed dependency edge between two measures from structured BILLSTATUS XML cross-reference data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} edgeId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [extractedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} relationType
 * @param {ActionParam.PrimitiveType<"string">} sourceMeasureId
 * @param {ActionParam.PrimitiveType<"string">} targetMeasureId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface extractDependencyEdge extends ActionDefinition<extractDependencyEdge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'extractDependencyEdge';
    description: 'Create a directed dependency edge between two measures from structured BILLSTATUS XML cross-reference data.';
    displayName: 'Extract Dependency Edge';
    modifiedEntities: {
      DependencyEdge: {
        created: true;
        modified: false;
      };
    };
    parameters: extractDependencyEdge.ParamsDefinition;
    rid: 'ri.action.extract-dependency-edge';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'extract-dependency-edge';

    signatures: extractDependencyEdge.Signatures;
  };
  apiName: 'extractDependencyEdge';
  type: 'action';
  unsanitizedApiName: 'extract-dependency-edge';
  osdkMetadata: typeof $osdkMetadata;
}

export const extractDependencyEdge: extractDependencyEdge = {
  apiName: 'extractDependencyEdge',
  type: 'action',
  unsanitizedApiName: 'extract-dependency-edge',
  osdkMetadata: $osdkMetadata,
};
