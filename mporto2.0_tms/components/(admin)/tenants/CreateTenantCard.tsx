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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      name: "",
      key: "",
      primaryDomain: "",
      timezone: "America/New_York",
      plan: "Basic",
    });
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
          <DialogContent className="
  sm:max-w-[500px]
  max-h-[85vh]
  overflow-y-auto
  rounded-3xl
  shadow-2xl
">

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
            >
              <DialogHeader>
                <div className="flex items-center gap-3">
                  {/* <div className="p-2 bg-blue-100 rounded-lg">
                    <Plus className="h-6 w-6 text-blue-600" />
                  </div> */}
                  <DialogTitle className="text-xl font-semibold">
                    Create New Tenant
                  </DialogTitle>
                </div>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="space-y-4 py-4">
                {/* Tenant Name */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Tenant Name</label>
                  <Input
                    value={formData.name}
                    onChange={(e) =>
                      handleInputChange("name", e.target.value)
                    }
                    placeholder="Enter tenant name"
                    required
                  />
                </div>

                {/* Tenant Key */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Tenant Key</label>
                  <Input
                    value={formData.key}
                    onChange={(e) =>
                      handleInputChange("key", e.target.value)
                    }
                    placeholder="Enter unique tenant key"
                    required
                  />
                </div>

                {/* Domain */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Primary Domain
                  </label>
                  <Input
                    value={formData.primaryDomain}
                    onChange={(e) =>
                      handleInputChange("primaryDomain", e.target.value)
                    }
                    placeholder="example.com"
                    required
                  />
                </div>

                {/* Timezone */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Timezone</label>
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
        <span className="text-sm">{tz}</span>
      </div>
    </SelectItem>
  ))}
</SelectContent>

                  </Select>
                </div>

                {/* Plan */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Plan</label>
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

  <SelectItem value="Professional" className="h-11">
    <div className="flex items-center gap-3">
      <Layers className="h-4 w-4 text-blue-600" />
      <span>Professional</span>
    </div>
  </SelectItem>

  <SelectItem value="Enterprise" className="h-11">
    <div className="flex items-center gap-3">
      <Crown className="h-4 w-4 text-purple-600" />
      <span>Enterprise</span>
    </div>
  </SelectItem>
</SelectContent>

                  </Select>
                </div>

                <DialogFooter className="pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onClose}
                  >
                    Cancel
                  </Button>
                <Button
  type="submit"
  className="h-10 px-8 text-sm font-medium rounded-lg"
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
