"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Eye, Edit, Trash2, Shield, Users, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { DataTable, Column } from "../DataTable";
import { CreateRoleCard } from "./CreateRoleCard";
import { mockRoles, getRolePermissions, mockPermissions } from "./role.mock";
import { Role, CreateRoleFormData } from "./role.types";

export function RolesPage() {
  const [roles, setRoles] = useState<Role[]>(mockRoles);
  const [showCreateCard, setShowCreateCard] = useState(false);
  const [editingRole, setEditingRole] = useState<{
    id: string;
    role_name: string;
    description: string;
    permission_ids: string[];
  } | null>(null);

  const handleView = (role: Role) => {
    console.log("View role:", role);
    // TODO: Implement view modal
  };

  const handleEdit = (role: Role) => {
    const rolePermissions = getRolePermissions(role.id);
    const permissionIds = rolePermissions.map(p => p.id);

    setEditingRole({
      id: role.id,
      role_name: role.role_name,
      description: role.description,
      permission_ids: permissionIds,
    });
    setShowCreateCard(true);
  };

  const handleDelete = (role: Role) => {
    if (role.is_system_role) {
      console.log("Cannot delete system role:", role.role_name);
      return;
    }

    if ((role.assigned_users_count || 0) > 0) {
      console.log("Cannot delete role with assigned users:", role.role_name);
      return;
    }

    console.log("Delete role:", role);
    // TODO: Implement delete confirmation
  };

  const handleCreateRole = (data: CreateRoleFormData) => {
    console.log("Create role:", data);
    // TODO: Implement role creation with API
    setShowCreateCard(false);
    setEditingRole(null);
  };

  const renderRoleName = (role: Role) => (
    <div className="flex items-center gap-2">
      <Shield className="w-4 h-4 text-gray-400" />
      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span className="font-medium text-gray-900">{role.role_name}</span>
          {role.is_system_role && (
            <Badge variant="destructive" className="text-xs">
              System Role
            </Badge>
          )}
        </div>
        {role.description && (
          <span className="text-sm text-gray-500 truncate max-w-xs">
            {role.description}
          </span>
        )}
      </div>
    </div>
  );

  const renderPermissionsCount = (role: Role) => {
    const rolePermissions = getRolePermissions(role.id);
    const count = rolePermissions.length;

    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Badge
              variant="outline"
              className="cursor-pointer hover:bg-blue-50 hover:border-blue-300 font-mono"
            >
              {count} permission{count !== 1 ? 's' : ''}
            </Badge>
          </TooltipTrigger>
          <TooltipContent side="left" className="max-w-sm">
            <div className="space-y-2">
              <p className="font-medium">Permissions:</p>
              <div className="space-y-1">
                {rolePermissions.slice(0, 5).map((permission) => (
                  <div key={permission.id} className="text-sm">
                    <span className="font-medium">{permission.resource}:</span>{' '}
                    <span className="capitalize">{permission.action}</span>
                  </div>
                ))}
                {rolePermissions.length > 5 && (
                  <p className="text-sm text-gray-500">
                    ...and {rolePermissions.length - 5} more
                  </p>
                )}
              </div>
            </div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  };

  const renderAssignedUsers = (role: Role) => {
    const count = role.assigned_users_count || 0;

    if (count === 0) {
      return (
        <div className="flex items-center justify-center">
          <Badge variant="outline" className="font-mono">
            0
          </Badge>
        </div>
      );
    }

    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex items-center justify-center gap-1 cursor-pointer">
              <Users className="w-4 h-4 text-blue-500" />
              <Badge variant="outline" className="font-mono">
                {count}
              </Badge>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>Assigned to {count} admin user{count !== 1 ? 's' : ''}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  };

  const renderActions = (role: Role) => {
    const canDelete = !role.is_system_role && (role.assigned_users_count || 0) === 0;

    return (
      <div className="flex items-center gap-1">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleView(role)}
                className="h-8 w-8 p-0"
              >
                <Eye className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>View role details</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleEdit(role)}
                className="h-8 w-8 p-0"
              >
                <Edit className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Edit role</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDelete(role)}
                className={`h-8 w-8 p-0 ${canDelete ? 'text-red-600 hover:text-red-700 hover:bg-red-50' : 'text-gray-400 cursor-not-allowed'}`}
                disabled={!canDelete}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {role.is_system_role ? (
                <p>Cannot delete system role</p>
              ) : (role.assigned_users_count || 0) > 0 ? (
                <p>Cannot delete role assigned to users</p>
              ) : (
                <p>Delete role</p>
              )}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    );
  };

  const columns: Column<Role>[] = [
    {
      key: "role_name",
      label: "Role Name",
      sortable: true,
      render: (_, role) => renderRoleName(role),
    },
    {
      key: "id",
      label: "Permissions Count",
      sortable: false,
      className: "text-center",
      render: (_, role) => renderPermissionsCount(role),
    },
    {
      key: "assigned_users_count",
      label: "Assigned Users",
      sortable: true,
      className: "text-center",
      render: (_, role) => renderAssignedUsers(role),
    },
    {
      key: "created_at",
      label: "Created Date",
      sortable: true,
      render: (value) => (
        <span className="text-sm text-gray-600">
          {new Date(value).toLocaleDateString()}
        </span>
      ),
    },
    {
      key: "updated_at",
      label: "Last Updated",
      sortable: true,
      render: (value) => (
        <span className="text-sm text-gray-600">
          {new Date(value).toLocaleDateString()}
        </span>
      ),
    },
    {
      key: "id",
      label: "Actions",
      render: (_, role) => renderActions(role),
    },
  ];

  const handleFilterChange = (filter: string) => {
    console.log("Filter changed:", filter);
    // TODO: Implement custom filtering logic
  };

  // Calculate stats
  const stats = {
    totalRoles: roles.length,
    totalPermissions: roles.reduce((sum, role) => sum + getRolePermissions(role.id).length, 0),
    totalAssignedUsers: roles.reduce((sum, role) => sum + (role.assigned_users_count || 0), 0),
    systemRoles: roles.filter(role => role.is_system_role).length,
  };

  return (
    <TooltipProvider>
      <div className="space-y-4">
        {/* Stats Cards and Add Button */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{
            opacity: showCreateCard ? 0.3 : 1,
            filter: showCreateCard ? "blur(2px)" : "blur(0px)"
          }}
          transition={{ duration: 0.3 }}
          className="flex items-start justify-between gap-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 flex-1">
            <Card>
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Roles</p>
                    <p className="text-xl font-bold text-gray-900">{stats.totalRoles}</p>
                  </div>
                  <Shield className="w-4 h-4 text-gray-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Permissions</p>
                    <p className="text-xl font-bold text-blue-600">{stats.totalPermissions}</p>
                  </div>
                  <Shield className="w-4 h-4 text-blue-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Assigned Users</p>
                    <p className="text-xl font-bold text-green-600">{stats.totalAssignedUsers}</p>
                  </div>
                  <Users className="w-4 h-4 text-green-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">System Roles</p>
                    <p className="text-xl font-bold text-purple-600">{stats.systemRoles}</p>
                  </div>
                  <AlertTriangle className="w-4 h-4 text-purple-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex-shrink-0">
            <Button
              className="flex items-center gap-2"
              onClick={() => {
                setEditingRole(null);
                setShowCreateCard(true);
              }}
            >
              <Plus className="w-4 h-4" />
              Add Role
            </Button>
          </div>
        </motion.div>

        {/* Backdrop */}
        <AnimatePresence>
          {showCreateCard && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
              onClick={() => {
                setShowCreateCard(false);
                setEditingRole(null);
              }}
            />
          )}
        </AnimatePresence>

        {/* Create/Edit Role Card */}
        <AnimatePresence>
          {showCreateCard && (
            <CreateRoleCard
              onSubmit={handleCreateRole}
              onCancel={() => {
                setShowCreateCard(false);
                setEditingRole(null);
              }}
              editData={editingRole || undefined}
            />
          )}
        </AnimatePresence>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: showCreateCard ? 0.3 : 1,
            filter: showCreateCard ? "blur(2px)" : "blur(0px)"
          }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <DataTable
            data={roles}
            columns={columns}
            searchPlaceholder="Search roles..."
            onFilterChange={handleFilterChange}
            emptyMessage="No roles found"
          />
        </motion.div>
      </div>
    </TooltipProvider>
  );
}
