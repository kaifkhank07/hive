"use client";

import React, { useEffect, useState } from "react";
import DashboardHeader from "@/components/admin/dashboard/DashboardHeader";
import DashboardWelcomeBand from "@/components/admin/dashboard/DashboardWelcomeBand";
import DashboardKpiGrid from "@/components/admin/dashboard/DashboardKpiGrid";
import DashboardCharts from "@/components/admin/dashboard/DashboardCharts";
import RecentActivitySection from "@/components/admin/dashboard/RecentActivitySection";
import { useAdminAuthStore } from "@/store/useAdminAuthStore";
import { useDashboardStore } from "@/store/useDashboardStore";

export default function AdminDashboardPage() {
  const { admin: currentAdmin } = useAdminAuthStore();
  const {
    data: dashboardData,
    isLoading: isDashboardLoading,
    error: dashboardError,
    fetchDashboardData,
  } = useDashboardStore();

  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      void fetchDashboardData();
    });
    return () => cancelAnimationFrame(rafId);
  }, [fetchDashboardData]);

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await fetchDashboardData(true);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Admin Staff Dashboard"
        sub="Hive Residences operational overview, inquiry workload, and administrator controls."
        onRefresh={handleRefresh}
        refreshing={refreshing || isDashboardLoading}
      />

      {dashboardError && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center justify-between">
          <span>Failed to load live metrics: {dashboardError}</span>
          <button
            type="button"
            onClick={() => fetchDashboardData(true)}
            className="underline hover:text-rose-900 cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      <DashboardWelcomeBand
        adminName={currentAdmin?.name || "Hive Admin"}
        stats={dashboardData?.welcome}
      />

      <DashboardKpiGrid kpis={dashboardData?.kpis} />

      <DashboardCharts
        monthlyTrend={dashboardData?.monthlyTrend}
        tenantDistribution={dashboardData?.tenantDistribution}
        loading={isDashboardLoading && !dashboardData}
      />

      <RecentActivitySection
        customerActivity={dashboardData?.recentActivity}
        loading={isDashboardLoading && !dashboardData}
      />
    </div>
  );
}
