import { useQuery } from "@tanstack/react-query";
import { deleteTenant, getTenants } from "../api/tenantApi";
import { getTenantById } from "../api/tenantApi";
import { Tenant } from "@/lib/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTenant } from "../api/tenantApi";


export const useTenants = () => {
  return useQuery({
    queryKey: ["tenants"],
    queryFn: getTenants,
    initialData: [], // ✅ prevents undefined crash
  });
};



export const useTenantById = (tenantId: string) => {
  return useQuery({
    queryKey: ["tenant", tenantId],
    queryFn: () => getTenantById(tenantId),
    enabled: !!tenantId, // prevents undefined calls
  });
};



export const useCreateTenant = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTenant,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tenants"] });
    },
  });
};

export const useDeleteTenant = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTenant,

    onSuccess: () => {
      // Refresh tenants list after delete
      queryClient.invalidateQueries({ queryKey: ["tenants"] });
    },
  });
};