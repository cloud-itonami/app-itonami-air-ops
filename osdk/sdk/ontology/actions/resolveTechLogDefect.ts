import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resolveTechLogDefect {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    defectSeverity: {
      displayName: 'DefectSeverity';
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
    eventDescription: {
      displayName: 'EventDescription';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Marks a technical log defect as resolved after maintenance completion.
   */
  export interface Params {
    readonly aircraftRegistration: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectSeverity: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventDescription: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly loggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a technical log defect as resolved after maintenance completion.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveTechLogDefect.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveTechLogDefect.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a technical log defect as resolved after maintenance completion.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} aircraftRegistration
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} defectSeverity
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} eventDescription
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [loggedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resolveTechLogDefect extends ActionDefinition<resolveTechLogDefect.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveTechLogDefect';
    description: 'Marks a technical log defect as resolved after maintenance completion.';
    displayName: 'Resolve Tech Log Defect';
    modifiedEntities: {
      TechLogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: resolveTechLogDefect.ParamsDefinition;
    rid: 'ri.action.resolve-tech-log-defect';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-tech-log-defect';

    signatures: resolveTechLogDefect.Signatures;
  };
  apiName: 'resolveTechLogDefect';
  type: 'action';
  unsanitizedApiName: 'resolve-tech-log-defect';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveTechLogDefect: resolveTechLogDefect = {
  apiName: 'resolveTechLogDefect',
  type: 'action',
  unsanitizedApiName: 'resolve-tech-log-defect',
  osdkMetadata: $osdkMetadata,
};
