"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, MoreHorizontal, Shield, AlertTriangle, UserCog, KeyRound, UserX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { DataTable, Column } from "../DataTable";
import { CreateAdminUserCard } from "./CreateAdminUserCard";
import { mockAdminUsers, getCurrentUser, canDeactivateUser } from "./admin-user.mock";
import { AdminUser, CreateAdminUserFormData } from "./admin-user.types";

const getRoleColor = (role: string) => {
  switch (role) {
    case "Miracle Admin":
      return "border-purple-200 bg-purple-50 text-purple-800";
    default:
      return "border-gray-200 bg-gray-50 text-gray-800";
  }
};

const formatRelativeTime = (date: Date | null) => {
  if (!date) return "Never";

  const now = new Date();
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

  if (diffInHours < 1) return "Just now";
  if (diffInHours < 24) return `${diffInHours}h ago`;

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `${diffInDays}d ago`;

  const diffInWeeks = Math.floor(diffInDays / 7);
  if (diffInWeeks < 4) return `${diffInWeeks}w ago`;

  return date.toLocaleDateString();
};

export function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>(mockAdminUsers);
  const [showCreateCard, setShowCreateCard] = useState(false);
  const currentUser = useMemo(() => getCurrentUser(), []);

  const handleView = (user: AdminUser) => {
    console.log("View user:", user);
    // TODO: Implement view modal
  };

  const handleEdit = (user: AdminUser) => {
    console.log("Edit user:", user);
    // TODO: Implement edit modal
  };

  const handleToggleStatus = (user: AdminUser) => {
    console.log("Toggle status for:", user);
    // TODO: Implement status toggle
  };

  const handleDelete = (user: AdminUser) => {
    console.log("Delete user:", user);
    // TODO: Implement delete confirmation
  };

  const handleManageRoles = (user: AdminUser) => {
    console.log("Manage roles for:", user);
    // TODO: Implement role management
  };

  const columns: Column<AdminUser>[] = [
    {
      key: "displayName",
      label: "Full Name",
      sortable: true,
      render: (value, user) => (
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="font-medium text-gray-900">{value}</span>
            {user.isCurrentUser && (
              <Badge variant="outline" className="text-xs border-blue-200 text-blue-800 bg-blue-50">
                You
              </Badge>
            )}
          </div>
          <span className="text-sm text-gray-500">{user.email}</span>
        </div>
      ),
    },
    {
      key: "role",
      label: "Role",
      sortable: true,
      render: (value) => (
        <Badge
          variant="outline"
          className={`text-xs ${getRoleColor(value)}`}
        >
          {value}
        </Badge>
      ),
    },
    {
      key: "tenant",
      label: "Tenant",
      sortable: true,
      render: (value) => (
        <span className="text-sm text-gray-600">
          {value || "Global"}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (value) => (
        <Badge
          variant={value === "Active" ? "default" : "secondary"}
          className={
            value === "Active"
              ? "bg-green-100 text-green-800 hover:bg-green-100"
              : "bg-red-100 text-red-800 hover:bg-red-100"
          }
        >
          {value}
        </Badge>
      ),
    },
    {
      key: "lastLogin",
      label: "Last Login",
      sortable: true,
      render: (value) => (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <span className="text-sm text-gray-600 cursor-help">
                {formatRelativeTime(value)}
              </span>
            </TooltipTrigger>
            <TooltipContent>
              <p>{value ? new Date(value).toLocaleString() : "Never logged in"}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      ),
    },
    {
      key: "createdAt",
      label: "Created Date",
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
      render: (_, user) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem onClick={() => handleManageRoles(user)}>
              <UserCog className="w-4 h-4 mr-2" />
              Edit Role
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleToggleStatus(user)}>
              <KeyRound className="w-4 h-4 mr-2" />
              Reset Password
            </DropdownMenuItem>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <DropdownMenuItem
                    onClick={() => handleDelete(user)}
                    disabled={!canDeactivateUser(user.id)}
                    className="text-red-600 focus:text-red-600"
                  >
                    <UserX className="w-4 h-4 mr-2" />
                    Deactivate
                  </DropdownMenuItem>
                </TooltipTrigger>
                {!canDeactivateUser(user.id) && (
                  <TooltipContent>
                    <p>
                      {user.isCurrentUser
                        ? "Cannot deactivate yourself"
                        : "Cannot deactivate last Super Admin"
                      }
                    </p>
                  </TooltipContent>
                )}
              </Tooltip>
            </TooltipProvider>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  const filterOptions = [
    { label: "All", value: "all" },
    { label: "Active", value: "Active" },
    { label: "Locked", value: "Locked" },
  ];

  const handleFilterChange = (filter: string) => {
    console.log("Filter changed:", filter);
    // TODO: Implement custom filtering logic
  };

  // Stats calculations
  const stats = useMemo(() => {
    const active = users.filter(u => u.status === "Active").length;
    const locked = users.filter(u => u.status === "Locked").length;
    const miracleAdmins = users.filter(u => u.role === "Miracle Admin").length;
    const total = users.length;

    return { active, locked, miracleAdmins, total };
  }, [users]);

  return (
    <div className="space-y-6">
      {/* Warning for restrictions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5" />
              <div className="text-sm text-amber-800">
                <p className="font-medium mb-1">Important Restrictions:</p>
                <ul className="space-y-1 text-xs">
                  <li>• You cannot disable or delete yourself</li>
                  <li>• At least one SuperAdmin must remain active</li>
                  <li>• Last SuperAdmin cannot be deleted</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Cards and Add Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="flex items-start justify-between gap-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 flex-1">
          <Card>
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Users</p>
                  <p className="text-xl font-bold text-gray-900">{stats.total}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active</p>
                  <p className="text-xl font-bold text-green-600">{stats.active}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Locked</p>
                  <p className="text-xl font-bold text-red-600">{stats.locked}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Miracle Admins</p>
                  <p className="text-xl font-bold text-purple-600">{stats.miracleAdmins}</p>
                </div>
                <Shield className="w-4 h-4 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex-shrink-0">
          <Button
            className="flex items-center gap-2"
            onClick={() => setShowCreateCard(true)}
          >
            <Plus className="w-4 h-4" />
            Add Admin User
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
            onClick={() => setShowCreateCard(false)}
          />
        )}
      </AnimatePresence>

      {/* Create Admin User Card */}
      <AnimatePresence>
        {showCreateCard && (
          <CreateAdminUserCard
            onSubmit={(data) => {
              console.log("Create admin user:", data);
              // TODO: Implement user creation with API
              setShowCreateCard(false);
            }}
            onCancel={() => setShowCreateCard(false)}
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
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        <DataTable
          data={users}
          columns={columns}
          searchPlaceholder="Search admin users..."
          filterOptions={filterOptions}
          onFilterChange={handleFilterChange}
          emptyMessage="No admin users found"
        />
      </motion.div>
    </div>
  );
}
