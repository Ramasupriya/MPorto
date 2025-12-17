"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { UserCog, User, Mail, Shield, Building, Lock, KeyRound, Phone, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CreateAdminUserFormData, AdminUserRole, AdminUserStatus, AccessMethod, TenantOption } from "./admin-user.types";
import { mockTenants } from "../tenants/tenant.mock";

interface CreateAdminUserCardProps {
  onSubmit: (data: CreateAdminUserFormData) => void;
  onCancel: () => void;
}

export function CreateAdminUserCard({ onSubmit, onCancel }: CreateAdminUserCardProps) {
  const [formData, setFormData] = useState<CreateAdminUserFormData>({
    displayName: "",
    email: "",
    role: "Miracle Admin",
    tenant: undefined,
    status: "Active",
    accessMethod: "invite",
    phone: "",
    notes: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Get available active tenants for tenant assignment
  const availableTenants = useMemo(() => {
    return mockTenants
      .filter(tenant => tenant.status === "Active")
      .map(tenant => ({
        id: tenant.id,
        name: tenant.name,
        key: tenant.key,
        status: tenant.status,
      }));
  }, []);

  // Reset tenant when role changes to Miracle Admin
  useEffect(() => {
    if (formData.role === "Miracle Admin") {
      setFormData(prev => ({ ...prev, tenant: undefined }));
    }
  }, [formData.role]);

  // Handle input changes
  const handleInputChange = (field: keyof CreateAdminUserFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  // Handle select changes
  const handleSelectChange = (field: keyof CreateAdminUserFormData, value: string) => {
    if (field === "role") {
      setFormData(prev => ({ ...prev, [field]: value as AdminUserRole }));
    } else if (field === "status") {
      setFormData(prev => ({ ...prev, [field]: value as AdminUserStatus }));
    } else if (field === "tenant") {
      setFormData(prev => ({ ...prev, [field]: value }));
    }

    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  // Handle radio changes
  const handleRadioChange = (field: keyof CreateAdminUserFormData, value: string) => {
    if (field === "accessMethod") {
      setFormData(prev => ({ ...prev, [field]: value as AccessMethod }));
    }
  };

  // Email validation
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Form validation
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Required fields validation
    if (!formData.displayName.trim()) {
      newErrors.displayName = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Role-specific validation
    if (formData.role !== "Miracle Admin" && !formData.tenant) {
      newErrors.tenant = "Tenant assignment is required for this role";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit(formData);
    }
  };

  // Check if tenant assignment is required
  const isTenantRequired = formData.role !== "Miracle Admin";

  // Form is valid when required fields are filled
  const isFormValid = formData.displayName.trim() &&
                     formData.email.trim() &&
                     validateEmail(formData.email) &&
                     (!isTenantRequired || formData.tenant);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="max-w-2xl mx-auto"
    >
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <UserCog className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-xl">Add Admin User</CardTitle>
              <CardDescription>
                Create a new admin user to manage the tenant application
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* SECTION 1: Basic User Information */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <User className="h-5 w-5 text-gray-600" />
                <h3 className="text-lg font-medium">Basic User Information</h3>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="displayName">
                    Full Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="displayName"
                    value={formData.displayName}
                    onChange={(e) => handleInputChange("displayName", e.target.value)}
                    placeholder="Enter the user's full name"
                    className={errors.displayName ? "border-red-500" : ""}
                  />
                  <p className="text-sm text-gray-600">
                    Displayed across the UI and audit logs to identify user actions
                  </p>
                  {errors.displayName && (
                    <p className="text-sm text-red-500">{errors.displayName}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">
                    Email Address <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="user@company.com"
                    className={errors.email ? "border-red-500" : ""}
                  />
                  <p className="text-sm text-gray-600">
                    Used as the login username and for password setup or reset
                  </p>
                  {errors.email && (
                    <p className="text-sm text-red-500">{errors.email}</p>
                  )}
                </div>
              </div>
            </div>

            {/* SECTION 2: Role & Access Control */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="h-5 w-5 text-gray-600" />
                <h3 className="text-lg font-medium">Role & Access Control</h3>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="role">
                    Role <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.role}
                    onValueChange={(value) => handleSelectChange("role", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Miracle Admin">Miracle Admin</SelectItem>
                      <SelectItem value="Tenant Admin">Tenant Admin</SelectItem>
                      <SelectItem value="Manager">Manager</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-gray-600">
                    Role determines what screens and actions the user can access
                  </p>
                </div>

                {isTenantRequired && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-2"
                  >
                    <Label htmlFor="tenant">
                      Tenant Assignment <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={formData.tenant || ""}
                      onValueChange={(value) => handleSelectChange("tenant", value)}
                    >
                      <SelectTrigger className={errors.tenant ? "border-red-500" : ""}>
                        <SelectValue placeholder="Select a tenant" />
                      </SelectTrigger>
                      <SelectContent>
                        {availableTenants.map((tenant) => (
                          <SelectItem key={tenant.id} value={tenant.name}>
                            <div className="flex items-center gap-2">
                              <Building className="h-4 w-4" />
                              {tenant.name}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-sm text-gray-600">
                      Restricts access to a specific tenant to prevent cross-tenant access
                    </p>
                    {errors.tenant && (
                      <p className="text-sm text-red-500">{errors.tenant}</p>
                    )}
                  </motion.div>
                )}
              </div>
            </div>

            {/* SECTION 3: Account Status & Security */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Lock className="h-5 w-5 text-gray-600" />
                <h3 className="text-lg font-medium">Account Status & Security</h3>
              </div>

              <div className="space-y-4">
                <div className="space-y-3">
                  <Label>
                    Account Status <span className="text-red-500">*</span>
                  </Label>
                  <RadioGroup
                    value={formData.status}
                    onValueChange={(value) => handleRadioChange("status", value)}
                    className="flex gap-6"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Active" id="active" />
                      <Label htmlFor="active" className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        Active
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Locked" id="locked" />
                      <Label htmlFor="locked" className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        Inactive / Locked
                      </Label>
                    </div>
                  </RadioGroup>
                  <p className="text-sm text-gray-600">
                    Control access without deleting the user
                  </p>
                </div>

                <div className="space-y-3">
                  <Label>
                    Initial Access Method <span className="text-red-500">*</span>
                  </Label>
                  <RadioGroup
                    value={formData.accessMethod}
                    onValueChange={(value) => handleRadioChange("accessMethod", value)}
                    className="space-y-3"
                  >
                    <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                      <RadioGroupItem value="invite" id="invite" className="mt-1" />
                      <div className="flex-1">
                        <Label htmlFor="invite" className="font-medium cursor-pointer">
                          Send Invite Email (Recommended)
                        </Label>
                        <p className="text-sm text-gray-600 mt-1">
                          Invite email ensures secure onboarding without sharing passwords
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                      <RadioGroupItem value="temporary_password" id="temp-password" className="mt-1" />
                      <div className="flex-1">
                        <Label htmlFor="temp-password" className="font-medium cursor-pointer">
                          Set Temporary Password (Admin only)
                        </Label>
                        <p className="text-sm text-gray-600 mt-1">
                          Generate a temporary password for immediate access
                        </p>
                      </div>
                    </div>
                  </RadioGroup>
                </div>
              </div>
            </div>

            {/* SECTION 4: Optional Information */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="h-5 w-5 text-gray-600" />
                <h3 className="text-lg font-medium">Optional Information</h3>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="+1 (555) 123-4567"
                  />
                  <p className="text-sm text-gray-600">
                    Used for MFA, account recovery, or security alerts
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Notes / Remarks</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange("notes", e.target.value)}
                    placeholder="Internal admin reference explaining why access was granted"
                    rows={3}
                  />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-6 border-t">
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
              <Button type="submit" disabled={!isFormValid}>
                <UserCog className="w-4 h-4 mr-2" />
                Create Admin User
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
