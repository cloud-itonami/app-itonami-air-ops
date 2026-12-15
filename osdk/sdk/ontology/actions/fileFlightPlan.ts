import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileFlightPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arrivalAerodrome: {
      displayName: 'ArrivalAerodrome';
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
    departureAerodrome: {
      displayName: 'DepartureAerodrome';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    filedAt: {
      displayName: 'FiledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    icaoFlightNumber: {
      displayName: 'IcaoFlightNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFiled: {
      displayName: 'IsFiled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    plannedFuelKg: {
      displayName: 'PlannedFuelKg';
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
   * Files a new ICAO flight plan and marks it as filed for dispatch processing.
   */
  export interface Params {
    readonly arrivalAerodrome: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departureAerodrome: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly icaoFlightNumber: ActionParam.PrimitiveType<'string'>;

    readonly isFiled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly plannedFuelKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Files a new ICAO flight plan and marks it as filed for dispatch processing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileFlightPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileFlightPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Files a new ICAO flight plan and marks it as filed for dispatch processing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} arrivalAerodrome
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} departureAerodrome
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [filedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} icaoFlightNumber
 * @param {ActionParam.PrimitiveType<"boolean">} [isFiled]
 * @param {ActionParam.PrimitiveType<"double">} [plannedFuelKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileFlightPlan extends ActionDefinition<fileFlightPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileFlightPlan';
    description: 'Files a new ICAO flight plan and marks it as filed for dispatch processing.';
    displayName: 'File Flight Plan';
    modifiedEntities: {
      FlightPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: fileFlightPlan.ParamsDefinition;
    rid: 'ri.action.file-flight-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-flight-plan';

    signatures: fileFlightPlan.Signatures;
  };
  apiName: 'fileFlightPlan';
  type: 'action';
  unsanitizedApiName: 'file-flight-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileFlightPlan: fileFlightPlan = {
  apiName: 'fileFlightPlan',
  type: 'action',
  unsanitizedApiName: 'file-flight-plan',
  osdkMetadata: $osdkMetadata,
};
