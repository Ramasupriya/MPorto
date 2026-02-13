"use client";

import { useState, useMemo } from "react";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TenantFilters } from "./TenantFilters";
import { TenantTable } from "./TenantTable";
import { CreateTenantCard } from "./CreateTenantCard";
import { mockTenants } from "./tenant.mock";
import { Tenant, TenantFilters as TenantFiltersType, CreateTenantFormData } from "./tenant.types";
import { useRouter } from "next/navigation";

export function TenantsPage() {
  const [filters, setFilters] = useState<TenantFiltersType>({
    search: "",
    status: "All",
    plan: "All",
  });

  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const router = useRouter();

  // Filter tenants based on search and filters
  const filteredTenants = useMemo(() => {
    return mockTenants.filter((tenant) => {
      const matchesSearch = filters.search === "" || 
        tenant.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        tenant.key.toLowerCase().includes(filters.search.toLowerCase()) ||
        tenant.primaryDomain.toLowerCase().includes(filters.search.toLowerCase());

      const matchesStatus = filters.status === "All" || tenant.status === filters.status;
      const matchesPlan = filters.plan === "All" || tenant.plan === filters.plan;

      return matchesSearch && matchesStatus && matchesPlan;
    });
  }, [filters]);

  const handleCreateTenant = (data: CreateTenantFormData) => {
    console.log("Creating tenant:", data);
    // In a real application, this would make an API call
    // For now, we'll just log the data
  };

 const handleViewTenant = (tenant: Tenant) => {
  router.push(`/tenants/${tenant.id}`);
};

  const handleEditTenant = (tenant: Tenant) => {
    console.log("Edit tenant:", tenant);
    // Open edit dialog
  };

  const handleSuspendTenant = (tenant: Tenant) => {
    console.log("Suspend tenant:", tenant);
    // Show confirmation dialog and update status
  };

  const handleDeleteTenant = (tenant: Tenant) => {
    console.log("Delete tenant:", tenant);
    // Show confirmation dialog and delete
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tenants Management</h1>
          <p className="text-gray-600 mt-2">
            Manage all SaaS tenants and their configurations
          </p>
        </div>
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <Button
            onClick={() => setIsCreateDialogOpen(true)}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 5 }}
            >
              <Plus className="w-4 h-4 mr-2" />
            </motion.div>
            Create Tenant
          </Button>
        </motion.div>
      </div>

      {/* Filters */}
      <TenantFilters filters={filters} onFiltersChange={setFilters} />

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <TenantTable
          tenants={filteredTenants}
          onView={handleViewTenant}
          onEdit={handleEditTenant}
          onSuspend={handleSuspendTenant}
          onDelete={handleDeleteTenant}
        />
      </div>

      {/* Stats */}
      <div className="text-sm text-gray-500">
        Showing {filteredTenants.length} of {mockTenants.length} tenants
      </div>

      {/* Create Tenant Dialog */}
      <CreateTenantCard
        isOpen={isCreateDialogOpen}
        onClose={() => setIsCreateDialogOpen(false)}
        onSubmit={handleCreateTenant}
      />
    </div>
  );
}
