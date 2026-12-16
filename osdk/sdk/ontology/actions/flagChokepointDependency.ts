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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    chokepointName: {
      displayName: 'ChokepointName';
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
    disruptionRiskScore: {
      displayName: 'DisruptionRiskScore';
      multiplicity: false;
      nullable: false;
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
    exportDependencyRatio: {
      displayName: 'ExportDependencyRatio';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hasAlternativeRoute: {
      displayName: 'HasAlternativeRoute';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastFlaggedAt: {
      displayName: 'LastFlaggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Flag a chokepoint as a critical dependency when export dependency ratio exceeds the configured threshold.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly chokepointName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disruptionRiskScore: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exportDependencyRatio: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasAlternativeRoute?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastFlaggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flag a chokepoint as a critical dependency when export dependency ratio exceeds the configured threshold.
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
 * Flag a chokepoint as a critical dependency when export dependency ratio exceeds the configured threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} chokepointName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} disruptionRiskScore
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} exportDependencyRatio
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasAlternativeRoute]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastFlaggedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagChokepointDependency extends ActionDefinition<flagChokepointDependency.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagChokepointDependency';
    description: 'Flag a chokepoint as a critical dependency when export dependency ratio exceeds the configured threshold.';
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
