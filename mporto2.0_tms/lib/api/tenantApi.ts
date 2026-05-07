import axios from "axios";
import { Tenant } from "@/lib/types";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: {
    "Cache-Control": "no-cache",
    Pragma: "no-cache",
  },
});


export const getTenants = async () => {
  const response = await api.get("/api/tenants/list");

  console.log("FINAL DATA:", response.data);

  return response.data?.data?.data ?? []; // ✅ FIXED
};



export const getTenantById = async (tenantId: string) => {
  const response = await api.get(`/api/tenants/${tenantId}`); // ✅ FIX

  console.log("TENANT DETAIL:", response.data);

  return response.data?.data; 
};

export const createTenant = async (payload: any) => {
  const response = await api.post("/api/tenants", payload);

  console.log("CREATE TENANT RESPONSE:", response.data);

  return response.data;
};

export const deleteTenant = async (tenantId: string) => {
  const response = await api.delete(`/api/tenants/${tenantId}`);

  console.log("DELETE TENANT RESPONSE:", response.data);

  return response.data;
};