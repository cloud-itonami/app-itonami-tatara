import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ManufacturingPlant } from './ManufacturingPlant.js';
import type { Chokepoint } from './Chokepoint.js';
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

export namespace LogisticsCorridor {
  export type PropertyKeys =
    | 'annualVolumeTonnes'
    | 'averageTransitDays'
    | 'chokepointDependencyRatio'
    | 'corridorName'
    | 'createdAt'
    | 'destinationRegion'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'originRegion'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly chokepoints: Chokepoint.ObjectSet;
    readonly plants: $SingleLinkAccessor<ManufacturingPlant>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnnualVolumeTonnes'
     */
    readonly annualVolumeTonnes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AverageTransitDays'
     */
    readonly averageTransitDays: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChokepointDependencyRatio'
     */
    readonly chokepointDependencyRatio: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CorridorName'
     */
    readonly corridorName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationRegion'
     */
    readonly destinationRegion: $PropType['string'] | undefined;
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
     *   display name: 'OriginRegion'
     */
    readonly originRegion: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LogisticsCorridor, LogisticsCorridor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LogisticsCorridor.Props = keyof LogisticsCorridor.Props,
  > = $Osdk.Instance<LogisticsCorridor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LogisticsCorridor.Props = keyof LogisticsCorridor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LogisticsCorridor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LogisticsCorridor';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LogisticsCorridor.ObjectSet;
    props: LogisticsCorridor.Props;
    linksType: LogisticsCorridor.Links;
    strictProps: LogisticsCorridor.StrictProps;
    requiredProps: 'entityId';
    apiName: 'LogisticsCorridor';
    description: 'A physical trade or shipping route connecting manufacturing plants to downstream markets, tracked by chokepoint dependency and transit time.';
    displayName: 'Logistics Corridor (Watari 渡り)';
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
      chokepoints: $ObjectMetadata.Link<Chokepoint, true>;
      plants: $ObjectMetadata.Link<ManufacturingPlant, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnnualVolumeTonnes'
       */
      annualVolumeTonnes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AverageTransitDays'
       */
      averageTransitDays: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChokepointDependencyRatio'
       */
      chokepointDependencyRatio: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CorridorName'
       */
      corridorName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationRegion'
       */
      destinationRegion: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OriginRegion'
       */
      originRegion: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.LogisticsCorridor';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const LogisticsCorridor = {
  type: 'object',
  apiName: 'LogisticsCorridor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LogisticsCorridor',
  },
} satisfies LogisticsCorridor & { internalDoNotUseMetadata: { rid: string } } as LogisticsCorridor;
