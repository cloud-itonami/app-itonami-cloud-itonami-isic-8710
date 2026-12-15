import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logMedicationAdministration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    administeredAt: {
      displayName: 'AdministeredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    administeredByStaffId: {
      displayName: 'AdministeredByStaffId';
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
    dosageMg: {
      displayName: 'DosageMg';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    medicationName: {
      displayName: 'MedicationName';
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
   * Records a medication administration event with dosage, timing, and administering nurse verification.
   */
  export interface Params {
    readonly administeredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly administeredByStaffId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dosageMg: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly medicationName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a medication administration event with dosage, timing, and administering nurse verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logMedicationAdministration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logMedicationAdministration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a medication administration event with dosage, timing, and administering nurse verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} administeredAt
 * @param {ActionParam.PrimitiveType<"string">} [administeredByStaffId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} dosageMg
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} medicationName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logMedicationAdministration extends ActionDefinition<logMedicationAdministration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logMedicationAdministration';
    description: 'Records a medication administration event with dosage, timing, and administering nurse verification.';
    displayName: 'Log Medication Administration';
    modifiedEntities: {
      MedicationAdministrationLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logMedicationAdministration.ParamsDefinition;
    rid: 'ri.action.log-medication-administration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-medication-administration';

    signatures: logMedicationAdministration.Signatures;
  };
  apiName: 'logMedicationAdministration';
  type: 'action';
  unsanitizedApiName: 'log-medication-administration';
  osdkMetadata: typeof $osdkMetadata;
}

export const logMedicationAdministration: logMedicationAdministration = {
  apiName: 'logMedicationAdministration',
  type: 'action',
  unsanitizedApiName: 'log-medication-administration',
  osdkMetadata: $osdkMetadata,
};
