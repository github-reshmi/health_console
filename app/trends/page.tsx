"use client";

import { AppShell } from "@/components/layout/AppShell";
import { useAuth } from "@/context/AuthContext";
import { getTrendData } from "@/lib/api";
import type { TrendData, TrendRange } from "@/lib/types";
import { useEffect, useState } from "react";
import { TrendChart } from "@/components/charts/TrendChart";
import { TrendGridCard } from "@/components/charts/TrendGridCard";
import { ChartSkeleton } from "@/components/shared/Skeleton";
import clsx from "clsx";

type ViewMode = "grid" | "chart";

const ranges: { label: string; value: TrendRange }[] = [
    { label: "Last 30 Days", value: "30d" },
    { label: "Last 3 Months", value: "3m" },
    { label: "Last 12 Months", value: "12m" },
    { label: "Last 3 Years", value: "3y" },
];

export default function TrendsPage() {
    const { user } = useAuth();
    const [range, setRange] = useState<TrendRange>("30d");
    const [view, setView] = useState<ViewMode>("grid");
    const [data, setData] = useState<TrendData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;
        setLoading(true);
        getTrendData(user.id, range).then((d) => {
            setData(d);
            setLoading(false);
        });
    }, [user, range]);

    return (
        <AppShell>
            <div className="mb-8">
                <h1 className="text-2xl font-semibold text-gray-900">Health Trend Analysis</h1>
                <p className="text-sm text-gray-500 mt-0.5">Track your health performance over time with longitudinal insights</p>
            </div>

            {/* Controls */}
            <div className="bg-white rounded-xl border border-[#E6E8EC] p-5 mb-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <span className="flex items-center gap-1.5 text-sm font-medium text-gray-600">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        Select Analysis Period
                    </span>
                    <div className="flex flex-wrap gap-2">
                        {ranges.map((r) => (
                            <button
                                key={r.value}
                                onClick={() => setRange(r.value)}
                                className={clsx(
                                    "px-4 py-1.5 rounded-lg text-sm font-medium transition-colors",
                                    r.value === range
                                        ? "bg-blue-600 text-white"
                                        : "bg-white border border-[#E6E8EC] text-gray-600 hover:border-blue-300 hover:text-blue-600"
                                )}
                            >
                                {r.label}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-600">Metric View</span>
                    <div className="relative">
                        <select
                            value={view}
                            onChange={(e) => setView(e.target.value as ViewMode)}
                            className="appearance-none px-3 pr-8 py-1.5 rounded-lg border border-[#E6E8EC] text-sm text-gray-700 bg-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                        >
                            <option value="grid">Grid View</option>
                            <option value="chart">Chart View</option>
                        </select>
                        <svg
                            className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400"
                            width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* 2x2 Chart Grid */}
            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {Array.from({ length: 4 }).map((_, i) => <ChartSkeleton key={i} />)}
                </div>
            ) : data ? (
                <>
                    {view === "chart" ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            {data.metrics.map((metric) => (
                                <TrendChart key={metric.id} metric={metric} />
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col gap-6 mb-6">
                            {data.metrics.map((metric) => (
                                <TrendGridCard key={metric.id} metric={metric} range={range} />
                            ))}
                        </div>
                    )}

                    {/* Insights */}
                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                        <h3 className="text-sm font-semibold text-blue-800 mb-3">Key Insights</h3>
                        <ul className="space-y-2">
                            {data.insights.map((insight) => (
                                <li key={insight.id} className="flex items-start gap-2 text-sm text-blue-700">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                                    {insight.text}
                                </li>
                            ))}
                        </ul>
                    </div>
                </>
            ) : (
                <div className="text-center py-20 text-gray-400">Failed to load trend data.</div>
            )}
        </AppShell>
    );
}
