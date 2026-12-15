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
    chapterNumber: {
      displayName: 'ChapterNumber';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    enactedAt: {
      displayName: 'EnactedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    publicLawId: {
      displayName: 'PublicLawId';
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
  };

  /**
   * Create a PublicLaw record when a legislative measure has been enacted, linking it to the originating measure and its PLAW archive entry.
   */
  export interface Params {
    readonly chapterNumber?: ActionParam.PrimitiveType<'integer'> | null;

    readonly contentSha256?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enactedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measureId: ActionParam.PrimitiveType<'string'>;

    readonly publicLawId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly uslmFilePath: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a PublicLaw record when a legislative measure has been enacted, linking it to the originating measure and its PLAW archive entry.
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
 * Create a PublicLaw record when a legislative measure has been enacted, linking it to the originating measure and its PLAW archive entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [chapterNumber]
 * @param {ActionParam.PrimitiveType<"string">} [contentSha256]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} enactedAt
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} measureId
 * @param {ActionParam.PrimitiveType<"string">} publicLawId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} uslmFilePath
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteToPublicLaw extends ActionDefinition<promoteToPublicLaw.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteToPublicLaw';
    description: 'Create a PublicLaw record when a legislative measure has been enacted, linking it to the originating measure and its PLAW archive entry.';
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
