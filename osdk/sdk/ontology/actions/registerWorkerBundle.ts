import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerWorkerBundle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildTool: {
      displayName: 'BuildTool';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bundlePath: {
      displayName: 'BundlePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    compatibilityDate: {
      displayName: 'CompatibilityDate';
      multiplicity: false;
      nullable: true;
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
    isDeployed: {
      displayName: 'IsDeployed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceNamespace: {
      displayName: 'SourceNamespace';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetFormat: {
      displayName: 'TargetFormat';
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
  };

  /**
   * Registers a compiled bundle artifact with its source namespace, build tool, and deployment status.
   */
  export interface Params {
    readonly buildTool: ActionParam.PrimitiveType<'string'>;

    readonly bundlePath: ActionParam.PrimitiveType<'string'>;

    readonly compatibilityDate?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeployed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceNamespace: ActionParam.PrimitiveType<'string'>;

    readonly targetFormat?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a compiled bundle artifact with its source namespace, build tool, and deployment status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerWorkerBundle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerWorkerBundle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a compiled bundle artifact with its source namespace, build tool, and deployment status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildTool
 * @param {ActionParam.PrimitiveType<"string">} bundlePath
 * @param {ActionParam.PrimitiveType<"string">} [compatibilityDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeployed]
 * @param {ActionParam.PrimitiveType<"string">} sourceNamespace
 * @param {ActionParam.PrimitiveType<"string">} [targetFormat]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerWorkerBundle extends ActionDefinition<registerWorkerBundle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerWorkerBundle';
    description: 'Registers a compiled bundle artifact with its source namespace, build tool, and deployment status.';
    displayName: 'Register Worker Bundle';
    modifiedEntities: {
      WorkerBundle: {
        created: true;
        modified: false;
      };
    };
    parameters: registerWorkerBundle.ParamsDefinition;
    rid: 'ri.action.register-worker-bundle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-worker-bundle';

    signatures: registerWorkerBundle.Signatures;
  };
  apiName: 'registerWorkerBundle';
  type: 'action';
  unsanitizedApiName: 'register-worker-bundle';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerWorkerBundle: registerWorkerBundle = {
  apiName: 'registerWorkerBundle',
  type: 'action',
  unsanitizedApiName: 'register-worker-bundle',
  osdkMetadata: $osdkMetadata,
};
