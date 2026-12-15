import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordAirworthinessCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkedAt: {
      displayName: 'CheckedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    checkType: {
      displayName: 'CheckType';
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
    findingsCount: {
      displayName: 'FindingsCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectorId: {
      displayName: 'InspectorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isGrounded: {
      displayName: 'IsGrounded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    result: {
      displayName: 'Result';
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
   * Logs a completed airworthiness verification with result, inspector, and grounding decision.
   */
  export interface Params {
    readonly checkedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly checkType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingsCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectorId: ActionParam.PrimitiveType<'string'>;

    readonly isGrounded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly result: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a completed airworthiness verification with result, inspector, and grounding decision.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordAirworthinessCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordAirworthinessCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a completed airworthiness verification with result, inspector, and grounding decision.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [checkedAt]
 * @param {ActionParam.PrimitiveType<"string">} checkType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [findingsCount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inspectorId
 * @param {ActionParam.PrimitiveType<"boolean">} [isGrounded]
 * @param {ActionParam.PrimitiveType<"string">} result
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordAirworthinessCheck extends ActionDefinition<recordAirworthinessCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAirworthinessCheck';
    description: 'Logs a completed airworthiness verification with result, inspector, and grounding decision.';
    displayName: 'Record Airworthiness Check';
    modifiedEntities: {
      AirworthinessCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: recordAirworthinessCheck.ParamsDefinition;
    rid: 'ri.action.record-airworthiness-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-airworthiness-check';

    signatures: recordAirworthinessCheck.Signatures;
  };
  apiName: 'recordAirworthinessCheck';
  type: 'action';
  unsanitizedApiName: 'record-airworthiness-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordAirworthinessCheck: recordAirworthinessCheck = {
  apiName: 'recordAirworthinessCheck',
  type: 'action',
  unsanitizedApiName: 'record-airworthiness-check',
  osdkMetadata: $osdkMetadata,
};
