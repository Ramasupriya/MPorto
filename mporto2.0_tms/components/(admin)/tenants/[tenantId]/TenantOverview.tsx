"use client"

import { motion } from "framer-motion"
import {
  ArrowLeft,
  Pencil,
  Globe,
  MapPin,
  Users,
  Package,
  CheckCircle2,Building2,
} from "lucide-react"
import { useRouter } from "next/navigation"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useParams } from "next/navigation"
import { useTenants } from "@/lib/hooks/useTenant";
import { useTenantById } from "@/lib/hooks/useTenant";

export default function TenantInfo() {
  const router = useRouter()
const params = useParams();
const id = params?.tenantId as string;



const { data: tenant, isLoading, isError } = useTenantById(id);




const mapStatus = (status: string) => {
  switch (status) {
    case "ACTIVE": return "Active";
    case "INACTIVE": return "Terminated";
    default: return "Suspended";
  }
};


if (isLoading) {
  return <div className="p-6 text-gray-500">Loading tenant...</div>;
}

if (isError || !tenant) {
  return <div className="p-6 text-red-500">Tenant not found</div>;
}


  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="space-y-8"
    >
     {/* subtle accent */}
  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500" />

  <div className="flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between">
    {/* LEFT */}
    <div className="flex items-center gap-4">
      {/* Avatar */}
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600">
        <Building2 className="h-6 w-6" />
      </div>

      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-semibold tracking-tight">
  {tenant.tenantName}
</h1>

         <Badge className="bg-emerald-500/10 text-emerald-600">
  <CheckCircle2 size={12} className="mr-1" />
{mapStatus(tenant.status)}

</Badge>

        </div>

      <span className="ml-1 font-medium text-slate-700">
  {tenant.tenantKey}
</span>

      </div>
    </div>

    {/* RIGHT ACTIONS */}
    <div className="flex items-center gap-3">
      {/* <Button
        size="sm"
        variant="outline"
        onClick={() => router.back()}
        className="gap-1"
      >
        <ArrowLeft size={14} />
        Back
      </Button> */}

      <Button size="sm" className="gap-1">
        <Pencil size={14} />
        Edit Tenant
      </Button>
    </div>
  </div>

      {/* ================= BASIC INFO ================= */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-2xl border bg-white p-6 shadow-sm"
      >
        <h2 className="mb-6 text-lg font-semibold">Basic Information</h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
         <Info label="Tenant Name" value={tenant.tenantName} />
<Info label="Primary Domain" value={`${tenant.tenantKey}.example.com`} />
<Info label="Timezone" value={tenant.timezone || "UTC"} />
<Info label="Plan" value="Basic" badge />

        </div>
      </motion.div>

      {/* ================= METADATA ================= */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="rounded-2xl border bg-white p-6 shadow-sm"
      >
        <h2 className="mb-6 text-lg font-semibold">Metadata</h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
         <Info
  label="Created At"
  value={
  tenant.createdAt
    ? new Date(tenant.createdAt).toLocaleString()
    : "-"
}

/>

<Info
  label="Last Updated"
  value={new Date(tenant.updatedAt).toLocaleString()}
/>

        </div>
      </motion.div>

      {/* ================= STATS ================= */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <Stat
  icon={<Globe />}
  label="Domains"
  value="1" // or derive from API if exists
  color="indigo"
/>

<Stat
  icon={<MapPin />}
  label="Addresses"
  value={tenant.addresses?.length?.toString() || "0"}
  color="emerald"
/>

<Stat
  icon={<Users />}
  label="Contacts"
  value={tenant.contacts?.length?.toString() || "0"}
  color="cyan"
/>

<Stat
  icon={<Package />}
  label="Active Modules"
  value="0" // since API doesn't provide it
  color="orange"
/>

      </motion.div>
    </motion.div>
  )
}

/* ================= REUSABLE UI ================= */

function Info({
  label,
  value,
  badge,
}: {
  label: string
  value: string
  badge?: boolean
}) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      {badge ? (
        <Badge className="mt-1">{value}</Badge>
      ) : (
        <p className="mt-1 font-medium">{value}</p>
      )}
    </div>
  )
}

function Stat({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode
  label: string
  value: string
  color: "indigo" | "emerald" | "cyan" | "orange"
}) {
  const colors: Record<string, string> = {
    indigo: "bg-indigo-500/10 text-indigo-600",
    emerald: "bg-emerald-500/10 text-emerald-600",
    cyan: "bg-cyan-500/10 text-cyan-600",
    orange: "bg-orange-500/10 text-orange-600",
  }

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="rounded-2xl border bg-white p-5 shadow-sm"
    >
      <div className="flex items-center gap-4">
        <div
          className={`rounded-xl p-3 ${colors[color]}`}
        >
          {icon}
        </div>

        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-xl font-semibold">{value}</p>
        </div>
      </div>
    </motion.div>
  )
}
