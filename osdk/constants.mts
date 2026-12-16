export const REPO_FULL_NAME = "cloud-itonami/app-itonami-gov.govinfo.bulkdata" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-gov-govinfo-bulkdata-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.govinfobulkdatalegislation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGovGovinfoBulkdata" as const;
export const ONTOLOGY_DISPLAY_NAME = "GovInfo Bulk Data Legislation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for preserving and indexing the full text, status, and dependency graph of U.S. federal legislative measures from the 119th Congress as ingested from govinfo.gov bulkdata archives." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "govinfoBulkdataLegislationToRepositoryAnchor",
    "fromObject": "LegislativeMeasure",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "govinfoBulkdataLegislationToCanonicalParent",
    "fromObject": "LegislativeMeasure",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/govinfo-bulkdata-legislation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LegislativeMeasure": "entityId",
  "BillVersion": "entityId",
  "PublicLaw": "entityId",
  "SourceArchive": "entityId",
  "DependencyEdge": "entityId",
  "IndexEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-legislative-measure": {
    "objectType": "LegislativeMeasure",
    "primaryKey": "entityId"
  },
  "ingest-bill-version": {
    "objectType": "BillVersion",
    "primaryKey": "entityId"
  },
  "promote-to-public-law": {
    "objectType": "PublicLaw",
    "primaryKey": "entityId"
  },
  "extract-dependency-edge": {
    "objectType": "DependencyEdge",
    "primaryKey": "entityId"
  },
  "generate-index-entry": {
    "objectType": "IndexEntry",
    "primaryKey": "entityId"
  },
  "verify-archive-integrity": {
    "objectType": "SourceArchive",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
