import { Role, Permission, RolePermission, PermissionGroup } from "./role.types";

// All available permissions in the system
export const mockPermissions: Permission[] = [
  // Tenants
  { id: "perm-tenants-view", resource: "Tenants", action: "view" },
  { id: "perm-tenants-create", resource: "Tenants", action: "create" },
  { id: "perm-tenants-update", resource: "Tenants", action: "update" },
  { id: "perm-tenants-delete", resource: "Tenants", action: "delete" },

  // Modules
  { id: "perm-modules-view", resource: "Modules", action: "view" },
  { id: "perm-modules-create", resource: "Modules", action: "create" },
  { id: "perm-modules-update", resource: "Modules", action: "update" },
  { id: "perm-modules-delete", resource: "Modules", action: "delete" },

  // Plans
  { id: "perm-plans-view", resource: "Plans", action: "view" },
  { id: "perm-plans-create", resource: "Plans", action: "create" },
  { id: "perm-plans-update", resource: "Plans", action: "update" },
  { id: "perm-plans-delete", resource: "Plans", action: "delete" },

  // Admin Users
  { id: "perm-admin-users-view", resource: "Admin Users", action: "view" },
  { id: "perm-admin-users-create", resource: "Admin Users", action: "create" },
  { id: "perm-admin-users-update", resource: "Admin Users", action: "update" },
  { id: "perm-admin-users-delete", resource: "Admin Users", action: "delete" },

  // Roles
  { id: "perm-roles-view", resource: "Roles", action: "view" },
  { id: "perm-roles-create", resource: "Roles", action: "create" },
  { id: "perm-roles-update", resource: "Roles", action: "update" },
  { id: "perm-roles-delete", resource: "Roles", action: "delete" },

  // Audit Logs
  { id: "perm-audit-logs-view", resource: "Audit Logs", action: "view" },
  { id: "perm-audit-logs-export", resource: "Audit Logs", action: "export" },

  // Jobs
  { id: "perm-jobs-view", resource: "Jobs", action: "view" },
  { id: "perm-jobs-create", resource: "Jobs", action: "create" },
  { id: "perm-jobs-update", resource: "Jobs", action: "update" },
  { id: "perm-jobs-delete", resource: "Jobs", action: "delete" },

  // Domains
  { id: "perm-domains-view", resource: "Domains", action: "view" },
  { id: "perm-domains-create", resource: "Domains", action: "create" },
  { id: "perm-domains-update", resource: "Domains", action: "update" },
  { id: "perm-domains-delete", resource: "Domains", action: "delete" },

  // System Settings
  { id: "perm-system-settings-view", resource: "System Settings", action: "view" },
  { id: "perm-system-settings-update", resource: "System Settings", action: "update" },

  // Billing
  { id: "perm-billing-view", resource: "Billing", action: "view" },
  { id: "perm-billing-create", resource: "Billing", action: "create" },
  { id: "perm-billing-update", resource: "Billing", action: "update" },
  { id: "perm-billing-delete", resource: "Billing", action: "delete" },

  // Security
  { id: "perm-security-view", resource: "Security", action: "view" },
  { id: "perm-security-create", resource: "Security", action: "create" },
  { id: "perm-security-update", resource: "Security", action: "update" },
  { id: "perm-security-delete", resource: "Security", action: "delete" },

  // Compliance
  { id: "perm-compliance-view", resource: "Compliance", action: "view" },
  { id: "perm-compliance-create", resource: "Compliance", action: "create" },
  { id: "perm-compliance-update", resource: "Compliance", action: "update" },
];

// Role-Permission mappings
export const mockRolePermissions: RolePermission[] = [
  // SuperAdmin - All permissions
  ...mockPermissions.map(p => ({ role_id: "role-001", permission_id: p.id })),

  // Admin - Most permissions except system settings and some deletes
  { role_id: "role-002", permission_id: "perm-tenants-view" },
  { role_id: "role-002", permission_id: "perm-tenants-create" },
  { role_id: "role-002", permission_id: "perm-tenants-update" },
  { role_id: "role-002", permission_id: "perm-modules-view" },
  { role_id: "role-002", permission_id: "perm-modules-create" },
  { role_id: "role-002", permission_id: "perm-modules-update" },
  { role_id: "role-002", permission_id: "perm-plans-view" },
  { role_id: "role-002", permission_id: "perm-plans-create" },
  { role_id: "role-002", permission_id: "perm-plans-update" },
  { role_id: "role-002", permission_id: "perm-admin-users-view" },
  { role_id: "role-002", permission_id: "perm-audit-logs-view" },

  // Manager - Limited permissions
  { role_id: "role-003", permission_id: "perm-tenants-view" },
  { role_id: "role-003", permission_id: "perm-tenants-update" },
  { role_id: "role-003", permission_id: "perm-modules-view" },
  { role_id: "role-003", permission_id: "perm-plans-view" },
  { role_id: "role-003", permission_id: "perm-audit-logs-view" },

  // Viewer - Read-only permissions
  { role_id: "role-004", permission_id: "perm-tenants-view" },
  { role_id: "role-004", permission_id: "perm-modules-view" },
  { role_id: "role-004", permission_id: "perm-plans-view" },
  { role_id: "role-004", permission_id: "perm-audit-logs-view" },

  // Billing Admin - Billing focused permissions
  { role_id: "role-005", permission_id: "perm-tenants-view" },
  { role_id: "role-005", permission_id: "perm-tenants-update" },
  { role_id: "role-005", permission_id: "perm-plans-view" },
  { role_id: "role-005", permission_id: "perm-plans-create" },
  { role_id: "role-005", permission_id: "perm-plans-update" },
  { role_id: "role-005", permission_id: "perm-billing-view" },
  { role_id: "role-005", permission_id: "perm-billing-create" },
  { role_id: "role-005", permission_id: "perm-billing-update" },
  { role_id: "role-005", permission_id: "perm-billing-delete" },
  { role_id: "role-005", permission_id: "perm-audit-logs-view" },

  // Security Officer - Security focused permissions
  { role_id: "role-006", permission_id: "perm-admin-users-view" },
  { role_id: "role-006", permission_id: "perm-admin-users-update" },
  { role_id: "role-006", permission_id: "perm-audit-logs-view" },
  { role_id: "role-006", permission_id: "perm-security-view" },
  { role_id: "role-006", permission_id: "perm-security-create" },
  { role_id: "role-006", permission_id: "perm-security-update" },
  { role_id: "role-006", permission_id: "perm-security-delete" },
  { role_id: "role-006", permission_id: "perm-compliance-view" },
  { role_id: "role-006", permission_id: "perm-compliance-create" },
  { role_id: "role-006", permission_id: "perm-compliance-update" },
];

// Updated roles with new structure
export const mockRoles: Role[] = [
  {
    id: "role-001",
    role_name: "SuperAdmin",
    description: "Full system access with all permissions",
    is_system_role: true,
    assigned_users_count: 2,
    created_at: new Date("2024-01-01T00:00:00Z"),
    updated_at: new Date("2024-01-01T00:00:00Z"),
  },
  {
    id: "role-002",
    role_name: "Admin",
    description: "Administrative access to most system functions",
    assigned_users_count: 3,
    created_at: new Date("2024-01-01T00:00:00Z"),
    updated_at: new Date("2024-06-15T10:30:00Z"),
  },
  {
    id: "role-003",
    role_name: "Manager",
    description: "Management access to operational functions",
    assigned_users_count: 5,
    created_at: new Date("2024-02-01T00:00:00Z"),
    updated_at: new Date("2024-08-20T14:15:00Z"),
  },
  {
    id: "role-004",
    role_name: "Viewer",
    description: "Read-only access to system information",
    assigned_users_count: 8,
    created_at: new Date("2024-02-01T00:00:00Z"),
    updated_at: new Date("2024-09-10T09:45:00Z"),
  },
  {
    id: "role-005",
    role_name: "Billing Admin",
    description: "Specialized access for billing and financial operations",
    assigned_users_count: 2,
    created_at: new Date("2024-03-15T11:20:00Z"),
    updated_at: new Date("2024-10-05T16:30:00Z"),
  },
  {
    id: "role-006",
    role_name: "Security Officer",
    description: "Security-focused access for compliance and monitoring",
    assigned_users_count: 1,
    created_at: new Date("2024-04-01T08:00:00Z"),
    updated_at: new Date("2024-11-12T13:45:00Z"),
  },
];

// Helper function to get permissions for a role
export const getRolePermissions = (roleId: string): Permission[] => {
  const rolePermissionIds = mockRolePermissions
    .filter(rp => rp.role_id === roleId)
    .map(rp => rp.permission_id);

  return mockPermissions.filter(p => rolePermissionIds.includes(p.id));
};

// Helper function to get permission groups for UI
export const getPermissionGroups = (): PermissionGroup[] => {
  const resourceGroups = mockPermissions.reduce((groups, permission) => {
    if (!groups[permission.resource]) {
      groups[permission.resource] = [];
    }
    groups[permission.resource].push(permission);
    return groups;
  }, {} as Record<string, Permission[]>);

  return Object.entries(resourceGroups).map(([resource, permissions]) => ({
    resource,
    permissions,
    icon: getResourceIcon(resource),
  }));
};

// Helper function to get icon for resource
const getResourceIcon = (resource: string): string => {
  const iconMap: Record<string, string> = {
    "Tenants": "Building",
    "Modules": "Package",
    "Plans": "CreditCard",
    "Admin Users": "Users",
    "Roles": "Shield",
    "Audit Logs": "FileText",
    "Jobs": "Zap",
    "Domains": "Globe",
    "System Settings": "Settings",
    "Billing": "DollarSign",
    "Security": "Lock",
    "Compliance": "CheckCircle",
  };
  return iconMap[resource] || "Circle";
};
