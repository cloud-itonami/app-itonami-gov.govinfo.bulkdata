import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteToPublicLaw {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    enactmentDate: {
      displayName: 'EnactmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    promotedFromMeasureId: {
      displayName: 'PromotedFromMeasureId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publicLawNumber: {
      displayName: 'PublicLawNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
    uslmSha256: {
      displayName: 'UslmSha256';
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
  };

  /**
   * Promote an enacted legislative measure to public law status, linking it to the PLAW archive and recording the enactment date.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enactmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly promotedFromMeasureId?: ActionParam.PrimitiveType<'string'> | null;

    readonly publicLawNumber: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly uslmSha256: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promote an enacted legislative measure to public law status, linking it to the PLAW archive and recording the enactment date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteToPublicLaw.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteToPublicLaw.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promote an enacted legislative measure to public law status, linking it to the PLAW archive and recording the enactment date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} enactmentDate
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [promotedFromMeasureId]
 * @param {ActionParam.PrimitiveType<"integer">} publicLawNumber
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} uslmSha256
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteToPublicLaw extends ActionDefinition<promoteToPublicLaw.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteToPublicLaw';
    description: 'Promote an enacted legislative measure to public law status, linking it to the PLAW archive and recording the enactment date.';
    displayName: 'Promote to Public Law';
    modifiedEntities: {
      PublicLaw: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteToPublicLaw.ParamsDefinition;
    rid: 'ri.action.promote-to-public-law';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-to-public-law';

    signatures: promoteToPublicLaw.Signatures;
  };
  apiName: 'promoteToPublicLaw';
  type: 'action';
  unsanitizedApiName: 'promote-to-public-law';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteToPublicLaw: promoteToPublicLaw = {
  apiName: 'promoteToPublicLaw',
  type: 'action',
  unsanitizedApiName: 'promote-to-public-law',
  osdkMetadata: $osdkMetadata,
};
