"use client";

import { ToggleLeft, ToggleRight, Star, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { SubFeature } from "./module.types";

interface SubFeatureRowProps {
  subFeature: SubFeature;
  onToggleStatus: (subFeature: SubFeature) => void;
}

export function SubFeatureRow({ subFeature, onToggleStatus }: SubFeatureRowProps) {
  const handleToggleStatus = () => {
    onToggleStatus(subFeature);
  };

  // Determine if this is core/add-on (inherit from feature or override)
  const isCore = subFeature.isCoreDefault !== undefined ? subFeature.isCoreDefault : false;

  return (
    <div className="border-b border-gray-50/60 last:border-b-0 bg-white hover:bg-gradient-to-r hover:from-green-50/20 hover:to-transparent transition-all duration-200">
      {/* Sub-Feature Row */}
      <div className="flex items-center px-6 py-2 hover:bg-transparent transition-colors">
        {/* Indentation for hierarchy */}
        <div className="w-8"></div>

        {/* Sub-Feature Info */}
        <div className="flex-1 grid grid-cols-11 gap-4 items-center">
          {/* Sub-Feature Name & Description */}
          <div className="col-span-4">
            <div className="flex items-center gap-2">
              <h5 className="text-sm font-medium text-gray-900">{subFeature.name}</h5>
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
            <p className="text-xs text-gray-600 truncate max-w-xs">{subFeature.description}</p>
          </div>

          {/* Status */}
          <div className="col-span-2">
            <div className="flex items-center gap-2">
              <Switch
                checked={subFeature.status === "Active"}
                onCheckedChange={handleToggleStatus}
                size="sm"
              />
              <Badge
                variant={subFeature.status === "Active" ? "default" : "secondary"}
                className={`text-xs ${subFeature.status === "Active" ? "bg-green-100 text-green-800" : ""}`}
              >
                {subFeature.status}
              </Badge>
            </div>
          </div>

          {/* Created Date */}
          <div className="col-span-2 text-xs text-gray-600">
            {subFeature.createdAt.toLocaleDateString()}
          </div>

          {/* Updated Date */}
          <div className="col-span-2 text-xs text-gray-600">
            {subFeature.updatedAt.toLocaleDateString()}
          </div>

          {/* Empty Actions Column for Layout */}
          <div className="col-span-1">
            {/* Sub-features don't have individual actions in this design */}
          </div>
        </div>
      </div>
    </div>
  );
}
