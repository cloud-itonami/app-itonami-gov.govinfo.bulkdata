import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerLegislativeMeasure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    billNumber: {
      displayName: 'BillNumber';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    chamber: {
      displayName: 'Chamber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    congressNumber: {
      displayName: 'CongressNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    edgeId: {
      displayName: 'EdgeId';
      multiplicity: false;
      nullable: true;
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
    fullTextRetrieved: {
      displayName: 'FullTextRetrieved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    measureType: {
      displayName: 'MeasureType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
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
   * Create or update a LegislativeMeasure record from parsed BILLSTATUS XML data, setting status, chamber, and full-text retrieval state.
   */
  export interface Params {
    readonly billNumber?: ActionParam.PrimitiveType<'integer'> | null;

    readonly chamber: ActionParam.PrimitiveType<'string'>;

    readonly congressNumber: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly edgeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fullTextRetrieved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measureId: ActionParam.PrimitiveType<'string'>;

    readonly measureType: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a LegislativeMeasure record from parsed BILLSTATUS XML data, setting status, chamber, and full-text retrieval state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerLegislativeMeasure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerLegislativeMeasure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a LegislativeMeasure record from parsed BILLSTATUS XML data, setting status, chamber, and full-text retrieval state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [billNumber]
 * @param {ActionParam.PrimitiveType<"string">} chamber
 * @param {ActionParam.PrimitiveType<"integer">} congressNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [edgeId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [fullTextRetrieved]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} measureId
 * @param {ActionParam.PrimitiveType<"string">} measureType
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerLegislativeMeasure extends ActionDefinition<registerLegislativeMeasure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerLegislativeMeasure';
    description: 'Create or update a LegislativeMeasure record from parsed BILLSTATUS XML data, setting status, chamber, and full-text retrieval state.';
    displayName: 'Register Legislative Measure';
    modifiedEntities: {
      LegislativeMeasure: {
        created: true;
        modified: false;
      };
    };
    parameters: registerLegislativeMeasure.ParamsDefinition;
    rid: 'ri.action.register-legislative-measure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-legislative-measure';

    signatures: registerLegislativeMeasure.Signatures;
  };
  apiName: 'registerLegislativeMeasure';
  type: 'action';
  unsanitizedApiName: 'register-legislative-measure';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerLegislativeMeasure: registerLegislativeMeasure = {
  apiName: 'registerLegislativeMeasure',
  type: 'action',
  unsanitizedApiName: 'register-legislative-measure',
  osdkMetadata: $osdkMetadata,
};
