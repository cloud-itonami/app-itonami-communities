import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCommunityEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attendanceCount: {
      displayName: 'AttendanceCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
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
    eventDate: {
      displayName: 'EventDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    eventName: {
      displayName: 'EventName';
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
    isCancelled: {
      displayName: 'IsCancelled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Registers a new community event and links it to the hosting performer system.
   */
  export interface Params {
    readonly attendanceCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly eventName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCancelled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new community event and links it to the hosting performer system.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCommunityEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCommunityEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new community event and links it to the hosting performer system.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} attendanceCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} eventDate
 * @param {ActionParam.PrimitiveType<"string">} eventName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCancelled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCommunityEvent extends ActionDefinition<registerCommunityEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCommunityEvent';
    description: 'Registers a new community event and links it to the hosting performer system.';
    displayName: 'Register Community Event';
    modifiedEntities: {
      CommunityEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCommunityEvent.ParamsDefinition;
    rid: 'ri.action.register-community-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-community-event';

    signatures: registerCommunityEvent.Signatures;
  };
  apiName: 'registerCommunityEvent';
  type: 'action';
  unsanitizedApiName: 'register-community-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCommunityEvent: registerCommunityEvent = {
  apiName: 'registerCommunityEvent',
  type: 'action',
  unsanitizedApiName: 'register-community-event',
  osdkMetadata: $osdkMetadata,
};
