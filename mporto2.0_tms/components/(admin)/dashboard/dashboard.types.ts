// Dashboard types and interfaces

export interface DashboardStats {
  totalTenants: number;
  activeTenants: number;
  suspendedTenants: number;
  terminatedTenants: number;
  totalModules: number;
  activeModules: number;
  totalPlans: number;
  activePlans: number;
}

export interface TenantByPlan {
  plan: string;
  count: number;
  percentage: number;
}

export interface RecentTenant {
  id: string;
  name: string;
  status: 'active' | 'suspended' | 'terminated' | 'pending';
  createdAt: Date;
  plan: string;
}

export interface RecentActivity {
  id: string;
  type: 'tenant_created' | 'tenant_updated' | 'module_assigned' | 'user_action';
  description: string;
  timestamp: Date;
  user?: string;
  tenant?: string;
}

export interface TenantGrowthData {
  month: string;
  tenants: number;
  growth: number;
}

export interface DashboardData {
  stats: DashboardStats;
  tenantsByPlan: TenantByPlan[];
  recentTenants: RecentTenant[];
  recentActivity: RecentActivity[];
  tenantGrowthData: TenantGrowthData[];
}
