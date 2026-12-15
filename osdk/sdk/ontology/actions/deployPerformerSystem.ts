import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployPerformerSystem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deploymentHash: {
      displayName: 'DeploymentHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDeployed: {
      displayName: 'IsDeployed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastDeployedAt: {
      displayName: 'LastDeployedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    systemSlug: {
      displayName: 'SystemSlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers a deployment of the performer system to the target region.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deploymentHash: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeployed: ActionParam.PrimitiveType<'boolean'>;

    readonly lastDeployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly systemSlug: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a deployment of the performer system to the target region.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployPerformerSystem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployPerformerSystem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a deployment of the performer system to the target region.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deploymentHash
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isDeployed
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastDeployedAt]
 * @param {ActionParam.PrimitiveType<"string">} systemSlug
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployPerformerSystem extends ActionDefinition<deployPerformerSystem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployPerformerSystem';
    description: 'Triggers a deployment of the performer system to the target region.';
    displayName: 'Deploy Performer System';
    modifiedEntities: {
      PerformerSystem: {
        created: true;
        modified: false;
      };
    };
    parameters: deployPerformerSystem.ParamsDefinition;
    rid: 'ri.action.deploy-performer-system';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-performer-system';

    signatures: deployPerformerSystem.Signatures;
  };
  apiName: 'deployPerformerSystem';
  type: 'action';
  unsanitizedApiName: 'deploy-performer-system';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployPerformerSystem: deployPerformerSystem = {
  apiName: 'deployPerformerSystem',
  type: 'action',
  unsanitizedApiName: 'deploy-performer-system',
  osdkMetadata: $osdkMetadata,
};
