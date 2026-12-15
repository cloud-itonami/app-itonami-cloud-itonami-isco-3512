export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3512" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-351-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itsupportkioskpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3512" as const;
export const ONTOLOGY_DISPLAY_NAME = "IT Support Kiosk Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent IT support technician practice where a kiosk robot performs device diagnostics and ticket intake under an IT Support Governor that gates high-risk actions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/it-support-kiosk-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SupportTicket": "ticketId",
  "DeviceAsset": "deviceId",
  "GovernorPolicy": "policyId",
  "DiagnosticRun": "runId",
  "PracticeSite": "siteId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "open-support-ticket": {
    "objectType": "SupportTicket",
    "primaryKey": "ticketId"
  },
  "run-device-diagnostics": {
    "objectType": "DiagnosticRun",
    "primaryKey": "runId"
  },
  "approve-governed-action": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "register-practice-site": {
    "objectType": "PracticeSite",
    "primaryKey": "siteId"
  },
  "escalate-ticket-to-governor": {
    "objectType": "SupportTicket",
    "primaryKey": "ticketId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
