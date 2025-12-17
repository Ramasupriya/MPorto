export type PermissionAction = 'view' | 'create' | 'update' | 'delete' | 'approve' | 'export';

// Core RBAC entities
export interface Permission {
  id: string;
  resource: string;
  action: PermissionAction;
}

export interface Role {
  id: string;
  role_name: string;
  description: string;
  created_at: Date;
  updated_at: Date;
  is_system_role?: boolean;
  assigned_users_count?: number;
}

export interface RolePermission {
  role_id: string;
  permission_id: string;
}

// UI helper types
export interface PermissionGroup {
  resource: string;
  permissions: Permission[];
  icon?: string;
}

export interface CreateRoleFormData {
  role_name: string;
  description: string;
  permission_ids: string[];
}

export interface EditRoleFormData extends CreateRoleFormData {
  id: string;
}

export interface RoleFilters {
  search: string;
}

export interface RoleTableProps {
  roles: Role[];
  onView: (role: Role) => void;
  onEdit: (role: Role) => void;
  onDelete: (role: Role) => void;
  onManagePermissions: (role: Role) => void;
}

export interface RoleFiltersProps {
  filters: RoleFilters;
  onFiltersChange: (filters: RoleFilters) => void;
}
