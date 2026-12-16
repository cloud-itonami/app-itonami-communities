export const REPO_FULL_NAME = "cloud-itonami/app-itonami-communities" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-communities-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamicommunityops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCommunities" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Community Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing Itonami community regions, members, events, WASM performer systems, and their deployment lifecycle." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiCommunityOpsToRepositoryAnchor",
    "fromObject": "CommunityRegion",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiCommunityOpsToCanonicalParent",
    "fromObject": "CommunityRegion",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-community-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CommunityRegion": "entityId",
  "CommunityMember": "entityId",
  "CommunityEvent": "entityId",
  "PerformerSystem": "entityId",
  "WasmArtifact": "entityId",
  "DeployState": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "provision-community-region": {
    "objectType": "CommunityRegion",
    "primaryKey": "entityId"
  },
  "verify-community-member": {
    "objectType": "CommunityMember",
    "primaryKey": "entityId"
  },
  "register-community-event": {
    "objectType": "CommunityEvent",
    "primaryKey": "entityId"
  },
  "deploy-performer-system": {
    "objectType": "PerformerSystem",
    "primaryKey": "entityId"
  },
  "rollback-deploy-state": {
    "objectType": "DeployState",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
