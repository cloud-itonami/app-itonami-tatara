<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tatara — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tatara-v1`
- **Display Name**: Tatara 鑪 — Manufacturing Plant & Logistics KG
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tataraManufacturingPlantGraphToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tataraManufacturingPlantGraphToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ManufacturingPlant` (PK: `entityId`) — A physical manufacturing facility tracked by geographic location, employment scale, floor area, and production capacity.
- `LogisticsCorridor` (PK: `entityId`) — A major maritime or overland trade route connecting manufacturing regions to consumption markets.
- `Chokepoint` (PK: `entityId`) — A geographic bottleneck whose disruption would significantly impact global supply chains.
- `SectorConcentration` (PK: `entityId`) — Per-sector country-level Herfindahl-Hirschman Index (HHI) measuring manufacturing concentration risk.
- `SupplyLineage` (PK: `entityId`) — A verified traceability chain linking a manufacturing plant to its upstream suppliers and downstream corridors.
- `ReshoringPlan` (PK: `entityId`) — A proposed plan to relocate or diversify manufacturing capacity away from high-concentration chokepoint dependencies.
