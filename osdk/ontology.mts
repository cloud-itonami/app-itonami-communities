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
  description: "Common governed interface for cloud-itonami/app-itonami-communities under ADR-2608130100 and ADR-0093.",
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

export const objCommunityRegion = defineObject({
  apiName: "CommunityRegion",
  displayName: "Community Region",
  pluralDisplayName: "Community Regions",
  description: "A geographic or thematic region hosting one or more community deployments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regionCode: str(),
    regionName: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPerformerSystem = defineObject({
  apiName: "PerformerSystem",
  displayName: "Performer System",
  pluralDisplayName: "Performer Systems",
  description: "A deployed performer system instance associated with a community region.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    systemSlug: str(),
    deploymentHash: str(),
    isDeployed: bool(),
    lastDeployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommunityEvent = defineObject({
  apiName: "CommunityEvent",
  displayName: "Community Event",
  pluralDisplayName: "Community Events",
  description: "A scheduled or recorded community event tied to a performer system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventName: str(),
    eventDate: ts(),
    attendanceCount: int(),
    isCancelled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmArtifact = defineObject({
  apiName: "WasmArtifact",
  displayName: "WASM Artifact",
  pluralDisplayName: "WASM Artifacts",
  description: "A compiled WebAssembly artifact used in performer system deployments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    buildVersion: str(),
    sizeBytes: int(),
    compiledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeployState = defineObject({
  apiName: "DeployState",
  displayName: "Deploy State",
  pluralDisplayName: "Deploy States",
  description: "Tracks the current deployment state of a performer system within a region.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stateCode: str(),
    isRollbackEligible: bool(),
    lastTransitionAt: ts(),
    retryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommunityMember = defineObject({
  apiName: "CommunityMember",
  displayName: "Community Member",
  pluralDisplayName: "Community Members",
  description: "An individual participant registered within a community region.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberHandle: str(),
    joinDate: ts(),
    engagementScore: dbl(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRegionHostsPerformerSystem = defineLink({
  apiName: "regionHostsPerformerSystem",
  one: {
    object: objCommunityRegion,
    metadata: {
      apiName: "performerSystems",
      displayName: "performerSystems",
      pluralDisplayName: "performerSystems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPerformerSystem,
    metadata: {
      apiName: "hostingRegion",
      displayName: "hostingRegion",
      pluralDisplayName: "hostingRegion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPerformerSystemHostsEvent = defineLink({
  apiName: "performerSystemHostsEvent",
  one: {
    object: objPerformerSystem,
    metadata: {
      apiName: "events",
      displayName: "events",
      pluralDisplayName: "events",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommunityEvent,
    metadata: {
      apiName: "hostingSystem",
      displayName: "hostingSystem",
      pluralDisplayName: "hostingSystem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPerformerSystemUsesArtifact = defineLink({
  apiName: "performerSystemUsesArtifact",
  one: {
    object: objPerformerSystem,
    metadata: {
      apiName: "artifacts",
      displayName: "artifacts",
      pluralDisplayName: "artifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmArtifact,
    metadata: {
      apiName: "usedBySystem",
      displayName: "usedBySystem",
      pluralDisplayName: "usedBySystem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPerformerSystemHasDeployState = defineLink({
  apiName: "performerSystemHasDeployState",
  one: {
    object: objPerformerSystem,
    metadata: {
      apiName: "deployStates",
      displayName: "deployStates",
      pluralDisplayName: "deployStates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeployState,
    metadata: {
      apiName: "trackedSystem",
      displayName: "trackedSystem",
      pluralDisplayName: "trackedSystem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegionContainsMember = defineLink({
  apiName: "regionContainsMember",
  one: {
    object: objCommunityRegion,
    metadata: {
      apiName: "members",
      displayName: "members",
      pluralDisplayName: "members",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommunityMember,
    metadata: {
      apiName: "memberRegion",
      displayName: "memberRegion",
      pluralDisplayName: "memberRegion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProvisionCommunityRegion = defineCreateObjectAction({
  objectType: objCommunityRegion,
  apiName: "provision-community-region",
  displayName: "Provision Community Region",
  description: "Creates a new community region record and initializes its configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regionCode: reqStr(),
    regionName: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployPerformerSystem = defineCreateObjectAction({
  objectType: objPerformerSystem,
  apiName: "deploy-performer-system",
  displayName: "Deploy Performer System",
  description: "Triggers a deployment of the performer system to the target region.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    systemSlug: reqStr(),
    deploymentHash: reqStr(),
    isDeployed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRollbackDeployState = defineCreateObjectAction({
  objectType: objDeployState,
  apiName: "rollback-deploy-state",
  displayName: "Rollback Deploy State",
  description: "Initiates a rollback of the current deployment state to the previous version.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stateCode: reqStr(),
    isRollbackEligible: reqBool(),
    lastTransitionAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCommunityEvent = defineCreateObjectAction({
  objectType: objCommunityEvent,
  apiName: "register-community-event",
  displayName: "Register Community Event",
  description: "Registers a new community event and links it to the hosting performer system.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventName: reqStr(),
    eventDate: reqTs(),
    attendanceCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCommunityMember = defineCreateObjectAction({
  objectType: objCommunityMember,
  apiName: "verify-community-member",
  displayName: "Verify Community Member",
  description: "Marks a community member as verified after identity confirmation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberHandle: reqStr(),
    joinDate: reqTs(),
    engagementScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
