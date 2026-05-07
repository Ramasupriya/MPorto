"use client";

// ================= IMPORTS =================
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus, Search, Filter, Settings, Star, Globe, Lock,
  ChevronDown, ChevronRight, Eye, Edit, Trash2,
  ToggleLeft, ToggleRight, MoreHorizontal
} from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";

import { Shield, Palette, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

// ================= TYPES =================
type ModuleStatus = 'Active' | 'Inactive' | 'Deprecated';

interface SubFeature {
  id: string;
  featureId: string;
  name: string;
  description: string;
  displayOrder: number;
  isCoreDefault?: boolean;
  status: ModuleStatus;
  createdAt: Date;
  updatedAt: Date;
}

interface Feature {
  id: string;
  moduleId: string;
  name: string;
  description: string;
  displayOrder: number;
  isCoreDefault: boolean;
  status: ModuleStatus;
  createdAt: Date;
  updatedAt: Date;
  subFeatures?: SubFeature[];
  isExpanded?: boolean;
}

interface Module {
  id: string;
  name: string;
  code: string;
  description: string;
  displayOrder: number;
  isPublic: boolean;
  status: ModuleStatus;
  globalModule: boolean;
  tenantConfigurable: boolean;
  permissions: string[];
  menuDisplayName: string;
  iconSelector: string;
  routePath: string;
  planAssignment: string[];
  createdAt: Date;
  updatedAt: Date;
  features?: Feature[];
  isExpanded?: boolean;
}

// ================= MOCK DATA =================
// ================= FULL MOCK DATA =================

// ---------- SUB FEATURES ----------
const mockSubFeatures: SubFeature[] = [
  {
    id: "subfeature-001",
    featureId: "feature-001",
    name: "Route Optimization",
    description: "AI-powered route planning and optimization",
    displayOrder: 1,
    isCoreDefault: true,
    status: "Active",
    createdAt: new Date("2024-02-01T10:00:00Z"),
    updatedAt: new Date("2024-12-01T10:00:00Z"),
  },
  {
    id: "subfeature-002",
    featureId: "feature-001",
    name: "Real-time Tracking",
    description: "GPS tracking and location updates",
    displayOrder: 2,
    isCoreDefault: true,
    status: "Active",
    createdAt: new Date("2024-02-01T10:00:00Z"),
    updatedAt: new Date("2024-12-01T10:00:00Z"),
  },
  {
    id: "subfeature-003",
    featureId: "feature-002",
    name: "Digital POD",
    description: "Electronic proof of delivery",
    displayOrder: 1,
    isCoreDefault: false,
    status: "Active",
    createdAt: new Date("2024-02-01T10:00:00Z"),
    updatedAt: new Date("2024-12-01T10:00:00Z"),
  },
  {
    id: "subfeature-004",
    featureId: "feature-002",
    name: "Barcode Scanning",
    description: "QR code and barcode scanning capabilities",
    displayOrder: 2,
    isCoreDefault: false,
    status: "Active",
    createdAt: new Date("2024-02-01T10:00:00Z"),
    updatedAt: new Date("2024-12-01T10:00:00Z"),
  },
  {
    id: "subfeature-005",
    featureId: "feature-003",
    name: "Appointment Scheduling",
    description: "Dock appointment booking system",
    displayOrder: 1,
    isCoreDefault: true,
    status: "Active",
    createdAt: new Date("2024-02-02T10:00:00Z"),
    updatedAt: new Date("2024-12-01T10:00:00Z"),
  },
  {
    id: "subfeature-006",
    featureId: "feature-004",
    name: "Load Balancing",
    description: "Intelligent load distribution across docks",
    displayOrder: 1,
    isCoreDefault: false,
    status: "Active",
    createdAt: new Date("2024-02-02T10:00:00Z"),
    updatedAt: new Date("2024-12-01T10:00:00Z"),
  },
];


// ---------- FEATURES ----------
const mockFeatures: Feature[] = [
  {
    id: "feature-001",
    moduleId: "module-001",
    name: "Navigation & Routing",
    description: "GPS navigation and route management",
    displayOrder: 1,
    isCoreDefault: true,
    status: "Active",
    createdAt: new Date("2024-01-20T10:00:00Z"),
    updatedAt: new Date("2024-12-01T10:00:00Z"),
    subFeatures: mockSubFeatures.filter(sf => sf.featureId === "feature-001"),
  },
  {
    id: "feature-002",
    moduleId: "module-001",
    name: "Delivery Management",
    description: "Package delivery and tracking features",
    displayOrder: 2,
    isCoreDefault: true,
    status: "Active",
    createdAt: new Date("2024-01-20T10:00:00Z"),
    updatedAt: new Date("2024-12-01T10:00:00Z"),
    subFeatures: mockSubFeatures.filter(sf => sf.featureId === "feature-002"),
  },
  {
    id: "feature-003",
    moduleId: "module-002",
    name: "Dock Scheduling",
    description: "Dock reservation system",
    displayOrder: 1,
    isCoreDefault: true,
    status: "Active",
    createdAt: new Date("2024-01-21T10:00:00Z"),
    updatedAt: new Date("2024-12-01T10:00:00Z"),
    subFeatures: mockSubFeatures.filter(sf => sf.featureId === "feature-003"),
  },
  {
    id: "feature-004",
    moduleId: "module-002",
    name: "Operations Analytics",
    description: "Analytics dashboard",
    displayOrder: 2,
    isCoreDefault: false,
    status: "Active",
    createdAt: new Date("2024-01-21T10:00:00Z"),
    updatedAt: new Date("2024-12-01T10:00:00Z"),
    subFeatures: mockSubFeatures.filter(sf => sf.featureId === "feature-004"),
  },
];


// ---------- MODULES ----------
const mockModules: Module[] = [
  {
    id: "module-001",
    name: "Driver App",
    code: "DRIVER_APP",
    description: "Driver module",
    displayOrder: 1,
    isPublic: true,
    status: "Active",
    globalModule: false,
    tenantConfigurable: true,
    permissions: ["View", "Create", "Edit"],
    menuDisplayName: "Driver",
    iconSelector: "truck",
    routePath: "/driver",
    planAssignment: ["Professional"],
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-12-01"),
    features: mockFeatures.filter(f => f.moduleId === "module-001"),
  },
  {
    id: "module-002",
    name: "Dock Management",
    code: "DOCK_MGMT",
    description: "Dock system",
    displayOrder: 2,
    isPublic: true,
    status: "Active",
    globalModule: false,
    tenantConfigurable: true,
    permissions: ["View"],
    menuDisplayName: "Dock",
    iconSelector: "warehouse",
    routePath: "/dock",
    planAssignment: ["Professional"],
    createdAt: new Date("2024-01-16"),
    updatedAt: new Date("2024-12-01"),
    features: mockFeatures.filter(f => f.moduleId === "module-002"),
  },
];


// ================= SUB FEATURE ROW =================
function SubFeatureRow({
  subFeature,
}: {
  subFeature: SubFeature;
}) {
  // optional toggle (dummy since you said ignore logic)
  const handleToggleStatus = () => {
    console.log("toggle subfeature", subFeature);
  };

  const isCore =
    subFeature.isCoreDefault !== undefined
      ? subFeature.isCoreDefault
      : false;

  return (
    <div className="border-b border-gray-50/60 last:border-b-0 bg-white hover:bg-gradient-to-r hover:from-green-50/20 hover:to-transparent transition-all duration-200">
      
      <div className="flex items-center px-6 py-2">
        
        {/* indentation */}
        <div className="w-8"></div>

        <div className="flex-1 grid grid-cols-11 gap-4 items-center">
          
          {/* NAME + DESCRIPTION */}
          <div className="col-span-4">
            <div className="flex items-center gap-2">
              <h5 className="text-sm font-medium text-gray-900">
                {subFeature.name}
              </h5>

              {isCore ? (
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Star className="w-3 h-3 text-blue-600 fill-current" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Core Sub-Feature</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              ) : (
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Plus className="w-3 h-3 text-purple-600" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Add-on Sub-Feature</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              )}
            </div>

            <p className="text-xs text-gray-600 truncate max-w-xs">
              {subFeature.description}
            </p>
          </div>

          {/* STATUS */}
          <div className="col-span-2">
            <div className="flex items-center gap-2">
              <Switch
                checked={subFeature.status === "Active"}
                onCheckedChange={handleToggleStatus}
              />
              <Badge
                variant={subFeature.status === "Active" ? "default" : "secondary"}
                className={`text-xs ${
                  subFeature.status === "Active"
                    ? "bg-green-100 text-green-800"
                    : ""
                }`}
              >
                {subFeature.status}
              </Badge>
            </div>
          </div>

          {/* CREATED */}
          <div className="col-span-2 text-xs text-gray-600">
            {subFeature.createdAt.toLocaleDateString()}
          </div>

          {/* UPDATED */}
          <div className="col-span-2 text-xs text-gray-600">
            {subFeature.updatedAt.toLocaleDateString()}
          </div>

          {/* EMPTY ACTION COLUMN */}
          <div className="col-span-1"></div>
        </div>
      </div>
    </div>
  );
}


// ================= FEATURE ROW =================
function FeatureRow({
  feature,
  onToggleExpand,
  onView,
  onEdit,
  onToggleStatus,
  onDelete,
}: {
  feature: Feature;
  onToggleExpand: (featureId: string) => void;
  onView: (feature: Feature) => void;
  onEdit: (feature: Feature) => void;
  onToggleStatus: (feature: Feature) => void;
  onDelete: (feature: Feature) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="px-6 py-3 border-b flex items-center">
        <Button size="sm" variant="ghost" onClick={() => setOpen(!open)}>
          {open ? <ChevronDown /> : <ChevronRight />}
        </Button>
        <div className="grid grid-cols-11 w-full">
          <div className="col-span-4">{feature.name}</div>
          <div className="col-span-2">{feature.status}</div>
          <div className="col-span-2">{feature.createdAt.toLocaleDateString()}</div>
          <div className="col-span-2">{feature.updatedAt.toLocaleDateString()}</div>
        </div>
      </div>

      {open && feature.subFeatures?.map(sf => (
        <SubFeatureRow key={sf.id} subFeature={sf} />
      ))}
    </>
  );
}



// ================= MODULE ROW =================
function ModuleRow({ module }: { module: Module }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="px-6 py-4 border-b flex items-center">
        <Button size="sm" variant="ghost" onClick={() => setOpen(!open)}>
          {open ? <ChevronDown /> : <ChevronRight />}
        </Button>

        <div className="grid grid-cols-11 w-full">
          <div className="col-span-4 flex items-center gap-2">
            {module.name}
            {module.isPublic ? <Globe className="w-4" /> : <Lock className="w-4" />}
          </div>
          <div className="col-span-2">{module.status}</div>
          <div className="col-span-2">{module.createdAt.toLocaleDateString()}</div>
          <div className="col-span-2">{module.updatedAt.toLocaleDateString()}</div>
        </div>
      </div>

      {open && module.features?.map(f => (
       <FeatureRow
  key={f.id}
  feature={f}
  onToggleExpand={() => {}}
  onView={() => console.log("view feature", f)}
  onEdit={() => console.log("edit feature", f)}
  onToggleStatus={() => console.log("toggle feature", f)}
  onDelete={() => console.log("delete feature", f)}
/>

      ))}
    </>
  );
}


interface CreateModuleFormData {
  name: string;
  code: string;
  description: string;
  status: ModuleStatus;
  globalModule: boolean;
  tenantConfigurable: boolean;
  permissions: string[];
  menuDisplayName: string;
  iconSelector: string;
  routePath: string;
  planAssignment: string[];
}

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


function CreateModuleCard({ onSubmit, onCancel }: CreateModuleCardProps) {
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


// ================= MAIN PAGE =================
export function ModulesPage() {
const [modules, setModules] = useState<Module[]>(mockModules);
  const [search, setSearch] = useState("");
const [showCreate, setShowCreate] = useState(false);


  const filtered = useMemo(() => {
    return modules.filter(m => m.name.toLowerCase().includes(search.toLowerCase()));
  }, [modules, search]);

const handleCreate = (data: CreateModuleFormData) => {
  const newModule: Module = {
    id: crypto.randomUUID(),
    ...data,
    displayOrder: modules.length + 1,
    isPublic: true,
    createdAt: new Date(),
    updatedAt: new Date(),
    features: [],
  };

  setModules(prev => [...prev, newModule]);
  setShowCreate(false);
};



return (
  <div className="p-6">
    {showCreate ? (
      <CreateModuleCard
        onSubmit={handleCreate}
        onCancel={() => setShowCreate(false)}
      />
    ) : (
      <>
        {/* HEADER */}
        <div className="flex justify-between mb-4">
          <Input
            placeholder="Search"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        <Button onClick={() => setShowCreate(true)}>
  <Plus className="mr-2" /> Add Module
</Button>

        </div>

        {/* TABLE */}
        <div className="border rounded">
        <div className="grid grid-cols-11 bg-gray-100 p-3">
  <div className="col-span-4">Name</div>
  <div className="col-span-2">Status</div>
  <div className="col-span-2">Created</div>
  <div className="col-span-2">Updated</div>
  <div className="col-span-1">Actions</div>
</div>


          {filtered.map(m => (
            <ModuleRow key={m.id} module={m} />
          ))}
        </div>
      </>
    )}
  </div>
);
}