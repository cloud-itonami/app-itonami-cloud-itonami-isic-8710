import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace screenNursingStaffCredential {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ceCreditsCompleted: {
      displayName: 'CeCreditsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    credentialExpiry: {
      displayName: 'CredentialExpiry';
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
    isScreeningPassed: {
      displayName: 'IsScreeningPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    licenseNumber: {
      displayName: 'LicenseNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    staffName: {
      displayName: 'StaffName';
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
   * Initiates or completes a credential screening process for a nursing staff member, verifying licensure and background checks.
   */
  export interface Params {
    readonly ceCreditsCompleted?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly credentialExpiry: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isScreeningPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly licenseNumber: ActionParam.PrimitiveType<'string'>;

    readonly staffName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates or completes a credential screening process for a nursing staff member, verifying licensure and background checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: screenNursingStaffCredential.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<screenNursingStaffCredential.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates or completes a credential screening process for a nursing staff member, verifying licensure and background checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [ceCreditsCompleted]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} credentialExpiry
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isScreeningPassed]
 * @param {ActionParam.PrimitiveType<"string">} licenseNumber
 * @param {ActionParam.PrimitiveType<"string">} staffName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface screenNursingStaffCredential extends ActionDefinition<screenNursingStaffCredential.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'screenNursingStaffCredential';
    description: 'Initiates or completes a credential screening process for a nursing staff member, verifying licensure and background checks.';
    displayName: 'Screen Nursing Staff Credential';
    modifiedEntities: {
      NursingStaffCredential: {
        created: true;
        modified: false;
      };
    };
    parameters: screenNursingStaffCredential.ParamsDefinition;
    rid: 'ri.action.screen-nursing-staff-credential';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'screen-nursing-staff-credential';

    signatures: screenNursingStaffCredential.Signatures;
  };
  apiName: 'screenNursingStaffCredential';
  type: 'action';
  unsanitizedApiName: 'screen-nursing-staff-credential';
  osdkMetadata: typeof $osdkMetadata;
}

export const screenNursingStaffCredential: screenNursingStaffCredential = {
  apiName: 'screenNursingStaffCredential',
  type: 'action',
  unsanitizedApiName: 'screen-nursing-staff-credential',
  osdkMetadata: $osdkMetadata,
};
