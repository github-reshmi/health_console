"use client";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import type { BenchmarkChartPoint } from "@/lib/types";

interface BenchmarkBarChartProps {
    data: BenchmarkChartPoint[];
}

export function BenchmarkBarChart({ data }: BenchmarkBarChartProps) {
    return (
        <div className="bg-white rounded-2xl border border-[#E6E8EC] p-5">
            <h3 className="text-base font-semibold text-gray-900 mb-4">Metric Comparison</h3>
            <ResponsiveContainer width="100%" height={240}>
                <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F0F1F3" vertical={false} />
                    <XAxis
                        dataKey="metric"
                        tick={{ fontSize: 12, fill: "#6B7280" }}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis
                        tick={{ fontSize: 11, fill: "#9CA3AF" }}
                        tickLine={false}
                        axisLine={false}
                    />
                    <Tooltip
                        contentStyle={{
                            background: "#fff",
                            border: "1px solid #E6E8EC",
                            borderRadius: "8px",
                            fontSize: "12px",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                        }}
                    />
                    <Legend
                        iconType="square"
                        wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
                    />
                    <Bar dataKey="you" name="You" fill="#3B82F6" radius={[4, 4, 0, 0]} maxBarSize={48} />
                    <Bar dataKey="peerAverage" name="Peer Average" fill="#D1D5DB" radius={[4, 4, 0, 0]} maxBarSize={48} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
