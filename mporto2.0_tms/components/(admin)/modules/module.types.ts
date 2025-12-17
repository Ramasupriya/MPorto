export type ModuleStatus = 'Active' | 'Inactive' | 'Deprecated';
export type FeatureType = 'core' | 'addon';

export interface Module {
  id: string;
  name: string;
  code: string; // uppercase, immutable
  description: string;
  displayOrder: number; // for sorting modules
  isPublic: boolean; // public status
  status: ModuleStatus;
  globalModule: boolean; // Always enabled for all tenants
  tenantConfigurable: boolean; // Allows tenant-level settings
  permissions: string[]; // ['View', 'Create', 'Edit', 'Delete', 'Approve', 'Export']
  menuDisplayName: string;
  iconSelector: string; // icon name or identifier
  routePath: string; // e.g., /tenants
  planAssignment: string[]; // array of plan IDs/names
  createdAt: Date;
  updatedAt: Date;
  features?: Feature[]; // nested features
  isExpanded?: boolean; // UI state for collapsing
}

export interface Feature {
  id: string;
  moduleId: string; // parent module reference
  name: string;
  description: string;
  displayOrder: number; // for sorting within module
  isCoreDefault: boolean; // core or add-on
  status: ModuleStatus;
  createdAt: Date;
  updatedAt: Date;
  subFeatures?: SubFeature[]; // nested sub-features
  isExpanded?: boolean; // UI state for collapsing
}

export interface SubFeature {
  id: string;
  featureId: string; // parent feature reference
  name: string;
  description: string;
  displayOrder: number; // for sorting within feature
  isCoreDefault?: boolean; // can override feature level, or inherit
  status: ModuleStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateModuleFormData {
  name: string;
  code: string;
  description: string;
  status: ModuleStatus;
  globalModule: boolean;
  tenantConfigurable: boolean;
  permissions: string[];
  menuDisplayName: string;
  iconSelector: string;
  routePath: string;
  planAssignment: string[];
}

export interface ModuleFilters {
  search: string;
  status: ModuleStatus | 'All';
}

export interface ModuleTableProps {
  modules: Module[];
  onView: (module: Module) => void;
  onEdit: (module: Module) => void;
  onToggleStatus: (module: Module) => void;
  onDelete: (module: Module) => void;
}

export interface ModuleFiltersProps {
  filters: ModuleFilters;
  onFiltersChange: (filters: ModuleFilters) => void;
}
