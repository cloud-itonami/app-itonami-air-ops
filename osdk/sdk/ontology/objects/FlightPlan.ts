import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DispatchBrief } from './DispatchBrief.js';
import type { TechLogEntry } from './TechLogEntry.js';
import type { FuelOrder } from './FuelOrder.js';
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

export namespace FlightPlan {
  export type PropertyKeys =
    | 'arrivalAerodrome'
    | 'createdAt'
    | 'departureAerodrome'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'filedAt'
    | 'governanceStatus'
    | 'icaoFlightNumber'
    | 'isFiled'
    | 'plannedFuelKg'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly dispatchBriefs: DispatchBrief.ObjectSet;
    readonly fuelOrders: FuelOrder.ObjectSet;
    readonly techLogEntries: TechLogEntry.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArrivalAerodrome'
     */
    readonly arrivalAerodrome: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DepartureAerodrome'
     */
    readonly departureAerodrome: $PropType['string'] | undefined;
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
     *   display name: 'FiledAt'
     */
    readonly filedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IcaoFlightNumber'
     */
    readonly icaoFlightNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFiled'
     */
    readonly isFiled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlannedFuelKg'
     */
    readonly plannedFuelKg: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FlightPlan, FlightPlan.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlightPlan.Props = keyof FlightPlan.Props,
  > = $Osdk.Instance<FlightPlan, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FlightPlan.Props = keyof FlightPlan.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FlightPlan extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FlightPlan';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FlightPlan.ObjectSet;
    props: FlightPlan.Props;
    linksType: FlightPlan.Links;
    strictProps: FlightPlan.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FlightPlan';
    description: 'A filed ICAO flight plan for a specific flight leg, containing routing, fuel, and performance data.';
    displayName: 'Flight Plan';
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
      dispatchBriefs: $ObjectMetadata.Link<DispatchBrief, true>;
      fuelOrders: $ObjectMetadata.Link<FuelOrder, true>;
      techLogEntries: $ObjectMetadata.Link<TechLogEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArrivalAerodrome'
       */
      arrivalAerodrome: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DepartureAerodrome'
       */
      departureAerodrome: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FiledAt'
       */
      filedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IcaoFlightNumber'
       */
      icaoFlightNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFiled'
       */
      isFiled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlannedFuelKg'
       */
      plannedFuelKg: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.FlightPlan';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FlightPlan = {
  type: 'object',
  apiName: 'FlightPlan',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FlightPlan',
  },
} satisfies FlightPlan & { internalDoNotUseMetadata: { rid: string } } as FlightPlan;
