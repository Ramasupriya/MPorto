"use client";

import { Search, Circle, Square, Layers, Crown } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TenantFiltersProps } from "./tenant.types";

export function TenantFilters({ filters, onFiltersChange }: TenantFiltersProps) {
  const handleFilterChange = (key: keyof typeof filters, value: string) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  return (
    <div className="relative bg-white border rounded-xl shadow-sm p-5 mb-6 z-10">
      <div className="flex flex-col lg:flex-row gap-4 items-center">
        {/* Search */}
        <div className="relative w-full lg:flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search by name, key, or domain..."
            value={filters.search}
            onChange={(e) => handleFilterChange("search", e.target.value)}
            className="pl-10 h-10 bg-white"
          />
        </div>

        {/* Status Filter */}
        <Select
          value={filters.status}
          onValueChange={(v) => handleFilterChange("status", v)}
        >
          <SelectTrigger className="w-[160px] h-10 bg-white">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>

          <SelectContent
            side="bottom"
            sideOffset={8}
            className="
              z-[1000]
              bg-white
              border
              shadow-xl
              rounded-xl
              overflow-hidden
            "
          >
            <SelectItem value="All">All Status</SelectItem>

            <SelectItem value="Active">
              <div className="flex items-center gap-2">
                <Circle className="h-3 w-3 fill-green-500 text-green-500" />
                Active
              </div>
            </SelectItem>

            <SelectItem value="Suspended">
              <div className="flex items-center gap-2">
                <Circle className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                Suspended
              </div>
            </SelectItem>

            <SelectItem value="Terminated">
              <div className="flex items-center gap-2">
                <Circle className="h-3 w-3 fill-red-500 text-red-500" />
                Terminated
              </div>
            </SelectItem>
          </SelectContent>
        </Select>

        {/* Plan Filter */}
        <Select
          value={filters.plan}
          onValueChange={(v) => handleFilterChange("plan", v)}
        >
          <SelectTrigger className="w-[160px] h-10 bg-white">
            <SelectValue placeholder="All Plans" />
          </SelectTrigger>

          <SelectContent
            side="bottom"
            sideOffset={8}
            className="
              z-[1000]
              bg-white
              border
              shadow-xl
              rounded-xl
              overflow-hidden
            "
          >
            <SelectItem value="All">All Plans</SelectItem>

            <SelectItem value="Basic">
              <div className="flex items-center gap-2">
                <Square className="h-3 w-3" />
                Basic
              </div>
            </SelectItem>

            <SelectItem value="Professional">
              <div className="flex items-center gap-2">
                <Layers className="h-3 w-3 text-blue-600" />
                Professional
              </div>
            </SelectItem>

            <SelectItem value="Enterprise">
              <div className="flex items-center gap-2">
                <Crown className="h-3 w-3 text-purple-600" />
                Enterprise
              </div>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
