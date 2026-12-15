import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeIncidentResponse {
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
    incidentType: {
      displayName: 'IncidentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    occurredAt: {
      displayName: 'OccurredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    rootCauseSummary: {
      displayName: 'RootCauseSummary';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Closes an incident record by documenting root cause, corrective actions, and marking the response as finalized.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incidentType: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly occurredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly rootCauseSummary?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Closes an incident record by documenting root cause, corrective actions, and marking the response as finalized.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeIncidentResponse.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeIncidentResponse.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Closes an incident record by documenting root cause, corrective actions, and marking the response as finalized.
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
 * @param {ActionParam.PrimitiveType<"string">} incidentType
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"timestamp">} occurredAt
 * @param {ActionParam.PrimitiveType<"string">} [rootCauseSummary]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeIncidentResponse extends ActionDefinition<finalizeIncidentResponse.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeIncidentResponse';
    description: 'Closes an incident record by documenting root cause, corrective actions, and marking the response as finalized.';
    displayName: 'Finalize Incident Response';
    modifiedEntities: {
      IncidentResponseRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeIncidentResponse.ParamsDefinition;
    rid: 'ri.action.finalize-incident-response';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-incident-response';

    signatures: finalizeIncidentResponse.Signatures;
  };
  apiName: 'finalizeIncidentResponse';
  type: 'action';
  unsanitizedApiName: 'finalize-incident-response';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeIncidentResponse: finalizeIncidentResponse = {
  apiName: 'finalizeIncidentResponse',
  type: 'action',
  unsanitizedApiName: 'finalize-incident-response',
  osdkMetadata: $osdkMetadata,
};
