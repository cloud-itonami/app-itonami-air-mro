export const REPO_FULL_NAME = "cloud-itonami/app-itonami-air-mro" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-air-mro-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.airmro" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAirMro" as const;
export const ONTOLOGY_DISPLAY_NAME = "Air MRO Ontology" as const;
export const ONTOLOGY_SUMMARY = "Aviation maintenance, repair, and overhaul domain ontology covering work orders, component traceability, airworthiness certification, worker bundles, and migration records for the app-itonami-air-mro" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "airMroToRepositoryAnchor",
    "fromObject": "WorkOrder",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "airMroToCanonicalParent",
    "fromObject": "WorkOrder",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/air-mro-osdk/1" as const;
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
  "MigrationRecord": "entityId",
  "RouteHandler": "entityId"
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
  },
  "deactivate-route-handler": {
    "objectType": "RouteHandler",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
