"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  Puzzle,
  CreditCard,
  UserCog,
  FileText,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type AdminSection =
  | "dashboard"
  | "tenants"
  | "modules"
  | "plans"
  | "admin_users"
  | "audit_logs";

interface NavItem {
  id: AdminSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "tenants", label: "Tenants", icon: Users },
  { id: "modules", label: "Modules", icon: Puzzle },
  { id: "plans", label: "Plans", icon: CreditCard },
  { id: "admin_users", label: "Admin Users", icon: UserCog },
  { id: "audit_logs", label: "Audit Logs", icon: FileText },
];

interface TopNavBarProps {
  activeSection: AdminSection;
  onSectionChange: (section: AdminSection) => void;
}

const BRAND_COLOR = "#2368a0";

export function TopNavBar({ activeSection, onSectionChange }: TopNavBarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className="
        fixed top-0 left-0 right-0 z-50
        bg-white/80 backdrop-blur-xl
        border-b border-gray-200/60
        shadow-[0_8px_24px_rgba(0,0,0,0.04)]
      "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* ───────── Logo / Brand ───────── */}
          <motion.div
            whileHover={{ scale: 1.04 }}
            className="flex items-center space-x-3 cursor-pointer"
          >
            <div
              className="
                w-9 h-9 rounded-xl
                flex items-center justify-center
                shadow-sm
              "
              style={{ backgroundColor: BRAND_COLOR }}
            >
              <UserCog className="w-5 h-5 text-white" />
            </div>

            <span className="text-xl font-semibold tracking-tight">
              <span style={{ color: BRAND_COLOR }}>MPorto</span>
              <span className="ml-1 font-normal text-gray-500">TMS</span>
            </span>
          </motion.div>

          {/* ───────── Desktop Navigation ───────── */}
          <div className="hidden md:flex items-center gap-5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;

              return (
                 <motion.button
        key={item.id}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => onSectionChange(item.id)}
        className={cn(
          "group relative flex items-center gap-2 px-4 h-9 rounded-full text-sm font-medium transition-all",
          isActive
            ? "text-white shadow-sm"
            : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
        )}
        style={isActive ? { backgroundColor: BRAND_COLOR } : {}}
      >
        <Icon
          className={cn(
            "w-4 h-4 transition-transform",
            isActive && "text-white",
            "group-hover:scale-110"
          )}
        />
        {item.label}

        {isActive && (
          <motion.span
            layoutId="active-indicator"
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-6 h-1 rounded-full"
            style={{ backgroundColor: BRAND_COLOR }}
          />
        )}
      </motion.button>
              );
            })}
          </div>

          {/* ───────── Right Section ───────── */}
          <div className="flex items-center gap-3">

            {/* Mobile Menu Toggle */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="flex items-center gap-2"
              >
                <span className="text-sm font-medium">
                  {navItems.find((n) => n.id === activeSection)?.label}
                </span>
                <ChevronDown
                  className={cn(
                    "w-4 h-4 transition-transform",
                    isMobileMenuOpen && "rotate-180"
                  )}
                />
              </Button>
            </div>

            {/* User Avatar */}
            <div
              className="
                w-9 h-9 rounded-full
                bg-gradient-to-br from-gray-100 to-gray-300
                ring-2 ring-[#2368a0]/20
                flex items-center justify-center
              "
            >
              <UserCog className="w-4 h-4 text-gray-600" />
            </div>
          </div>
        </div>
      </div>

      {/* ───────── Mobile Navigation ───────── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="
              md:hidden bg-white
              border-t border-gray-200
              shadow-lg rounded-b-2xl
            "
          >
            <div className="px-4 py-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSectionChange(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 h-11 rounded-xl text-sm font-medium transition-all",
                      isActive
                        ? "text-white"
                        : "text-gray-700 hover:bg-gray-100"
                    )}
                    style={isActive ? { backgroundColor: BRAND_COLOR } : {}}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
