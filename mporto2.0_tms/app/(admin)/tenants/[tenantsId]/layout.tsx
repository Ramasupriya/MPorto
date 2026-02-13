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
  { label: "Domains", path: "domains", icon: Globe },
  { label: "Modules", path: "modules", icon: Package },
  { label: "Configuration", path: "configuration", icon: Settings },
  { label: "Audit", path: "audit", icon: ShieldCheck },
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
      <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white shadow-xl">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_60%)]" />

        <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push("/tenants")}
              className="rounded-full text-white hover:bg-white/10"
            >
              <ArrowLeft />
            </Button>

            <div>
              <h1 className="text-2xl font-semibold tracking-tight">
                Tenant Details
              </h1>
              <p className="mt-1 text-sm text-slate-300">
                Manage configuration, domains, and access
              </p>
            </div>
          </div>

          <Badge className="w-fit bg-emerald-500/20 px-3 py-1 text-emerald-400">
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
        <TabsList className="flex w-full gap-6 border-b bg-transparent p-0">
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
