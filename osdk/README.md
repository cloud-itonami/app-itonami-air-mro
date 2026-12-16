<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-air-mro — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-air-mro-v1`
- **Display Name**: Air MRO Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `airMroToRepositoryAnchor` -> `gov.RepositoryAnchor`, `airMroToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `WorkOrder` (PK: `entityId`) — A maintenance work order for an aircraft or component, tracking the lifecycle from creation through completion.
- `ComponentRecord` (PK: `entityId`) — A traceable aircraft component with lifecycle history, serial numbers, and maintenance events.
- `AirworthinessCheck` (PK: `entityId`) — A certification event verifying that an aircraft or component meets airworthiness standards.
- `WorkerBundle` (PK: `entityId`) — A registered maintenance worker or crew bundle with qualifications, certifications, and assignment history.
- `MigrationRecord` (PK: `entityId`) — A record tracking the migration of application artifacts between runtime targets (TypeScript to ClojureScript, SvelteKit to Worker).
- `RouteHandler` (PK: `entityId`) — A registered route handler in the XRPC/MCP router that dispatches incoming requests to the appropriate maintenance operation.
