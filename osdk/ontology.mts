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
  description: "Common governed interface for cloud-itonami/app-itonami-gov.govinfo.bulkdata under ADR-2608130100 and ADR-0093.",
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

export const objLegislativeMeasure = defineObject({
  apiName: "LegislativeMeasure",
  displayName: "Legislative Measure",
  pluralDisplayName: "Legislative Measures",
  description: "A single bill, resolution, or concurrent resolution introduced in the 119th Congress, covering all measure types (hr, s, hjres, sjres, hconres, sconres, hres, sres).",
  primaryKeyPropertyApiName: "measureId",
  titlePropertyApiName: "measureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    measureId: str(),
    measureType: str(),
    chamber: str(),
    congressNumber: int(),
    billNumber: int(),
    fullTextRetrieved: bool(),
    status: str(),
    edgeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBillVersion = defineObject({
  apiName: "BillVersion",
  displayName: "Bill Version",
  pluralDisplayName: "Bill Versions",
  description: "A specific version (introduced, engrossed, amended, enrolled) of a legislative measure, containing the USLM-encoded full text.",
  primaryKeyPropertyApiName: "versionId",
  titlePropertyApiName: "versionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    versionId: str(),
    measureId: str(),
    versionCode: str(),
    uslmFilePath: str(),
    contentSha256: str(),
    retrievedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicLaw = defineObject({
  apiName: "PublicLaw",
  displayName: "Public Law",
  pluralDisplayName: "Public Laws",
  description: "A legislative measure that has been enacted into law as a Public Law, with its own USLM full text stored separately from bill versions.",
  primaryKeyPropertyApiName: "publicLawId",
  titlePropertyApiName: "publicLawId",
  implementsInterfaces: interfaceMapping,
  properties: {
    publicLawId: str(),
    measureId: str(),
    enactedAt: ts(),
    uslmFilePath: str(),
    contentSha256: str(),
    chapterNumber: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDependencyEdge = defineObject({
  apiName: "DependencyEdge",
  displayName: "Dependency Edge",
  pluralDisplayName: "Dependency Edges",
  description: "A directed relationship between two legislative measures extracted from BILLSTATUS XML, representing cross-references or dependency links.",
  primaryKeyPropertyApiName: "edgeId",
  titlePropertyApiName: "edgeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    edgeId: str(),
    sourceMeasureId: str(),
    targetMeasureId: str(),
    relationType: str(),
    extractedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceArchive = defineObject({
  apiName: "SourceArchive",
  displayName: "Source Archive",
  pluralDisplayName: "Source Archives",
  description: "A bulk zip archive from govinfo.gov containing multiple legislative documents, tracked via git-annex with SHA-256 checksums.",
  primaryKeyPropertyApiName: "archiveId",
  titlePropertyApiName: "archiveId",
  implementsInterfaces: interfaceMapping,
  properties: {
    archiveId: str(),
    archivePath: str(),
    archiveCategory: str(),
    sha256Checksum: str(),
    entryCount: int(),
    annexBackend: str(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIndexEntry = defineObject({
  apiName: "IndexEntry",
  displayName: "Index Entry",
  pluralDisplayName: "Index Entrys",
  description: "A navigable index record in laws.edn or relations.edn that maps a legislative document to its location within a source archive.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    measureId: str(),
    archiveId: str(),
    entryPath: str(),
    contentSha256: str(),
    indexedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasBillVersion = defineLink({
  apiName: "hasBillVersion",
  one: {
    object: objLegislativeMeasure,
    metadata: {
      apiName: "billVersions",
      displayName: "billVersions",
      pluralDisplayName: "billVersions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBillVersion,
    metadata: {
      apiName: "parentMeasure",
      displayName: "parentMeasure",
      pluralDisplayName: "parentMeasure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "measureId",
});

export const linkEnactedAsPublicLaw = defineLink({
  apiName: "enactedAsPublicLaw",
  one: {
    object: objLegislativeMeasure,
    metadata: {
      apiName: "publicLaws",
      displayName: "publicLaws",
      pluralDisplayName: "publicLaws",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicLaw,
    metadata: {
      apiName: "originatingMeasure",
      displayName: "originatingMeasure",
      pluralDisplayName: "originatingMeasure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "measureId",
});

export const linkDependsOnMeasure = defineLink({
  apiName: "dependsOnMeasure",
  one: {
    object: objDependencyEdge,
    metadata: {
      apiName: "targetMeasures",
      displayName: "targetMeasures",
      pluralDisplayName: "targetMeasures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegislativeMeasure,
    metadata: {
      apiName: "sourceEdge",
      displayName: "sourceEdge",
      pluralDisplayName: "sourceEdge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "edgeId",
});

export const linkContainsEntry = defineLink({
  apiName: "containsEntry",
  one: {
    object: objSourceArchive,
    metadata: {
      apiName: "indexEntries",
      displayName: "indexEntries",
      pluralDisplayName: "indexEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndexEntry,
    metadata: {
      apiName: "containingArchive",
      displayName: "containingArchive",
      pluralDisplayName: "containingArchive",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "archiveId",
});

export const linkIndexedFromArchive = defineLink({
  apiName: "indexedFromArchive",
  one: {
    object: objIndexEntry,
    metadata: {
      apiName: "sourceArchives",
      displayName: "sourceArchives",
      pluralDisplayName: "sourceArchives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceArchive,
    metadata: {
      apiName: "indexedEntries",
      displayName: "indexedEntries",
      pluralDisplayName: "indexedEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionRegisterLegislativeMeasure = defineCreateObjectAction({
  objectType: objLegislativeMeasure,
  apiName: "register-legislative-measure",
  displayName: "Register Legislative Measure",
  description: "Create or update a LegislativeMeasure record from parsed BILLSTATUS XML data, setting status, chamber, and full-text retrieval state.",
  status: "active",
  parameterConfiguration: {
    measureId: reqStr(),
    measureType: reqStr(),
    chamber: reqStr(),
    congressNumber: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestBillVersion = defineCreateObjectAction({
  objectType: objBillVersion,
  apiName: "ingest-bill-version",
  displayName: "Ingest Bill Version",
  description: "Record a new bill version extracted from a source archive zip, computing its SHA-256 and linking it to the parent measure.",
  status: "active",
  parameterConfiguration: {
    versionId: reqStr(),
    measureId: reqStr(),
    versionCode: reqStr(),
    uslmFilePath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteToPublicLaw = defineCreateObjectAction({
  objectType: objPublicLaw,
  apiName: "promote-to-public-law",
  displayName: "Promote to Public Law",
  description: "Create a PublicLaw record when a legislative measure has been enacted, linking it to the originating measure and its PLAW archive entry.",
  status: "active",
  parameterConfiguration: {
    publicLawId: reqStr(),
    measureId: reqStr(),
    enactedAt: reqTs(),
    uslmFilePath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExtractDependencyEdge = defineCreateObjectAction({
  objectType: objDependencyEdge,
  apiName: "extract-dependency-edge",
  displayName: "Extract Dependency Edge",
  description: "Create a directed dependency edge between two measures from structured BILLSTATUS XML cross-reference data.",
  status: "active",
  parameterConfiguration: {
    edgeId: reqStr(),
    sourceMeasureId: reqStr(),
    targetMeasureId: reqStr(),
    relationType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateIndexEntry = defineCreateObjectAction({
  objectType: objIndexEntry,
  apiName: "generate-index-entry",
  displayName: "Generate Index Entry",
  description: "Create an index entry in laws.edn or relations.edn that maps a measure to its archive location and content hash for consumer navigation.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    measureId: reqStr(),
    archiveId: reqStr(),
    entryPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyArchiveIntegrity = defineCreateObjectAction({
  objectType: objSourceArchive,
  apiName: "verify-archive-integrity",
  displayName: "Verify Archive Integrity",
  description: "Recompute the SHA-256 checksum of a source archive and compare against the recorded value in source-catalog.edn.",
  status: "active",
  parameterConfiguration: {
    archiveId: reqStr(),
    archivePath: reqStr(),
    archiveCategory: reqStr(),
    sha256Checksum: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
