export type PlanStatus = 'Active' | 'Inactive' | 'Draft';
export type PricingTier = 'Basic' | 'Business' | 'Enterprise' | 'Custom';
export type BillingCycle = 'monthly' | 'yearly';
export type PlanType = 'basic' | 'professional' | 'enterprise';

export interface Plan {
  id: string;
  name: string;
  description: string;
  status: PlanStatus;
  includedModules: number;
  pricingTier: PricingTier;
  createdAt: Date;
  updatedAt: Date;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  type: PlanType;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  ctaText: string;
  ctaAction: 'get-started' | 'upgrade' | 'contact-sales';
  popular?: boolean;
  description?: string;
}

export interface CreatePlanFormData {
  name: string;
  description: string;
  pricingTier: PricingTier;
  includedModules: string[]; // Array of module IDs
}

export interface PlanFilters {
  search: string;
  status: PlanStatus | 'All';
  pricingTier: PricingTier | 'All';
}

export interface PlanTableProps {
  plans: Plan[];
  onView: (plan: Plan) => void;
  onEdit: (plan: Plan) => void;
  onToggleStatus: (plan: Plan) => void;
  onDelete: (plan: Plan) => void;
}

export interface PlanFiltersProps {
  filters: PlanFilters;
  onFiltersChange: (filters: PlanFilters) => void;
}
