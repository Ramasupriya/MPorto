"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronRight, Eye, Edit, Trash2, ToggleLeft, ToggleRight, MoreHorizontal, Globe, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Module, Feature } from "./module.types";
import { FeatureRow } from "./FeatureRow";

interface ModuleRowProps {
  module: Module;
  onToggleExpand: (moduleId: string) => void;
  onView: (module: Module) => void;
  onEdit: (module: Module) => void;
  onToggleStatus: (module: Module) => void;
  onDelete: (module: Module) => void;
  onFeatureToggle: (feature: Feature) => void;
}

export function ModuleRow({
  module,
  onToggleExpand,
  onView,
  onEdit,
  onToggleStatus,
  onDelete,
  onFeatureToggle,
}: ModuleRowProps) {
  const [isExpanded, setIsExpanded] = useState(module.isExpanded || false);

  const handleToggleExpand = () => {
    const newExpanded = !isExpanded;
    setIsExpanded(newExpanded);
    onToggleExpand(module.id);
  };

  const handleToggleStatus = () => {
    onToggleStatus(module);
  };

  return (
    <div className="border-b border-gray-200/60 last:border-b-0 bg-white hover:bg-gradient-to-r hover:from-blue-50/30 hover:to-transparent transition-all duration-200">
      {/* Module Header Row */}
      <div className="flex items-center px-6 py-4 hover:bg-transparent transition-colors">
        {/* Expand/Collapse Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleToggleExpand}
          className="w-8 h-8 p-0 mr-2"
        >
          {isExpanded ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </Button>

        {/* Module Info */}
        <div className="flex-1 grid grid-cols-11 gap-4 items-center">
          {/* Module Name & Description */}
          <div className="col-span-4">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-gray-900">{module.name}</h3>
              {module.isPublic ? (
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Globe className="w-4 h-4 text-green-600" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Public Module</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              ) : (
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Lock className="w-4 h-4 text-gray-400" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Private Module</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              )}
            </div>
            <p className="text-sm text-gray-600 truncate max-w-xs">{module.description}</p>
          </div>

          {/* Status */}
          <div className="col-span-2">
            <div className="flex items-center gap-2">
              <Switch
                checked={module.status === "Active"}
                onCheckedChange={handleToggleStatus}
                size="sm"
              />
              <Badge
                variant={module.status === "Active" ? "default" : "secondary"}
                className={module.status === "Active" ? "bg-green-100 text-green-800" : ""}
              >
                {module.status}
              </Badge>
            </div>
          </div>

          {/* Created Date */}
          <div className="col-span-2 text-sm text-gray-600">
            {module.createdAt.toLocaleDateString()}
          </div>

          {/* Updated Date */}
          <div className="col-span-2 text-sm text-gray-600">
            {module.updatedAt.toLocaleDateString()}
          </div>

          {/* Actions */}
          <div className="col-span-1">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-100">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-white border border-gray-200 shadow-lg z-50">
                <DropdownMenuItem onClick={() => onView(module)} className="hover:bg-gray-50">
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onEdit(module)} className="hover:bg-gray-50">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Module
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={handleToggleStatus}
                  className={`hover:bg-gray-50 ${module.status === "Active" ? "text-orange-600" : "text-green-600"}`}
                >
                  {module.status === "Active" ? (
                    <>
                      <ToggleRight className="w-4 h-4 mr-2" />
                      Deactivate
                    </>
                  ) : (
                    <>
                      <ToggleLeft className="w-4 h-4 mr-2" />
                      Activate
                    </>
                  )}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onDelete(module)}
                  className="text-red-600 focus:text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Module
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <AnimatePresence>
        {isExpanded && module.features && module.features.length > 0 && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-gray-50"
          >
            <div className="pl-12">
              {module.features.map((feature, index) => (
                <FeatureRow
                  key={feature.id}
                  feature={feature}
                  onToggleExpand={() => {}} // Will be handled in FeatureRow
                  onView={() => {}} // Feature view handler
                  onEdit={() => {}} // Feature edit handler
                  onToggleStatus={onFeatureToggle}
                  onDelete={() => {}} // Feature delete handler
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
