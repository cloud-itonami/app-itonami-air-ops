export const REPO_FULL_NAME = "cloud-itonami/app-itonami-air-ops" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-air-ops-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.airopsdispatch" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAirOps" as const;
export const ONTOLOGY_DISPLAY_NAME = "Air Flight Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for airline flight operations and dispatch covering flight plan filing, dispatch briefs, NOTAM records, technical logs, fuel orders, and PIREP reports." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "airOpsDispatchToRepositoryAnchor",
    "fromObject": "FlightPlan",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "airOpsDispatchToCanonicalParent",
    "fromObject": "FlightPlan",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/air-ops-dispatch-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FlightPlan": "entityId",
  "DispatchBrief": "entityId",
  "NotamRecord": "entityId",
  "TechLogEntry": "entityId",
  "FuelOrder": "entityId",
  "PirepReport": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "file-flight-plan": {
    "objectType": "FlightPlan",
    "primaryKey": "entityId"
  },
  "release-dispatch-brief": {
    "objectType": "DispatchBrief",
    "primaryKey": "entityId"
  },
  "confirm-fuel-delivery": {
    "objectType": "FuelOrder",
    "primaryKey": "entityId"
  },
  "resolve-tech-log-defect": {
    "objectType": "TechLogEntry",
    "primaryKey": "entityId"
  },
  "escalate-urgent-pirep": {
    "objectType": "PirepReport",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
