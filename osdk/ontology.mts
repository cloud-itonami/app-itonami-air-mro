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
  description: "Common governed interface for cloud-itonami/app-itonami-air-mro under ADR-2608130100 and ADR-0093.",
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

export const objWorkOrder = defineObject({
  apiName: "WorkOrder",
  displayName: "Work Order",
  pluralDisplayName: "Work Orders",
  description: "A maintenance work order record surfaced through the appview BFF, representing a task to service, repair, or overhaul an aircraft component.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workOrderNumber: str(),
    aircraftRegistration: str(),
    maintenanceCategory: str(),
    status: str(),
    priority: int(),
    isAirworthinessCritical: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComponentRecord = defineObject({
  apiName: "ComponentRecord",
  displayName: "Component Record",
  pluralDisplayName: "Component Records",
  description: "A tracked aircraft component with lifecycle data, used for traceability and spare-parts management within the MRO domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    partNumber: str(),
    serialNumber: str(),
    componentType: str(),
    lifecycleHours: dbl(),
    lifecycleCycles: int(),
    isServiceable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAirworthinessCheck = defineObject({
  apiName: "AirworthinessCheck",
  displayName: "Airworthiness Check",
  pluralDisplayName: "Airworthiness Checks",
  description: "An airworthiness verification event confirming that an aircraft or component meets regulatory airworthiness standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkType: str(),
    result: str(),
    inspectorId: str(),
    findingsCount: int(),
    isGrounded: bool(),
    checkedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerBundle = defineObject({
  apiName: "WorkerBundle",
  displayName: "Worker Bundle",
  pluralDisplayName: "Worker Bundles",
  description: "A compiled ClojureScript or TypeScript bundle artifact deployed to Cloudflare Workers, tracked for build provenance and deployment integrity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bundlePath: str(),
    sourceNamespace: str(),
    buildTool: str(),
    targetFormat: str(),
    isDeployed: bool(),
    compatibilityDate: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRouteHandler = defineObject({
  apiName: "RouteHandler",
  displayName: "Route Handler",
  pluralDisplayName: "Route Handlers",
  description: "A pure decision function in .cljc that determines which handler responds to an incoming XRPC request, testable without a browser.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    handlerName: str(),
    sourceFile: str(),
    isTested: bool(),
    testFile: str(),
    migrationStatus: str(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record of a codebase migration event, such as the TypeScript/Svelte to ClojureScript appview migration, with verification status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adrId: str(),
    fromStack: str(),
    toStack: str(),
    migrationDate: ts(),
    isVerified: bool(),
    filesAffected: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkOrderComponent = defineLink({
  apiName: "workOrderComponent",
  one: {
    object: objWorkOrder,
    metadata: {
      apiName: "componentRecords",
      displayName: "componentRecords",
      pluralDisplayName: "componentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComponentRecord,
    metadata: {
      apiName: "workOrders",
      displayName: "workOrders",
      pluralDisplayName: "workOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkOrderAirworthinessCheck = defineLink({
  apiName: "workOrderAirworthinessCheck",
  one: {
    object: objWorkOrder,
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
      apiName: "workOrders",
      displayName: "workOrders",
      pluralDisplayName: "workOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRouteHandlerWorkerBundle = defineLink({
  apiName: "routeHandlerWorkerBundle",
  one: {
    object: objRouteHandler,
    metadata: {
      apiName: "workerBundles",
      displayName: "workerBundles",
      pluralDisplayName: "workerBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerBundle,
    metadata: {
      apiName: "routeHandlers",
      displayName: "routeHandlers",
      pluralDisplayName: "routeHandlers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationRecordRouteHandler = defineLink({
  apiName: "migrationRecordRouteHandler",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "routeHandlers",
      displayName: "routeHandlers",
      pluralDisplayName: "routeHandlers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRouteHandler,
    metadata: {
      apiName: "migrationRecords",
      displayName: "migrationRecords",
      pluralDisplayName: "migrationRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComponentRecordAirworthinessCheck = defineLink({
  apiName: "componentRecordAirworthinessCheck",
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
      apiName: "componentRecords",
      displayName: "componentRecords",
      pluralDisplayName: "componentRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateWorkOrder = defineCreateObjectAction({
  objectType: objWorkOrder,
  apiName: "create-work-order",
  displayName: "Create Work Order",
  description: "Creates a new maintenance work order record with initial status and airworthiness flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workOrderNumber: reqStr(),
    aircraftRegistration: reqStr(),
    maintenanceCategory: reqStr(),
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
  description: "Transitions a work order between open, in-progress, and closed states.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workOrderNumber: reqStr(),
    aircraftRegistration: reqStr(),
    maintenanceCategory: reqStr(),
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
  description: "Logs a completed airworthiness verification with result, inspector, and grounding decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkType: reqStr(),
    result: reqStr(),
    inspectorId: reqStr(),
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
  description: "Registers a compiled bundle artifact with its source namespace, build tool, and deployment status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bundlePath: reqStr(),
    sourceNamespace: reqStr(),
    buildTool: reqStr(),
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
  description: "Marks a migration record as verified after verify-docs-claims passes, confirming bundle/main/namespace alignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adrId: reqStr(),
    fromStack: reqStr(),
    toStack: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
