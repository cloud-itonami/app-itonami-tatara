import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ManufacturingPlant } from './ManufacturingPlant.js';
import type { ReshoringPlan } from './ReshoringPlan.js';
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

export namespace SectorConcentration {
  export type PropertyKeys =
    | 'concentrationTier'
    | 'countryCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hhiValue'
    | 'lastVerified'
    | 'reshoringFeasibility'
    | 'sectorCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly plants: ManufacturingPlant.ObjectSet;
    readonly reshoringPlans: $SingleLinkAccessor<ReshoringPlan>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConcentrationTier'
     */
    readonly concentrationTier: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HhiValue'
     */
    readonly hhiValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastVerified'
     */
    readonly lastVerified: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReshoringFeasibility'
     */
    readonly reshoringFeasibility: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectorCode'
     */
    readonly sectorCode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SectorConcentration, SectorConcentration.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SectorConcentration.Props = keyof SectorConcentration.Props,
  > = $Osdk.Instance<SectorConcentration, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SectorConcentration.Props = keyof SectorConcentration.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SectorConcentration extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SectorConcentration';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SectorConcentration.ObjectSet;
    props: SectorConcentration.Props;
    linksType: SectorConcentration.Links;
    strictProps: SectorConcentration.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SectorConcentration';
    description: 'Per-sector country-level Herfindahl-Hirschman Index (HHI) measuring manufacturing concentration and redundancy exposure.';
    displayName: 'Sector Concentration (Tsumugi 紡ぎ)';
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
      plants: $ObjectMetadata.Link<ManufacturingPlant, true>;
      reshoringPlans: $ObjectMetadata.Link<ReshoringPlan, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConcentrationTier'
       */
      concentrationTier: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HhiValue'
       */
      hhiValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastVerified'
       */
      lastVerified: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReshoringFeasibility'
       */
      reshoringFeasibility: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectorCode'
       */
      sectorCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SectorConcentration';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SectorConcentration = {
  type: 'object',
  apiName: 'SectorConcentration',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SectorConcentration',
  },
} satisfies SectorConcentration & { internalDoNotUseMetadata: { rid: string } } as SectorConcentration;
