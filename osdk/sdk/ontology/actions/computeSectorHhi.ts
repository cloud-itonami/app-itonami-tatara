import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeSectorHhi {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    concentrationTier: {
      displayName: 'ConcentrationTier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    countryCode: {
      displayName: 'CountryCode';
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
    hhiValue: {
      displayName: 'HhiValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    lastVerified: {
      displayName: 'LastVerified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reshoringFeasibility: {
      displayName: 'ReshoringFeasibility';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    sectorCode: {
      displayName: 'SectorCode';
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
   * Recalculate the Herfindahl-Hirschman Index for a given sector-country pair based on current plant capacity distribution.
   */
  export interface Params {
    readonly concentrationTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly countryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hhiValue: ActionParam.PrimitiveType<'double'>;

    readonly lastVerified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reshoringFeasibility?: ActionParam.PrimitiveType<'double'> | null;

    readonly sectorCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculate the Herfindahl-Hirschman Index for a given sector-country pair based on current plant capacity distribution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeSectorHhi.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeSectorHhi.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recalculate the Herfindahl-Hirschman Index for a given sector-country pair based on current plant capacity distribution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [concentrationTier]
 * @param {ActionParam.PrimitiveType<"string">} countryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} hhiValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerified]
 * @param {ActionParam.PrimitiveType<"double">} [reshoringFeasibility]
 * @param {ActionParam.PrimitiveType<"string">} sectorCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeSectorHhi extends ActionDefinition<computeSectorHhi.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeSectorHhi';
    description: 'Recalculate the Herfindahl-Hirschman Index for a given sector-country pair based on current plant capacity distribution.';
    displayName: 'Compute Sector HHI';
    modifiedEntities: {
      SectorConcentration: {
        created: true;
        modified: false;
      };
    };
    parameters: computeSectorHhi.ParamsDefinition;
    rid: 'ri.action.compute-sector-hhi';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-sector-hhi';

    signatures: computeSectorHhi.Signatures;
  };
  apiName: 'computeSectorHhi';
  type: 'action';
  unsanitizedApiName: 'compute-sector-hhi';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeSectorHhi: computeSectorHhi = {
  apiName: 'computeSectorHhi',
  type: 'action',
  unsanitizedApiName: 'compute-sector-hhi',
  osdkMetadata: $osdkMetadata,
};
