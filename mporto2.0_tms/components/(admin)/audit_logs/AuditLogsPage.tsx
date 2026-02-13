

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Eye,
  User,
  Building,
  PlusCircle,
  Edit3,
  Trash2,
  Ban,
  LogIn,
  LogOut,
  RefreshCcw,
  FileText,
  Clock,
  UserCheck,
  Building2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { DataTable, Column } from "../DataTable";
import { mockAuditLogs } from "./audit-log.mock";
import { AuditLog, AuditLogChange } from "./audit-log.types";
import { cn } from "@/lib/utils";

/* ------------------ helpers (UNCHANGED) ------------------ */

const getActionColor = (action: string) => {
  if (action.includes("created")) return "border-green-200 bg-green-50 text-green-800";
  if (action.includes("updated")) return "border-blue-200 bg-blue-50 text-blue-800";
  if (action.includes("deleted")) return "border-red-200 bg-red-50 text-red-800";
  if (action.includes("suspended")) return "border-orange-200 bg-orange-50 text-orange-800";
  if (action.includes("login")) return "border-purple-200 bg-purple-50 text-purple-800";
  if (action.includes("logout")) return "border-gray-200 bg-gray-50 text-gray-800";
  return "border-gray-200 bg-gray-50 text-gray-800";
};

const getEntityTypeIcon = (entityType: string) => {
  switch (entityType) {
    case "user":
      return <User className="w-4 h-4 text-blue-500" />;
    case "tenant":
      return <Building className="w-4 h-4 text-emerald-500" />;
    case "admin_user":
      return <User className="w-4 h-4 text-purple-500" />;
    case "system":
      return <FileText className="w-4 h-4 text-red-500" />;
    default:
      return <FileText className="w-4 h-4 text-gray-400" />;
  }
};

const formatAction = (action: string) =>
  action
    .split("_")
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

const ACTION_FILTERS = [
  { label: "All Actions", value: "all", icon: RefreshCcw, iconColor: "text-gray-500" },
  { label: "Created", value: "created", icon: PlusCircle, iconColor: "text-green-600" },
  { label: "Updated", value: "updated", icon: Edit3, iconColor: "text-blue-600" },
  { label: "Deleted", value: "deleted", icon: Trash2, iconColor: "text-red-600" },
  { label: "Suspended", value: "suspended", icon: Ban, iconColor: "text-orange-600" },
  { label: "Login", value: "login", icon: LogIn, iconColor: "text-purple-600" },
  { label: "Logout", value: "logout", icon: LogOut, iconColor: "text-gray-700" },
];

/* ------------------ Diff Viewer (UI MODERNIZED) ------------------ */

const DiffViewer = ({ changes }: { changes: AuditLogChange[] }) => {
  if (changes.length === 0) {
    return <p className="text-sm italic text-gray-400">No changes recorded</p>;
  }

  return (
    <div className="space-y-4">
      {changes.map((change, index) => (
        <div
          key={index}
          className="rounded-xl border bg-white shadow-sm p-4"
        >
          <Badge variant="outline" className="mb-3 font-mono text-xs">
            {change.field}
          </Badge>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-lg bg-red-50 p-3">
              <p className="mb-1 font-semibold text-red-600">Before</p>
              <pre className="whitespace-pre-wrap break-words">
                {JSON.stringify(change.oldValue, null, 2)}
              </pre>
            </div>
            <div className="rounded-lg bg-green-50 p-3">
              <p className="mb-1 font-semibold text-green-600">After</p>
              <pre className="whitespace-pre-wrap break-words">
                {JSON.stringify(change.newValue, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

/* ------------------ PAGE ------------------ */

export function AuditLogsPage() {
  const [logs] = useState<AuditLog[]>(mockAuditLogs);
  const [actionFilter, setActionFilter] = useState("all");
  const [search, setSearch] = useState("");

  const stats = {
    totalLogs: logs.length,
    todayLogs: logs.filter(
      l => new Date(l.timestamp).toDateString() === new Date().toDateString()
    ).length,
    uniqueAdmins: new Set(logs.map(l => l.adminUser.id)).size,
    uniqueTenants: new Set(logs.filter(l => l.tenant).map(l => l.tenant!.id)).size,
  };

  const filteredLogs = logs.filter(log => {
    const matchesSearch =
      search === "" ||
      log.adminUser.displayName.toLowerCase().includes(search.toLowerCase()) ||
      log.adminUser.email.toLowerCase().includes(search.toLowerCase()) ||
      log.entityName?.toLowerCase().includes(search.toLowerCase());

    const matchesAction =
      actionFilter === "all" || log.action.includes(actionFilter);

    return matchesSearch && matchesAction;
  });

  const columns: Column<AuditLog>[] = [
    {
      key: "timestamp",
      label: "Timestamp",
      sortable: true,
      render: value => (
        <div className="flex items-center gap-2 text-sm">
          <Clock className="w-4 h-4 text-gray-400" />
          {new Date(value).toLocaleString()}
        </div>
      ),
    },
    {
      key: "adminUser",
      label: "Admin User",
      sortable: true,
      render: u => (
        <div>
          <p className="font-medium">{u.displayName}</p>
          <p className="text-xs text-gray-500">{u.email}</p>
        </div>
      ),
    },
    {
      key: "tenant",
      label: "Tenant",
      render: t =>
        t ? (
          <div className="flex items-center gap-2 text-sm">
            <Building className="w-4 h-4 text-emerald-500" />
            {t.name}
          </div>
        ) : (
          <span className="italic text-gray-400 text-sm">System</span>
        ),
    },
    {
      key: "action",
      label: "Action",
      sortable: true,
      render: v => (
        <Badge className={cn("rounded-full px-3 py-1", getActionColor(v))}>
          {formatAction(v)}
        </Badge>
      ),
    },
    {
      key: "entityType",
      label: "Entity Type",
      sortable: true,
      render: v => (
        <div className="flex items-center gap-2 text-sm">
          {getEntityTypeIcon(v)}
          <span className="capitalize">{v.replace("_", " ")}</span>
        </div>
      ),
    },
    {
      key: "entityName",
      label: "Entity",
      render: v => <span className="font-medium text-sm">{v || "N/A"}</span>,
    },
    {
      key: "id",
      label: "Details",
      render: (_, log) => (
        <Dialog>
          <DialogTrigger asChild>
            <Button size="icon" variant="ghost">
              <Eye className="w-4 h-4" />
            </Button>
          </DialogTrigger>

          <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white/90 backdrop-blur-xl shadow-xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {getEntityTypeIcon(log.entityType)}
                Audit Log Details
              </DialogTitle>
              <DialogDescription>
                {formatAction(log.action)} on{" "}
                {log.entityType.replace("_", " ")}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  ["Timestamp", new Date(log.timestamp).toLocaleString()],
                  ["Admin User", log.adminUser.displayName],
                  ["Action", formatAction(log.action)],
                  ["Entity", log.entityName || log.entityId],
                ].map(([label, value]) => (
                  <Card key={label}>
                    <CardContent className="p-4">
                      <p className="text-xs text-gray-500">{label}</p>
                      <p className="font-medium">{value}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Changes Made</CardTitle>
                  <CardDescription>
                    Before and after values
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <DiffViewer changes={log.changes} />
                </CardContent>
              </Card>
            </div>
          </DialogContent>
        </Dialog>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      {/* Info Banner */}
      <Card className="border-blue-200 bg-blue-50/70 backdrop-blur">
        <CardContent className="p-4 flex gap-3">
          <FileText className="w-5 h-5 text-blue-600" />
          <p className="text-sm text-blue-800">
            Immutable audit trail for compliance & security monitoring.
          </p>
        </CardContent>
      </Card>

      {/* Stats */}
      {/* Activity Summary */}
<Card className="bg-white/80 backdrop-blur shadow-sm rounded-2xl">
  <CardContent className="px-6 py-4">
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-gray-700">
      <span className="font-medium text-gray-900">Last 24h:</span>

      <div className="flex items-center gap-1">
        <FileText className="w-4 h-4 text-blue-600" />
        <span className="font-medium">{stats.todayLogs}</span>
        <span className="text-gray-500">events</span>
      </div>

      <span className="text-gray-300">•</span>

      <div className="flex items-center gap-1">
        <UserCheck className="w-4 h-4 text-emerald-600" />
        <span className="font-medium">{stats.uniqueAdmins}</span>
        <span className="text-gray-500">admins</span>
      </div>

      <span className="text-gray-300">•</span>

      <div className="flex items-center gap-1">
        <Building2 className="w-4 h-4 text-indigo-600" />
        <span className="font-medium">{stats.uniqueTenants}</span>
        <span className="text-gray-500">tenants</span>
      </div>

      <span className="text-gray-300">•</span>

      <div className="flex items-center gap-1">
        <Ban className="w-4 h-4 text-red-500" />
        <span className="font-medium">0</span>
        <span className="text-gray-500">failures</span>
      </div>
    </div>
  </CardContent>
</Card>


      {/* Table */}
      <Card className="bg-white/80 backdrop-blur shadow-sm rounded-2xl">
        <CardContent className="p-0">
          <DataTable
            data={filteredLogs}
            columns={columns}
            emptyMessage="No audit logs found"
            toolbarRight={
              <Select value={actionFilter} onValueChange={setActionFilter}>
                <SelectTrigger className="h-9 w-[180px] bg-white">
                  <SelectValue placeholder="All Actions" />
                </SelectTrigger>
                <SelectContent className="bg-white shadow-xl rounded-xl">
                  {ACTION_FILTERS.map(f => {
                    const Icon = f.icon;
                    return (
                      <SelectItem key={f.value} value={f.value}>
                        <div className="flex items-center gap-2">
                          <Icon className={cn("w-4 h-4", f.iconColor)} />
                          {f.label}
                        </div>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}
