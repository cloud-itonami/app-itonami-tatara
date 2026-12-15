import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeReshoringPlan {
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
    planName: {
      displayName: 'PlanName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    plannedCapacityUnits: {
      displayName: 'PlannedCapacityUnits';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    riskMitigationScore: {
      displayName: 'RiskMitigationScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetCountryCode: {
      displayName: 'TargetCountryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetSectorCode: {
      displayName: 'TargetSectorCode';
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
   * Create a new reshoring plan targeting a specific sector-country concentration risk, with planned capacity and risk mitigation scoring.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly planName: ActionParam.PrimitiveType<'string'>;

    readonly plannedCapacityUnits?: ActionParam.PrimitiveType<'integer'> | null;

    readonly riskMitigationScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetCountryCode: ActionParam.PrimitiveType<'string'>;

    readonly targetSectorCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new reshoring plan targeting a specific sector-country concentration risk, with planned capacity and risk mitigation scoring.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeReshoringPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeReshoringPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new reshoring plan targeting a specific sector-country concentration risk, with planned capacity and risk mitigation scoring.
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
 * @param {ActionParam.PrimitiveType<"string">} planName
 * @param {ActionParam.PrimitiveType<"integer">} [plannedCapacityUnits]
 * @param {ActionParam.PrimitiveType<"double">} [riskMitigationScore]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"string">} targetCountryCode
 * @param {ActionParam.PrimitiveType<"string">} targetSectorCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeReshoringPlan extends ActionDefinition<proposeReshoringPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeReshoringPlan';
    description: 'Create a new reshoring plan targeting a specific sector-country concentration risk, with planned capacity and risk mitigation scoring.';
    displayName: 'Propose Reshoring Plan';
    modifiedEntities: {
      ReshoringPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeReshoringPlan.ParamsDefinition;
    rid: 'ri.action.propose-reshoring-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-reshoring-plan';

    signatures: proposeReshoringPlan.Signatures;
  };
  apiName: 'proposeReshoringPlan';
  type: 'action';
  unsanitizedApiName: 'propose-reshoring-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeReshoringPlan: proposeReshoringPlan = {
  apiName: 'proposeReshoringPlan',
  type: 'action',
  unsanitizedApiName: 'propose-reshoring-plan',
  osdkMetadata: $osdkMetadata,
};
