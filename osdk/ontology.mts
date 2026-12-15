import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8710 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objResidentIntakeRecord = defineObject({
  apiName: "ResidentIntakeRecord",
  displayName: "Resident Intake Record",
  pluralDisplayName: "Resident Intake Records",
  description: "A patient/resident admission record capturing demographic data, care needs assessment, and intake status for a residential nursing care facility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    residentName: str(),
    admissionDate: ts(),
    careLevel: str(),
    isActive: bool(),
    bedNumber: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "A regulatory compliance assessment record for a residential nursing care facility, tracking inspection results, deficiency findings, and remediation status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    facilityLicenseId: str(),
    complianceScore: dbl(),
    deficiencyCount: int(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNursingStaffCredential = defineObject({
  apiName: "NursingStaffCredential",
  displayName: "Nursing Staff Credential",
  pluralDisplayName: "Nursing Staff Credentials",
  description: "A credential screening record for nursing staff, verifying licensure, certifications, background checks, and continuing-education status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    staffName: str(),
    licenseNumber: str(),
    credentialExpiry: ts(),
    ceCreditsCompleted: int(),
    isScreeningPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMedicationAdministrationLog = defineObject({
  apiName: "MedicationAdministrationLog",
  displayName: "Medication Administration Log",
  pluralDisplayName: "Medication Administration Logs",
  description: "A log entry recording each medication administration event, including dosage, timing, administering nurse, and resident reference.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    medicationName: str(),
    dosageMg: dbl(),
    administeredAt: ts(),
    administeredByStaffId: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIncidentResponseRecord = defineObject({
  apiName: "IncidentResponseRecord",
  displayName: "Incident Response Record",
  pluralDisplayName: "Incident Response Records",
  description: "An incident-response record capturing adverse events, root-cause analysis, corrective actions, and finalization status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentType: str(),
    occurredAt: ts(),
    severityLevel: int(),
    rootCauseSummary: str(),
    isFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCareQualityMetric = defineObject({
  apiName: "CareQualityMetric",
  displayName: "Care Quality Metric",
  pluralDisplayName: "Care Quality Metrics",
  description: "A quality metric record tracking facility-level or resident-level care outcomes, including readmission rates, pressure-ulcer incidence, and satisfaction scores.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    metricName: str(),
    metricValue: dbl(),
    measurementDate: ts(),
    targetThreshold: dbl(),
    isAboveTarget: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkResidentIntakeToRegulatoryAssessment = defineLink({
  apiName: "residentIntakeToRegulatoryAssessment",
  one: {
    object: objResidentIntakeRecord,
    metadata: {
      apiName: "regulatoryAssessments",
      displayName: "regulatoryAssessments",
      pluralDisplayName: "regulatoryAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "residentIntakeRecords",
      displayName: "residentIntakeRecords",
      pluralDisplayName: "residentIntakeRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNursingStaffCredentialToMedicationAdministration = defineLink({
  apiName: "nursingStaffCredentialToMedicationAdministration",
  one: {
    object: objNursingStaffCredential,
    metadata: {
      apiName: "medicationLogs",
      displayName: "medicationLogs",
      pluralDisplayName: "medicationLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMedicationAdministrationLog,
    metadata: {
      apiName: "nursingStaffCredential",
      displayName: "nursingStaffCredential",
      pluralDisplayName: "nursingStaffCredential",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResidentIntakeToIncidentResponseRecord = defineLink({
  apiName: "residentIntakeToIncidentResponseRecord",
  one: {
    object: objResidentIntakeRecord,
    metadata: {
      apiName: "incidentRecords",
      displayName: "incidentRecords",
      pluralDisplayName: "incidentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncidentResponseRecord,
    metadata: {
      apiName: "residentIntakeRecord",
      displayName: "residentIntakeRecord",
      pluralDisplayName: "residentIntakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulatoryAssessmentToCareQualityMetric = defineLink({
  apiName: "regulatoryAssessmentToCareQualityMetric",
  one: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "qualityMetrics",
      displayName: "qualityMetrics",
      pluralDisplayName: "qualityMetrics",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareQualityMetric,
    metadata: {
      apiName: "regulatoryAssessment",
      displayName: "regulatoryAssessment",
      pluralDisplayName: "regulatoryAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNursingStaffCredentialToCareQualityMetric = defineLink({
  apiName: "nursingStaffCredentialToCareQualityMetric",
  one: {
    object: objNursingStaffCredential,
    metadata: {
      apiName: "qualityMetrics",
      displayName: "qualityMetrics",
      pluralDisplayName: "qualityMetrics",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareQualityMetric,
    metadata: {
      apiName: "nursingStaffCredential",
      displayName: "nursingStaffCredential",
      pluralDisplayName: "nursingStaffCredential",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterResidentIntake = defineCreateObjectAction({
  objectType: objResidentIntakeRecord,
  apiName: "register-resident-intake",
  displayName: "Register Resident Intake",
  description: "Creates a new resident intake record with initial care-level assessment and assigns a bed number.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    residentName: reqStr(),
    admissionDate: reqTs(),
    careLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "submit-regulatory-assessment",
  displayName: "Submit Regulatory Assessment",
  description: "Records a new regulatory compliance assessment including deficiency findings and compliance score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    facilityLicenseId: reqStr(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenNursingStaffCredential = defineCreateObjectAction({
  objectType: objNursingStaffCredential,
  apiName: "screen-nursing-staff-credential",
  displayName: "Screen Nursing Staff Credential",
  description: "Initiates or completes a credential screening process for a nursing staff member, verifying licensure and background checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    staffName: reqStr(),
    licenseNumber: reqStr(),
    credentialExpiry: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogMedicationAdministration = defineCreateObjectAction({
  objectType: objMedicationAdministrationLog,
  apiName: "log-medication-administration",
  displayName: "Log Medication Administration",
  description: "Records a medication administration event with dosage, timing, and administering nurse verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    medicationName: reqStr(),
    dosageMg: reqDbl(),
    administeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeIncidentResponse = defineCreateObjectAction({
  objectType: objIncidentResponseRecord,
  apiName: "finalize-incident-response",
  displayName: "Finalize Incident Response",
  description: "Closes an incident record by documenting root cause, corrective actions, and marking the response as finalized.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentType: reqStr(),
    occurredAt: reqTs(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCareQualityMetric = defineCreateObjectAction({
  objectType: objCareQualityMetric,
  apiName: "record-care-quality-metric",
  displayName: "Record Care Quality Metric",
  description: "Logs a new care quality measurement against a defined metric and target threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    metricName: reqStr(),
    metricValue: reqDbl(),
    measurementDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
