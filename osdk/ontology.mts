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

export const objWorkOrder = defineObject({
  apiName: "WorkOrder",
  displayName: "Work Order",
  pluralDisplayName: "Work Orders",
  description: "A maintenance work order for an aircraft or component, tracking the lifecycle from creation through completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workOrderNumber: str(),
    status: str(),
    aircraftRegistration: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    estimatedHours: dbl(),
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

export const objComponentRecord = defineObject({
  apiName: "ComponentRecord",
  displayName: "Component Record",
  pluralDisplayName: "Component Records",
  description: "A traceable aircraft component with lifecycle history, serial numbers, and maintenance events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serialNumber: str(),
    partNumber: str(),
    componentName: str(),
    installedOn: ts(),
    removedOn: ts(),
    totalCycles: int(),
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

export const objAirworthinessCheck = defineObject({
  apiName: "AirworthinessCheck",
  displayName: "Airworthiness Check",
  pluralDisplayName: "Airworthiness Checks",
  description: "A certification event verifying that an aircraft or component meets airworthiness standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkType: str(),
    checkDate: ts(),
    result: str(),
    certificateNumber: str(),
    inspectorId: str(),
    findingsCount: int(),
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

export const objWorkerBundle = defineObject({
  apiName: "WorkerBundle",
  displayName: "Worker Bundle",
  pluralDisplayName: "Worker Bundles",
  description: "A registered maintenance worker or crew bundle with qualifications, certifications, and assignment history.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    licenseNumber: str(),
    qualificationLevel: str(),
    registeredDate: ts(),
    activeAssignments: int(),
    isCertified: bool(),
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

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record tracking the migration of application artifacts between runtime targets (TypeScript to ClojureScript, SvelteKit to Worker).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationId: str(),
    sourceRuntime: str(),
    targetRuntime: str(),
    migrationDate: ts(),
    filesMigrated: int(),
    verificationPassed: bool(),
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

export const objRouteHandler = defineObject({
  apiName: "RouteHandler",
  displayName: "Route Handler",
  pluralDisplayName: "Route Handlers",
  description: "A registered route handler in the XRPC/MCP router that dispatches incoming requests to the appropriate maintenance operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routePath: str(),
    handlerNamespace: str(),
    httpMethod: str(),
    isRegistered: bool(),
    lastInvoked: ts(),
    invocationCount: int(),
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

export const linkWorkOrderAssignedToWorker = defineLink({
  apiName: "workOrderAssignedToWorker",
  one: {
    object: objWorkOrder,
    metadata: {
      apiName: "assignedWorkOrders",
      displayName: "assignedWorkOrders",
      pluralDisplayName: "assignedWorkOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerBundle,
    metadata: {
      apiName: "assignedWorkerBundles",
      displayName: "assignedWorkerBundles",
      pluralDisplayName: "assignedWorkerBundles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkOrderCoversComponent = defineLink({
  apiName: "workOrderCoversComponent",
  one: {
    object: objWorkOrder,
    metadata: {
      apiName: "coveredComponents",
      displayName: "coveredComponents",
      pluralDisplayName: "coveredComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComponentRecord,
    metadata: {
      apiName: "coveringWorkOrders",
      displayName: "coveringWorkOrders",
      pluralDisplayName: "coveringWorkOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComponentHasAirworthinessCheck = defineLink({
  apiName: "componentHasAirworthinessCheck",
  one: {
    object: objComponentRecord,
    metadata: {
      apiName: "airworthinessChecks",
      displayName: "airworthinessChecks",
      pluralDisplayName: "airworthinessChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAirworthinessCheck,
    metadata: {
      apiName: "checkedComponentRecords",
      displayName: "checkedComponentRecords",
      pluralDisplayName: "checkedComponentRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRouteHandlerProcessesWorkOrder = defineLink({
  apiName: "routeHandlerProcessesWorkOrder",
  one: {
    object: objRouteHandler,
    metadata: {
      apiName: "processedWorkOrders",
      displayName: "processedWorkOrders",
      pluralDisplayName: "processedWorkOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkOrder,
    metadata: {
      apiName: "processingRouteHandlers",
      displayName: "processingRouteHandlers",
      pluralDisplayName: "processingRouteHandlers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationRecordVerifiedByRouteHandler = defineLink({
  apiName: "migrationRecordVerifiedByRouteHandler",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "verifiedByHandlers",
      displayName: "verifiedByHandlers",
      pluralDisplayName: "verifiedByHandlers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRouteHandler,
    metadata: {
      apiName: "verifyingMigrationRecords",
      displayName: "verifyingMigrationRecords",
      pluralDisplayName: "verifyingMigrationRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "airMroToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "airMroGovernedRecords",
      displayName: "airMroGovernedRecords",
      pluralDisplayName: "airMroGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkOrder,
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
  apiName: "airMroToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "airMroDomainItems",
      displayName: "airMroDomainItems",
      pluralDisplayName: "airMroDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkOrder,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateWorkOrder = defineCreateObjectAction({
  objectType: objWorkOrder,
  apiName: "create-work-order",
  displayName: "Create Work Order",
  description: "Creates a new maintenance work order with initial status, scheduled date, and aircraft registration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workOrderNumber: reqStr(),
    status: reqStr(),
    aircraftRegistration: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateWorkOrderStatus = defineCreateObjectAction({
  objectType: objWorkOrder,
  apiName: "update-work-order-status",
  displayName: "Update Work Order Status",
  description: "Transitions a work order between lifecycle states (open, in-progress, completed, cancelled).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workOrderNumber: reqStr(),
    status: reqStr(),
    aircraftRegistration: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAirworthinessCheck = defineCreateObjectAction({
  objectType: objAirworthinessCheck,
  apiName: "record-airworthiness-check",
  displayName: "Record Airworthiness Check",
  description: "Records a new airworthiness certification event with inspector, result, and findings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkType: reqStr(),
    checkDate: reqTs(),
    result: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterWorkerBundle = defineCreateObjectAction({
  objectType: objWorkerBundle,
  apiName: "register-worker-bundle",
  displayName: "Register Worker Bundle",
  description: "Registers a new maintenance worker or crew with license and qualification details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerName: reqStr(),
    licenseNumber: reqStr(),
    qualificationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyMigration = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "verify-migration",
  displayName: "Verify Migration",
  description: "Runs post-migration verification and updates the verificationPassed flag and validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationId: reqStr(),
    sourceRuntime: reqStr(),
    targetRuntime: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateRouteHandler = defineCreateObjectAction({
  objectType: objRouteHandler,
  apiName: "deactivate-route-handler",
  displayName: "Deactivate Route Handler",
  description: "Sets a route handler to inactive, preventing further request dispatch to it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routePath: reqStr(),
    handlerNamespace: reqStr(),
    httpMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
