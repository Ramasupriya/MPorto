export type AdminUserStatus = 'Active' | 'Locked';
export type AdminUserRole = 'Miracle Admin';
export type AccessMethod = 'invite' | 'temporary_password';

export interface AdminUser {
  id: string;
  email: string;
  displayName: string;
  status: AdminUserStatus;
  role: AdminUserRole; // Single role as per requirements
  tenant?: string; // Tenant name, undefined means "Global"
  phone?: string; // Optional phone number
  notes?: string; // Optional admin notes
  lastLogin: Date | null;
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string; // Admin user who created this account
  passwordStatus?: 'pending' | 'active'; // Internal status
  isCurrentUser?: boolean; // For UI restrictions
}

export interface CreateAdminUserFormData {
  displayName: string;
  email: string;
  role: AdminUserRole;
  tenant?: string; // Only required for non-Super Admin roles
  status: AdminUserStatus;
  accessMethod: AccessMethod;
  phone?: string;
  notes?: string;
}

export interface TenantOption {
  id: string;
  name: string;
  key: string;
  status: string;
}

export interface AdminUserFilters {
  search: string;
  status: AdminUserStatus | 'All';
  role: AdminUserRole | 'All';
}

export interface AdminUserTableProps {
  users: AdminUser[];
  currentUserId: string;
  onView: (user: AdminUser) => void;
  onEdit: (user: AdminUser) => void;
  onToggleStatus: (user: AdminUser) => void;
  onDelete: (user: AdminUser) => void;
  onManageRoles: (user: AdminUser) => void;
}

export interface AdminUserFiltersProps {
  filters: AdminUserFilters;
  onFiltersChange: (filters: AdminUserFilters) => void;
}
