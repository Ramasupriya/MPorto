"use client";

import { useState, useEffect, ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { TopNavBar, AdminSection } from "./TopNavBar";

interface AdminLayoutProps {
  children: ReactNode;
}

const sectionToPath: Record<AdminSection, string> = {
  dashboard: "/dashboard",
  tenants: "/tenants",
  modules: "/modules",
  plans: "/plans",
  admin_users: "/admin_users",
  // roles: "/roles",
  audit_logs: "/audit_logs",
};

const pathToSection: Record<string, AdminSection> = {
  "/dashboard": "dashboard",
  "/tenants": "tenants",
  "/modules": "modules",
  "/plans": "plans",
  "/admin_users": "admin_users",
  // "/roles": "roles",
  "/audit_logs": "audit_logs",
};

export function AdminLayout({ children }: AdminLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();

  // Determine active section from pathname
  const getActiveSection = (path: string): AdminSection => {
    // Handle exact matches first
    if (pathToSection[path]) {
      return pathToSection[path];
    }

    // Handle nested routes (e.g., /tenants/[id] should show as tenants)
    if (path.startsWith("/tenants")) return "tenants";
    if (path.startsWith("/modules")) return "modules";
    if (path.startsWith("/plans")) return "plans";
    if (path.startsWith("/admin_users")) return "admin_users";
    // if (path.startsWith("/roles")) return "roles";
    if (path.startsWith("/audit_logs")) return "audit_logs";

    return "dashboard";
  };

  const [activeSection, setActiveSection] = useState<AdminSection>(() =>
    getActiveSection(pathname)
  );

  // Update active section when pathname changes
  useEffect(() => {
    const newSection = getActiveSection(pathname);
    setActiveSection(newSection);
  }, [pathname]);

  const handleSectionChange = (section: AdminSection) => {
    const path = sectionToPath[section];
    router.push(path);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Fixed Top Navigation */}
      <TopNavBar
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
      />

      {/* Main Content Area */}
      <div className="pt-16"> {/* Account for fixed navbar height */}
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname} // Use pathname as key for better transitions
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
              duration: 0.3
            }}
            className="min-h-[calc(100vh-4rem)]"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
