import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SupportTicket } from './SupportTicket.js';
import type { DiagnosticRun } from './DiagnosticRun.js';
import type { PracticeSite } from './PracticeSite.js';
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

export namespace DeviceAsset {
  export type PropertyKeys =
    | 'createdAt'
    | 'deviceId'
    | 'deviceType'
    | 'diagnosticScore'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hostname'
    | 'isRemoteAccessible'
    | 'lastDiagnosticAt'
    | 'osVersion'
    | 'runId'
    | 'siteId'
    | 'ticketId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly diagnosticRuns: $SingleLinkAccessor<DiagnosticRun>;
    readonly hostingSites: $SingleLinkAccessor<PracticeSite>;
    readonly relatedTickets: $SingleLinkAccessor<SupportTicket>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeviceId'
     */
    readonly deviceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DeviceType'
     */
    readonly deviceType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DiagnosticScore'
     */
    readonly diagnosticScore: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'Hostname'
     */
    readonly hostname: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsRemoteAccessible'
     */
    readonly isRemoteAccessible: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastDiagnosticAt'
     */
    readonly lastDiagnosticAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OsVersion'
     */
    readonly osVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteId'
     */
    readonly siteId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TicketId'
     */
    readonly ticketId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DeviceAsset, DeviceAsset.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeviceAsset.Props = keyof DeviceAsset.Props,
  > = $Osdk.Instance<DeviceAsset, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeviceAsset.Props = keyof DeviceAsset.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DeviceAsset extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DeviceAsset';
  primaryKeyApiName: 'deviceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DeviceAsset.ObjectSet;
    props: DeviceAsset.Props;
    linksType: DeviceAsset.Links;
    strictProps: DeviceAsset.StrictProps;
    requiredProps: 'deviceId';
    apiName: 'DeviceAsset';
    description: "A physical computing device (laptop, server, kiosk terminal) registered in the practice's asset ledger.";
    displayName: 'Device Asset';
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
      diagnosticRuns: $ObjectMetadata.Link<DiagnosticRun, false>;
      hostingSites: $ObjectMetadata.Link<PracticeSite, false>;
      relatedTickets: $ObjectMetadata.Link<SupportTicket, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'deviceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeviceId'
       */
      deviceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeviceType'
       */
      deviceType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DiagnosticScore'
       */
      diagnosticScore: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'Hostname'
       */
      hostname: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsRemoteAccessible'
       */
      isRemoteAccessible: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastDiagnosticAt'
       */
      lastDiagnosticAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OsVersion'
       */
      osVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteId'
       */
      siteId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TicketId'
       */
      ticketId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DeviceAsset';
    status: 'ACTIVE';
    titleProperty: 'deviceId';
    type: 'object';
    visibility: undefined;
  };
}

export const DeviceAsset = {
  type: 'object',
  apiName: 'DeviceAsset',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'deviceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DeviceAsset',
  },
} satisfies DeviceAsset & { internalDoNotUseMetadata: { rid: string } } as DeviceAsset;
