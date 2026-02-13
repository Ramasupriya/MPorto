export type AuditAction =
  | 'user_login'
  | 'user_logout'
  | 'tenant_created'
  | 'tenant_updated'
  | 'tenant_deleted'
  | 'tenant_suspended'
  | 'module_created'
  | 'module_updated'
  | 'module_deleted'
  | 'plan_created'
  | 'plan_updated'
  | 'plan_deleted'
  | 'admin_user_created'
  | 'admin_user_updated'
  | 'admin_user_deleted'
  | 'admin_user_suspended'
  | 'role_created'
  | 'role_updated'
  | 'role_deleted'
  | 'permission_changed'
  | 'system_config_updated';

export type AuditEntityType =
  | 'user'
  | 'tenant'
  | 'module'
  | 'plan'
  | 'admin_user'
  | 'role'
  | 'system';

export interface AuditLogChange {
  field: string;
  oldValue: any;
  newValue: any;
}

export interface AuditLog {
  id: string;
  timestamp: Date;
  adminUser: {
    id: string;
    email: string;
    displayName: string;
  };
  tenant?: {
    id: string;
    name: string;
  };
  action: AuditAction;
  entityType: AuditEntityType;
  entityId: string;
  entityName?: string;
  changes: AuditLogChange[];
  ipAddress?: string;
  userAgent?: string;
  metadata?: Record<string, any>;
}

export interface AuditLogFilters {
  search: string;
  tenantId?: string;
  adminUserId?: string;
  action?: AuditAction;
  entityType?: AuditEntityType;
  dateFrom?: Date;
  dateTo?: Date;
}

export interface AuditLogTableProps {
  logs: AuditLog[];
  onViewDetails: (log: AuditLog) => void;
}

export interface AuditLogFiltersProps {
  filters: AuditLogFilters;
  onFiltersChange: (filters: AuditLogFilters) => void;
}


