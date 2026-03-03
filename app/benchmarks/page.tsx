"use client";

import { AppShell } from "@/components/layout/AppShell";
import { useAuth } from "@/context/AuthContext";
import { getPeerComparison } from "@/lib/api";
import type { PeerBenchmarkData, PeerFilter, AgeGroup, Gender, ActivityLevel } from "@/lib/types";
import { useEffect, useState } from "react";
import { BenchmarkBarChart } from "@/components/charts/BenchmarkBarChart";
import { RadarBenchmark } from "@/components/charts/RadarBenchmark";
import { Dropdown } from "@/components/shared/FormInput";
import { ChartSkeleton, CardSkeleton } from "@/components/shared/Skeleton";
import clsx from "clsx";

const ageGroups: { value: AgeGroup; label: string }[] = [
    { value: "18-24", label: "18–24 years" },
    { value: "25-29", label: "25–29 years" },
    { value: "30-35", label: "30–35 years" },
    { value: "36-40", label: "36–40 years" },
    { value: "41-50", label: "41–50 years" },
    { value: "51-60", label: "51–60 years" },
    { value: "60+", label: "60+ years" },
];
const genders: { value: Gender; label: string }[] = [
    { value: "Male", label: "Male" },
    { value: "Female", label: "Female" },
    { value: "All", label: "All" },
];
const activities: { value: ActivityLevel; label: string }[] = [
    { value: "Sedentary", label: "Sedentary" },
    { value: "Light", label: "Light" },
    { value: "Moderate", label: "Moderate" },
    { value: "Active", label: "Active" },
    { value: "Very Active", label: "Very Active" },
];

export default function BenchmarksPage() {
    const { user } = useAuth();
    const [filters, setFilters] = useState<PeerFilter>({
        ageGroup: "30-35",
        gender: "Male",
        activityLevel: "Moderate",
    });
    const [data, setData] = useState<PeerBenchmarkData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;
        setLoading(true);
        getPeerComparison(user.id, filters).then((d) => {
            setData(d);
            setLoading(false);
        });
    }, [user, filters]);

    return (
        <AppShell>
            <div className="mb-8">
                <h1 className="text-2xl font-semibold text-gray-900">Peer Benchmarking</h1>
                <p className="text-sm text-gray-500 mt-0.5">Compare your health metrics with demographic cohorts</p>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl border border-[#E6E8EC] p-5 mb-6">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-4">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                    Demographic Comparison Filters
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Dropdown
                        id="age-group"
                        label="Age Group"
                        value={filters.ageGroup}
                        options={ageGroups}
                        onChange={(v) => setFilters((f) => ({ ...f, ageGroup: v as AgeGroup }))}
                    />
                    <Dropdown
                        id="gender"
                        label="Gender"
                        value={filters.gender}
                        options={genders}
                        onChange={(v) => setFilters((f) => ({ ...f, gender: v as Gender }))}
                    />
                    <Dropdown
                        id="activity"
                        label="Activity Level"
                        value={filters.activityLevel}
                        options={activities}
                        onChange={(v) => setFilters((f) => ({ ...f, activityLevel: v as ActivityLevel }))}
                    />
                </div>
            </div>

            {/* Metric Cards */}
            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    {Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)}
                </div>
            ) : data ? (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        {data.metrics.map((m) => (
                            <div key={m.id} className="bg-white rounded-xl border border-[#E6E8EC] p-5 hover:shadow-sm transition-shadow">
                                <p className="text-sm font-medium text-gray-600 mb-1">{m.name}</p>
                                <div className="mb-1">
                                    <p className="text-xs text-gray-400">You</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {m.yourValue}<span className="text-sm font-normal text-gray-500 ml-0.5">{m.unit}</span>
                                    </p>
                                </div>
                                <div className="mb-3">
                                    <p className="text-xs text-gray-400">Peer Average</p>
                                    <p className="text-base font-semibold text-gray-700">
                                        {m.peerAverage}<span className="text-sm font-normal text-gray-500 ml-0.5">{m.unit}</span>
                                    </p>
                                </div>
                                <p className={clsx("text-xs font-medium flex items-center gap-1",
                                    m.isBetter ? "text-emerald-600" : "text-rose-500"
                                )}>
                                    {m.isBetter ? "↗" : "↘"} {m.percentDiff}% {m.isAbove ? "above" : "below"} average
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Charts */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <BenchmarkBarChart data={data.barChartData} />
                        <RadarBenchmark data={data.radarData} />
                    </div>

                    {/* Population Stats */}
                    <div className="bg-white rounded-xl border border-[#E6E8EC] p-5 mb-6">
                        <h3 className="text-base font-semibold text-gray-900 mb-4">Population Statistics</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                            <div>
                                <p className="text-xs text-gray-400 mb-0.5">Sample Size</p>
                                <p className="text-2xl font-bold text-gray-900">{data.populationStats.sampleSize.toLocaleString()}</p>
                                <p className="text-xs text-gray-400">active users</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 mb-0.5">Top Percentile</p>
                                <p className="text-2xl font-bold text-gray-900">{data.populationStats.topPercentile}th</p>
                                <p className="text-xs text-gray-400">overall ranking</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 mb-0.5">Best Metric</p>
                                <p className="text-xl font-bold text-gray-900">{data.populationStats.bestMetric}</p>
                                <p className="text-xs text-gray-400">{data.populationStats.bestMetricPercentile}th percentile</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 mb-0.5">Focus Area</p>
                                <p className="text-xl font-bold text-gray-900">{data.populationStats.focusArea}</p>
                                <p className="text-xs text-gray-400">improve by {data.populationStats.focusAreaImprovement}</p>
                            </div>
                        </div>
                    </div>

                    {/* Insights */}
                    <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-5">
                        <h3 className="text-sm font-semibold text-emerald-800 mb-3">Benchmarking Insights</h3>
                        <ul className="space-y-2">
                            {data.insights.map((insight) => (
                                <li key={insight.id} className="flex items-start gap-2 text-sm text-emerald-700">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                                    {insight.text}
                                </li>
                            ))}
                        </ul>
                    </div>
                </>
            ) : (
                <div className="text-center py-20 text-gray-400">Failed to load benchmark data.</div>
            )}
        </AppShell>
    );
}
