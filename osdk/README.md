<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-communities — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-communities-v1`
- **Display Name**: Itonami Community Operations
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiCommunityOpsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiCommunityOpsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CommunityRegion` (PK: `entityId`) — A geographic or logical region hosting one or more Itonami communities.
- `CommunityMember` (PK: `entityId`) — An individual participant registered within an Itonami community region.
- `CommunityEvent` (PK: `entityId`) — A scheduled or recorded event within an Itonami community.
- `PerformerSystem` (PK: `entityId`) — A WASM-based performer system deployed to serve a community region.
- `WasmArtifact` (PK: `entityId`) — A compiled WebAssembly artifact used by a PerformerSystem.
- `DeployState` (PK: `entityId`) — Tracks the current deployment state of a PerformerSystem within a region.
