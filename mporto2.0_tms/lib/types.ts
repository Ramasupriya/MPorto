export type TenantStatus = "ACTIVE" | "INACTIVE" | "PENDING" | "PROVISIONING";

export interface Address {
  id: string;
  tenantId: string;
  addressLine1: string;
  addressLine2: string | null;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  addressType: string;
  createdAt: string;
  updatedAt: string;
}

export interface Contact {
  id: string;
  tenantId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  position: string | null;
  contactType: string;
  createdAt: string;
  updatedAt: string;
}

export interface Tenant {
  id: string;
  tenantKey: string;
  tenantName: string;
  logoUrl: string | null;
  timezone: string;
  tenantDbName: string | null;
  dbStatus: string | null;
  primarydomain: string | null;
  status: TenantStatus;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
  addresses: Address[];
  contacts: Contact[];
}
