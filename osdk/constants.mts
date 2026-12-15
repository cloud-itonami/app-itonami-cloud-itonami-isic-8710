export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8710" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-871-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.residentialnursingcare" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8710" as const;
export const ONTOLOGY_DISPLAY_NAME = "Residential Nursing Care Facility Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8710 residential nursing care facilities covering resident intake, regulatory assessment, nursing-staff credential screening, medication administration, and incident-response f" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/residential-nursing-care-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResidentIntakeRecord": "entityId",
  "RegulatoryAssessment": "entityId",
  "NursingStaffCredential": "entityId",
  "MedicationAdministrationLog": "entityId",
  "IncidentResponseRecord": "entityId",
  "CareQualityMetric": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-resident-intake": {
    "objectType": "ResidentIntakeRecord",
    "primaryKey": "entityId"
  },
  "submit-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "screen-nursing-staff-credential": {
    "objectType": "NursingStaffCredential",
    "primaryKey": "entityId"
  },
  "log-medication-administration": {
    "objectType": "MedicationAdministrationLog",
    "primaryKey": "entityId"
  },
  "finalize-incident-response": {
    "objectType": "IncidentResponseRecord",
    "primaryKey": "entityId"
  },
  "record-care-quality-metric": {
    "objectType": "CareQualityMetric",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
