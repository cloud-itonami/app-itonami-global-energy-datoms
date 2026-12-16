import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerEnergySeries {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iso3Code: {
      displayName: 'Iso3Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    metricUnit: {
      displayName: 'MetricUnit';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    metricValue: {
      displayName: 'MetricValue';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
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
    seriesId: {
      displayName: 'SeriesId';
      multiplicity: false;
      nullable: false;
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
    year: {
      displayName: 'Year';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Creates a new energy series record from an upstream data projection, validating ISO3 code and year range against the coverage registry.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3Code: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly metricUnit?: ActionParam.PrimitiveType<'string'> | null;

    readonly metricValue?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly seriesId: ActionParam.PrimitiveType<'string'>;

    readonly sourceName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly year: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new energy series record from an upstream data projection, validating ISO3 code and year range against the coverage registry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerEnergySeries.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerEnergySeries.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new energy series record from an upstream data projection, validating ISO3 code and year range against the coverage registry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iso3Code
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} [metricUnit]
 * @param {ActionParam.PrimitiveType<"double">} [metricValue]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} seriesId
 * @param {ActionParam.PrimitiveType<"string">} sourceName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} year
 */
export interface registerEnergySeries extends ActionDefinition<registerEnergySeries.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerEnergySeries';
    description: 'Creates a new energy series record from an upstream data projection, validating ISO3 code and year range against the coverage registry.';
    displayName: 'Register Energy Series';
    modifiedEntities: {
      EnergySeriesRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerEnergySeries.ParamsDefinition;
    rid: 'ri.action.register-energy-series';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-energy-series';

    signatures: registerEnergySeries.Signatures;
  };
  apiName: 'registerEnergySeries';
  type: 'action';
  unsanitizedApiName: 'register-energy-series';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerEnergySeries: registerEnergySeries = {
  apiName: 'registerEnergySeries',
  type: 'action',
  unsanitizedApiName: 'register-energy-series',
  osdkMetadata: $osdkMetadata,
};
