export const REPO_FULL_NAME = "cloud-itonami/app-itonami-gov.govinfo.bulkdata" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-gov-govinfo-bulkdata-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.govinfobulkdatalegislation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGovGovinfoBulkdata" as const;
export const ONTOLOGY_DISPLAY_NAME = "ITonami GovInfo Bulk Legislation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for preserving and indexing the full text and dependency graph of US federal legislative measures (bills, resolutions, concurrent resolutions) from the 119th Congress, sourced from govinfo.go" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/govinfo-bulkdata-legislation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LegislativeMeasure": "measureId",
  "BillVersion": "versionId",
  "PublicLaw": "publicLawId",
  "DependencyEdge": "edgeId",
  "SourceArchive": "archiveId",
  "IndexEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "register-legislative-measure": {
    "objectType": "LegislativeMeasure",
    "primaryKey": "measureId"
  },
  "ingest-bill-version": {
    "objectType": "BillVersion",
    "primaryKey": "versionId"
  },
  "promote-to-public-law": {
    "objectType": "PublicLaw",
    "primaryKey": "publicLawId"
  },
  "extract-dependency-edge": {
    "objectType": "DependencyEdge",
    "primaryKey": "edgeId"
  },
  "generate-index-entry": {
    "objectType": "IndexEntry",
    "primaryKey": "entryId"
  },
  "verify-archive-integrity": {
    "objectType": "SourceArchive",
    "primaryKey": "archiveId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
