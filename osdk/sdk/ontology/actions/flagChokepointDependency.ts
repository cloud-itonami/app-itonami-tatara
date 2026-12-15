import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagChokepointDependency {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chokepointName: {
      displayName: 'ChokepointName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    chokepointType: {
      displayName: 'ChokepointType';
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
    disruptionSeverityScore: {
      displayName: 'DisruptionSeverityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    exportDependenceRatio: {
      displayName: 'ExportDependenceRatio';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    latitude: {
      displayName: 'Latitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    longitude: {
      displayName: 'Longitude';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Update the export-dependence ratio and disruption severity score for a chokepoint based on latest corridor volume data.
   */
  export interface Params {
    readonly chokepointName: ActionParam.PrimitiveType<'string'>;

    readonly chokepointType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disruptionSeverityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exportDependenceRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly latitude: ActionParam.PrimitiveType<'double'>;

    readonly longitude?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the export-dependence ratio and disruption severity score for a chokepoint based on latest corridor volume data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagChokepointDependency.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagChokepointDependency.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the export-dependence ratio and disruption severity score for a chokepoint based on latest corridor volume data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} chokepointName
 * @param {ActionParam.PrimitiveType<"string">} chokepointType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [disruptionSeverityScore]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [exportDependenceRatio]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} latitude
 * @param {ActionParam.PrimitiveType<"double">} [longitude]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagChokepointDependency extends ActionDefinition<flagChokepointDependency.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagChokepointDependency';
    description: 'Update the export-dependence ratio and disruption severity score for a chokepoint based on latest corridor volume data.';
    displayName: 'Flag Chokepoint Dependency';
    modifiedEntities: {
      Chokepoint: {
        created: true;
        modified: false;
      };
    };
    parameters: flagChokepointDependency.ParamsDefinition;
    rid: 'ri.action.flag-chokepoint-dependency';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-chokepoint-dependency';

    signatures: flagChokepointDependency.Signatures;
  };
  apiName: 'flagChokepointDependency';
  type: 'action';
  unsanitizedApiName: 'flag-chokepoint-dependency';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagChokepointDependency: flagChokepointDependency = {
  apiName: 'flagChokepointDependency',
  type: 'action',
  unsanitizedApiName: 'flag-chokepoint-dependency',
  osdkMetadata: $osdkMetadata,
};
