export type TenantStatus = 'Active' | 'Suspended' | 'Terminated';
export type TenantPlan = 'Basic' | 'Professional' | 'Enterprise';

export interface Tenant {
  id: string;
  name: string;
  key: string;
  primaryDomain: string;
  plan: TenantPlan;
  status: TenantStatus;
  timezone: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTenantFormData {
  name: string;
  key: string;
  primaryDomain: string;
  timezone: string;
  plan: TenantPlan;
}

export interface TenantFilters {
  search: string;
  status: TenantStatus | 'All';
  plan: TenantPlan | 'All';
}

export interface TenantTableProps {
  tenants: Tenant[];
  onView: (tenant: Tenant) => void;
  onEdit: (tenant: Tenant) => void;
  onSuspend: (tenant: Tenant) => void;
  onDelete: (tenant: Tenant) => void;
}

export interface TenantFiltersProps {
  filters: TenantFilters;
  onFiltersChange: (filters: TenantFilters) => void;
}

export interface CreateTenantCardProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateTenantFormData) => void;
}
