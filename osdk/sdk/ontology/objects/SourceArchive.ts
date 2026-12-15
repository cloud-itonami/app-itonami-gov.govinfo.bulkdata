import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IndexEntry } from './IndexEntry.js';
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

export namespace SourceArchive {
  export type PropertyKeys =
    | 'annexBackend'
    | 'archiveCategory'
    | 'archiveId'
    | 'archivePath'
    | 'createdAt'
    | 'egressPermitted'
    | 'entryCount'
    | 'entryId'
    | 'executionMode'
    | 'governanceStatus'
    | 'sha256Checksum'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly indexedEntries: $SingleLinkAccessor<IndexEntry>;
    readonly indexEntries: IndexEntry.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnnexBackend'
     */
    readonly annexBackend: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArchiveCategory'
     */
    readonly archiveCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArchiveId'
     */
    readonly archiveId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ArchivePath'
     */
    readonly archivePath: $PropType['string'] | undefined;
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
     *   display name: 'EntryCount'
     */
    readonly entryCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'] | undefined;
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
     *   display name: 'Sha256Checksum'
     */
    readonly sha256Checksum: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SourceArchive, SourceArchive.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SourceArchive.Props = keyof SourceArchive.Props,
  > = $Osdk.Instance<SourceArchive, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SourceArchive.Props = keyof SourceArchive.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SourceArchive extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SourceArchive';
  primaryKeyApiName: 'archiveId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SourceArchive.ObjectSet;
    props: SourceArchive.Props;
    linksType: SourceArchive.Links;
    strictProps: SourceArchive.StrictProps;
    requiredProps: 'archiveId';
    apiName: 'SourceArchive';
    description: 'A bulk zip archive from govinfo.gov containing multiple legislative documents, tracked via git-annex with SHA-256 checksums.';
    displayName: 'Source Archive';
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
      indexedEntries: $ObjectMetadata.Link<IndexEntry, false>;
      indexEntries: $ObjectMetadata.Link<IndexEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'archiveId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnnexBackend'
       */
      annexBackend: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArchiveCategory'
       */
      archiveCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArchiveId'
       */
      archiveId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArchivePath'
       */
      archivePath: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntryCount'
       */
      entryCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'Sha256Checksum'
       */
      sha256Checksum: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SourceArchive';
    status: 'ACTIVE';
    titleProperty: 'archiveId';
    type: 'object';
    visibility: undefined;
  };
}

export const SourceArchive = {
  type: 'object',
  apiName: 'SourceArchive',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'archiveId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SourceArchive',
  },
} satisfies SourceArchive & { internalDoNotUseMetadata: { rid: string } } as SourceArchive;
