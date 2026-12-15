import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rollbackDeployState {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isRollbackEligible: {
      displayName: 'IsRollbackEligible';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastTransitionAt: {
      displayName: 'LastTransitionAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    retryCount: {
      displayName: 'RetryCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    stateCode: {
      displayName: 'StateCode';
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
   * Initiates a rollback of the current deployment state to the previous version.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRollbackEligible: ActionParam.PrimitiveType<'boolean'>;

    readonly lastTransitionAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly retryCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly stateCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a rollback of the current deployment state to the previous version.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rollbackDeployState.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rollbackDeployState.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a rollback of the current deployment state to the previous version.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isRollbackEligible
 * @param {ActionParam.PrimitiveType<"timestamp">} lastTransitionAt
 * @param {ActionParam.PrimitiveType<"integer">} [retryCount]
 * @param {ActionParam.PrimitiveType<"string">} stateCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rollbackDeployState extends ActionDefinition<rollbackDeployState.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rollbackDeployState';
    description: 'Initiates a rollback of the current deployment state to the previous version.';
    displayName: 'Rollback Deploy State';
    modifiedEntities: {
      DeployState: {
        created: true;
        modified: false;
      };
    };
    parameters: rollbackDeployState.ParamsDefinition;
    rid: 'ri.action.rollback-deploy-state';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rollback-deploy-state';

    signatures: rollbackDeployState.Signatures;
  };
  apiName: 'rollbackDeployState';
  type: 'action';
  unsanitizedApiName: 'rollback-deploy-state';
  osdkMetadata: typeof $osdkMetadata;
}

export const rollbackDeployState: rollbackDeployState = {
  apiName: 'rollbackDeployState',
  type: 'action',
  unsanitizedApiName: 'rollback-deploy-state',
  osdkMetadata: $osdkMetadata,
};
