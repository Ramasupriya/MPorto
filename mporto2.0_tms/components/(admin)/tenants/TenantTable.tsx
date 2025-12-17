"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Edit, Pause, Trash2, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TenantTableProps } from "./tenant.types";

export function TenantTable({ tenants, onView, onEdit, onSuspend, onDelete }: TenantTableProps) {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Active':
        return 'success';
      case 'Suspended':
        return 'warning';
      case 'Terminated':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
        return <Circle className="h-2 w-2 fill-green-500" />;
      case 'Suspended':
        return <Circle className="h-2 w-2 fill-yellow-500" />;
      case 'Terminated':
        return <Circle className="h-2 w-2 fill-red-500" />;
      default:
        return <Circle className="h-2 w-2 fill-gray-500" />;
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  };

  return (
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm">
      {/* Table Header */}
      <div className="grid grid-cols-[2fr_1fr_2fr_1fr_1fr_120px] gap-4 px-6 py-4 bg-gray-50/80 backdrop-blur-sm border-b font-semibold text-sm text-gray-600 sticky top-0 z-10">
        <div>Tenant Name</div>
        <div>Tenant Key</div>
        <div>Primary Domain</div>
        <div>Plan</div>
        <div>Status</div>
        <div className="text-center">Actions</div>
      </div>

      {/* Table Body */}
      <div className="divide-y">
        {tenants.map((tenant, index) => (
          <motion.div
            key={tenant.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: index * 0.05 }}
            className="grid grid-cols-[2fr_1fr_2fr_1fr_1fr_120px] gap-4 px-6 py-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50/50 transition-colors duration-200 group"
            onMouseEnter={() => setHoveredRow(tenant.id)}
            onMouseLeave={() => setHoveredRow(null)}
          >
            {/* Tenant Name */}
            <div className="flex items-center">
              <div>
                <div className="font-medium text-gray-900">{tenant.name}</div>
                <div className="text-sm text-gray-500">
                  Created {formatDate(tenant.createdAt)}
                </div>
              </div>
            </div>

            {/* Tenant Key */}
            <div className="flex items-center">
              <code className="text-sm bg-gray-100 px-2 py-1 rounded text-gray-700">
                {tenant.key}
              </code>
            </div>

            {/* Primary Domain */}
            <div className="flex items-center">
              <div className="text-gray-900">{tenant.primaryDomain}</div>
            </div>

            {/* Plan */}
            <div className="flex items-center">
              <span className={`text-sm font-medium ${
                tenant.plan === 'Enterprise' ? 'text-purple-600' :
                tenant.plan === 'Professional' ? 'text-blue-600' :
                'text-gray-600'
              }`}>
                {tenant.plan}
              </span>
            </div>

            {/* Status */}
            <div className="flex items-center">
              <Badge 
                variant={getStatusVariant(tenant.status) as any}
                className="flex items-center gap-2"
              >
                {getStatusIcon(tenant.status)}
                {tenant.status}
              </Badge>
            </div>

            {/* Actions */}
            <AnimatePresence>
              <motion.div 
                className="flex items-center justify-center space-x-1"
                initial={{ opacity: 0.5 }}
                animate={{ opacity: hoveredRow === tenant.id ? 1 : 0.5 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onView(tenant)}
                    className="h-8 w-8 text-gray-500 hover:text-blue-600 transition-colors"
                    title="View tenant"
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(tenant)}
                    className="h-8 w-8 text-gray-500 hover:text-green-600 transition-colors"
                    title="Edit tenant"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onSuspend(tenant)}
                    className="h-8 w-8 text-gray-500 hover:text-yellow-600 transition-colors"
                    title="Suspend tenant"
                  >
                    <Pause className="h-4 w-4" />
                  </Button>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(tenant)}
                    className="h-8 w-8 text-gray-500 hover:text-red-600 transition-colors"
                    title="Delete tenant"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {tenants.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg">No tenants found</div>
          <div className="text-gray-400 text-sm mt-2">
            Try adjusting your search or filters
          </div>
        </div>
      )}
    </div>
  );
}
