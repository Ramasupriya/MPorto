"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, ChevronDown, ChevronRight, FileText, Clock, User, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DataTable, Column } from "../DataTable";
import { mockAuditLogs } from "./audit-log.mock";
import { AuditLog, AuditLogChange } from "./audit-log.types";

const getActionColor = (action: string) => {
  if (action.includes('created')) return "border-green-200 bg-green-50 text-green-800";
  if (action.includes('updated')) return "border-blue-200 bg-blue-50 text-blue-800";
  if (action.includes('deleted')) return "border-red-200 bg-red-50 text-red-800";
  if (action.includes('suspended')) return "border-orange-200 bg-orange-50 text-orange-800";
  if (action.includes('login')) return "border-purple-200 bg-purple-50 text-purple-800";
  if (action.includes('logout')) return "border-gray-200 bg-gray-50 text-gray-800";
  return "border-gray-200 bg-gray-50 text-gray-800";
};

const getEntityTypeIcon = (entityType: string) => {
  switch (entityType) {
    case "user":
      return <User className="w-4 h-4 text-blue-500" />;
    case "tenant":
      return <Building className="w-4 h-4 text-green-500" />;
    case "admin_user":
      return <User className="w-4 h-4 text-purple-500" />;
    case "system":
      return <FileText className="w-4 h-4 text-red-500" />;
    default:
      return <FileText className="w-4 h-4 text-gray-500" />;
  }
};

const formatAction = (action: string) => {
  return action.split('_').map(word =>
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ');
};

const DiffViewer = ({ changes }: { changes: AuditLogChange[] }) => {
  if (changes.length === 0) return <p className="text-gray-500 italic">No changes recorded</p>;

  return (
    <div className="space-y-2">
      {changes.map((change, index) => (
        <div key={index} className="border rounded-lg p-3 bg-gray-50">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="font-mono text-xs">
              {change.field}
            </Badge>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-red-600 font-medium mb-1">Before:</div>
              <pre className="bg-red-50 p-2 rounded text-xs overflow-x-auto whitespace-pre-wrap break-words">
                {JSON.stringify(change.oldValue, null, 2)}
              </pre>
            </div>
            <div>
              <div className="text-green-600 font-medium mb-1">After:</div>
              <pre className="bg-green-50 p-2 rounded text-xs overflow-x-auto whitespace-pre-wrap break-words">
                {JSON.stringify(change.newValue, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export function AuditLogsPage() {
  const [logs] = useState<AuditLog[]>(mockAuditLogs);
  const [expandedLogs, setExpandedLogs] = useState<Set<string>>(new Set());

  const toggleLogExpansion = (logId: string) => {
    const newExpanded = new Set(expandedLogs);
    if (newExpanded.has(logId)) {
      newExpanded.delete(logId);
    } else {
      newExpanded.add(logId);
    }
    setExpandedLogs(newExpanded);
  };

  const columns: Column<AuditLog>[] = [
    {
      key: "timestamp",
      label: "Timestamp",
      sortable: true,
      render: (value) => (
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-gray-400" />
          <span className="text-sm">
            {new Date(value).toLocaleString()}
          </span>
        </div>
      ),
    },
    {
      key: "adminUser",
      label: "Admin User",
      sortable: true,
      render: (adminUser) => (
        <div className="flex flex-col">
          <span className="font-medium text-gray-900">{adminUser.displayName}</span>
          <span className="text-xs text-gray-500">{adminUser.email}</span>
        </div>
      ),
    },
    {
      key: "tenant",
      label: "Tenant",
      sortable: false,
      render: (tenant) => tenant ? (
        <div className="flex items-center gap-2">
          <Building className="w-4 h-4 text-green-500" />
          <span className="text-sm">{tenant.name}</span>
        </div>
      ) : (
        <span className="text-gray-400 italic text-sm">System</span>
      ),
    },
    {
      key: "action",
      label: "Action",
      sortable: true,
      render: (value) => (
        <Badge variant="outline" className={getActionColor(value)}>
          {formatAction(value)}
        </Badge>
      ),
    },
    {
      key: "entityType",
      label: "Entity Type",
      sortable: true,
      render: (value) => (
        <div className="flex items-center gap-2">
          {getEntityTypeIcon(value)}
          <span className="capitalize text-sm">{value.replace('_', ' ')}</span>
        </div>
      ),
    },
    {
      key: "entityName",
      label: "Entity",
      sortable: true,
      render: (value) => (
        <span className="text-sm font-medium">{value || "N/A"}</span>
      ),
    },
    {
      key: "id",
      label: "Details",
      render: (_, log) => (
        <Dialog>
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
            >
              <Eye className="w-4 h-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {getEntityTypeIcon(log.entityType)}
                Audit Log Details
              </DialogTitle>
              <DialogDescription>
                {formatAction(log.action)} performed on {log.entityType.replace('_', ' ')}
                {log.entityName && ` "${log.entityName}"`}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="text-sm text-gray-600 mb-1">Timestamp</div>
                    <div className="font-medium">
                      {new Date(log.timestamp).toLocaleString()}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-sm text-gray-600 mb-1">Admin User</div>
                    <div className="font-medium">{log.adminUser.displayName}</div>
                    <div className="text-sm text-gray-600">{log.adminUser.email}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-sm text-gray-600 mb-1">Action</div>
                    <Badge variant="outline" className={getActionColor(log.action)}>
                      {formatAction(log.action)}
                    </Badge>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-sm text-gray-600 mb-1">Entity</div>
                    <div className="font-medium">{log.entityName || log.entityId}</div>
                    <div className="text-sm text-gray-600 capitalize">
                      {log.entityType.replace('_', ' ')}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Changes */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Changes Made</CardTitle>
                  <CardDescription>
                    Before and after values for all modified fields
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <DiffViewer changes={log.changes} />
                </CardContent>
              </Card>

              {/* Metadata */}
              {(log.ipAddress || log.userAgent) && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Request Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {log.ipAddress && (
                      <div>
                        <div className="text-sm text-gray-600 mb-1">IP Address</div>
                        <div className="font-mono text-sm bg-gray-100 p-2 rounded">
                          {log.ipAddress}
                        </div>
                      </div>
                    )}
                    {log.userAgent && (
                      <div>
                        <div className="text-sm text-gray-600 mb-1">User Agent</div>
                        <div className="font-mono text-xs bg-gray-100 p-2 rounded break-words">
                          {log.userAgent}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          </DialogContent>
        </Dialog>
      ),
    },
  ];

  const filterOptions = [
    { label: "All Actions", value: "all" },
    { label: "Created", value: "created" },
    { label: "Updated", value: "updated" },
    { label: "Deleted", value: "deleted" },
    { label: "Suspended", value: "suspended" },
    { label: "Login/Logout", value: "auth" },
  ];

  const handleFilterChange = (filter: string) => {
    console.log("Filter changed:", filter);
    // TODO: Implement custom filtering logic
  };

  // Stats calculations
  const stats = {
    totalLogs: logs.length,
    todayLogs: logs.filter(log =>
      new Date(log.timestamp).toDateString() === new Date().toDateString()
    ).length,
    uniqueAdmins: new Set(logs.map(log => log.adminUser.id)).size,
    uniqueTenants: new Set(logs.filter(log => log.tenant).map(log => log.tenant!.id)).size,
  };

  return (
    <div className="space-y-6">
      {/* Warning */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-blue-600 mt-0.5" />
              <div className="text-sm text-blue-800">
                <p className="font-medium mb-1">Read-Only Audit Trail</p>
                <p className="text-xs">
                  This page displays a complete, immutable record of all administrative actions
                  for compliance and security monitoring purposes.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Logs</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalLogs}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Today's Activity</p>
                <p className="text-2xl font-bold text-blue-600">{stats.todayLogs}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Admins</p>
                <p className="text-2xl font-bold text-green-600">{stats.uniqueAdmins}</p>
              </div>
              <User className="w-5 h-5 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Tenants Affected</p>
                <p className="text-2xl font-bold text-purple-600">{stats.uniqueTenants}</p>
              </div>
              <Building className="w-5 h-5 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        <DataTable
          data={logs}
          columns={columns}
          searchPlaceholder="Search audit logs..."
          filterOptions={filterOptions}
          onFilterChange={handleFilterChange}
          emptyMessage="No audit logs found"
        />
      </motion.div>
    </div>
  );
}
