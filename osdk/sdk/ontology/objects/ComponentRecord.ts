import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WorkOrder } from './WorkOrder.js';
import type { AirworthinessCheck } from './AirworthinessCheck.js';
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

export namespace ComponentRecord {
  export type PropertyKeys =
    | 'componentType'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isServiceable'
    | 'lifecycleCycles'
    | 'lifecycleHours'
    | 'partNumber'
    | 'serialNumber'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly airworthinessChecks: AirworthinessCheck.ObjectSet;
    readonly workOrders: $SingleLinkAccessor<WorkOrder>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComponentType'
     */
    readonly componentType: $PropType['string'] | undefined;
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
     *   display name: 'IsServiceable'
     */
    readonly isServiceable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LifecycleCycles'
     */
    readonly lifecycleCycles: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LifecycleHours'
     */
    readonly lifecycleHours: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PartNumber'
     */
    readonly partNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SerialNumber'
     */
    readonly serialNumber: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ComponentRecord, ComponentRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComponentRecord.Props = keyof ComponentRecord.Props,
  > = $Osdk.Instance<ComponentRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComponentRecord.Props = keyof ComponentRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ComponentRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ComponentRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ComponentRecord.ObjectSet;
    props: ComponentRecord.Props;
    linksType: ComponentRecord.Links;
    strictProps: ComponentRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ComponentRecord';
    description: 'A tracked aircraft component with lifecycle data, used for traceability and spare-parts management within the MRO domain.';
    displayName: 'Component Record';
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
      airworthinessChecks: $ObjectMetadata.Link<AirworthinessCheck, true>;
      workOrders: $ObjectMetadata.Link<WorkOrder, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComponentType'
       */
      componentType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsServiceable'
       */
      isServiceable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LifecycleCycles'
       */
      lifecycleCycles: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LifecycleHours'
       */
      lifecycleHours: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PartNumber'
       */
      partNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SerialNumber'
       */
      serialNumber: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ComponentRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ComponentRecord = {
  type: 'object',
  apiName: 'ComponentRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ComponentRecord',
  },
} satisfies ComponentRecord & { internalDoNotUseMetadata: { rid: string } } as ComponentRecord;
