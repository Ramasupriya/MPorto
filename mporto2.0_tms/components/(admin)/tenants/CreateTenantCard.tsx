"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Globe, Crown, Layers, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CreateTenantCardProps,
  CreateTenantFormData,
  TenantPlan,
} from "./tenant.types";

/* -------------------- VALIDATION CONSTANTS -------------------- */
const TENANT_KEY_REGEX = /^[A-Z0-9]{6,20}$/;
const DOMAIN_REGEX =
  /^(?!:\/\/)([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;

/* Mock existing data (replace with API later) */
const existingTenantNames = [
  "Financial Group",
  "Digital Marketing",
  "Cloud Services",
];
const existingTenantKeys = [
  "FINGRP001",
  "DIGMKT001",
  "CLOUDSRV001",
];

const timezones = [
  "America/New_York",
  "America/Los_Angeles",
  "America/Chicago",
  "Europe/London",
  "Europe/Berlin",
  "Asia/Tokyo",
  "Asia/Singapore",
  "Australia/Sydney",
];

export function CreateTenantCard({
  isOpen,
  onClose,
  onSubmit,
}: CreateTenantCardProps) {
  const [formData, setFormData] = useState<CreateTenantFormData>({
    name: "",
    key: "",
    primaryDomain: "",
    timezone: "America/New_York",
    plan: "Basic",
  });

  const [errors, setErrors] = useState<Record<string, string>>(
    {}
  );

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (
      existingTenantNames.some(
        (name) =>
          name.toLowerCase() ===
          formData.name.trim().toLowerCase()
      )
    ) {
      newErrors.name = "Tenant name already exists.";
    }

    if (!TENANT_KEY_REGEX.test(formData.key)) {
      newErrors.key = "Invalid key format.";
    } else if (
      existingTenantKeys.includes(
        formData.key.toUpperCase()
      )
    ) {
      newErrors.key = "Tenant key already exists.";
    }

    if (!DOMAIN_REGEX.test(formData.primaryDomain)) {
      newErrors.primaryDomain = "Invalid domain.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    onSubmit({
      ...formData,
      key: formData.key.toUpperCase(),
    });

    setFormData({
      name: "",
      key: "",
      primaryDomain: "",
      timezone: "America/New_York",
      plan: "Basic",
    });

    setErrors({});
    onClose();
  };

  const handleInputChange = (
    field: keyof CreateTenantFormData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <AnimatePresence>
        {isOpen && (
          <DialogContent
            className="
              sm:max-w-[600px]
              max-h-[90vh]
              overflow-y-auto
              rounded-3xl
              px-8
              py-6
              shadow-2xl
            "
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              <DialogHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-blue-100">
                    <Plus className="h-6 w-6 text-blue-600" />
                  </div>
                  <DialogTitle className="text-2xl font-semibold">
                    Create New Tenant
                  </DialogTitle>
                </div>
              </DialogHeader>

              <form
                onSubmit={handleSubmit}
                className="space-y-2"
              >
                {/* Tenant Name */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Tenant Name
                  </label>
                  <Input
                    value={formData.name}
                    onChange={(e) =>
                      handleInputChange(
                        "name",
                        e.target.value
                      )
                    }
                    required
                  />
                  {errors.name && (
                    <p className="text-sm text-red-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Tenant Key */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Tenant Key
                  </label>
                  <Input
                    value={formData.key}
                    onChange={(e) =>
                      handleInputChange(
                        "key",
                        e.target.value
                          .toUpperCase()
                          .replace(/[^A-Z0-9]/g, "")
                      )
                    }
                    placeholder="Alphanumeric only"
                    required
                  />
                  {errors.key && (
                    <p className="text-sm text-red-500">
                      {errors.key}
                    </p>
                  )}
                </div>

                {/* Primary Domain */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Primary Domain
                  </label>
                  <Input
                    value={formData.primaryDomain}
                    onChange={(e) =>
                      handleInputChange(
                        "primaryDomain",
                        e.target.value
                      )
                    }
                    required
                  />
                  {errors.primaryDomain && (
                    <p className="text-sm text-red-500">
                      {errors.primaryDomain}
                    </p>
                  )}
                </div>

{/* Timezone */}
<div className="space-y-2">
  <label className="text-sm font-medium">
    Timezone
  </label>

  <Select
    value={formData.timezone}
    onValueChange={(value) =>
      handleInputChange("timezone", value)
    }
  >
    <SelectTrigger className="h-11 rounded-lg">
      <SelectValue />
    </SelectTrigger>

    <SelectContent
      side="bottom"
      align="start"
      sideOffset={8}
      className="
        z-[500]
        max-h-[200px]
        overflow-y-auto
        rounded-xl
        border
        bg-background
        shadow-lg
      "
    >
      {timezones.map((tz) => (
        <SelectItem
          key={tz}
          value={tz}
          className="h-10 cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">
              {tz}
            </span>
          </div>
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
</div>


                {/* Plan */}
<div className="space-y-2">
  <label className="text-sm font-medium">
    Plan
  </label>

  <Select
    value={formData.plan}
    onValueChange={(value: TenantPlan) =>
      handleInputChange("plan", value)
    }
  >
    <SelectTrigger className="h-11 rounded-lg">
      <SelectValue />
    </SelectTrigger>

    <SelectContent
      side="bottom"
      align="start"
      sideOffset={8}
      className="
        z-[500]
        max-h-[160px]
        overflow-y-auto
        rounded-xl
        border
        bg-background
        shadow-lg
      "
    >
      <SelectItem value="Basic" className="h-11">
        <div className="flex items-center gap-3">
          <Square className="h-4 w-4 text-muted-foreground" />
          <span>Basic</span>
        </div>
      </SelectItem>

      <SelectItem value="Standard" className="h-11">
        <div className="flex items-center gap-3">
          <Layers className="h-4 w-4 text-blue-600" />
          <span>Standard</span>
        </div>
      </SelectItem>

      <SelectItem value="Premium " className="h-11">
        <div className="flex items-center gap-3">
          <Crown className="h-4 w-4 text-purple-600" />
          <span>Premium </span>
        </div>
      </SelectItem>
    </SelectContent>
  </Select>
</div>

                <DialogFooter className="pt-6">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onClose}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="h-11 px-10 rounded-xl"
                  >
                    Save
                  </Button>
                </DialogFooter>
              </form>
            </motion.div>
          </DialogContent>
        )}
      </AnimatePresence>
    </Dialog>
  );
}
