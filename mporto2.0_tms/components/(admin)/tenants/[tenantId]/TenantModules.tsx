"use client"

import { motion, AnimatePresence } from "framer-motion"
import {
  Package,
  Users,
  ShieldCheck,
  BarChart3,
  Puzzle,
  ChevronDown,
} from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { useState } from "react"

/* ---------------------------------- */
/* Module Card Component               */
/* ---------------------------------- */
function ModuleCard({
  title,
  description,
  icon: Icon,
  enabled,
  features,
}: any) {
  const [open, setOpen] = useState(true)

  return (
    <Card className="rounded-3xl border bg-white/70 backdrop-blur-xl shadow-sm transition hover:shadow-md">
      <CardContent className="p-6 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600">
              <Icon size={22} />
            </div>

            <div>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="text-sm text-slate-500">{description}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Switch defaultChecked={enabled} />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setOpen(!open)}
            >
              <ChevronDown
                className={`transition ${open ? "rotate-180" : ""}`}
              />
            </Button>
          </div>
        </div>

        {/* Features */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="space-y-3"
            >
              <Separator />
              {features.map((f: any) => (
                <div
                  key={f.name}
                  className="flex items-center justify-between rounded-xl px-4 py-3 hover:bg-slate-50"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{f.name}</span>
                      {f.type && (
                        <Badge
                          variant="outline"
                          className={
                            f.type === "Core"
                              ? "border-indigo-500 text-indigo-600"
                              : f.type === "Inherited"
                              ? "border-slate-400 text-slate-500"
                              : "border-purple-500 text-purple-600"
                          }
                        >
                          {f.type}
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-slate-500">{f.desc}</p>
                  </div>

                  <Switch defaultChecked={f.enabled} />
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  )
}

/* ---------------------------------- */
/* Page                               */
/* ---------------------------------- */
export default function ModuleConfigurationPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-10"
    >
      {/* HERO */}
      {/* SECTION HEADER */}
<div className="relative overflow-hidden rounded-3xl border bg-white shadow-sm">
  {/* Accent Bar */}
  <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-indigo-500 to-cyan-500" />

  <div className="flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between">
    <div className="flex items-center gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600">
        <Package size={22} />
      </div>

      <div>
        <h2 className="text-xl font-semibold tracking-tight text-slate-900">
          Module Configuration
        </h2>
        <p className="text-sm text-slate-500">
          Control enabled modules and tenant-level feature access
        </p>
      </div>
    </div>

    <Badge className="w-fit bg-indigo-500/10 text-indigo-600">
      Tenant Scoped
    </Badge>
  </div>
</div>


      {/* MODULE GRID */}
      <div className="grid gap-6 lg:grid-cols-2">
        <ModuleCard
          title="User Management"
          description="Users, roles and access control"
          icon={Users}
          enabled
          features={[
            {
              name: "User CRUD",
              desc: "Create, edit and deactivate users",
              enabled: true,
              type: "Core",
            },
            {
              name: "Bulk Import",
              desc: "Import users using CSV",
              enabled: false,
              type: "Inherited",
            },
            {
              name: "Export Users",
              desc: "Download user data",
              enabled: true,
              type: "Override",
            },
            {
              name: "Role Management",
              desc: "Manage roles and permissions",
              enabled: true,
              type: "Core",
            },
          ]}
        />

        <ModuleCard
          title="Reporting & Analytics"
          description="Insights and data reports"
          icon={BarChart3}
          enabled={false}
          features={[
            {
              name: "Standard Reports",
              desc: "Pre-built reports",
              enabled: false,
              type: "Core",
            },
            {
              name: "Report Builder",
              desc: "Custom report creation",
              enabled: false,
            },
            {
              name: "Scheduled Reports",
              desc: "Auto-delivered reports",
              enabled: false,
            },
          ]}
        />

        <ModuleCard
          title="Integration Hub"
          description="Third-party system integrations"
          icon={Puzzle}
          enabled
          features={[
            {
              name: "REST API Access",
              desc: "External system access",
              enabled: true,
              type: "Core",
            },
            {
              name: "Webhooks",
              desc: "Event-driven integrations",
              enabled: true,
            },
          ]}
        />

        <ModuleCard
          title="Audit & Compliance"
          description="Security and activity logs"
          icon={ShieldCheck}
          enabled
          features={[
            {
              name: "Audit Logs",
              desc: "Track system activity",
              enabled: true,
              type: "Core",
            },
            {
              name: "Retention Policy",
              desc: "Log retention settings",
              enabled: true,
            },
          ]}
        />
      </div>
    </motion.div>
  )
}
