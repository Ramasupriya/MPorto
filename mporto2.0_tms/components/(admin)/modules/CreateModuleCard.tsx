"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Settings, Shield, Eye, Palette, Route, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CreateModuleFormData } from "./module.types";

interface CreateModuleCardProps {
  onSubmit: (data: CreateModuleFormData) => void;
  onCancel: () => void;
}

const availablePermissions = [
  { id: "view", label: "View", description: "Read access to module data" },
  { id: "create", label: "Create", description: "Create new records" },
  { id: "edit", label: "Edit", description: "Modify existing records" },
  { id: "delete", label: "Delete", description: "Remove records" },
  { id: "approve", label: "Approve", description: "Approve workflows" },
  { id: "export", label: "Export", description: "Export data" },
];

const availablePlans = ["Basic", "Business", "Enterprise"];

const availableIcons = [
  "Building", "CreditCard", "Users", "Shield", "FileText",
  "Settings", "Database", "Mail", "BarChart", "Lock"
];

export function CreateModuleCard({ onSubmit, onCancel }: CreateModuleCardProps) {
  const [formData, setFormData] = useState<CreateModuleFormData>({
    name: "",
    code: "",
    description: "",
    status: "Active",
    globalModule: false,
    tenantConfigurable: false,
    permissions: ["View"],
    menuDisplayName: "",
    iconSelector: "Settings",
    routePath: "",
    planAssignment: [],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Transform permissions to proper case
    const transformedData = {
      ...formData,
      permissions: formData.permissions.map(p => p.charAt(0).toUpperCase() + p.slice(1)),
      code: formData.code.toUpperCase(),
    };
    onSubmit(transformedData);
  };

  const handlePermissionChange = (permission: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      permissions: checked
        ? [...prev.permissions, permission]
        : prev.permissions.filter(p => p !== permission)
    }));
  };

  const handlePlanChange = (plan: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      planAssignment: checked
        ? [...prev.planAssignment, plan]
        : prev.planAssignment.filter(p => p !== plan)
    }));
  };

  const isFormValid = formData.name && formData.code;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="max-w-4xl mx-auto"
    >
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Plus className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-xl">Create New Module</CardTitle>
              <CardDescription>
                Define a functional area of the application
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Module Basics */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Settings className="h-5 w-5 text-gray-600" />
                <h3 className="text-lg font-medium">Module Basics</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Module Name *</label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Display name used across the admin UI"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Module Code *</label>
                  <Input
                    value={formData.code}
                    onChange={(e) => setFormData(prev => ({ ...prev, code: e.target.value.toUpperCase() }))}
                    placeholder="Unique system identifier"
                    required
                  />
                  <p className="text-xs text-gray-500">Immutable once created</p>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Explain what this module enables"
                  rows={3}
                />
              </div>
            </div>

            {/* Status & Type */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="h-5 w-5 text-gray-600" />
                <h3 className="text-lg font-medium">Status & Type</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Status</label>
                  <Select
                    value={formData.status}
                    onValueChange={(value: any) => setFormData(prev => ({ ...prev, status: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Inactive">Inactive</SelectItem>
                      <SelectItem value="Deprecated">Deprecated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="global-module"
                    checked={formData.globalModule}
                    onCheckedChange={(checked: boolean) => setFormData(prev => ({ ...prev, globalModule: checked }))}
                  />
                  <div className="space-y-1">
                    <label htmlFor="global-module" className="text-sm font-medium">
                      Global Module
                    </label>
                    <p className="text-xs text-gray-500">Always enabled for all tenants</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="tenant-configurable"
                    checked={formData.tenantConfigurable}
                    onCheckedChange={(checked: boolean) => setFormData(prev => ({ ...prev, tenantConfigurable: checked }))}
                  />
                  <div className="space-y-1">
                    <label htmlFor="tenant-configurable" className="text-sm font-medium">
                      Tenant Configurable
                    </label>
                    <p className="text-xs text-gray-500">Allows tenant-level settings</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Permissions */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Eye className="h-5 w-5 text-gray-600" />
                <h3 className="text-lg font-medium">Permissions</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {availablePermissions.map((permission) => (
                  <div key={permission.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                    <Checkbox
                      id={permission.id}
                      checked={formData.permissions.includes(permission.label)}
                      onCheckedChange={(checked: boolean) => handlePermissionChange(permission.label, checked)}
                    />
                    <div className="space-y-1">
                      <label htmlFor={permission.id} className="text-sm font-medium">
                        {permission.label}
                      </label>
                      <p className="text-xs text-gray-500">{permission.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* UI Metadata */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Palette className="h-5 w-5 text-gray-600" />
                <h3 className="text-lg font-medium">UI Metadata</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Menu Display Name</label>
                  <Input
                    value={formData.menuDisplayName}
                    onChange={(e) => setFormData(prev => ({ ...prev, menuDisplayName: e.target.value }))}
                    placeholder="Name shown in navigation"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Icon Selector</label>
                  <Select
                    value={formData.iconSelector}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, iconSelector: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {availableIcons.map((icon) => (
                        <SelectItem key={icon} value={icon}>
                          {icon}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Route Path</label>
                  <Input
                    value={formData.routePath}
                    onChange={(e) => setFormData(prev => ({ ...prev, routePath: e.target.value }))}
                    placeholder="/example-route"
                  />
                  <p className="text-xs text-gray-500">e.g., /tenants</p>
                </div>
              </div>
            </div>

            {/* Plan Assignment */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="h-5 w-5 text-gray-600" />
                <h3 className="text-lg font-medium">Plan Assignment</h3>
              </div>

              <div className="space-y-3">
                <p className="text-sm text-gray-600">Select which plans can access this module:</p>
                <div className="flex flex-wrap gap-3">
                  {availablePlans.map((plan) => (
                    <div key={plan} className="flex items-center space-x-2">
                      <Checkbox
                        id={`plan-${plan}`}
                        checked={formData.planAssignment.includes(plan)}
                        onCheckedChange={(checked: boolean) => handlePlanChange(plan, checked)}
                      />
                      <label htmlFor={`plan-${plan}`} className="text-sm font-medium">
                        {plan}
                      </label>
                    </div>
                  ))}
                </div>
                {formData.planAssignment.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {formData.planAssignment.map((plan) => (
                      <Badge key={plan} variant="secondary">
                        {plan}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-6 border-t">
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
              <Button type="submit" disabled={!isFormValid}>
                <Plus className="w-4 h-4 mr-2" />
                Create Module
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
