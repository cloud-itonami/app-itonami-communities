export const REPO_FULL_NAME = "cloud-itonami/app-itonami-communities" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-communities-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamicommunityoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCommunities" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Community Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing regional community deployments, performer systems, and event artifacts across the Itonami platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-community-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CommunityRegion": "entityId",
  "PerformerSystem": "entityId",
  "CommunityEvent": "entityId",
  "WasmArtifact": "entityId",
  "DeployState": "entityId",
  "CommunityMember": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "provision-community-region": {
    "objectType": "CommunityRegion",
    "primaryKey": "entityId"
  },
  "deploy-performer-system": {
    "objectType": "PerformerSystem",
    "primaryKey": "entityId"
  },
  "rollback-deploy-state": {
    "objectType": "DeployState",
    "primaryKey": "entityId"
  },
  "register-community-event": {
    "objectType": "CommunityEvent",
    "primaryKey": "entityId"
  },
  "verify-community-member": {
    "objectType": "CommunityMember",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
