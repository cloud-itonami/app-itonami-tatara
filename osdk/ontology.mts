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

export const objManufacturingPlant = defineObject({
  apiName: "ManufacturingPlant",
  displayName: "Manufacturing Plant",
  pluralDisplayName: "Manufacturing Plants",
  description: "A physical manufacturing facility tracked by geographic location, employment scale, floor area, and production capacity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityName: str(),
    countryCode: str(),
    latitude: dbl(),
    longitude: dbl(),
    headcountEstimate: int(),
    floorAreaSquareMeters: dbl(),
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

export const objLogisticsCorridor = defineObject({
  apiName: "LogisticsCorridor",
  displayName: "Logistics Corridor",
  pluralDisplayName: "Logistics Corridors",
  description: "A major maritime or overland trade route connecting manufacturing regions to consumption markets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    corridorName: str(),
    corridorType: str(),
    annualThroughputTonnes: dbl(),
    averageTransitDays: int(),
    isStrategicChokepoint: bool(),
    lastAssessedAt: ts(),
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

export const objChokepoint = defineObject({
  apiName: "Chokepoint",
  displayName: "Chokepoint",
  pluralDisplayName: "Chokepoints",
  description: "A geographic bottleneck whose disruption would significantly impact global supply chains.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chokepointName: str(),
    exportDependencyRatio: dbl(),
    disruptionRiskScore: dbl(),
    hasAlternativeRoute: bool(),
    lastFlaggedAt: ts(),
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

export const objSectorConcentration = defineObject({
  apiName: "SectorConcentration",
  displayName: "Sector Concentration",
  pluralDisplayName: "Sector Concentrations",
  description: "Per-sector country-level Herfindahl-Hirschman Index (HHI) measuring manufacturing concentration risk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sectorCode: str(),
    sectorLabel: str(),
    hhiScore: dbl(),
    topCountryShare: dbl(),
    concentrationTier: str(),
    computedAt: ts(),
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

export const objSupplyLineage = defineObject({
  apiName: "SupplyLineage",
  displayName: "Supply Lineage",
  pluralDisplayName: "Supply Lineages",
  description: "A verified traceability chain linking a manufacturing plant to its upstream suppliers and downstream corridors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lineageChainId: str(),
    verificationStatus: str(),
    verificationDigest: str(),
    lineageDepth: int(),
    lastVerifiedAt: ts(),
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

export const objReshoringPlan = defineObject({
  apiName: "ReshoringPlan",
  displayName: "Reshoring Plan",
  pluralDisplayName: "Reshoring Plans",
  description: "A proposed plan to relocate or diversify manufacturing capacity away from high-concentration chokepoint dependencies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planTitle: str(),
    targetSectorCode: str(),
    destinationCountryCode: str(),
    estimatedCapacityGainUnits: int(),
    redundancyImprovementScore: dbl(),
    status: str(),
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

export const linkPlantFeedsCorridor = defineLink({
  apiName: "plantFeedsCorridor",
  one: {
    object: objManufacturingPlant,
    metadata: {
      apiName: "corridorsServed",
      displayName: "corridorsServed",
      pluralDisplayName: "corridorsServed",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLogisticsCorridor,
    metadata: {
      apiName: "plantsServing",
      displayName: "plantsServing",
      pluralDisplayName: "plantsServing",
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
      apiName: "chokepointsTransited",
      displayName: "chokepointsTransited",
      pluralDisplayName: "chokepointsTransited",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChokepoint,
    metadata: {
      apiName: "corridorsPassing",
      displayName: "corridorsPassing",
      pluralDisplayName: "corridorsPassing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlantHasSupplyLineage = defineLink({
  apiName: "plantHasSupplyLineage",
  one: {
    object: objManufacturingPlant,
    metadata: {
      apiName: "lineageRecords",
      displayName: "lineageRecords",
      pluralDisplayName: "lineageRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyLineage,
    metadata: {
      apiName: "plant",
      displayName: "plant",
      pluralDisplayName: "plant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSectorConcentrationCoversPlant = defineLink({
  apiName: "sectorConcentrationCoversPlant",
  one: {
    object: objSectorConcentration,
    metadata: {
      apiName: "plantsInSector",
      displayName: "plantsInSector",
      pluralDisplayName: "plantsInSector",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingPlant,
    metadata: {
      apiName: "sectorConcentration",
      displayName: "sectorConcentration",
      pluralDisplayName: "sectorConcentration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReshoringPlanTargetsSector = defineLink({
  apiName: "reshoringPlanTargetsSector",
  one: {
    object: objReshoringPlan,
    metadata: {
      apiName: "sectorConcentrationRecords",
      displayName: "sectorConcentrationRecords",
      pluralDisplayName: "sectorConcentrationRecords",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "tataraManufacturingPlantGraphToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tataraManufacturingPlantGraphGovernedRecords",
      displayName: "tataraManufacturingPlantGraphGovernedRecords",
      pluralDisplayName: "tataraManufacturingPlantGraphGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingPlant,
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
  apiName: "tataraManufacturingPlantGraphToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tataraManufacturingPlantGraphDomainItems",
      displayName: "tataraManufacturingPlantGraphDomainItems",
      pluralDisplayName: "tataraManufacturingPlantGraphDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingPlant,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterPlantFacility = defineCreateObjectAction({
  objectType: objManufacturingPlant,
  apiName: "register-plant-facility",
  displayName: "Register Plant Facility",
  description: "Register a new manufacturing plant facility with geographic coordinates, employment estimates, and production capacity data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    facilityName: reqStr(),
    countryCode: reqStr(),
    latitude: reqDbl(),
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
  description: "Recompute the Herfindahl-Hirschman Index for a given ISIC sector based on current plant distribution data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sectorCode: reqStr(),
    sectorLabel: reqStr(),
    hhiScore: reqDbl(),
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
  description: "Flag a chokepoint as a critical dependency when export dependency ratio exceeds the configured threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chokepointName: reqStr(),
    exportDependencyRatio: reqDbl(),
    disruptionRiskScore: reqDbl(),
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
  description: "Run verification checks on a supply lineage chain and update its verification status and digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lineageChainId: reqStr(),
    verificationStatus: reqStr(),
    verificationDigest: reqStr(),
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
  description: "Generate and submit a reshoring plan targeting a high-concentration sector with projected redundancy improvement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planTitle: reqStr(),
    targetSectorCode: reqStr(),
    destinationCountryCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
