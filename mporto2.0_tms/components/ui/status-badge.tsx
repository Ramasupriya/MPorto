"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  Clock,
  Ban
} from "lucide-react";

export type StatusType = "active" | "inactive" | "pending" | "suspended" | "terminated" | "success" | "error" | "warning";

interface StatusBadgeProps {
  status: StatusType;
  children?: React.ReactNode;
  animated?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const statusConfig = {
  active: {
    variant: "default" as const,
    className: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200",
    icon: CheckCircle,
    label: "Active",
  },
  inactive: {
    variant: "secondary" as const,
    className: "bg-gray-100 text-gray-800 hover:bg-gray-200 border-gray-200",
    icon: Ban,
    label: "Inactive",
  },
  pending: {
    variant: "secondary" as const,
    className: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200 border-yellow-200",
    icon: Clock,
    label: "Pending",
  },
  suspended: {
    variant: "destructive" as const,
    className: "bg-red-100 text-red-800 hover:bg-red-200 border-red-200",
    icon: AlertTriangle,
    label: "Suspended",
  },
  terminated: {
    variant: "destructive" as const,
    className: "bg-red-100 text-red-800 hover:bg-red-200 border-red-200",
    icon: XCircle,
    label: "Terminated",
  },
  success: {
    variant: "default" as const,
    className: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200",
    icon: CheckCircle,
    label: "Success",
  },
  error: {
    variant: "destructive" as const,
    className: "bg-red-100 text-red-800 hover:bg-red-200 border-red-200",
    icon: XCircle,
    label: "Error",
  },
  warning: {
    variant: "secondary" as const,
    className: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200 border-yellow-200",
    icon: AlertTriangle,
    label: "Warning",
  },
};

const sizeConfig = {
  sm: "text-xs px-2 py-0.5",
  md: "text-sm px-2.5 py-1",
  lg: "text-base px-3 py-1.5",
};

export function StatusBadge({
  status,
  children,
  animated = false,
  size = "md",
  className
}: StatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;
  const label = children || config.label;

  const badgeContent = (
    <Badge
      variant={config.variant}
      className={cn(
        config.className,
        sizeConfig[size],
        "inline-flex items-center gap-1.5 font-medium border",
        className
      )}
    >
      <Icon className={cn(
        "w-3 h-3",
        size === "sm" && "w-2.5 h-2.5",
        size === "lg" && "w-4 h-4"
      )} />
      {label}
    </Badge>
  );

  if (animated) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 25,
          delay: Math.random() * 0.2, // Stagger animation
        }}
      >
        {badgeContent}
      </motion.div>
    );
  }

  return badgeContent;
}
