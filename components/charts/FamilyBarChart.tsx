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
import type { FamilyChartPoint } from "@/lib/types";

interface FamilyChartProps {
    data: FamilyChartPoint[];
    metric: keyof Omit<FamilyChartPoint, "name">;
    label: string;
    color: string;
    unit: string;
}

export function FamilyBarChart({ data, metric, label, color, unit }: FamilyChartProps) {
    return (
        <div className="bg-white rounded-2xl border border-[#E6E8EC] p-5">
            <h3 className="text-base font-semibold text-gray-900 mb-4">{label} Comparison</h3>
            <ResponsiveContainer width="100%" height={200}>
                <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F0F1F3" vertical={false} />
                    <XAxis
                        dataKey="name"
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
                        formatter={(val: number) => [`${val} ${unit}`, label]}
                    />
                    <Legend
                        iconType="square"
                        wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
                    />
                    <Bar
                        dataKey={metric}
                        name={`${label} (${unit})`}
                        fill={color}
                        radius={[4, 4, 0, 0]}
                        maxBarSize={60}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
