import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openSupportTicket {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    description: {
      displayName: 'Description';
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
    estimatedHours: {
      displayName: 'EstimatedHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    priority: {
      displayName: 'Priority';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resolvedAt: {
      displayName: 'ResolvedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ticketId: {
      displayName: 'TicketId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Creates a new support ticket from kiosk robot intake or manual entry, assigning initial status and priority.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly description: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly priority?: ActionParam.PrimitiveType<'string'> | null;

    readonly resolvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly ticketId: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new support ticket from kiosk robot intake or manual entry, assigning initial status and priority.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openSupportTicket.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openSupportTicket.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new support ticket from kiosk robot intake or manual entry, assigning initial status and priority.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} description
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [estimatedHours]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [priority]
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolvedAt]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} ticketId
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openSupportTicket extends ActionDefinition<openSupportTicket.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openSupportTicket';
    description: 'Creates a new support ticket from kiosk robot intake or manual entry, assigning initial status and priority.';
    displayName: 'Open Support Ticket';
    modifiedEntities: {
      SupportTicket: {
        created: true;
        modified: false;
      };
    };
    parameters: openSupportTicket.ParamsDefinition;
    rid: 'ri.action.open-support-ticket';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-support-ticket';

    signatures: openSupportTicket.Signatures;
  };
  apiName: 'openSupportTicket';
  type: 'action';
  unsanitizedApiName: 'open-support-ticket';
  osdkMetadata: typeof $osdkMetadata;
}

export const openSupportTicket: openSupportTicket = {
  apiName: 'openSupportTicket',
  type: 'action',
  unsanitizedApiName: 'open-support-ticket',
  osdkMetadata: $osdkMetadata,
};
