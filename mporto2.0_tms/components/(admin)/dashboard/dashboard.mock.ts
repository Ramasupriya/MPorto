import { DashboardData, DashboardStats, TenantByPlan, RecentTenant, RecentActivity } from './dashboard.types';

// Mock dashboard data
export const mockDashboardStats: DashboardStats = {
  totalTenants: 47,
  activeTenants: 42,
  suspendedTenants: 3,
  terminatedTenants: 2,
  totalModules: 12,
  activeModules: 10,
  totalPlans: 4,
  activePlans: 4,
};

export const mockTenantsByPlan: TenantByPlan[] = [
  { plan: 'Enterprise', count: 15, percentage: 32 },
  { plan: 'Professional', count: 22, percentage: 47 },
  { plan: 'Basic', count: 8, percentage: 17 },

];

export const mockRecentTenants: RecentTenant[] = [
  {
    id: '1',
    name: 'Acme Corp',
    status: 'active',
    createdAt: new Date('2025-12-15T10:30:00Z'),
    plan: 'Enterprise',
  },
  {
    id: '2',
    name: 'TechStart Inc',
    status: 'active',
    createdAt: new Date('2025-12-14T14:20:00Z'),
    plan: 'Professional',
  },
  {
    id: '3',
    name: 'Global Solutions',
    status: 'pending',
    createdAt: new Date('2025-12-13T09:15:00Z'),
    plan: 'Professional',
  },
  {
    id: '4',
    name: 'InnovateLabs',
    status: 'active',
    createdAt: new Date('2025-12-12T16:45:00Z'),
    plan: 'Basic',
  },
];

export const mockRecentActivity: RecentActivity[] = [
  {
    id: '1',
    type: 'tenant_created',
    description: 'New tenant "Acme Corp" was created',
    timestamp: new Date('2025-12-15T10:30:00Z'),
    user: 'admin@example.com',
    tenant: 'Acme Corp',
  },
  {
    id: '2',
    type: 'module_assigned',
    description: 'Analytics module assigned to TechStart Inc',
    timestamp: new Date('2025-12-15T09:15:00Z'),
    user: 'admin@example.com',
    tenant: 'TechStart Inc',
  },
  {
    id: '3',
    type: 'tenant_updated',
    description: 'Global Solutions status changed to Active',
    timestamp: new Date('2025-12-14T11:20:00Z'),
    user: 'admin@example.com',
    tenant: 'Global Solutions',
  },
  {
    id: '4',
    type: 'user_action',
    description: 'New admin user "john.doe@example.com" created',
    timestamp: new Date('2025-12-14T08:45:00Z'),
    user: 'admin@example.com',
  },
  {
    id: '5',
    type: 'module_assigned',
    description: 'CRM module assigned to InnovateLabs',
    timestamp: new Date('2025-12-13T15:30:00Z'),
    user: 'admin@example.com',
    tenant: 'InnovateLabs',
  },
];

// Mock time-series data for tenant growth chart
export const mockTenantGrowthData = [
  { month: 'Jul', tenants: 35, growth: 5.2 },
  { month: 'Aug', tenants: 38, growth: 8.6 },
  { month: 'Sep', tenants: 41, growth: 7.9 },
  { month: 'Oct', tenants: 39, growth: -4.9 },
  { month: 'Nov', tenants: 44, growth: 12.8 },
  { month: 'Dec', tenants: 47, growth: 6.8 },
];

export const mockDashboardData: DashboardData = {
  stats: mockDashboardStats,
  tenantsByPlan: mockTenantsByPlan,
  recentTenants: mockRecentTenants,
  recentActivity: mockRecentActivity,
  tenantGrowthData: mockTenantGrowthData,
};
