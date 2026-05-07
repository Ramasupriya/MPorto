"use client";
import { useState, useMemo } from "react";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useDeleteTenant, useTenants } from "@/lib/hooks/useTenant";
import { X } from "lucide-react";
import {
  Globe, Crown, Layers, Square,
  Search, Circle, Eye, Edit, Pause, Trash2
} from "lucide-react";
import { useCreateTenant } from "@/lib/hooks/useTenant";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast"; 

import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

const timezones = [
  "America/New_York",
  "America/Los_Angeles",
  "America/Chicago",
  "Europe/London",
  "Europe/Berlin",
  "Asia/Tokyo",
  "Asia/Singapore",
  "Asia/Kolkata",
  "Australia/Sydney",
];


type TenantStatus = 'Active' | 'Suspended' | 'Inactive';
type TenantPlan = 'Basic' | 'Standard' | 'Premium';
const mapPlan = (plan: string | null): TenantPlan => {
  if (!plan) return "Basic";

  switch (plan.toUpperCase()) {
    case "STANDARD":
      return "Standard";
    case "PREMIUM":
      return "Premium";
    default:
      return "Basic";
  }
};




const mapStatus = (status: string): TenantStatus => {
  switch (status) {
    case "ACTIVE":
      return "Active";
    case "INACTIVE":
      return "Inactive";
    case "PROVISIONING":
    case "PENDING":
      return "Suspended";
    default:
      return "Suspended";
  }
};

interface Tenant {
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

interface CreateTenantFormData {
  name: string;
  key: string;
  primaryDomain: string;
  timezone: string;
  plan: TenantPlan;
}

interface TenantFiltersType {
  search: string;
  status: TenantStatus | 'All';
  plan: TenantPlan | 'All';
}



function TenantFilters({
  filters,
  onFiltersChange,
}: {
  filters: TenantFiltersType;
  onFiltersChange: (filters: TenantFiltersType) => void;
}) {

  const handleFilterChange = (key: keyof typeof filters, value: string) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  return (
    <div className="relative bg-white border rounded-xl shadow-sm p-5 mb-6 z-10">
      <div className="flex flex-col lg:flex-row gap-4 items-center">

        {/* Search */}
        <div className="relative w-full lg:flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search by name, key, or domain..."
            value={filters.search}
            onChange={(e) => handleFilterChange("search", e.target.value)}
            className="pl-10 h-10 bg-white"
          />
        </div>

        {/* Status Filter */}
        <Select
          value={filters.status}
          onValueChange={(v) => handleFilterChange("status", v)}
        >
          <SelectTrigger className="w-[160px] h-10 bg-white">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>

          <SelectContent
            side="bottom"
            sideOffset={8}
            className="z-[1000] bg-white border shadow-xl rounded-xl overflow-hidden"
          >
            <SelectItem value="All">All Status</SelectItem>

            <SelectItem value="Active">
              <div className="flex items-center gap-2">
                <Circle className="h-3 w-3 fill-green-500 text-green-500" />
                Active
              </div>
            </SelectItem>

            <SelectItem value="Suspended">
              <div className="flex items-center gap-2">
                <Circle className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                Suspended
              </div>
            </SelectItem>

            <SelectItem value="Inactive">
              <div className="flex items-center gap-2">
                <Circle className="h-3 w-3 fill-red-500 text-red-500" />
                Inactive
              </div>
            </SelectItem>
          </SelectContent>
        </Select>

        {/* Plan Filter */}
        <Select
          value={filters.plan}
          onValueChange={(v) => handleFilterChange("plan", v)}
        >
          <SelectTrigger className="w-[160px] h-10 bg-white">
            <SelectValue placeholder="All Plans" />
          </SelectTrigger>

          <SelectContent
            side="bottom"
            sideOffset={8}
            className="z-[1000] bg-white border shadow-xl rounded-xl overflow-hidden"
          >
            <SelectItem value="All">All Plans</SelectItem>

            <SelectItem value="Basic">
              <div className="flex items-center gap-2">
                <Square className="h-3 w-3" />
                Basic
              </div>
            </SelectItem>

            <SelectItem value="Standard">
              <div className="flex items-center gap-2">
                <Layers className="h-3 w-3 text-blue-600" />
                Standard
              </div>
            </SelectItem>

            <SelectItem value="Premium">
              <div className="flex items-center gap-2">
                <Crown className="h-3 w-3 text-purple-600" />
                Premium
              </div>
            </SelectItem>
          </SelectContent>
        </Select>

      </div>
    </div>
  );
}


function TenantTable({
  tenants,
  onView,
  onEdit,
  onSuspend,
  onDelete,
  deletingId,
}: {
  tenants: Tenant[];
  onView: (tenant: Tenant) => void;
  onEdit: (tenant: Tenant) => void;
  onSuspend: (tenant: Tenant) => void;
  onDelete: (tenant: Tenant) => void;
  deletingId: string | null;
}) {


  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "fill-green-500";
      case "Suspended":
        return "fill-yellow-500";
      case "Inactive":
        return "fill-red-500";
      default:
        return "fill-gray-500";
    }
  };

  return (
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm">

      <div className="grid grid-cols-[2fr_1fr_2fr_1fr_1fr_120px] gap-4 px-6 py-4 bg-gray-50/80 backdrop-blur-sm border-b font-semibold text-sm text-gray-600 sticky top-0 z-10">
        <div>Name</div>
        <div>Key</div>
        <div>Domain</div>
        <div>Plan</div>
        <div>Status</div>
        <div>Actions</div>
      </div>

      {tenants.map((tenant) => (
        <motion.div
          key={tenant.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-[2fr_1fr_2fr_1fr_1fr_120px] gap-4 px-6 py-4 border-b border-gray-100 hover:bg-gray-50/50 transition-colors group"
        >

          <div className="flex items-center">
            <div>
              <div className="font-medium text-gray-900">{tenant.name}</div>
              <div className="text-sm text-gray-500">
                Created {new Intl.DateTimeFormat('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                }).format(tenant.createdAt)}
              </div>
            </div>
          </div>
          <div className="flex items-center">
            <code className="text-sm bg-gray-100 px-2 py-1 rounded text-gray-700">
              {tenant.key}
            </code>
          </div>
          <div className="flex items-center">
            <div className="text-gray-900">{tenant.primaryDomain}</div>
          </div>
          <div className="flex items-center">
            <span className={`text-sm font-medium ${tenant.plan === 'Premium' ? 'text-purple-600' :
              tenant.plan === 'Standard' ? 'text-blue-600' :
                'text-gray-600'
              }`}>
              {tenant.plan}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Circle className={`h-2 w-2 ${getStatusColor(tenant.status)}`} />
            <span>{tenant.status}</span>
          </div>

          <AnimatePresence>
            <motion.div
              className="flex items-center justify-center space-x-1"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >

              {/* View */}
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onView(tenant)}
                  className="h-8 w-8 text-blue-600"
                >
                  <Eye className="h-4 w-4" />
                </Button>
              </motion.div>

              {/* Edit */}
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onEdit(tenant)}
                  className="h-8 w-8 text-green-600"
                >
                  <Edit className="h-4 w-4" />
                </Button>
              </motion.div>

              {/* Suspend */}
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onSuspend(tenant)}
                  className="h-8 w-8 text-yellow-600"
                >
                  <Pause className="h-4 w-4" />
                </Button>
              </motion.div>

              {/* Delete */}
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
  variant="ghost"
  size="icon"
  onClick={() => onDelete(tenant)}
  disabled={deletingId === tenant.id}
  className="h-8 w-8 text-red-600"
>
  <Trash2 className="h-4 w-4" />
</Button>
              </motion.div>

            </motion.div>
          </AnimatePresence>

        </motion.div>
      ))}
    </div>
  );
}

export function TenantsPage() {
  const [filters, setFilters] = useState<TenantFiltersType>({
    search: "",
    status: "All",
    plan: "All",
  });
const [deletingId, setDeletingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<CreateTenantFormData>({
    name: "",
    key: "",
    primaryDomain: "",
    timezone: "America/New_York",
    plan: "Basic",
  });
const { mutate: deleteTenantMutation } = useDeleteTenant();

const { toast } = useToast();
const { mutate: createTenantMutation, isPending } = useCreateTenant();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const removeAddress = (index: number) => {
  setAddresses((prev) => prev.filter((_, i) => i !== index));
};

const removeContact = (index: number) => {
  setContacts((prev) => prev.filter((_, i) => i !== index));
};
const [addresses, setAddresses] = useState([
  {
    label: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    isPrimary: false,
  },
]);

const [contacts, setContacts] = useState([
  {
    name: "",
    email: "",
    phone: "",
    role: "",
  },
]);


const addAddress = () => {
  setAddresses((prev) => [
    ...prev,
    {
      label: "",
      street: "",
      city: "",
      state: "",
      zip: "",
      country: "",
      isPrimary: false,
    },
  ]);
};

const addContact = () => {
  setContacts((prev) => [
    ...prev,
    {
      name: "",
      email: "",
      phone: "",
      role: "",
    },
  ]);
};


  const TENANT_KEY_REGEX = /^[A-Z0-9]{6,20}$/;
  const DOMAIN_REGEX = /^(?!:\/\/)([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Tenant name is required";
    }

    if (!TENANT_KEY_REGEX.test(formData.key)) {
      newErrors.key = "Invalid key format";
    }

    if (!DOMAIN_REGEX.test(formData.primaryDomain)) {
      newErrors.primaryDomain = "Invalid domain";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    field: keyof CreateTenantFormData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    handleCreateTenant({
      ...formData,
      key: formData.key.toUpperCase(),
    });

    // reset
    setFormData({
      name: "",
      key: "",
      primaryDomain: "",
      timezone: "America/New_York",
      plan: "Basic",
    });
  };



  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const router = useRouter();

const [step, setStep] = useState(1);



  const { data: tenantsData, isLoading, isError } = useTenants();
  // Filter tenants based on search and filters
  const filteredTenants = useMemo(() => {
    if (!tenantsData || !Array.isArray(tenantsData)) return [];

    return tenantsData
      .map((t: any) => ({
        id: t.id,
        name: t.tenantName,
        key: t.tenantKey,
        primaryDomain: t.tenantKey + ".example.com", // fallback
        plan: mapPlan(t.plan ?? null),
        status: mapStatus(t.status),
        timezone: t.timezone || "UTC",
        createdAt: new Date(t.createdAt),
        updatedAt: new Date(t.updatedAt),
      }))
      .filter((tenant) => {
        const matchesSearch =
          filters.search === "" ||
          tenant.name.toLowerCase().includes(filters.search.toLowerCase()) ||
          tenant.key.toLowerCase().includes(filters.search.toLowerCase()) ||
          tenant.primaryDomain
            .toLowerCase()
            .includes(filters.search.toLowerCase());

        const matchesStatus =
          filters.status === "All" || tenant.status === filters.status;

        const matchesPlan =
          filters.plan === "All" || tenant.plan === filters.plan;

        return matchesSearch && matchesStatus && matchesPlan;
      });
  }, [filters, tenantsData]);

    if (isLoading) {
    return <div className="p-6 text-gray-500">Fetching tenants...</div>;
  }

  if (isError) {
    return <div className="p-6 text-red-500">Failed to load tenants</div>;
  }

const handleCreateTenant = (data: CreateTenantFormData) => {
  const payload = {
    tenantName: data.name,
    tenantKey: data.key,
    timezone: data.timezone,
    primaryDomain: data.primaryDomain,

    addresses: addresses.map((addr) => ({
      addressLine1: addr.street,
      addressLine2: addr.label,
      city: addr.city,
      state: addr.state,
      zipCode: addr.zip,
      country: addr.country,
      addressType: addr.isPrimary ? "HEADQUARTERS" : "BRANCH",
    })),

    contacts: contacts.map((c) => ({
      firstName: c.name.split(" ")[0] || "",
      lastName: c.name.split(" ")[1] || "",
      email: c.email,
      phone: c.phone,
      position: c.role,
      contactType: "PRIMARY",
    })),
  };

  console.log("FINAL PAYLOAD:", payload);

  createTenantMutation(payload, {
    onSuccess: () => {
     toast({
    title: "Tenant created",
    description: `${data.name} has been created successfully`,
  });
    setIsCreateDialogOpen(false); // ✅ correct place

      // reset form
      setFormData({
        name: "",
        key: "",
        primaryDomain: "",
        timezone: "America/New_York",
        plan: "Basic",
      });

      setAddresses([{
        label: "",
        street: "",
        city: "",
        state: "",
        zip: "",
        country: "",
        isPrimary: false,
      }]);

      setContacts([{
        name: "",
        email: "",
        phone: "",
        role: "",
      }]);
    },

onError: (error: any) => {
  toast({
    title: "Creation failed",
    description: error?.response?.data?.message || "Unable to create tenant",
    variant: "destructive",
  });
},
  });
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
  const confirmDelete = window.confirm(
    `Are you sure you want to delete "${tenant.name}"?`
  );

  if (!confirmDelete) return;

  setDeletingId(tenant.id);

  deleteTenantMutation(tenant.id, {
    onSuccess: () => {
      toast({
        title: "Tenant deleted",
        description: `${tenant.name} was removed successfully`,
      });
      setDeletingId(null);
    },
    onError: (error: any) => {
      toast({
        title: "Delete failed",
        description: error?.message || "Something went wrong",
        variant: "destructive",
      });
      setDeletingId(null);
    },
  });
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
  deletingId={deletingId}
/>
      </div>

      {/* Stats */}
      <div className="text-sm text-gray-500">
        Showing {filteredTenants.length} of {tenantsData?.length || 0} tenants
      </div>
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-hidden rounded-3xl px-8 py-6 shadow-2xl">

          <DialogHeader>
            <DialogTitle className="text-2xl font-semibold">
              Create New Tenant
            </DialogTitle>
          </DialogHeader>

  <form onSubmit={handleSubmit} className="space-y-6">

  {/* ================= STEP 1 ================= */}
 {step === 1 && (
  <div className="max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
   
      {/* BASIC INFO */}
      <div className="space-y-4">
        <h3 className="text-base font-semibold text-gray-800">
          Basic Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* Name */}
          <div>
            <label className="text-sm font-medium">Name</label>
            <Input
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name}</p>
            )}
          </div>

          {/* Key */}
          <div>
            <label className="text-sm font-medium">Key</label>
            <Input
              value={formData.key}
              onChange={(e) =>
                handleInputChange(
                  "key",
                  e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "")
                )
              }
            />
            {errors.key && (
              <p className="text-red-500 text-sm">{errors.key}</p>
            )}
          </div>

          {/* Domain */}
          <div>
            <label className="text-sm font-medium">Domain</label>
            <Input
              value={formData.primaryDomain}
              onChange={(e) =>
                handleInputChange("primaryDomain", e.target.value)
              }
            />
            {errors.primaryDomain && (
              <p className="text-red-500 text-sm">
                {errors.primaryDomain}
              </p>
            )}
          </div>

          {/* Timezone */}
          <div>
            <label className="text-sm font-medium">Timezone</label>
            <Select
              value={formData.timezone}
              onValueChange={(v) =>
                handleInputChange("timezone", v)
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent
                side="bottom"
                sideOffset={6}
                className="max-h-60 overflow-y-auto bg-white border shadow-lg rounded-md z-[1000]"
              >
                {timezones.map((tz) => (
                  <SelectItem key={tz} value={tz}>
                    {tz}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

  {/* ================= ADDRESSES ================= */}
  <div className="space-y-4">
    <div className="flex justify-between items-center">
      <h3 className="text-base font-semibold text-gray-800">Addresses</h3>
   <Button type="button" variant="outline" size="sm" onClick={addAddress}>
  + Add
</Button>
    </div>

    {addresses.map((addr, index) => (
<div
  key={index}
  className="relative border rounded-xl p-4 space-y-4 bg-gray-50"
>

<button
  type="button"
  onClick={() => removeAddress(index)}
  className="absolute top-1 right-1 text-gray-400 hover:text-red-500 w-6 h-6 flex items-center justify-center rounded-full hover:bg-gray-200"
>
  <X size={14} />
</button>

  <div className="grid grid-cols-1 mt-2 md:grid-cols-2 gap-4">

      <Input
        placeholder="Label"
        value={addr.label}
        onChange={(e) => {
          const updated = [...addresses];
          updated[index].label = e.target.value;
          setAddresses(updated);
        }}
      />

      <Input
        placeholder="Street"
        value={addr.street}
        onChange={(e) => {
          const updated = [...addresses];
          updated[index].street = e.target.value;
          setAddresses(updated);
        }}
      />

      <Input
        placeholder="City"
        value={addr.city}
        onChange={(e) => {
          const updated = [...addresses];
          updated[index].city = e.target.value;
          setAddresses(updated);
        }}
      />

      <Input
        placeholder="State"
        value={addr.state}
        onChange={(e) => {
          const updated = [...addresses];
          updated[index].state = e.target.value;
          setAddresses(updated);
        }}
      />

      <Input
        placeholder="ZIP"
        value={addr.zip}
        onChange={(e) => {
          const updated = [...addresses];
          updated[index].zip = e.target.value;
          setAddresses(updated);
        }}
      />

      <Input
        placeholder="Country"
        value={addr.country}
        onChange={(e) => {
          const updated = [...addresses];
          updated[index].country = e.target.value;
          setAddresses(updated);
        }}
      />

    </div>

    <div className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={addr.isPrimary}
        onChange={(e) => {
          const updated = [...addresses];
          updated[index].isPrimary = e.target.checked;
          setAddresses(updated);
        }}
      />
      <span className="text-sm">Primary address</span>
    </div>

  </div>
))}
  </div>

  {/* ================= CONTACTS ================= */}
  <div className="space-y-4">
    <div className="flex justify-between items-center">
      <h3 className="text-base font-semibold text-gray-800">Contacts</h3>
   <Button type="button" variant="outline" size="sm" onClick={addContact}>
  + Add
</Button>
    </div>

   {contacts.map((contact, index) => (
<div
  key={index}
  className="relative border rounded-xl p-4 space-y-4 bg-gray-50"
>
<button
  type="button"
  onClick={() => removeContact(index)}
className="absolute top-1 right-1 w-5 h-5 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-gray-200 rounded-full" >
  <X size={14} />
</button>

  <div className="grid grid-cols-1 mt-2 md:grid-cols-2 gap-4">

      <Input
        placeholder="Name"
        value={contact.name}
        onChange={(e) => {
          const updated = [...contacts];
          updated[index].name = e.target.value;
          setContacts(updated);
        }}
      />

      <Input
        placeholder="Email"
        value={contact.email}
        onChange={(e) => {
          const updated = [...contacts];
          updated[index].email = e.target.value;
          setContacts(updated);
        }}
      />

      <Input
        placeholder="Phone"
        value={contact.phone}
        onChange={(e) => {
          const updated = [...contacts];
          updated[index].phone = e.target.value;
          setContacts(updated);
        }}
      />

      <Input
        placeholder="Role"
        value={contact.role}
        onChange={(e) => {
          const updated = [...contacts];
          updated[index].role = e.target.value;
          setContacts(updated);
        }}
      />

    </div>

  </div>
))}
  </div>

  {/* ================= FOOTER ================= */}

      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          onClick={() => setIsCreateDialogOpen(false)}
        >
          Cancel
        </Button>

        <Button
          type="button"
          onClick={() => {
            if (validateForm()) {
              setStep(2);
            }
          }}
        >
          Next
        </Button>
      </DialogFooter>
   </div>
)}
  {/* ================= STEP 2 ================= */}
  {step === 2 && (
    <>
      <div className="space-y-5">

        <div>
          <h3 className="text-xl font-semibold text-gray-900">
            Select Plan
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            Choose the subscription plan for this tenant
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* BASIC */}
          <div
            onClick={() => handleInputChange("plan", "Basic")}
            className={`cursor-pointer border rounded-2xl p-5 transition-all
              ${formData.plan === "Basic"
                ? "border-blue-600 ring-2 ring-blue-200 bg-blue-50"
                : "border-gray-200 hover:border-blue-400"
              }`}
          >
            <Square className="h-8 w-8 text-gray-700 mb-4" />

            <h4 className="font-semibold text-lg">Basic</h4>

            <p className="text-sm text-gray-500 mt-2">
              Essential tenant features for small organizations.
            </p>

            <Badge className="mt-4">
              Starter
            </Badge>
          </div>

          {/* STANDARD */}
          <div
            onClick={() => handleInputChange("plan", "Standard")}
            className={`cursor-pointer border rounded-2xl p-5 transition-all
              ${formData.plan === "Standard"
                ? "border-blue-600 ring-2 ring-blue-200 bg-blue-50"
                : "border-gray-200 hover:border-blue-400"
              }`}
          >
            <Layers className="h-8 w-8 text-blue-600 mb-4" />

            <h4 className="font-semibold text-lg">Standard</h4>

            <p className="text-sm text-gray-500 mt-2">
              Advanced modules and increased tenant capacity.
            </p>

            <Badge className="mt-4 bg-blue-600">
              Popular
            </Badge>
          </div>

          {/* PREMIUM */}
          <div
            onClick={() => handleInputChange("plan", "Premium")}
            className={`cursor-pointer border rounded-2xl p-5 transition-all
              ${formData.plan === "Premium"
                ? "border-purple-600 ring-2 ring-purple-200 bg-purple-50"
                : "border-gray-200 hover:border-purple-400"
              }`}
          >
            <Crown className="h-8 w-8 text-purple-600 mb-4" />

            <h4 className="font-semibold text-lg">Premium</h4>

            <p className="text-sm text-gray-500 mt-2">
              Full enterprise features with premium support.
            </p>

            <Badge className="mt-4 bg-purple-600">
              Enterprise
            </Badge>
          </div>

        </div>
      </div>

      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          onClick={() => setStep(1)}
        >
          Back
        </Button>

        <Button type="submit" disabled={isPending}>
          {isPending ? "Creating..." : "Create Tenant"}
        </Button>
      </DialogFooter>
    </>
  )}

</form>
        </DialogContent>
      </Dialog>

    </div>
  );
}
