"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { FileX, Database, Users, Settings } from "lucide-react";

interface EmptyStateProps {
  icon?: React.ComponentType<{ className?: string }>;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
  animated?: boolean;
}

const iconMap = {
  file: FileX,
  database: Database,
  users: Users,
  settings: Settings,
};

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
  animated = true,
}: EmptyStateProps) {
  const content = (
    <div className={cn(
      "flex flex-col items-center justify-center py-12 px-6 text-center",
      className
    )}>
      {Icon && (
        <motion.div
          initial={animated ? { scale: 0.8, opacity: 0 } : {}}
          animate={animated ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 25 }}
          className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4"
        >
          <Icon className="w-8 h-8 text-gray-400" />
        </motion.div>
      )}

      <motion.h3
        initial={animated ? { opacity: 0, y: 10 } : {}}
        animate={animated ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 25 }}
        className="text-lg font-semibold text-gray-900 mb-2"
      >
        {title}
      </motion.h3>

      {description && (
        <motion.p
          initial={animated ? { opacity: 0, y: 10 } : {}}
          animate={animated ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, type: "spring", stiffness: 300, damping: 25 }}
          className="text-gray-500 mb-6 max-w-sm"
        >
          {description}
        </motion.p>
      )}

      {action && (
        <motion.div
          initial={animated ? { opacity: 0, y: 10 } : {}}
          animate={animated ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, type: "spring", stiffness: 300, damping: 25 }}
        >
          {action}
        </motion.div>
      )}
    </div>
  );

  return content;
}

// Preset empty states for common scenarios
export function EmptyTenants({ action }: { action?: React.ReactNode }) {
  return (
    <EmptyState
      icon={Users}
      title="No tenants found"
      description="Get started by creating your first tenant to manage multi-tenant applications."
      action={action}
    />
  );
}

export function EmptyModules({ action }: { action?: React.ReactNode }) {
  return (
    <EmptyState
      icon={Settings}
      title="No modules available"
      description="Create modules to organize your tenant features and capabilities."
      action={action}
    />
  );
}

export function EmptyData({ title, description, action }: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <EmptyState
      icon={Database}
      title={title}
      description={description}
      action={action}
    />
  );
}
