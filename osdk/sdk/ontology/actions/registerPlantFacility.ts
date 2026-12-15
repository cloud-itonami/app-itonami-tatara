import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPlantFacility {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    countryCode: {
      displayName: 'CountryCode';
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
    facilityName: {
      displayName: 'FacilityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    floorAreaSquareMeters: {
      displayName: 'FloorAreaSquareMeters';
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
    headcountEstimate: {
      displayName: 'HeadcountEstimate';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
      nullable: false;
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
   * Create or update a manufacturing plant record with geographic coordinates, employment aggregate, floor area, and ISIC sector classification.
   */
  export interface Params {
    readonly countryCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityName: ActionParam.PrimitiveType<'string'>;

    readonly floorAreaSquareMeters?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headcountEstimate?: ActionParam.PrimitiveType<'integer'> | null;

    readonly latitude: ActionParam.PrimitiveType<'double'>;

    readonly longitude: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a manufacturing plant record with geographic coordinates, employment aggregate, floor area, and ISIC sector classification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPlantFacility.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPlantFacility.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a manufacturing plant record with geographic coordinates, employment aggregate, floor area, and ISIC sector classification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [countryCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityName
 * @param {ActionParam.PrimitiveType<"integer">} [floorAreaSquareMeters]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [headcountEstimate]
 * @param {ActionParam.PrimitiveType<"double">} latitude
 * @param {ActionParam.PrimitiveType<"double">} longitude
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPlantFacility extends ActionDefinition<registerPlantFacility.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPlantFacility';
    description: 'Create or update a manufacturing plant record with geographic coordinates, employment aggregate, floor area, and ISIC sector classification.';
    displayName: 'Register Plant Facility';
    modifiedEntities: {
      ManufacturingPlant: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPlantFacility.ParamsDefinition;
    rid: 'ri.action.register-plant-facility';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-plant-facility';

    signatures: registerPlantFacility.Signatures;
  };
  apiName: 'registerPlantFacility';
  type: 'action';
  unsanitizedApiName: 'register-plant-facility';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPlantFacility: registerPlantFacility = {
  apiName: 'registerPlantFacility',
  type: 'action',
  unsanitizedApiName: 'register-plant-facility',
  osdkMetadata: $osdkMetadata,
};
