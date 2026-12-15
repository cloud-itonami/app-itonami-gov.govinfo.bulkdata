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

export namespace BillVersion {
  export type PropertyKeys =
    | 'contentSha256'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'measureId'
    | 'retrievedAt'
    | 'updatedAt'
    | 'uslmFilePath'
    | 'validationDigest'
    | 'versionCode'
    | 'versionId';

  export interface Links {
    readonly parentMeasure: $SingleLinkAccessor<LegislativeMeasure>;
  }

  export interface Props {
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
     *   display name: 'RetrievedAt'
     */
    readonly retrievedAt: $PropType['timestamp'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VersionCode'
     */
    readonly versionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VersionId'
     */
    readonly versionId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<BillVersion, BillVersion.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BillVersion.Props = keyof BillVersion.Props,
  > = $Osdk.Instance<BillVersion, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BillVersion.Props = keyof BillVersion.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BillVersion extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BillVersion';
  primaryKeyApiName: 'versionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BillVersion.ObjectSet;
    props: BillVersion.Props;
    linksType: BillVersion.Links;
    strictProps: BillVersion.StrictProps;
    requiredProps: 'versionId';
    apiName: 'BillVersion';
    description: 'A specific version (introduced, engrossed, amended, enrolled) of a legislative measure, containing the USLM-encoded full text.';
    displayName: 'Bill Version';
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
      parentMeasure: $ObjectMetadata.Link<LegislativeMeasure, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'versionId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'RetrievedAt'
       */
      retrievedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VersionCode'
       */
      versionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VersionId'
       */
      versionId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.BillVersion';
    status: 'ACTIVE';
    titleProperty: 'versionId';
    type: 'object';
    visibility: undefined;
  };
}

export const BillVersion = {
  type: 'object',
  apiName: 'BillVersion',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'versionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BillVersion',
  },
} satisfies BillVersion & { internalDoNotUseMetadata: { rid: string } } as BillVersion;
