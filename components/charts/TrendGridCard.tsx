"use client";

import { useState, useRef, useCallback } from "react";
import type { TrendMetric, TrendRange } from "@/lib/types";
import clsx from "clsx";

const PAGE_SIZE = 10;
const lowerIsBetter = new Set(["heart-rate", "weight"]);

function getValueColor(metricId: string, value: number, prevValue: number | null): string {
    if (prevValue === null || value === prevValue) return "text-gray-700";
    const increased = value > prevValue;
    const isImproved = lowerIsBetter.has(metricId) ? !increased : increased;
    return isImproved ? "text-emerald-600" : "text-red-500";
}

interface TrendGridCardProps {
    metric: TrendMetric;
    range: TrendRange;
}

export function TrendGridCard({ metric, range }: TrendGridCardProps) {
    const rows = [...metric.data].reverse();
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
    const [highlightedDate, setHighlightedDate] = useState<string | null>(null);
    const [datePickerOpen, setDatePickerOpen] = useState(false);
    const rowRefs = useRef<Map<string, HTMLTableRowElement>>(new Map());
    const tableRef = useRef<HTMLDivElement>(null);

    const hasMore = visibleCount < rows.length;
    const visibleRows = rows.slice(0, visibleCount);
    const is3y = range === "3y";

    const scrollToDate = useCallback((date: string) => {
        // Find the index in the full rows array
        const idx = rows.findIndex((r) => r.date === date);
        if (idx === -1) return;

        // Ensure enough rows are visible
        if (idx >= visibleCount) {
            setVisibleCount(idx + PAGE_SIZE);
        }

        setHighlightedDate(date);
        setDatePickerOpen(false);

        // Scroll after state update
        requestAnimationFrame(() => {
            const el = rowRefs.current.get(date);
            if (el) {
                el.scrollIntoView({ behavior: "smooth", block: "center" });
            }
        });

        // Clear highlight after 3 seconds
        setTimeout(() => setHighlightedDate(null), 3000);
    }, [rows, visibleCount]);

    // Build a list of unique month labels for the date picker (3y range)
    const dateOptions = is3y
        ? rows.filter((_, i) => i % 30 === 0).map((r) => r.date)
        : [];

    return (
        <div className="bg-white rounded-xl border border-[#E6E8EC] overflow-hidden">
            {/* Header */}
            <div className="px-5 py-4 border-b border-[#F0F1F3] flex items-start justify-between gap-4">
                <div>
                    <h3 className="text-base font-semibold text-gray-900">{metric.name}</h3>
                    <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-gray-500">
                        {metric.average > 0 && (
                            <span>
                                Average: <span className="font-medium text-gray-700">{metric.average} {metric.unit}</span>
                            </span>
                        )}
                        {metric.rangeLabel && <span>{metric.rangeLabel}</span>}
                        {metric.goalLabel && <span>{metric.goalLabel}</span>}
                    </div>
                </div>

                {/* Calendar icon — only for 3y range */}
                {is3y && (
                    <div className="relative shrink-0">
                        <button
                            onClick={() => setDatePickerOpen((prev) => !prev)}
                            className="flex items-center justify-center w-9 h-9 rounded-lg border border-[#E6E8EC] text-gray-400 hover:text-blue-600 hover:border-blue-300 transition"
                            title="Jump to date"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                <line x1="16" y1="2" x2="16" y2="6" />
                                <line x1="8" y1="2" x2="8" y2="6" />
                                <line x1="3" y1="10" x2="21" y2="10" />
                            </svg>
                        </button>

                        {datePickerOpen && (
                            <div className="absolute right-0 top-11 z-20 w-48 max-h-60 overflow-y-auto bg-white border border-[#E6E8EC] rounded-lg shadow-lg py-1">
                                {dateOptions.map((date) => (
                                    <button
                                        key={date}
                                        onClick={() => scrollToDate(date)}
                                        className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                                    >
                                        {date}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Table */}
            <div className="overflow-x-auto" ref={tableRef}>
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-[#E6E8EC] bg-gray-50">
                            <th className="text-left px-5 py-2.5 font-semibold text-gray-600">Date</th>
                            <th className="text-right px-5 py-2.5 font-semibold text-gray-600">Value</th>
                            <th className="text-left px-5 py-2.5 font-semibold text-gray-600">Unit</th>
                        </tr>
                    </thead>
                    <tbody>
                        {visibleRows.map((point, i) => {
                            const prevValue = i < rows.length - 1 ? rows[i + 1].value : null;
                            const color = getValueColor(metric.id, point.value, prevValue);
                            const isHighlighted = highlightedDate === point.date;

                            return (
                                <tr
                                    key={point.date}
                                    ref={(el) => {
                                        if (el) rowRefs.current.set(point.date, el);
                                    }}
                                    className={clsx(
                                        "border-b border-[#F0F1F3] last:border-b-0 transition-colors duration-300",
                                        isHighlighted
                                            ? "bg-blue-50 ring-1 ring-blue-200 ring-inset"
                                            : i % 2 === 1 && "bg-gray-50/50"
                                    )}
                                >
                                    <td className="px-5 py-2.5 text-gray-600">{point.date}</td>
                                    <td className={clsx("px-5 py-2.5 text-right font-medium", color)}>
                                        {point.value}
                                    </td>
                                    <td className={clsx("px-5 py-2.5", color)}>
                                        {metric.unit}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* View More */}
            {hasMore && (
                <div className="border-t border-[#F0F1F3] px-5 py-3 text-center">
                    <button
                        onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                        className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
                    >
                        View More ({rows.length - visibleCount} remaining)
                    </button>
                </div>
            )}
        </div>
    );
}
