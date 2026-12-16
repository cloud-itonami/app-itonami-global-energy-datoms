import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagUpstreamDrift {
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
    currentSha: {
      displayName: 'CurrentSha';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    detectionTimestamp: {
      displayName: 'DetectionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    driftDetected: {
      displayName: 'DriftDetected';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    driftId: {
      displayName: 'DriftId';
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
    pinnedSha: {
      displayName: 'PinnedSha';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    provenanceId: {
      displayName: 'ProvenanceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Records a detected drift event between the pinned source SHA and the current upstream state.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentSha: ActionParam.PrimitiveType<'string'>;

    readonly detectionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly driftDetected?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly driftId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pinnedSha: ActionParam.PrimitiveType<'string'>;

    readonly provenanceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a detected drift event between the pinned source SHA and the current upstream state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagUpstreamDrift.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagUpstreamDrift.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a detected drift event between the pinned source SHA and the current upstream state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentSha
 * @param {ActionParam.PrimitiveType<"timestamp">} [detectionTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [driftDetected]
 * @param {ActionParam.PrimitiveType<"string">} driftId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} pinnedSha
 * @param {ActionParam.PrimitiveType<"string">} [provenanceId]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagUpstreamDrift extends ActionDefinition<flagUpstreamDrift.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagUpstreamDrift';
    description: 'Records a detected drift event between the pinned source SHA and the current upstream state.';
    displayName: 'Flag Upstream Drift';
    modifiedEntities: {
      UpstreamDriftRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: flagUpstreamDrift.ParamsDefinition;
    rid: 'ri.action.flag-upstream-drift';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-upstream-drift';

    signatures: flagUpstreamDrift.Signatures;
  };
  apiName: 'flagUpstreamDrift';
  type: 'action';
  unsanitizedApiName: 'flag-upstream-drift';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagUpstreamDrift: flagUpstreamDrift = {
  apiName: 'flagUpstreamDrift',
  type: 'action',
  unsanitizedApiName: 'flag-upstream-drift',
  osdkMetadata: $osdkMetadata,
};
