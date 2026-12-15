export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tatara" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tatara-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tataramanufacturingplantgraph" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTatara" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tatara 鑪 — Manufacturing Plant & Logistics KG" as const;
export const ONTOLOGY_SUMMARY = "Geographic knowledge graph of world manufacturing plants, their scale, supply corridors, and chokepoint dependencies — a resilience map, never a target-list." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tatara-manufacturing-plant-graph-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ManufacturingPlant": "entityId",
  "LogisticsCorridor": "entityId",
  "SupplyLineage": "entityId",
  "Chokepoint": "entityId",
  "SectorConcentration": "entityId",
  "ReshoringPlan": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-plant-facility": {
    "objectType": "ManufacturingPlant",
    "primaryKey": "entityId"
  },
  "compute-sector-hhi": {
    "objectType": "SectorConcentration",
    "primaryKey": "entityId"
  },
  "flag-chokepoint-dependency": {
    "objectType": "Chokepoint",
    "primaryKey": "entityId"
  },
  "propose-reshoring-plan": {
    "objectType": "ReshoringPlan",
    "primaryKey": "entityId"
  },
  "verify-supply-lineage": {
    "objectType": "SupplyLineage",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
