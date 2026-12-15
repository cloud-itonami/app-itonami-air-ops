import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmFuelDelivery {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aerodromeIcao: {
      displayName: 'AerodromeIcao';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    aircraftRegistration: {
      displayName: 'AircraftRegistration';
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
    isDelivered: {
      displayName: 'IsDelivered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderedAt: {
      displayName: 'OrderedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    orderQuantityLitres: {
      displayName: 'OrderQuantityLitres';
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
   * Confirms that ordered fuel has been delivered to the aircraft.
   */
  export interface Params {
    readonly aerodromeIcao: ActionParam.PrimitiveType<'string'>;

    readonly aircraftRegistration: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDelivered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly orderQuantityLitres: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Confirms that ordered fuel has been delivered to the aircraft.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmFuelDelivery.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmFuelDelivery.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Confirms that ordered fuel has been delivered to the aircraft.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} aerodromeIcao
 * @param {ActionParam.PrimitiveType<"string">} aircraftRegistration
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDelivered]
 * @param {ActionParam.PrimitiveType<"timestamp">} [orderedAt]
 * @param {ActionParam.PrimitiveType<"double">} orderQuantityLitres
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmFuelDelivery extends ActionDefinition<confirmFuelDelivery.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmFuelDelivery';
    description: 'Confirms that ordered fuel has been delivered to the aircraft.';
    displayName: 'Confirm Fuel Delivery';
    modifiedEntities: {
      FuelOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmFuelDelivery.ParamsDefinition;
    rid: 'ri.action.confirm-fuel-delivery';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-fuel-delivery';

    signatures: confirmFuelDelivery.Signatures;
  };
  apiName: 'confirmFuelDelivery';
  type: 'action';
  unsanitizedApiName: 'confirm-fuel-delivery';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmFuelDelivery: confirmFuelDelivery = {
  apiName: 'confirmFuelDelivery',
  type: 'action',
  unsanitizedApiName: 'confirm-fuel-delivery',
  osdkMetadata: $osdkMetadata,
};
