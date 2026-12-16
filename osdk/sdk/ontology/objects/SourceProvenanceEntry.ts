import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EnergySeriesRecord } from './EnergySeriesRecord.js';
import type { QualityReportEntry } from './QualityReportEntry.js';
import type { CoverageRegistryEntry } from './CoverageRegistryEntry.js';
import type { UpstreamDriftRecord } from './UpstreamDriftRecord.js';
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

export namespace SourceProvenanceEntry {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'licenseStatus'
    | 'ontologyVerificationState'
    | 'provenanceId'
    | 'recordCount'
    | 'releaseTag'
    | 'repositoryAnchorId'
    | 'seriesId'
    | 'snapshotDate'
    | 'sourceRepo'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coverageEntries: CoverageRegistryEntry.ObjectSet;
    readonly driftRecords: UpstreamDriftRecord.ObjectSet;
    readonly qualityReports: QualityReportEntry.ObjectSet;
    readonly seriesRecords: $SingleLinkAccessor<EnergySeriesRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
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
     *   display name: 'LicenseStatus'
     */
    readonly licenseStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProvenanceId'
     */
    readonly provenanceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RecordCount'
     */
    readonly recordCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReleaseTag'
     */
    readonly releaseTag: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeriesId'
     */
    readonly seriesId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SnapshotDate'
     */
    readonly snapshotDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceRepo'
     */
    readonly sourceRepo: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SourceProvenanceEntry, SourceProvenanceEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SourceProvenanceEntry.Props = keyof SourceProvenanceEntry.Props,
  > = $Osdk.Instance<SourceProvenanceEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SourceProvenanceEntry.Props = keyof SourceProvenanceEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SourceProvenanceEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SourceProvenanceEntry';
  primaryKeyApiName: 'provenanceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SourceProvenanceEntry.ObjectSet;
    props: SourceProvenanceEntry.Props;
    linksType: SourceProvenanceEntry.Links;
    strictProps: SourceProvenanceEntry.StrictProps;
    requiredProps: 'provenanceId';
    apiName: 'SourceProvenanceEntry';
    description: 'Tracks the origin of a data artifact including source repository, release tag, and record count.';
    displayName: 'Source Provenance Entry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      coverageEntries: $ObjectMetadata.Link<CoverageRegistryEntry, true>;
      driftRecords: $ObjectMetadata.Link<UpstreamDriftRecord, true>;
      qualityReports: $ObjectMetadata.Link<QualityReportEntry, true>;
      seriesRecords: $ObjectMetadata.Link<EnergySeriesRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'provenanceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LicenseStatus'
       */
      licenseStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvenanceId'
       */
      provenanceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordCount'
       */
      recordCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleaseTag'
       */
      releaseTag: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeriesId'
       */
      seriesId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotDate'
       */
      snapshotDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceRepo'
       */
      sourceRepo: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SourceProvenanceEntry';
    status: 'ACTIVE';
    titleProperty: 'provenanceId';
    type: 'object';
    visibility: undefined;
  };
}

export const SourceProvenanceEntry = {
  type: 'object',
  apiName: 'SourceProvenanceEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'provenanceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SourceProvenanceEntry',
  },
} satisfies SourceProvenanceEntry & { internalDoNotUseMetadata: { rid: string } } as SourceProvenanceEntry;
