import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LegislativeMeasure } from './LegislativeMeasure.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PublicLaw {
  export type PropertyKeys =
    | 'chapterNumber'
    | 'contentSha256'
    | 'createdAt'
    | 'egressPermitted'
    | 'enactedAt'
    | 'executionMode'
    | 'governanceStatus'
    | 'measureId'
    | 'publicLawId'
    | 'updatedAt'
    | 'uslmFilePath'
    | 'validationDigest';

  export interface Links {
    readonly originatingMeasure: $SingleLinkAccessor<LegislativeMeasure>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChapterNumber'
     */
    readonly chapterNumber: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContentSha256'
     */
    readonly contentSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnactedAt'
     */
    readonly enactedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasureId'
     */
    readonly measureId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicLawId'
     */
    readonly publicLawId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UslmFilePath'
     */
    readonly uslmFilePath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PublicLaw, PublicLaw.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PublicLaw.Props = keyof PublicLaw.Props,
  > = $Osdk.Instance<PublicLaw, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PublicLaw.Props = keyof PublicLaw.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PublicLaw extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PublicLaw';
  primaryKeyApiName: 'publicLawId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PublicLaw.ObjectSet;
    props: PublicLaw.Props;
    linksType: PublicLaw.Links;
    strictProps: PublicLaw.StrictProps;
    requiredProps: 'publicLawId';
    apiName: 'PublicLaw';
    description: 'A legislative measure that has been enacted into law as a Public Law, with its own USLM full text stored separately from bill versions.';
    displayName: 'Public Law';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      originatingMeasure: $ObjectMetadata.Link<LegislativeMeasure, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'publicLawId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChapterNumber'
       */
      chapterNumber: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContentSha256'
       */
      contentSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnactedAt'
       */
      enactedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasureId'
       */
      measureId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicLawId'
       */
      publicLawId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UslmFilePath'
       */
      uslmFilePath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PublicLaw';
    status: 'ACTIVE';
    titleProperty: 'publicLawId';
    type: 'object';
    visibility: undefined;
  };
}

export const PublicLaw = {
  type: 'object',
  apiName: 'PublicLaw',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'publicLawId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PublicLaw',
  },
} satisfies PublicLaw & { internalDoNotUseMetadata: { rid: string } } as PublicLaw;
