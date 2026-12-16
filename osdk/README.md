<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-air-ops — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-air-ops-v1`
- **Display Name**: Air Flight Operations
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `airOpsDispatchToRepositoryAnchor` -> `gov.RepositoryAnchor`, `airOpsDispatchToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FlightPlan` (PK: `entityId`) — A filed flight plan for a specific flight leg, containing routing, fuel, and performance data.
- `DispatchBrief` (PK: `entityId`) — A dispatch brief issued to the flight crew, summarizing operational parameters and constraints.
- `NotamRecord` (PK: `entityId`) — A Notice to Air Missions record providing critical aeronautical information.
- `TechLogEntry` (PK: `entityId`) — A technical log entry recording aircraft maintenance or defect findings.
- `FuelOrder` (PK: `entityId`) — A fuel uplift order placed for a specific flight or aircraft.
- `PirepReport` (PK: `entityId`) — A Pilot Report providing real-time in-flight observations such as weather or turbulence.
