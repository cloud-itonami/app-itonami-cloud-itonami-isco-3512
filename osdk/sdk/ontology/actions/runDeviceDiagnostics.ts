import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runDeviceDiagnostics {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checksFailed: {
      displayName: 'ChecksFailed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    checksPerformed: {
      displayName: 'ChecksPerformed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    overallResult: {
      displayName: 'OverallResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotOperatorId: {
      displayName: 'RobotOperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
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
   * Initiates a full diagnostic routine on a device asset via the kiosk robot, recording results and updating the device health score.
   */
  export interface Params {
    readonly checksFailed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly checksPerformed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly overallResult: ActionParam.PrimitiveType<'string'>;

    readonly robotOperatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a full diagnostic routine on a device asset via the kiosk robot, recording results and updating the device health score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runDeviceDiagnostics.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runDeviceDiagnostics.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a full diagnostic routine on a device asset via the kiosk robot, recording results and updating the device health score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [checksFailed]
 * @param {ActionParam.PrimitiveType<"integer">} [checksPerformed]
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} overallResult
 * @param {ActionParam.PrimitiveType<"string">} [robotOperatorId]
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runDeviceDiagnostics extends ActionDefinition<runDeviceDiagnostics.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runDeviceDiagnostics';
    description: 'Initiates a full diagnostic routine on a device asset via the kiosk robot, recording results and updating the device health score.';
    displayName: 'Run Device Diagnostics';
    modifiedEntities: {
      DiagnosticRun: {
        created: true;
        modified: false;
      };
    };
    parameters: runDeviceDiagnostics.ParamsDefinition;
    rid: 'ri.action.run-device-diagnostics';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-device-diagnostics';

    signatures: runDeviceDiagnostics.Signatures;
  };
  apiName: 'runDeviceDiagnostics';
  type: 'action';
  unsanitizedApiName: 'run-device-diagnostics';
  osdkMetadata: typeof $osdkMetadata;
}

export const runDeviceDiagnostics: runDeviceDiagnostics = {
  apiName: 'runDeviceDiagnostics',
  type: 'action',
  unsanitizedApiName: 'run-device-diagnostics',
  osdkMetadata: $osdkMetadata,
};
