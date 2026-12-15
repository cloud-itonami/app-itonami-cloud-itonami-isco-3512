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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3512 under ADR-2608130100 and ADR-0093.",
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

export const objSupportTicket = defineObject({
  apiName: "SupportTicket",
  displayName: "Support Ticket",
  pluralDisplayName: "Support Tickets",
  description: "A helpdesk ticket created by the kiosk robot during device diagnostics or manual intake at a site.",
  primaryKeyPropertyApiName: "ticketId",
  titlePropertyApiName: "ticketId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ticketId: str(),
    title: str(),
    description: str(),
    status: str(),
    priority: str(),
    resolvedAt: ts(),
    estimatedHours: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeviceAsset = defineObject({
  apiName: "DeviceAsset",
  displayName: "Device Asset",
  pluralDisplayName: "Device Assets",
  description: "A physical computing device (laptop, server, kiosk terminal) registered in the practice's asset ledger.",
  primaryKeyPropertyApiName: "deviceId",
  titlePropertyApiName: "deviceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    deviceId: str(),
    hostname: str(),
    deviceType: str(),
    osVersion: str(),
    lastDiagnosticAt: ts(),
    diagnosticScore: int(),
    isRemoteAccessible: bool(),
    ticketId: str(),
    runId: str(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A rule set defined by the IT Support Governor that gates or approves proposed actions before execution.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    riskLevel: str(),
    requiresHumanApproval: bool(),
    autoApprove: bool(),
    effectiveFrom: ts(),
    effectiveUntil: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiagnosticRun = defineObject({
  apiName: "DiagnosticRun",
  displayName: "Diagnostic Run",
  pluralDisplayName: "Diagnostic Runs",
  description: "A single execution of the kiosk robot's diagnostic routine against a device asset.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    startedAt: ts(),
    completedAt: ts(),
    overallResult: str(),
    checksPerformed: int(),
    checksFailed: int(),
    robotOperatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPracticeSite = defineObject({
  apiName: "PracticeSite",
  displayName: "Practice Site",
  pluralDisplayName: "Practice Sites",
  description: "A physical location where the kiosk robot is deployed to perform support work.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    address: str(),
    isActive: bool(),
    robotUnitId: str(),
    lastInspectionAt: ts(),
    ticketId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record of a governed action, its proposer, and the governor's decision.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    proposedBy: str(),
    governorDecision: str(),
    decisionAt: ts(),
    humanApproverId: str(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTicketAssignedToDevice = defineLink({
  apiName: "ticketAssignedToDevice",
  one: {
    object: objSupportTicket,
    metadata: {
      apiName: "deviceAssets",
      displayName: "deviceAssets",
      pluralDisplayName: "deviceAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviceAsset,
    metadata: {
      apiName: "relatedTickets",
      displayName: "relatedTickets",
      pluralDisplayName: "relatedTickets",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ticketId",
});

export const linkDiagnosticRunForDevice = defineLink({
  apiName: "diagnosticRunForDevice",
  one: {
    object: objDiagnosticRun,
    metadata: {
      apiName: "deviceAssets",
      displayName: "deviceAssets",
      pluralDisplayName: "deviceAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviceAsset,
    metadata: {
      apiName: "diagnosticRuns",
      displayName: "diagnosticRuns",
      pluralDisplayName: "diagnosticRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkGovernorPolicyGatesAction = defineLink({
  apiName: "governorPolicyGatesAction",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkPracticeSiteHostsDevice = defineLink({
  apiName: "practiceSiteHostsDevice",
  one: {
    object: objPracticeSite,
    metadata: {
      apiName: "deviceAssets",
      displayName: "deviceAssets",
      pluralDisplayName: "deviceAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviceAsset,
    metadata: {
      apiName: "hostingSites",
      displayName: "hostingSites",
      pluralDisplayName: "hostingSites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkTicketOpenedAtSite = defineLink({
  apiName: "ticketOpenedAtSite",
  one: {
    object: objSupportTicket,
    metadata: {
      apiName: "practiceSites",
      displayName: "practiceSites",
      pluralDisplayName: "practiceSites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPracticeSite,
    metadata: {
      apiName: "relatedTickets",
      displayName: "relatedTickets",
      pluralDisplayName: "relatedTickets",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ticketId",
});

export const actionOpenSupportTicket = defineCreateObjectAction({
  objectType: objSupportTicket,
  apiName: "open-support-ticket",
  displayName: "Open Support Ticket",
  description: "Creates a new support ticket from kiosk robot intake or manual entry, assigning initial status and priority.",
  status: "active",
  parameterConfiguration: {
    ticketId: reqStr(),
    title: reqStr(),
    description: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunDeviceDiagnostics = defineCreateObjectAction({
  objectType: objDiagnosticRun,
  apiName: "run-device-diagnostics",
  displayName: "Run Device Diagnostics",
  description: "Initiates a full diagnostic routine on a device asset via the kiosk robot, recording results and updating the device health score.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    overallResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernedAction = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "approve-governed-action",
  displayName: "Approve Governed Action",
  description: "Records a human governor approval for a high-risk or safety-critical action proposed by the actor.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionType: reqStr(),
    proposedBy: reqStr(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterPracticeSite = defineCreateObjectAction({
  objectType: objPracticeSite,
  apiName: "register-practice-site",
  displayName: "Register Practice Site",
  description: "Adds a new physical site to the practice's operational registry and assigns a kiosk robot unit.",
  status: "active",
  parameterConfiguration: {
    siteId: reqStr(),
    siteName: reqStr(),
    address: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateTicketToGovernor = defineCreateObjectAction({
  objectType: objSupportTicket,
  apiName: "escalate-ticket-to-governor",
  displayName: "Escalate Ticket to Governor",
  description: "Flags a support ticket for governor review when the proposed resolution involves credential resets or access-permission changes.",
  status: "active",
  parameterConfiguration: {
    ticketId: reqStr(),
    title: reqStr(),
    description: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
