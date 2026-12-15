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
  description: "Common governed interface for cloud-itonami/app-itonami-air-ops under ADR-2608130100 and ADR-0093.",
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

export const objFlightPlan = defineObject({
  apiName: "FlightPlan",
  displayName: "Flight Plan",
  pluralDisplayName: "Flight Plans",
  description: "A filed ICAO flight plan for a specific flight leg, containing routing, fuel, and performance data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    icaoFlightNumber: str(),
    departureAerodrome: str(),
    arrivalAerodrome: str(),
    plannedFuelKg: dbl(),
    filedAt: ts(),
    isFiled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatchBrief = defineObject({
  apiName: "DispatchBrief",
  displayName: "Dispatch Brief",
  pluralDisplayName: "Dispatch Briefs",
  description: "A dispatch briefing document containing route, weather, NOTAM summary, and performance calculations for a flight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flightNumber: str(),
    routeDistanceNm: dbl(),
    enRouteWeatherSummary: str(),
    notamCount: int(),
    issuedAt: ts(),
    isReleased: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNotamRecord = defineObject({
  apiName: "NotamRecord",
  displayName: "NOTAM Record",
  pluralDisplayName: "NOTAM Records",
  description: "A Notice to Air Missions entry providing critical aeronautical information for a specific aerodrome or airspace.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    notamId: str(),
    aerodromeIcao: str(),
    severityLevel: str(),
    effectiveFrom: ts(),
    effectiveTo: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTechLogEntry = defineObject({
  apiName: "TechLogEntry",
  displayName: "Technical Log Entry",
  pluralDisplayName: "Technical Log Entrys",
  description: "An aircraft technical log entry recording maintenance events, defects, or serviceable status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    aircraftRegistration: str(),
    eventDescription: str(),
    defectSeverity: str(),
    loggedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFuelOrder = defineObject({
  apiName: "FuelOrder",
  displayName: "Fuel Order",
  pluralDisplayName: "Fuel Orders",
  description: "A fuel uplift order for a specific aircraft at a given aerodrome, tracking quantity and delivery status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    aircraftRegistration: str(),
    aerodromeIcao: str(),
    orderQuantityLitres: dbl(),
    orderedAt: ts(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPirepReport = defineObject({
  apiName: "PirepReport",
  displayName: "PIREP Report",
  pluralDisplayName: "PIREP Reports",
  description: "A Pilot Report providing real-time in-flight observations on weather, turbulence, and other conditions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flightNumber: str(),
    observationType: str(),
    flightLevel: int(),
    reportedAt: ts(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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

export const linkDispatchBriefReferencesNotam = defineLink({
  apiName: "dispatchBriefReferencesNotam",
  one: {
    object: objDispatchBrief,
    metadata: {
      apiName: "referencedNotams",
      displayName: "referencedNotams",
      pluralDisplayName: "referencedNotams",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNotamRecord,
    metadata: {
      apiName: "dispatchBrief",
      displayName: "dispatchBrief",
      pluralDisplayName: "dispatchBrief",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlightPlanAssignedAircraft = defineLink({
  apiName: "flightPlanAssignedAircraft",
  one: {
    object: objFlightPlan,
    metadata: {
      apiName: "techLogEntries",
      displayName: "techLogEntries",
      pluralDisplayName: "techLogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTechLogEntry,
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

export const linkDispatchBriefIncludesPirep = defineLink({
  apiName: "dispatchBriefIncludesPirep",
  one: {
    object: objDispatchBrief,
    metadata: {
      apiName: "pirepReports",
      displayName: "pirepReports",
      pluralDisplayName: "pirepReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPirepReport,
    metadata: {
      apiName: "dispatchBrief",
      displayName: "dispatchBrief",
      pluralDisplayName: "dispatchBrief",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionFileFlightPlan = defineCreateObjectAction({
  objectType: objFlightPlan,
  apiName: "file-flight-plan",
  displayName: "File Flight Plan",
  description: "Files a new ICAO flight plan and marks it as filed for dispatch processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    icaoFlightNumber: reqStr(),
    departureAerodrome: reqStr(),
    arrivalAerodrome: reqStr(),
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
  description: "Releases a dispatch brief to the flight crew, making it available for the upcoming flight.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flightNumber: reqStr(),
    routeDistanceNm: reqDbl(),
    enRouteWeatherSummary: reqStr(),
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
  description: "Marks a technical log defect as resolved after maintenance completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    aircraftRegistration: reqStr(),
    eventDescription: reqStr(),
    defectSeverity: reqStr(),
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
  description: "Confirms that ordered fuel has been delivered to the aircraft.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    aircraftRegistration: reqStr(),
    aerodromeIcao: reqStr(),
    orderQuantityLitres: reqDbl(),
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
  description: "Flags an urgent PIREP for immediate attention by the dispatch supervisor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flightNumber: reqStr(),
    observationType: reqStr(),
    flightLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
