export const REPO_FULL_NAME = "cloud-itonami/app-itonami-air-mro" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-air-mro-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.airmroappview" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAirMro" as const;
export const ONTOLOGY_DISPLAY_NAME = "Air MRO Appview Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the air-mro appview: a Cloudflare Worker BFF that routes XRPC requests to an MCP router, covering work orders, component tracking, airworthiness checks, and the ClojureScript migration pi" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/air-mro-appview-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkOrder": "entityId",
  "ComponentRecord": "entityId",
  "AirworthinessCheck": "entityId",
  "WorkerBundle": "entityId",
  "RouteHandler": "entityId",
  "MigrationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-work-order": {
    "objectType": "WorkOrder",
    "primaryKey": "entityId"
  },
  "update-work-order-status": {
    "objectType": "WorkOrder",
    "primaryKey": "entityId"
  },
  "record-airworthiness-check": {
    "objectType": "AirworthinessCheck",
    "primaryKey": "entityId"
  },
  "register-worker-bundle": {
    "objectType": "WorkerBundle",
    "primaryKey": "entityId"
  },
  "verify-migration": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
