<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-gov.govinfo.bulkdata — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-gov-govinfo-bulkdata-v1`
- **Display Name**: GovInfo Bulk Data Legislation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `govinfoBulkdataLegislationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `govinfoBulkdataLegislationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `LegislativeMeasure` (PK: `entityId`) — A single bill, resolution, or concurrent resolution introduced in the 119th Congress, covering all chamber types (hr, s, hjres, sjres, hconres, sconres, hres, sres).
- `BillVersion` (PK: `entityId`) — A specific version of a legislative measure's full text as extracted from the USLM bulk archive.
- `PublicLaw` (PK: `entityId`) — A legislative measure that has been enacted as a public law by the President.
- `SourceArchive` (PK: `entityId`) — A bulk ZIP archive from govinfo.gov containing raw legislative data for a specific measure type and session.
- `DependencyEdge` (PK: `entityId`) — A directed edge in the legislative dependency graph extracted from BILLSTATUS records, representing a relationship between two measures.
- `IndexEntry` (PK: `entityId`) — A consumer-facing index record in laws.edn or relations.edn that links a measure or public law to its metadata and archive location.
