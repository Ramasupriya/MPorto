"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Plus, Search, Filter, Settings, Star, Globe, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { ModuleRow } from "./ModuleRow";
import { mockModules } from "./module.mock";
import { Module, Feature } from "./module.types";

export function ModulesPage() {
  const [modules, setModules] = useState<Module[]>(mockModules);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<Module["status"] | "All">("All");
  const [typeFilter, setTypeFilter] = useState<"All" | "Public" | "Private">("All");

  // Handle module actions
  const handleView = (module: Module) => {
    console.log("View module:", module);
    // TODO: Implement view modal
  };

  const handleEdit = (module: Module) => {
    console.log("Edit module:", module);
    // TODO: Implement edit modal
  };

  const handleToggleStatus = (module: Module) => {
    setModules(prevModules =>
      prevModules.map(m =>
        m.id === module.id
          ? { ...m, status: m.status === "Active" ? "Inactive" : "Active" }
          : m
      )
    );
  };

  const handleDelete = (module: Module) => {
    console.log("Delete module:", module);
    // TODO: Implement delete confirmation
  };

  const handleToggleExpand = (moduleId: string) => {
    setModules(prevModules =>
      prevModules.map(m =>
        m.id === moduleId ? { ...m, isExpanded: !m.isExpanded } : m
      )
    );
  };

  const handleFeatureToggle = (feature: Feature) => {
    console.log("Toggle feature:", feature);
    // TODO: Implement feature status toggle
  };

  // Filter and search logic
  const filteredModules = useMemo(() => {
    return modules.filter(module => {
      const matchesSearch = searchTerm === "" ||
        module.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        module.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        module.code.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === "All" || module.status === statusFilter;
      const matchesType = typeFilter === "All" ||
        (typeFilter === "Public" && module.isPublic) ||
        (typeFilter === "Private" && !module.isPublic);

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [modules, searchTerm, statusFilter, typeFilter]);

  // Sort by display order
  const sortedModules = useMemo(() => {
    return [...filteredModules].sort((a, b) => a.displayOrder - b.displayOrder);
  }, [filteredModules]);

  // Stats calculations
  const stats = useMemo(() => {
    const active = modules.filter(m => m.status === "Active").length;
    const publicModules = modules.filter(m => m.isPublic).length;
    const totalFeatures = modules.reduce((sum, m) => sum + (m.features?.length || 0), 0);
    const totalSubFeatures = modules.reduce((sum, m) =>
      sum + (m.features?.reduce((fSum, f) => fSum + (f.subFeatures?.length || 0), 0) || 0), 0);

    return { active, publicModules, totalFeatures, totalSubFeatures };
  }, [modules]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30 relative">
      {/* Add Module Button - Top Right Corner */}
      <div className="absolute top-1 right-6 z-30">
        <Button className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-lg">
          <Plus className="w-4 h-4" />
          Add Module
        </Button>
      </div>

      <div className="space-y-8 p-8 pt-20">

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Modules</p>
                <p className="text-2xl font-bold text-gray-900">{modules.length}</p>
              </div>
              <Settings className="w-6 h-6 text-gray-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Modules</p>
                <p className="text-2xl font-bold text-green-600">{stats.active}</p>
              </div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Public Modules</p>
                <p className="text-2xl font-bold text-blue-600">{stats.publicModules}</p>
              </div>
              <Globe className="w-5 h-5 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Features</p>
                <p className="text-2xl font-bold text-purple-600">{stats.totalFeatures}</p>
              </div>
              <Star className="w-5 h-5 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative z-20"
      >
        <Card className="bg-white/95 backdrop-blur-sm border border-gray-200/50 shadow-sm">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 z-10" />
                <Input
                  placeholder="Search modules, features, or sub-features..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-white border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div className="relative">
                <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as Module["status"] | "All")}>
                  <SelectTrigger className="w-full sm:w-48 bg-white border-gray-200 focus:border-blue-500 focus:ring-blue-500">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border border-gray-200 shadow-lg z-50">
                    <SelectItem value="All">All Statuses</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                    <SelectItem value="Deprecated">Deprecated</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="relative">
                <Select value={typeFilter} onValueChange={(value) => setTypeFilter(value as "All" | "Public" | "Private")}>
                  <SelectTrigger className="w-full sm:w-48 bg-white border-gray-200 focus:border-blue-500 focus:ring-blue-500">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border border-gray-200 shadow-lg z-50">
                    <SelectItem value="All">All Types</SelectItem>
                    <SelectItem value="Public">Public Only</SelectItem>
                    <SelectItem value="Private">Private Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Hierarchical Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-white rounded-lg border border-gray-200 overflow-hidden"
      >
        {/* Table Header */}
        <div className="bg-gray-50 border-b border-gray-200 px-6 py-4">
          <div className="grid grid-cols-11 gap-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
            <div className="col-span-4">Module / Feature / Sub-Feature</div>
            <div className="col-span-2 text-center">Status</div>
            <div className="col-span-2 text-center">Created</div>
            <div className="col-span-2 text-center">Updated</div>
            <div className="col-span-1 text-center">Actions</div>
          </div>
        </div>

        {/* Table Body */}
        <div className="divide-y divide-gray-200">
          {sortedModules.length === 0 ? (
            <div className="px-4 py-8 text-center text-gray-500">
              No modules found matching your criteria
            </div>
          ) : (
            sortedModules.map((module) => (
              <ModuleRow
                key={module.id}
                module={module}
                onToggleExpand={handleToggleExpand}
                onView={handleView}
                onEdit={handleEdit}
                onToggleStatus={handleToggleStatus}
                onDelete={handleDelete}
                onFeatureToggle={handleFeatureToggle}
              />
            ))
          )}
        </div>
      </motion.div>

        {/* Summary Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center bg-gradient-to-r from-gray-50 to-blue-50/50 rounded-2xl p-6 border border-gray-200/50"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">System Overview</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="text-2xl font-bold text-blue-600 mb-1">{stats.totalFeatures}</div>
              <div className="text-sm text-gray-600">Features</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="text-2xl font-bold text-purple-600 mb-1">{stats.totalSubFeatures}</div>
              <div className="text-sm text-gray-600">Sub-Features</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="text-2xl font-bold text-green-600 mb-1">{stats.publicModules}</div>
              <div className="text-sm text-gray-600">Public</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="text-2xl font-bold text-orange-600 mb-1">{modules.length - stats.publicModules}</div>
              <div className="text-sm text-gray-600">Private</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
