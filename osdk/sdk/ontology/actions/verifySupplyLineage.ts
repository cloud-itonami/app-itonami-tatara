import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifySupplyLineage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualSupplyVolume: {
      displayName: 'AnnualSupplyVolume';
      multiplicity: false;
      nullable: true;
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
    lastVerified: {
      displayName: 'LastVerified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    productCategory: {
      displayName: 'ProductCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    receiverNodeId: {
      displayName: 'ReceiverNodeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    substitutionReadiness: {
      displayName: 'SubstitutionReadiness';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    supplierPlantId: {
      displayName: 'SupplierPlantId';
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
   * Re-validate a supply lineage record by confirming supplier plant identity, product category alignment, and updating the substitution readiness score.
   */
  export interface Params {
    readonly annualSupplyVolume?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastVerified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly productCategory: ActionParam.PrimitiveType<'string'>;

    readonly receiverNodeId: ActionParam.PrimitiveType<'string'>;

    readonly substitutionReadiness?: ActionParam.PrimitiveType<'double'> | null;

    readonly supplierPlantId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-validate a supply lineage record by confirming supplier plant identity, product category alignment, and updating the substitution readiness score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifySupplyLineage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifySupplyLineage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-validate a supply lineage record by confirming supplier plant identity, product category alignment, and updating the substitution readiness score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [annualSupplyVolume]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerified]
 * @param {ActionParam.PrimitiveType<"string">} productCategory
 * @param {ActionParam.PrimitiveType<"string">} receiverNodeId
 * @param {ActionParam.PrimitiveType<"double">} [substitutionReadiness]
 * @param {ActionParam.PrimitiveType<"string">} supplierPlantId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifySupplyLineage extends ActionDefinition<verifySupplyLineage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifySupplyLineage';
    description: 'Re-validate a supply lineage record by confirming supplier plant identity, product category alignment, and updating the substitution readiness score.';
    displayName: 'Verify Supply Lineage';
    modifiedEntities: {
      SupplyLineage: {
        created: true;
        modified: false;
      };
    };
    parameters: verifySupplyLineage.ParamsDefinition;
    rid: 'ri.action.verify-supply-lineage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-supply-lineage';

    signatures: verifySupplyLineage.Signatures;
  };
  apiName: 'verifySupplyLineage';
  type: 'action';
  unsanitizedApiName: 'verify-supply-lineage';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifySupplyLineage: verifySupplyLineage = {
  apiName: 'verifySupplyLineage',
  type: 'action',
  unsanitizedApiName: 'verify-supply-lineage',
  osdkMetadata: $osdkMetadata,
};
