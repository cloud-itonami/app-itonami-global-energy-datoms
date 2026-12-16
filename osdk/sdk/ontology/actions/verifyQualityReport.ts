import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyQualityReport {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    floorValueViolations: {
      displayName: 'FloorValueViolations';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iso3CoverageCount: {
      displayName: 'Iso3CoverageCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    provenanceComplete: {
      displayName: 'ProvenanceComplete';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    provenanceId: {
      displayName: 'ProvenanceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportTimestamp: {
      displayName: 'ReportTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceName: {
      displayName: 'SourceName';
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
   * Marks a quality report entry as verified after automated checks pass for ISO3 coverage, provenance completeness, and floor-value compliance.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly floorValueViolations?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3CoverageCount: ActionParam.PrimitiveType<'integer'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly provenanceComplete: ActionParam.PrimitiveType<'boolean'>;

    readonly provenanceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly reportTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a quality report entry as verified after automated checks pass for ISO3 coverage, provenance completeness, and floor-value compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyQualityReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyQualityReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a quality report entry as verified after automated checks pass for ISO3 coverage, provenance completeness, and floor-value compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [floorValueViolations]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} iso3CoverageCount
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"boolean">} provenanceComplete
 * @param {ActionParam.PrimitiveType<"string">} [provenanceId]
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"timestamp">} [reportTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyQualityReport extends ActionDefinition<verifyQualityReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyQualityReport';
    description: 'Marks a quality report entry as verified after automated checks pass for ISO3 coverage, provenance completeness, and floor-value compliance.';
    displayName: 'Verify Quality Report';
    modifiedEntities: {
      QualityReportEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyQualityReport.ParamsDefinition;
    rid: 'ri.action.verify-quality-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-quality-report';

    signatures: verifyQualityReport.Signatures;
  };
  apiName: 'verifyQualityReport';
  type: 'action';
  unsanitizedApiName: 'verify-quality-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyQualityReport: verifyQualityReport = {
  apiName: 'verifyQualityReport',
  type: 'action',
  unsanitizedApiName: 'verify-quality-report',
  osdkMetadata: $osdkMetadata,
};
