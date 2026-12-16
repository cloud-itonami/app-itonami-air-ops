import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFlightPlan = defineObject({
  apiName: "FlightPlan",
  displayName: "Flight Plan",
  pluralDisplayName: "Flight Plans",
  description: "A filed flight plan for a specific flight leg, containing routing, fuel, and performance data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flightNumber: str(),
    departureIcao: str(),
    arrivalIcao: str(),
    plannedFuelKg: dbl(),
    filedAt: ts(),
    isFiled: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatchBrief = defineObject({
  apiName: "DispatchBrief",
  displayName: "Dispatch Brief",
  pluralDisplayName: "Dispatch Briefs",
  description: "A dispatch brief issued to the flight crew, summarizing operational parameters and constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    briefText: str(),
    issuedAt: ts(),
    isReleased: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNotamRecord = defineObject({
  apiName: "NotamRecord",
  displayName: "NOTAM Record",
  pluralDisplayName: "NOTAM Records",
  description: "A Notice to Air Missions record providing critical aeronautical information.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    notamId: str(),
    locationIcao: str(),
    severity: str(),
    effectiveFrom: ts(),
    effectiveTo: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTechLogEntry = defineObject({
  apiName: "TechLogEntry",
  displayName: "Tech Log Entry",
  pluralDisplayName: "Tech Log Entrys",
  description: "A technical log entry recording aircraft maintenance or defect findings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    aircraftReg: str(),
    defectDescription: str(),
    isResolved: bool(),
    loggedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFuelOrder = defineObject({
  apiName: "FuelOrder",
  displayName: "Fuel Order",
  pluralDisplayName: "Fuel Orders",
  description: "A fuel uplift order placed for a specific flight or aircraft.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderQuantityKg: dbl(),
    supplierCode: str(),
    isConfirmed: bool(),
    orderedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPirepReport = defineObject({
  apiName: "PirepReport",
  displayName: "PIREP Report",
  pluralDisplayName: "PIREP Reports",
  description: "A Pilot Report providing real-time in-flight observations such as weather or turbulence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flightLevel: int(),
    phenomenon: str(),
    isUrgent: bool(),
    reportedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFlightPlanHasDispatchBrief = defineLink({
  apiName: "flightPlanHasDispatchBrief",
  one: {
    object: objFlightPlan,
    metadata: {
      apiName: "dispatchBriefs",
      displayName: "dispatchBriefs",
      pluralDisplayName: "dispatchBriefs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispatchBrief,
    metadata: {
      apiName: "flightPlan",
      displayName: "flightPlan",
      pluralDisplayName: "flightPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlightPlanReferencesNotam = defineLink({
  apiName: "flightPlanReferencesNotam",
  one: {
    object: objFlightPlan,
    metadata: {
      apiName: "notamRecords",
      displayName: "notamRecords",
      pluralDisplayName: "notamRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNotamRecord,
    metadata: {
      apiName: "flightPlan",
      displayName: "flightPlan",
      pluralDisplayName: "flightPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlightPlanHasFuelOrder = defineLink({
  apiName: "flightPlanHasFuelOrder",
  one: {
    object: objFlightPlan,
    metadata: {
      apiName: "fuelOrders",
      displayName: "fuelOrders",
      pluralDisplayName: "fuelOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFuelOrder,
    metadata: {
      apiName: "flightPlan",
      displayName: "flightPlan",
      pluralDisplayName: "flightPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTechLogEntryForFlightPlan = defineLink({
  apiName: "techLogEntryForFlightPlan",
  one: {
    object: objTechLogEntry,
    metadata: {
      apiName: "flightPlans",
      displayName: "flightPlans",
      pluralDisplayName: "flightPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlightPlan,
    metadata: {
      apiName: "techLogEntry",
      displayName: "techLogEntry",
      pluralDisplayName: "techLogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPirepReportForFlightPlan = defineLink({
  apiName: "pirepReportForFlightPlan",
  one: {
    object: objPirepReport,
    metadata: {
      apiName: "flightPlans",
      displayName: "flightPlans",
      pluralDisplayName: "flightPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlightPlan,
    metadata: {
      apiName: "pirepReport",
      displayName: "pirepReport",
      pluralDisplayName: "pirepReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "airOpsDispatchToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "airOpsDispatchGovernedRecords",
      displayName: "airOpsDispatchGovernedRecords",
      pluralDisplayName: "airOpsDispatchGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlightPlan,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "airOpsDispatchToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "airOpsDispatchDomainItems",
      displayName: "airOpsDispatchDomainItems",
      pluralDisplayName: "airOpsDispatchDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlightPlan,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionFileFlightPlan = defineCreateObjectAction({
  objectType: objFlightPlan,
  apiName: "file-flight-plan",
  displayName: "File Flight Plan",
  description: "Files a new flight plan with routing, fuel, and performance parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flightNumber: reqStr(),
    departureIcao: reqStr(),
    arrivalIcao: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReleaseDispatchBrief = defineCreateObjectAction({
  objectType: objDispatchBrief,
  apiName: "release-dispatch-brief",
  displayName: "Release Dispatch Brief",
  description: "Releases a dispatch brief to the flight crew after validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    briefText: reqStr(),
    issuedAt: reqTs(),
    isReleased: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmFuelDelivery = defineCreateObjectAction({
  objectType: objFuelOrder,
  apiName: "confirm-fuel-delivery",
  displayName: "Confirm Fuel Delivery",
  description: "Confirms that a fuel order has been delivered and uplifted.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderQuantityKg: reqDbl(),
    supplierCode: reqStr(),
    isConfirmed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveTechLogDefect = defineCreateObjectAction({
  objectType: objTechLogEntry,
  apiName: "resolve-tech-log-defect",
  displayName: "Resolve Tech Log Defect",
  description: "Marks a tech log defect as resolved after maintenance action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    aircraftReg: reqStr(),
    defectDescription: reqStr(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateUrgentPirep = defineCreateObjectAction({
  objectType: objPirepReport,
  apiName: "escalate-urgent-pirep",
  displayName: "Escalate Urgent PIREP",
  description: "Escalates an urgent pilot report for immediate operational response.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flightLevel: reqInt(),
    phenomenon: reqStr(),
    isUrgent: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
