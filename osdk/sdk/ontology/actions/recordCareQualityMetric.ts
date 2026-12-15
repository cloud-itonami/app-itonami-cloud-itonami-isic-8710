import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCareQualityMetric {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isAboveTarget: {
      displayName: 'IsAboveTarget';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measurementDate: {
      displayName: 'MeasurementDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    metricName: {
      displayName: 'MetricName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    metricValue: {
      displayName: 'MetricValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    targetThreshold: {
      displayName: 'TargetThreshold';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Logs a new care quality measurement against a defined metric and target threshold.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAboveTarget?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measurementDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly metricName: ActionParam.PrimitiveType<'string'>;

    readonly metricValue: ActionParam.PrimitiveType<'double'>;

    readonly targetThreshold?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a new care quality measurement against a defined metric and target threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCareQualityMetric.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCareQualityMetric.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a new care quality measurement against a defined metric and target threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAboveTarget]
 * @param {ActionParam.PrimitiveType<"timestamp">} measurementDate
 * @param {ActionParam.PrimitiveType<"string">} metricName
 * @param {ActionParam.PrimitiveType<"double">} metricValue
 * @param {ActionParam.PrimitiveType<"double">} [targetThreshold]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordCareQualityMetric extends ActionDefinition<recordCareQualityMetric.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCareQualityMetric';
    description: 'Logs a new care quality measurement against a defined metric and target threshold.';
    displayName: 'Record Care Quality Metric';
    modifiedEntities: {
      CareQualityMetric: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCareQualityMetric.ParamsDefinition;
    rid: 'ri.action.record-care-quality-metric';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-care-quality-metric';

    signatures: recordCareQualityMetric.Signatures;
  };
  apiName: 'recordCareQualityMetric';
  type: 'action';
  unsanitizedApiName: 'record-care-quality-metric';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCareQualityMetric: recordCareQualityMetric = {
  apiName: 'recordCareQualityMetric',
  type: 'action',
  unsanitizedApiName: 'record-care-quality-metric',
  osdkMetadata: $osdkMetadata,
};
