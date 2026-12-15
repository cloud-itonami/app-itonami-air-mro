import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyMigration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adrId: {
      displayName: 'AdrId';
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
    filesAffected: {
      displayName: 'FilesAffected';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    fromStack: {
      displayName: 'FromStack';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    migrationDate: {
      displayName: 'MigrationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    toStack: {
      displayName: 'ToStack';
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
   * Marks a migration record as verified after verify-docs-claims passes, confirming bundle/main/namespace alignment.
   */
  export interface Params {
    readonly adrId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filesAffected?: ActionParam.PrimitiveType<'integer'> | null;

    readonly fromStack: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly migrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly toStack: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a migration record as verified after verify-docs-claims passes, confirming bundle/main/namespace alignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyMigration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyMigration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a migration record as verified after verify-docs-claims passes, confirming bundle/main/namespace alignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adrId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [filesAffected]
 * @param {ActionParam.PrimitiveType<"string">} fromStack
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [migrationDate]
 * @param {ActionParam.PrimitiveType<"string">} toStack
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyMigration extends ActionDefinition<verifyMigration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyMigration';
    description: 'Marks a migration record as verified after verify-docs-claims passes, confirming bundle/main/namespace alignment.';
    displayName: 'Verify Migration';
    modifiedEntities: {
      MigrationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyMigration.ParamsDefinition;
    rid: 'ri.action.verify-migration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-migration';

    signatures: verifyMigration.Signatures;
  };
  apiName: 'verifyMigration';
  type: 'action';
  unsanitizedApiName: 'verify-migration';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyMigration: verifyMigration = {
  apiName: 'verifyMigration',
  type: 'action',
  unsanitizedApiName: 'verify-migration',
  osdkMetadata: $osdkMetadata,
};
