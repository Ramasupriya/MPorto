"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronRight, Eye, Edit, Trash2, ToggleLeft, ToggleRight, MoreHorizontal, Star, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Feature, SubFeature } from "./module.types";
import { SubFeatureRow } from "./SubFeatureRow";

interface FeatureRowProps {
  feature: Feature;
  onToggleExpand: (featureId: string) => void;
  onView: (feature: Feature) => void;
  onEdit: (feature: Feature) => void;
  onToggleStatus: (feature: Feature) => void;
  onDelete: (feature: Feature) => void;
}

export function FeatureRow({
  feature,
  onToggleExpand,
  onView,
  onEdit,
  onToggleStatus,
  onDelete,
}: FeatureRowProps) {
  const [isExpanded, setIsExpanded] = useState(feature.isExpanded || false);

  const handleToggleExpand = () => {
    const newExpanded = !isExpanded;
    setIsExpanded(newExpanded);
    onToggleExpand(feature.id);
  };

  const handleToggleStatus = () => {
    onToggleStatus(feature);
  };

  return (
    <div className="border-b border-gray-100/60 last:border-b-0 bg-white hover:bg-gradient-to-r hover:from-purple-50/20 hover:to-transparent transition-all duration-200">
      {/* Feature Header Row */}
      <div className="flex items-center px-6 py-3 hover:bg-transparent transition-colors">
        {/* Expand/Collapse Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleToggleExpand}
          className="w-6 h-6 p-0 mr-2 ml-4"
          disabled={!feature.subFeatures || feature.subFeatures.length === 0}
        >
          {isExpanded ? (
            <ChevronDown className="w-3 h-3" />
          ) : (
            <ChevronRight className="w-3 h-3" />
          )}
        </Button>

        {/* Feature Info */}
        <div className="flex-1 grid grid-cols-11 gap-4 items-center">
          {/* Feature Name & Description */}
          <div className="col-span-4">
            <div className="flex items-center gap-2">
              <h4 className="font-medium text-gray-900">{feature.name}</h4>
              {feature.isCoreDefault ? (
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Star className="w-3 h-3 text-blue-600 fill-current" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Core Feature</p>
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
                      <p>Add-on Feature</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              )}
            </div>
            <p className="text-xs text-gray-600 truncate max-w-xs">{feature.description}</p>
          </div>

          {/* Status */}
          <div className="col-span-2">
            <div className="flex items-center gap-2">
              <Switch
                checked={feature.status === "Active"}
                onCheckedChange={handleToggleStatus}
                size="sm"
              />
              <Badge
                variant={feature.status === "Active" ? "default" : "secondary"}
                className={`text-xs ${feature.status === "Active" ? "bg-green-100 text-green-800" : ""}`}
              >
                {feature.status}
              </Badge>
            </div>
          </div>

          {/* Created Date */}
          <div className="col-span-2 text-xs text-gray-600">
            {feature.createdAt.toLocaleDateString()}
          </div>

          {/* Updated Date */}
          <div className="col-span-2 text-xs text-gray-600">
            {feature.updatedAt.toLocaleDateString()}
          </div>

          {/* Actions */}
          <div className="col-span-1">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-gray-100">
                  <MoreHorizontal className="w-3 h-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-white border border-gray-200 shadow-lg z-50">
                <DropdownMenuItem onClick={() => onView(feature)} className="hover:bg-gray-50">
                  <Eye className="w-3 h-3 mr-2" />
                  View Details
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onEdit(feature)} className="hover:bg-gray-50">
                  <Edit className="w-3 h-3 mr-2" />
                  Edit Feature
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={handleToggleStatus}
                  className={`hover:bg-gray-50 ${feature.status === "Active" ? "text-orange-600" : "text-green-600"}`}
                >
                  {feature.status === "Active" ? (
                    <>
                      <ToggleRight className="w-3 h-3 mr-2" />
                      Deactivate
                    </>
                  ) : (
                    <>
                      <ToggleLeft className="w-3 h-3 mr-2" />
                      Activate
                    </>
                  )}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onDelete(feature)}
                  className="text-red-600 focus:text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-3 h-3 mr-2" />
                  Delete Feature
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Sub-Features Section */}
      <AnimatePresence>
        {isExpanded && feature.subFeatures && feature.subFeatures.length > 0 && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white"
          >
            <div className="pl-8">
              {feature.subFeatures.map((subFeature, index) => (
                <SubFeatureRow
                  key={subFeature.id}
                  subFeature={subFeature}
                  onToggleStatus={() => {}} // Sub-feature toggle handler
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
