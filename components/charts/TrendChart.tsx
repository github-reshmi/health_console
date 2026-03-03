"use client";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";
import type { TrendMetric } from "@/lib/types";

interface TrendChartProps {
    metric: TrendMetric;
}

export function TrendChart({ metric }: TrendChartProps) {
    // Downsample for performance on large ranges
    const data = metric.data.length > 60
        ? metric.data.filter((_, i) => i % Math.floor(metric.data.length / 60) === 0)
        : metric.data;

    return (
        <div className="bg-white rounded-2xl border border-[#E6E8EC] p-5">
            <h3 className="text-base font-semibold text-gray-900 mb-4">{metric.name}</h3>
            <ResponsiveContainer width="100%" height={180}>
                <LineChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F0F1F3" />
                    <XAxis
                        dataKey="date"
                        tick={{ fontSize: 11, fill: "#9CA3AF" }}
                        tickLine={false}
                        axisLine={false}
                        interval="preserveStartEnd"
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
                        labelStyle={{ color: "#374151", fontWeight: 600 }}
                        itemStyle={{ color: metric.color }}
                    />
                    <Legend
                        iconType="plainline"
                        wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
                        formatter={() => `${metric.name} (${metric.unit})`}
                    />
                    <Line
                        type="monotone"
                        dataKey="value"
                        stroke={metric.color}
                        strokeWidth={2}
                        dot={false}
                        activeDot={{ r: 4, strokeWidth: 0, fill: metric.color }}
                        name={`${metric.name} (${metric.unit})`}
                    />
                </LineChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
                {metric.average > 0 && (
                    <span>
                        <span className="font-medium">Average:</span>{" "}
                        {metric.average} {metric.unit}
                    </span>
                )}
                {metric.rangeLabel && (
                    <span>
                        <span className="text-gray-400">•</span> {metric.rangeLabel}
                    </span>
                )}
                {metric.goalLabel && (
                    <span>
                        <span className="text-gray-400">•</span> {metric.goalLabel}
                    </span>
                )}
            </div>
        </div>
    );
}
