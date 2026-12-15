import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LogisticsCorridor } from './LogisticsCorridor.js';
import type { SupplyLineage } from './SupplyLineage.js';
import type { SectorConcentration } from './SectorConcentration.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ManufacturingPlant {
  export type PropertyKeys =
    | 'countryCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'facilityName'
    | 'floorAreaSquareMeters'
    | 'governanceStatus'
    | 'headcountEstimate'
    | 'latitude'
    | 'longitude'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly concentrationRecords: $SingleLinkAccessor<SectorConcentration>;
    readonly corridors: LogisticsCorridor.ObjectSet;
    readonly supplyLineages: SupplyLineage.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CountryCode'
     */
    readonly countryCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FacilityName'
     */
    readonly facilityName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FloorAreaSquareMeters'
     */
    readonly floorAreaSquareMeters: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HeadcountEstimate'
     */
    readonly headcountEstimate: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Latitude'
     */
    readonly latitude: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Longitude'
     */
    readonly longitude: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ManufacturingPlant, ManufacturingPlant.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ManufacturingPlant.Props = keyof ManufacturingPlant.Props,
  > = $Osdk.Instance<ManufacturingPlant, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ManufacturingPlant.Props = keyof ManufacturingPlant.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ManufacturingPlant extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ManufacturingPlant';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ManufacturingPlant.ObjectSet;
    props: ManufacturingPlant.Props;
    linksType: ManufacturingPlant.Links;
    strictProps: ManufacturingPlant.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ManufacturingPlant';
    description: 'A physical manufacturing facility tracked by geographic position, employment aggregate, floor area, and production capacity.';
    displayName: 'Manufacturing Plant (Tatara 鑪)';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      concentrationRecords: $ObjectMetadata.Link<SectorConcentration, false>;
      corridors: $ObjectMetadata.Link<LogisticsCorridor, true>;
      supplyLineages: $ObjectMetadata.Link<SupplyLineage, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CountryCode'
       */
      countryCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FacilityName'
       */
      facilityName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FloorAreaSquareMeters'
       */
      floorAreaSquareMeters: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HeadcountEstimate'
       */
      headcountEstimate: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Latitude'
       */
      latitude: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Longitude'
       */
      longitude: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ManufacturingPlant';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ManufacturingPlant = {
  type: 'object',
  apiName: 'ManufacturingPlant',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ManufacturingPlant',
  },
} satisfies ManufacturingPlant & { internalDoNotUseMetadata: { rid: string } } as ManufacturingPlant;
