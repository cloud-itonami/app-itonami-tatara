import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ManufacturingPlant } from './ManufacturingPlant.js';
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

export namespace SupplyLineage {
  export type PropertyKeys =
    | 'annualSupplyVolume'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastVerified'
    | 'productCategory'
    | 'receiverNodeId'
    | 'substitutionReadiness'
    | 'supplierPlantId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly supplierPlant: $SingleLinkAccessor<ManufacturingPlant>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnnualSupplyVolume'
     */
    readonly annualSupplyVolume: $PropType['integer'] | undefined;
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
     *   display name: 'LastVerified'
     */
    readonly lastVerified: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductCategory'
     */
    readonly productCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReceiverNodeId'
     */
    readonly receiverNodeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubstitutionReadiness'
     */
    readonly substitutionReadiness: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SupplierPlantId'
     */
    readonly supplierPlantId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SupplyLineage, SupplyLineage.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SupplyLineage.Props = keyof SupplyLineage.Props,
  > = $Osdk.Instance<SupplyLineage, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SupplyLineage.Props = keyof SupplyLineage.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SupplyLineage extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SupplyLineage';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SupplyLineage.ObjectSet;
    props: SupplyLineage.Props;
    linksType: SupplyLineage.Links;
    strictProps: SupplyLineage.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SupplyLineage';
    description: 'A directed supply relationship between a manufacturing plant and a downstream consumer or assembler, encoding who supplies whom.';
    displayName: 'Supply Lineage (Kabuto 兜)';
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
      supplierPlant: $ObjectMetadata.Link<ManufacturingPlant, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnnualSupplyVolume'
       */
      annualSupplyVolume: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'LastVerified'
       */
      lastVerified: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductCategory'
       */
      productCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceiverNodeId'
       */
      receiverNodeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubstitutionReadiness'
       */
      substitutionReadiness: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupplierPlantId'
       */
      supplierPlantId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SupplyLineage';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SupplyLineage = {
  type: 'object',
  apiName: 'SupplyLineage',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SupplyLineage',
  },
} satisfies SupplyLineage & { internalDoNotUseMetadata: { rid: string } } as SupplyLineage;
