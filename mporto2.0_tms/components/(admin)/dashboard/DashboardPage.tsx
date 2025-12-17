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
  CheckCircle2,
  BarChart3,
  Activity,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/ui/status-badge";
import { TenantGrowthChart } from "./TenantGrowthChart";
import { PlanDistributionChart } from "./PlanDistributionChart";
import { mockDashboardData } from "./dashboard.mock";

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
  const { stats, tenantsByPlan, recentTenants, recentActivity, tenantGrowthData } = mockDashboardData;

  type ChangeType = "positive" | "negative" | "neutral";

  const statCards: Array<{
    title: string;
    value: number;
    icon: any;
    color: string;
    bgColor: string;
    change: string;
    changeType: ChangeType;
    description: string;
  }> = [
    {
      title: "Total Tenants",
      value: stats.totalTenants,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      change: "+12%",
      changeType: "positive",
      description: "Active subscriptions"
    },
    {
      title: "Active Tenants",
      value: stats.activeTenants,
      icon: CheckCircle2,
      color: "text-green-600",
      bgColor: "bg-green-50",
      change: "+8%",
      changeType: "positive",
      description: "Currently active"
    },
    {
      title: "Total Modules",
      value: stats.totalModules,
      icon: Settings,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      change: "+2",
      changeType: "neutral",
      description: "Available modules"
    },
    {
      title: "Active Plans",
      value: stats.activePlans,
      icon: CreditCard,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      change: "4/4",
      changeType: "neutral",
      description: "Subscription plans"
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-6 space-y-8">
        {/* Enhanced Page Header with KPIs */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
              <p className="text-lg text-gray-600 mb-4">
                Comprehensive overview of your multi-tenant management system
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700">System Health: <span className="font-semibold text-green-600">Excellent</span></span>
                </div>
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-blue-500" />
                  <span className="text-gray-700">Last Updated: <span className="font-semibold">2 minutes ago</span></span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="text-right">
                <div className="text-3xl font-bold text-gray-900">{stats.totalTenants}</div>
                <div className="text-sm text-gray-600">Total Tenants</div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="shadow-sm">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Export Report
                </Button>
                <Button size="sm" className="shadow-sm">
                  <Activity className="w-4 h-4 mr-2" />
                  View Live Data
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Enhanced Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
        >
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.title}
                variants={itemVariants}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <Card className="h-full bg-white hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-gray-300 rounded-xl overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-xl ${stat.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className={`w-6 h-6 ${stat.color}`} />
                      </div>
                      <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                        stat.changeType === 'positive'
                          ? 'bg-green-100 text-green-700'
                          : stat.changeType === 'negative'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {stat.changeType === 'positive' ? (
                          <ArrowUpRight className="w-3 h-3" />
                        ) : stat.changeType === 'negative' ? (
                          <ArrowDownRight className="w-3 h-3" />
                        ) : null}
                        {stat.change}
                      </div>
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-gray-900 mb-1">
                        {stat.value}
                      </p>
                      <p className="text-sm font-medium text-gray-900 mb-1">
                        {stat.title}
                      </p>
                      <p className="text-xs text-gray-600">
                        {stat.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Analytics Charts Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 xl:grid-cols-2 gap-8"
        >
          {/* Tenant Growth Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <TenantGrowthChart data={tenantGrowthData} />
          </motion.div>

          {/* Plan Distribution Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <PlanDistributionChart data={tenantsByPlan} />
          </motion.div>
        </motion.div>

        {/* Enhanced Content Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="grid grid-cols-1 xl:grid-cols-3 gap-8"
        >
          {/* Recent Tenants Card - Enhanced */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="xl:col-span-2"
          >
            <Card className="h-full bg-white shadow-sm border border-gray-200 rounded-xl">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                  <UserPlus className="w-6 h-6 text-green-600" />
                  Recent Tenant Registrations
                </CardTitle>
                <p className="text-sm text-gray-600">Latest tenant onboarding activity</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {recentTenants.slice(0, 6).map((tenant, index) => (
                    <motion.div
                      key={tenant.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.9 + index * 0.1 }}
                      className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-md hover:border-gray-200 transition-all duration-200"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-sm">
                          <Building2 className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 text-base">{tenant.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs border-blue-200 text-blue-700 bg-blue-50">
                              {tenant.plan}
                            </Badge>
                            <span className="text-xs text-gray-500">
                              {tenant.createdAt.toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <StatusBadge
                          status={tenant.status as any}
                          size="sm"
                          animated={true}
                        />
                        <div className="flex space-x-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-9 w-9 p-0 hover:bg-blue-100 rounded-lg"
                            onClick={() => console.log('View tenant:', tenant.id)}
                          >
                            <Eye className="w-4 h-4 text-blue-600" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-9 w-9 p-0 hover:bg-green-100 rounded-lg"
                            onClick={() => console.log('Edit tenant:', tenant.id)}
                          >
                            <Edit className="w-4 h-4 text-green-600" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
                {recentTenants.length > 6 && (
                  <div className="mt-6 text-center">
                    <Button variant="outline" className="w-full shadow-sm rounded-lg">
                      View All Tenants ({recentTenants.length})
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Activity Card */}
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            <Card className="h-full bg-white shadow-sm border border-gray-200 rounded-xl">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-orange-600" />
                  Recent Activity
                </CardTitle>
                <p className="text-sm text-gray-600">Latest system events</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {recentActivity.slice(0, 8).map((activity, index) => (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.0 + index * 0.05 }}
                      className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm border border-gray-200">
                        {activity.type === 'tenant_created' && <UserPlus className="w-4 h-4 text-green-600" />}
                        {activity.type === 'module_assigned' && <Settings className="w-4 h-4 text-blue-600" />}
                        {activity.type === 'tenant_updated' && <Edit className="w-4 h-4 text-orange-600" />}
                        {activity.type === 'user_action' && <Users className="w-4 h-4 text-purple-600" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 leading-tight">
                          {activity.description}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {activity.timestamp.toLocaleString()}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                {recentActivity.length > 8 && (
                  <div className="mt-4 text-center">
                    <Button variant="outline" size="sm" className="w-full rounded-lg">
                      View All Activity
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div> */}
        </motion.div>
      </div>
    </div>
  );
}
