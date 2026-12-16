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

export const objLegislativeMeasure = defineObject({
  apiName: "LegislativeMeasure",
  displayName: "Legislative Measure",
  pluralDisplayName: "Legislative Measures",
  description: "A single bill, resolution, or concurrent resolution introduced in the 119th Congress, covering all chamber types (hr, s, hjres, sjres, hconres, sconres, hres, sres).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    measureType: str(),
    congressNumber: int(),
    billNumber: int(),
    fullTextIngested: bool(),
    statusRecordIngested: bool(),
    ingestionTimestamp: ts(),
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

export const objBillVersion = defineObject({
  apiName: "BillVersion",
  displayName: "Bill Version",
  pluralDisplayName: "Bill Versions",
  description: "A specific version of a legislative measure's full text as extracted from the USLM bulk archive.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    versionLabel: str(),
    uslmSha256: str(),
    wordCount: int(),
    extractionTimestamp: ts(),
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

export const objPublicLaw = defineObject({
  apiName: "PublicLaw",
  displayName: "Public Law",
  pluralDisplayName: "Public Laws",
  description: "A legislative measure that has been enacted as a public law by the President.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicLawNumber: int(),
    enactmentDate: ts(),
    uslmSha256: str(),
    promotedFromMeasureId: str(),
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

export const objSourceArchive = defineObject({
  apiName: "SourceArchive",
  displayName: "Source Archive",
  pluralDisplayName: "Source Archives",
  description: "A bulk ZIP archive from govinfo.gov containing raw legislative data for a specific measure type and session.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    archivePath: str(),
    archiveType: str(),
    sha256Digest: str(),
    gitAnnexBackend: str(),
    ingestionTimestamp: ts(),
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

export const objDependencyEdge = defineObject({
  apiName: "DependencyEdge",
  displayName: "Dependency Edge",
  pluralDisplayName: "Dependency Edges",
  description: "A directed edge in the legislative dependency graph extracted from BILLSTATUS records, representing a relationship between two measures.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceMeasureId: str(),
    targetMeasureId: str(),
    relationType: str(),
    extractionTimestamp: ts(),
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

export const objIndexEntry = defineObject({
  apiName: "IndexEntry",
  displayName: "Index Entry",
  pluralDisplayName: "Index Entrys",
  description: "A consumer-facing index record in laws.edn or relations.edn that links a measure or public law to its metadata and archive location.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    indexFile: str(),
    entryTitle: str(),
    entrySha256: str(),
    generatedTimestamp: ts(),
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
      apiName: "measure",
      displayName: "measure",
      pluralDisplayName: "measure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPromotedToPublicLaw = defineLink({
  apiName: "promotedToPublicLaw",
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
      apiName: "sourceMeasure",
      displayName: "sourceMeasure",
      pluralDisplayName: "sourceMeasure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourcedFromArchive = defineLink({
  apiName: "sourcedFromArchive",
  one: {
    object: objBillVersion,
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
      apiName: "billVersion",
      displayName: "billVersion",
      pluralDisplayName: "billVersion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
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
  manyForeignKeyProperty: "entityId",
});

export const linkIndexedAsEntry = defineLink({
  apiName: "indexedAsEntry",
  one: {
    object: objPublicLaw,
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
      apiName: "indexedPublicLaw",
      displayName: "indexedPublicLaw",
      pluralDisplayName: "indexedPublicLaw",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "govinfoBulkdataLegislationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "govinfoBulkdataLegislationGovernedRecords",
      displayName: "govinfoBulkdataLegislationGovernedRecords",
      pluralDisplayName: "govinfoBulkdataLegislationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegislativeMeasure,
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
  apiName: "govinfoBulkdataLegislationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "govinfoBulkdataLegislationDomainItems",
      displayName: "govinfoBulkdataLegislationDomainItems",
      pluralDisplayName: "govinfoBulkdataLegislationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegislativeMeasure,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterLegislativeMeasure = defineCreateObjectAction({
  objectType: objLegislativeMeasure,
  apiName: "register-legislative-measure",
  displayName: "Register Legislative Measure",
  description: "Register a new legislative measure from the 119th Congress into the ontology, setting initial ingestion flags and metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    measureType: reqStr(),
    congressNumber: reqInt(),
    billNumber: reqInt(),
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
  description: "Extract and ingest a specific version of a bill's full text from the source archive, computing the USLM SHA-256 digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    versionLabel: reqStr(),
    uslmSha256: reqStr(),
    wordCount: reqInt(),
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
  description: "Promote an enacted legislative measure to public law status, linking it to the PLAW archive and recording the enactment date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicLawNumber: reqInt(),
    enactmentDate: reqTs(),
    uslmSha256: reqStr(),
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
  description: "Parse a BILLSTATUS record to extract a directed dependency edge between two legislative measures.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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
  description: "Generate a consumer-facing index entry in laws.edn or relations.edn for a measure or public law.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    indexFile: reqStr(),
    entryTitle: reqStr(),
    entrySha256: reqStr(),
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
  description: "Recompute the SHA-256 digest of a source archive and compare against the recorded value in source-catalog.edn.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    archivePath: reqStr(),
    archiveType: reqStr(),
    sha256Digest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
