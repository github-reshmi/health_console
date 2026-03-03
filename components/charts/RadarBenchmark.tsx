"use client";

import {
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    Legend,
    ResponsiveContainer,
} from "recharts";
import type { RadarPoint } from "@/lib/types";

interface RadarBenchmarkProps {
    data: RadarPoint[];
}

export function RadarBenchmark({ data }: RadarBenchmarkProps) {
    return (
        <div className="bg-white rounded-2xl border border-[#E6E8EC] p-5">
            <h3 className="text-base font-semibold text-gray-900 mb-4">Performance Overview</h3>
            <ResponsiveContainer width="100%" height={240}>
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
                    <PolarGrid stroke="#E6E8EC" />
                    <PolarAngleAxis
                        dataKey="subject"
                        tick={{ fontSize: 11, fill: "#6B7280" }}
                    />
                    <Radar
                        name="You"
                        dataKey="you"
                        stroke="#3B82F6"
                        fill="#3B82F6"
                        fillOpacity={0.3}
                        dot={false}
                    />
                    <Radar
                        name="Peer Average"
                        dataKey="peer"
                        stroke="#D1D5DB"
                        fill="#D1D5DB"
                        fillOpacity={0.2}
                        dot={false}
                    />
                    <Legend
                        iconType="circle"
                        wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
                    />
                </RadarChart>
            </ResponsiveContainer>
        </div>
    );
}
