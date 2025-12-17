"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Shield,
  ChevronDown,
  ChevronRight,
  CheckSquare,
  Square,
  Users,
  Building,
  Package,
  CreditCard,
  FileText,
  Settings,
  Zap,
  Globe,
  DollarSign,
  Lock,
  CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { CreateRoleFormData, PermissionGroup, Permission } from "./role.types";
import { getPermissionGroups, mockPermissions } from "./role.mock";

interface CreateRoleCardProps {
  onSubmit: (data: CreateRoleFormData) => void;
  onCancel: () => void;
  editData?: {
    id: string;
    role_name: string;
    description: string;
    permission_ids: string[];
  };
}

const resourceIcons: Record<string, any> = {
  "Tenants": Building,
  "Modules": Package,
  "Plans": CreditCard,
  "Admin Users": Users,
  "Roles": Shield,
  "Audit Logs": FileText,
  "Jobs": Zap,
  "Domains": Globe,
  "System Settings": Settings,
  "Billing": DollarSign,
  "Security": Lock,
  "Compliance": CheckCircle,
};

export function CreateRoleCard({ onSubmit, onCancel, editData }: CreateRoleCardProps) {
  const [formData, setFormData] = useState<CreateRoleFormData>({
    role_name: editData?.role_name || "",
    description: editData?.description || "",
    permission_ids: editData?.permission_ids || [],
  });

  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const [errors, setErrors] = useState<Record<string, string>>({});

  const permissionGroups = useMemo(() => getPermissionGroups(), []);

  // Calculate permission stats
  const permissionStats = useMemo(() => {
    const totalPermissions = mockPermissions.length;
    const selectedPermissions = formData.permission_ids.length;
    const selectedPercentage = totalPermissions > 0 ? (selectedPermissions / totalPermissions) * 100 : 0;

    return {
      total: totalPermissions,
      selected: selectedPermissions,
      percentage: Math.round(selectedPercentage),
    };
  }, [formData.permission_ids]);

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    const newErrors: Record<string, string> = {};

    if (!formData.role_name.trim()) {
      newErrors.role_name = "Role name is required";
    }

    // Check for unique role name (in real app, this would be an API call)
    // For now, just basic validation

    if (formData.permission_ids.length === 0) {
      newErrors.permissions = "At least one permission must be selected";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSubmit(formData);
    }
  };

  // Handle input changes
  const handleInputChange = (field: keyof CreateRoleFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  // Handle permission toggle
  const handlePermissionToggle = (permissionId: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      permission_ids: checked
        ? [...prev.permission_ids, permissionId]
        : prev.permission_ids.filter(id => id !== permissionId)
    }));
    if (errors.permissions) {
      setErrors(prev => ({ ...prev, permissions: "" }));
    }
  };

  // Handle resource select all
  const handleResourceSelectAll = (resourcePermissions: Permission[], checked: boolean) => {
    const permissionIds = resourcePermissions.map(p => p.id);
    setFormData(prev => ({
      ...prev,
      permission_ids: checked
        ? [...new Set([...prev.permission_ids, ...permissionIds])]
        : prev.permission_ids.filter(id => !permissionIds.includes(id))
    }));
  };

  // Handle select all permissions
  const handleSelectAllPermissions = (checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      permission_ids: checked ? mockPermissions.map(p => p.id) : []
    }));
  };

  // Check if resource is fully selected
  const isResourceFullySelected = (resourcePermissions: Permission[]) => {
    return resourcePermissions.every(p => formData.permission_ids.includes(p.id));
  };

  // Check if resource is partially selected
  const isResourcePartiallySelected = (resourcePermissions: Permission[]) => {
    const selectedCount = resourcePermissions.filter(p => formData.permission_ids.includes(p.id)).length;
    return selectedCount > 0 && selectedCount < resourcePermissions.length;
  };

  // Toggle section expansion
  const toggleSection = (resource: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(resource)) {
      newExpanded.delete(resource);
    } else {
      newExpanded.add(resource);
    }
    setExpandedSections(newExpanded);
  };

  // Expand all sections with selected permissions
  useEffect(() => {
    const resourcesWithPermissions = new Set(
      mockPermissions
        .filter(p => formData.permission_ids.includes(p.id))
        .map(p => p.resource)
    );
    setExpandedSections(prev => new Set([...prev, ...resourcesWithPermissions]));
  }, [formData.permission_ids]);

  const isFormValid = formData.role_name.trim() && formData.permission_ids.length > 0;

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
              <Shield className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-xl">
                {editData ? "Edit Role" : "Create New Role"}
              </CardTitle>
              <CardDescription>
                Define a role with specific permissions for admin access control
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Role Details Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="h-5 w-5 text-gray-600" />
                <h3 className="text-lg font-medium">Role Details</h3>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Role Name <span className="text-red-500">*</span>
                  </label>
                  <Input
                    value={formData.role_name}
                    onChange={(e) => handleInputChange("role_name", e.target.value)}
                    placeholder="Enter role name"
                    className={errors.role_name ? "border-red-500" : ""}
                  />
                  {errors.role_name && (
                    <p className="text-sm text-red-500">{errors.role_name}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Description</label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    placeholder="Describe the role's purpose and scope"
                    rows={3}
                  />
                </div>
              </div>
            </div>

            {/* Permissions Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-gray-600" />
                  <h3 className="text-lg font-medium">Permissions Configuration</h3>
                </div>

                <div className="flex items-center gap-4">
                  <Badge variant="outline" className="font-mono">
                    {permissionStats.selected} / {permissionStats.total} selected
                  </Badge>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="select-all"
                      checked={permissionStats.selected === permissionStats.total}
                      onCheckedChange={(checked: boolean) => handleSelectAllPermissions(checked)}
                    />
                    <label htmlFor="select-all" className="text-sm font-medium">
                      Select All Permissions
                    </label>
                  </div>
                </div>
              </div>

              {errors.permissions && (
                <p className="text-sm text-red-500">{errors.permissions}</p>
              )}

              <div className="space-y-3">
                {permissionGroups.map((group) => {
                  const IconComponent = resourceIcons[group.resource] || Shield;
                  const isFullySelected = isResourceFullySelected(group.permissions);
                  const isPartiallySelected = isResourcePartiallySelected(group.permissions);
                  const isExpanded = expandedSections.has(group.resource);

                  return (
                    <Card key={group.resource} className="border-l-4 border-l-blue-500">
                      <Collapsible open={isExpanded} onOpenChange={() => toggleSection(group.resource)}>
                        <CollapsibleTrigger asChild>
                          <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 rounded-t-lg">
                            <div className="flex items-center gap-3">
                              <IconComponent className="h-5 w-5 text-blue-600" />
                              <div>
                                <h4 className="font-medium">{group.resource}</h4>
                                <p className="text-sm text-gray-600">
                                  {group.permissions.length} permissions available
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-3">
                              <Badge variant="secondary" className="text-xs">
                                {group.permissions.filter(p => formData.permission_ids.includes(p.id)).length} selected
                              </Badge>

                              <div className="flex items-center space-x-2">
                                <Checkbox
                                  checked={isFullySelected}
                                  onCheckedChange={(checked: boolean) => handleResourceSelectAll(group.permissions, checked)}
                                  onClick={(e: React.MouseEvent) => e.stopPropagation()}
                                />
                                <span className="text-sm">Select All</span>
                              </div>

                              {isExpanded ? (
                                <ChevronDown className="h-4 w-4 text-gray-500" />
                              ) : (
                                <ChevronRight className="h-4 w-4 text-gray-500" />
                              )}
                            </div>
                          </div>
                        </CollapsibleTrigger>

                        <CollapsibleContent>
                          <div className="px-4 pb-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {group.permissions.map((permission) => (
                                <div key={permission.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                                  <Checkbox
                                    id={permission.id}
                                    checked={formData.permission_ids.includes(permission.id)}
                                    onCheckedChange={(checked: boolean) => handlePermissionToggle(permission.id, checked)}
                                  />
                                  <div className="flex-1">
                                    <label htmlFor={permission.id} className="text-sm font-medium capitalize">
                                      {permission.action}
                                    </label>
                                    <p className="text-xs text-gray-500">
                                      Can {permission.action} {group.resource.toLowerCase()}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </CollapsibleContent>
                      </Collapsible>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-6 border-t">
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
              <Button type="submit" disabled={!isFormValid}>
                <Plus className="w-4 h-4 mr-2" />
                {editData ? "Update Role" : "Create Role"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
