"use client";


import { AppShell } from "@/components/layout/AppShell";
import { useAuth } from "@/context/AuthContext";
import { getDashboardData } from "@/lib/api";
import type { DashboardData } from "@/lib/types";
import { useEffect, useState } from "react";
import { MicronutrientSection } from "@/components/dashboard/MicronutrientSection";
import { RespiratorySection } from "@/components/dashboard/RespiratorySection";
import { MealPlanSection } from "@/components/dashboard/MealPlanSection";
import { HealthScoreCard } from "@/components/dashboard/HealthScoreCard";
import { CardSkeleton } from "@/components/shared/Skeleton";

export default function DashboardPage() {
    const { user } = useAuth();
    const [data, setData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;
        getDashboardData(user.id).then((d) => {
            setData(d);
            setLoading(false);
        });
    }, [user]);

    return (
        <AppShell>
            {/* Page Title */}
            <div className="mb-8">
                <h1 className="text-2xl font-semibold text-gray-900">{"Today's Overview"}</h1>
                <p className="text-sm text-gray-500 mt-0.5">{data?.date ?? "Loading…"}</p>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)}
                </div>
            ) : data ? (
                <>
                    <MicronutrientSection items={data.micronutrients} />
                    <RespiratorySection items={data.respiratoryMetrics} />
                    <MealPlanSection meals={data.mealPlan} />
                    <HealthScoreCard score={data.healthScore} />
                </>
            ) : (
                <div className="text-center py-20 text-gray-400">Failed to load dashboard data.</div>
            )}
        </AppShell>
    );
}
