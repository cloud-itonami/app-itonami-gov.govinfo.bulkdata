import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BillVersion } from './BillVersion.js';
import type { PublicLaw } from './PublicLaw.js';
import type { DependencyEdge } from './DependencyEdge.js';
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

export namespace LegislativeMeasure {
  export type PropertyKeys =
    | 'billNumber'
    | 'chamber'
    | 'congressNumber'
    | 'createdAt'
    | 'edgeId'
    | 'egressPermitted'
    | 'executionMode'
    | 'fullTextRetrieved'
    | 'governanceStatus'
    | 'measureId'
    | 'measureType'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly billVersions: BillVersion.ObjectSet;
    readonly publicLaws: PublicLaw.ObjectSet;
    readonly sourceEdge: $SingleLinkAccessor<DependencyEdge>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BillNumber'
     */
    readonly billNumber: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Chamber'
     */
    readonly chamber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CongressNumber'
     */
    readonly congressNumber: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EdgeId'
     */
    readonly edgeId: $PropType['string'] | undefined;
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
     *   display name: 'FullTextRetrieved'
     */
    readonly fullTextRetrieved: $PropType['boolean'] | undefined;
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
    readonly measureId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MeasureType'
     */
    readonly measureType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LegislativeMeasure, LegislativeMeasure.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LegislativeMeasure.Props = keyof LegislativeMeasure.Props,
  > = $Osdk.Instance<LegislativeMeasure, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LegislativeMeasure.Props = keyof LegislativeMeasure.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LegislativeMeasure extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LegislativeMeasure';
  primaryKeyApiName: 'measureId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LegislativeMeasure.ObjectSet;
    props: LegislativeMeasure.Props;
    linksType: LegislativeMeasure.Links;
    strictProps: LegislativeMeasure.StrictProps;
    requiredProps: 'measureId';
    apiName: 'LegislativeMeasure';
    description: 'A single bill, resolution, or concurrent resolution introduced in the 119th Congress, covering all measure types (hr, s, hjres, sjres, hconres, sconres, hres, sres).';
    displayName: 'Legislative Measure';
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
      billVersions: $ObjectMetadata.Link<BillVersion, true>;
      publicLaws: $ObjectMetadata.Link<PublicLaw, true>;
      sourceEdge: $ObjectMetadata.Link<DependencyEdge, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'measureId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BillNumber'
       */
      billNumber: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Chamber'
       */
      chamber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CongressNumber'
       */
      congressNumber: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EdgeId'
       */
      edgeId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FullTextRetrieved'
       */
      fullTextRetrieved: $PropertyDef<'boolean', 'nullable', 'single'>;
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
      measureId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasureType'
       */
      measureType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.LegislativeMeasure';
    status: 'ACTIVE';
    titleProperty: 'measureId';
    type: 'object';
    visibility: undefined;
  };
}

export const LegislativeMeasure = {
  type: 'object',
  apiName: 'LegislativeMeasure',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'measureId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LegislativeMeasure',
  },
} satisfies LegislativeMeasure & { internalDoNotUseMetadata: { rid: string } } as LegislativeMeasure;
