"use client";

import { motion } from "framer-motion";
import {
  Users,
  Building2,
  Settings,
  CreditCard,
  TrendingUp,
  Eye,
  Edit,
  Crown,
  Zap,
  Star,
  UserPlus,
  Calendar,
  CheckCircle2
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedCardWrapper } from "@/components/ui/animated-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { mockDashboardData } from "./dashboard.mock";
import { pricingPlans } from "../plans/plan.mock";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function DashboardPage() {
  const { stats, tenantsByPlan, recentTenants, recentActivity } = mockDashboardData;

  const statCards = [
    {
      title: "Total Tenants",
      value: stats.totalTenants,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      change: "+12%",
      changeType: "positive" as const,
    },
    {
      title: "Active Tenants",
      value: stats.activeTenants,
      icon: CheckCircle2,
      color: "text-green-600",
      bgColor: "bg-green-50",
      change: "+8%",
      changeType: "positive" as const,
    },
    {
      title: "Total Modules",
      value: stats.totalModules,
      icon: Settings,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      change: "+2",
      changeType: "neutral" as const,
    },
    {
      title: "Active Plans",
      value: stats.activePlans,
      icon: CreditCard,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      change: "4/4",
      changeType: "neutral" as const,
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Overview of your multi-tenant management system
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <AnimatedCardWrapper
              key={stat.title}
              delay={index * 0.1}
              className="relative overflow-hidden"
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        {stat.title}
                      </p>
                      <p className="text-3xl font-bold text-gray-900 mt-1">
                        {stat.value}
                      </p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                        <span className="text-sm text-green-600 font-medium">
                          {stat.change}
                        </span>
                        <span className="text-sm text-gray-500 ml-1">
                          from last month
                        </span>
                      </div>
                    </div>
                    <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                      <Icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedCardWrapper>
          );
        })}
      </motion.div>

      {/* Main Content Grid - Plans Analytics & Recent Tenants */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {/* Plans Analytics Card */}
        <AnimatedCardWrapper title="Plans Analytics" delay={0.5}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                Subscription Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {pricingPlans.slice(0, 3).map((plan, index) => {
                const colors = [
                  { bg: "bg-purple-50", border: "border-purple-200", text: "text-purple-700", icon: Crown },
                  { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700", icon: Zap },
                  { bg: "bg-green-50", border: "border-green-200", text: "text-green-700", icon: Star }
                ];
                const colorScheme = colors[index] || colors[0];
                const IconComponent = colorScheme.icon;

                // Mock data for demonstration
                const usagePercentage = Math.floor(Math.random() * 40) + 60; // 60-100%
                const activeUsers = Math.floor(Math.random() * 50) + 10; // 10-60 users
                const totalCapacity = 100; // Mock capacity

                return (
                  <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className={`p-4 rounded-lg border-2 ${colorScheme.bg} ${colorScheme.border} hover:shadow-md transition-shadow`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <IconComponent className={`w-5 h-5 ${colorScheme.text}`} />
                        <h4 className={`font-semibold ${colorScheme.text}`}>{plan.name}</h4>
                      </div>
                      <Badge variant="outline" className={`${colorScheme.text} border-current`}>
                        ${plan.monthlyPrice}/mo
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">{activeUsers}</div>
                        <div className="text-sm text-gray-600">Active Users</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">{totalCapacity}</div>
                        <div className="text-sm text-gray-600">Capacity</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Usage</span>
                        <span className="font-medium">{usagePercentage}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all duration-500 ${
                            index === 0 ? 'bg-purple-500' :
                            index === 1 ? 'bg-blue-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${usagePercentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </CardContent>
          </Card>
        </AnimatedCardWrapper>

        {/* Recent Tenants Card */}
        <AnimatedCardWrapper title="Recent Tenants" delay={0.6}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-green-600" />
                Latest Registrations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {recentTenants.slice(0, 8).map((tenant, index) => (
                  <motion.div
                    key={tenant.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + index * 0.05 }}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{tenant.name}</p>
                        <p className="text-xs text-gray-500">{tenant.plan} Plan</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <StatusBadge
                        status={tenant.status as any}
                        size="sm"
                        animated={false}
                      />
                      <div className="flex space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 hover:bg-blue-100"
                          onClick={() => console.log('View tenant:', tenant.id)}
                        >
                          <Eye className="w-4 h-4 text-blue-600" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 hover:bg-green-100"
                          onClick={() => console.log('Edit tenant:', tenant.id)}
                        >
                          <Edit className="w-4 h-4 text-green-600" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              {recentTenants.length > 8 && (
                <div className="mt-4 text-center">
                  <Button variant="outline" size="sm" className="w-full">
                    View All Tenants
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </AnimatedCardWrapper>
      </motion.div>

    </div>
  );
}
