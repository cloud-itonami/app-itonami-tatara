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
  description: "Common governed interface for cloud-itonami/app-itonami-tatara under ADR-2608130100 and ADR-0093.",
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

export const objManufacturingPlant = defineObject({
  apiName: "ManufacturingPlant",
  displayName: "Manufacturing Plant (Tatara 鑪)",
  pluralDisplayName: "Manufacturing Plant (Tatara 鑪)s",
  description: "A physical manufacturing facility tracked by geographic position, employment aggregate, floor area, and production capacity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityName: str(),
    latitude: dbl(),
    longitude: dbl(),
    countryCode: str(),
    headcountEstimate: int(),
    floorAreaSquareMeters: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLogisticsCorridor = defineObject({
  apiName: "LogisticsCorridor",
  displayName: "Logistics Corridor (Watari 渡り)",
  pluralDisplayName: "Logistics Corridor (Watari 渡り)s",
  description: "A physical trade or shipping route connecting manufacturing plants to downstream markets, tracked by chokepoint dependency and transit time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    corridorName: str(),
    originRegion: str(),
    destinationRegion: str(),
    averageTransitDays: int(),
    chokepointDependencyRatio: dbl(),
    annualVolumeTonnes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyLineage = defineObject({
  apiName: "SupplyLineage",
  displayName: "Supply Lineage (Kabuto 兜)",
  pluralDisplayName: "Supply Lineage (Kabuto 兜)s",
  description: "A directed supply relationship between a manufacturing plant and a downstream consumer or assembler, encoding who supplies whom.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierPlantId: str(),
    receiverNodeId: str(),
    productCategory: str(),
    annualSupplyVolume: int(),
    substitutionReadiness: dbl(),
    lastVerified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChokepoint = defineObject({
  apiName: "Chokepoint",
  displayName: "Chokepoint (Uchiwake 内訳)",
  pluralDisplayName: "Chokepoint (Uchiwake 内訳)s",
  description: "A geographic or infrastructural bottleneck whose failure would disrupt multiple supply lineages and logistics corridors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chokepointName: str(),
    chokepointType: str(),
    latitude: dbl(),
    longitude: dbl(),
    exportDependenceRatio: dbl(),
    disruptionSeverityScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSectorConcentration = defineObject({
  apiName: "SectorConcentration",
  displayName: "Sector Concentration (Tsumugi 紡ぎ)",
  pluralDisplayName: "Sector Concentration (Tsumugi 紡ぎ)s",
  description: "Per-sector country-level Herfindahl-Hirschman Index (HHI) measuring manufacturing concentration and redundancy exposure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sectorCode: str(),
    countryCode: str(),
    hhiValue: dbl(),
    concentrationTier: str(),
    reshoringFeasibility: dbl(),
    lastVerified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReshoringPlan = defineObject({
  apiName: "ReshoringPlan",
  displayName: "Reshoring Plan (Watatsuna 綿津綱)",
  pluralDisplayName: "Reshoring Plan (Watatsuna 綿津綱)s",
  description: "A proposed or tracked plan to relocate or expand domestic manufacturing capacity in response to concentration or chokepoint risk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planName: str(),
    targetSectorCode: str(),
    targetCountryCode: str(),
    plannedCapacityUnits: int(),
    status: str(),
    riskMitigationScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlantFeedsCorridor = defineLink({
  apiName: "plantFeedsCorridor",
  one: {
    object: objManufacturingPlant,
    metadata: {
      apiName: "corridors",
      displayName: "corridors",
      pluralDisplayName: "corridors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLogisticsCorridor,
    metadata: {
      apiName: "plants",
      displayName: "plants",
      pluralDisplayName: "plants",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlantSuppliesLineage = defineLink({
  apiName: "plantSuppliesLineage",
  one: {
    object: objManufacturingPlant,
    metadata: {
      apiName: "supplyLineages",
      displayName: "supplyLineages",
      pluralDisplayName: "supplyLineages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyLineage,
    metadata: {
      apiName: "supplierPlant",
      displayName: "supplierPlant",
      pluralDisplayName: "supplierPlant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCorridorPassesChokepoint = defineLink({
  apiName: "corridorPassesChokepoint",
  one: {
    object: objLogisticsCorridor,
    metadata: {
      apiName: "chokepoints",
      displayName: "chokepoints",
      pluralDisplayName: "chokepoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChokepoint,
    metadata: {
      apiName: "corridors",
      displayName: "corridors",
      pluralDisplayName: "corridors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSectorConcentratedInCountry = defineLink({
  apiName: "sectorConcentratedInCountry",
  one: {
    object: objSectorConcentration,
    metadata: {
      apiName: "plants",
      displayName: "plants",
      pluralDisplayName: "plants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingPlant,
    metadata: {
      apiName: "concentrationRecords",
      displayName: "concentrationRecords",
      pluralDisplayName: "concentrationRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReshoringPlanAddressesConcentration = defineLink({
  apiName: "reshoringPlanAddressesConcentration",
  one: {
    object: objReshoringPlan,
    metadata: {
      apiName: "concentrationRecords",
      displayName: "concentrationRecords",
      pluralDisplayName: "concentrationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSectorConcentration,
    metadata: {
      apiName: "reshoringPlans",
      displayName: "reshoringPlans",
      pluralDisplayName: "reshoringPlans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterPlantFacility = defineCreateObjectAction({
  objectType: objManufacturingPlant,
  apiName: "register-plant-facility",
  displayName: "Register Plant Facility",
  description: "Create or update a manufacturing plant record with geographic coordinates, employment aggregate, floor area, and ISIC sector classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    facilityName: reqStr(),
    latitude: reqDbl(),
    longitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeSectorHhi = defineCreateObjectAction({
  objectType: objSectorConcentration,
  apiName: "compute-sector-hhi",
  displayName: "Compute Sector HHI",
  description: "Recalculate the Herfindahl-Hirschman Index for a given sector-country pair based on current plant capacity distribution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sectorCode: reqStr(),
    countryCode: reqStr(),
    hhiValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagChokepointDependency = defineCreateObjectAction({
  objectType: objChokepoint,
  apiName: "flag-chokepoint-dependency",
  displayName: "Flag Chokepoint Dependency",
  description: "Update the export-dependence ratio and disruption severity score for a chokepoint based on latest corridor volume data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chokepointName: reqStr(),
    chokepointType: reqStr(),
    latitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeReshoringPlan = defineCreateObjectAction({
  objectType: objReshoringPlan,
  apiName: "propose-reshoring-plan",
  displayName: "Propose Reshoring Plan",
  description: "Create a new reshoring plan targeting a specific sector-country concentration risk, with planned capacity and risk mitigation scoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planName: reqStr(),
    targetSectorCode: reqStr(),
    targetCountryCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySupplyLineage = defineCreateObjectAction({
  objectType: objSupplyLineage,
  apiName: "verify-supply-lineage",
  displayName: "Verify Supply Lineage",
  description: "Re-validate a supply lineage record by confirming supplier plant identity, product category alignment, and updating the substitution readiness score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplierPlantId: reqStr(),
    receiverNodeId: reqStr(),
    productCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
