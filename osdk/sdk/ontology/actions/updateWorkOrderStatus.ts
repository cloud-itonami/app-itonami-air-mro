import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateWorkOrderStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aircraftRegistration: {
      displayName: 'AircraftRegistration';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isAirworthinessCritical: {
      displayName: 'IsAirworthinessCritical';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maintenanceCategory: {
      displayName: 'MaintenanceCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    priority: {
      displayName: 'Priority';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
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
    workOrderNumber: {
      displayName: 'WorkOrderNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Transitions a work order between open, in-progress, and closed states.
   */
  export interface Params {
    readonly aircraftRegistration: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAirworthinessCritical?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maintenanceCategory: ActionParam.PrimitiveType<'string'>;

    readonly priority?: ActionParam.PrimitiveType<'integer'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workOrderNumber: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a work order between open, in-progress, and closed states.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateWorkOrderStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateWorkOrderStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a work order between open, in-progress, and closed states.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} aircraftRegistration
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAirworthinessCritical]
 * @param {ActionParam.PrimitiveType<"string">} maintenanceCategory
 * @param {ActionParam.PrimitiveType<"integer">} [priority]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workOrderNumber
 */
export interface updateWorkOrderStatus extends ActionDefinition<updateWorkOrderStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateWorkOrderStatus';
    description: 'Transitions a work order between open, in-progress, and closed states.';
    displayName: 'Update Work Order Status';
    modifiedEntities: {
      WorkOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: updateWorkOrderStatus.ParamsDefinition;
    rid: 'ri.action.update-work-order-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-work-order-status';

    signatures: updateWorkOrderStatus.Signatures;
  };
  apiName: 'updateWorkOrderStatus';
  type: 'action';
  unsanitizedApiName: 'update-work-order-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateWorkOrderStatus: updateWorkOrderStatus = {
  apiName: 'updateWorkOrderStatus',
  type: 'action',
  unsanitizedApiName: 'update-work-order-status',
  osdkMetadata: $osdkMetadata,
};
