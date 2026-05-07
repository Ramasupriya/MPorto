"use client"

import {
  ArrowLeft,
  Building2,
  MapPin,
  Users,
  Globe,
  Package,
  Settings,
  ShieldCheck,
} from "lucide-react"
import { useParams, usePathname, useRouter } from "next/navigation"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const tabConfig = [
  { label: "Overview", path: "", icon: Building2 },
  { label: "Addresses", path: "address", icon: MapPin },
  { label: "Contacts", path: "contacts", icon: Users },
  { label: "Modules", path: "modules", icon: Package },
  { label: "Configuration", path: "configuration", icon: Settings },
]

export default function TenantLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { tenantId } = useParams()
  const pathname = usePathname()
  const router = useRouter()

  const activeTab =
    pathname === `/tenants/${tenantId}`
      ? ""
      : pathname.split("/").pop()

  return (
    <div className="space-y-8">
      {/* ================= HERO HEADER ================= */}
      <div className="rounded-3xl border bg-white p-6 shadow-sm">

       

        {/* ================= HEADER ================= */}
<div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
  <div className="flex items-start gap-4">
    <Button
      variant="ghost"
      size="icon"
      onClick={() => router.push("/tenants")}
      className="rounded-full text-slate-600 hover:bg-slate-100"
    >
      <ArrowLeft />
    </Button>

    <div>
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        Tenant Details
      </h1>
      <p className="mt-1 text-sm text-slate-500">
        Manage configuration, domains, and access
      </p>
    </div>
  </div>

  <Badge className="w-fit bg-emerald-600 px-3 py-1 text-white pointer-events-none">
    Active Tenant
  </Badge>
</div>

      </div>

      {/* ================= TABS ================= */}
      <Tabs
        value={activeTab}
        onValueChange={(value) =>
          router.push(
            value
              ? `/tenants/${tenantId}/${value}`
              : `/tenants/${tenantId}`
          )
        }
      >
        <TabsList className="flex w-full gap-9 border-b bg-transparent p-0">
          {tabConfig.map(({ label, path, icon: Icon }) => (
            <TabsTrigger
              key={path}
              value={path}
              className="
                group relative flex items-center gap-2 pb-3 text-sm font-medium
                text-slate-500
                data-[state=active]:text-slate-900
                transition-colors
              "
            >
              <Icon size={16} />
              {label}

              <span
                className="
                  absolute -bottom-[1px] left-0 h-[2px] w-full
                  scale-x-0 bg-slate-900
                  transition-transform duration-300
                  group-data-[state=active]:scale-x-100
                "
              />
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* ================= CONTENT ================= */}
      <div className="rounded-3xl border bg-white p-6 shadow-sm md:p-8">
        {children}
      </div>
    </div>
  )
}
