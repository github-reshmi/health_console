import clsx from "clsx";
import type { RiskLevel } from "@/lib/types";

const statusConfig: Record<RiskLevel, { bg: string; text: string; dot: string }> = {
    good: { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500" },
    normal: { bg: "bg-blue-50", text: "text-blue-700", dot: "bg-blue-400" },
    warning: { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-400" },
    critical: { bg: "bg-red-50", text: "text-red-700", dot: "bg-red-500" },
};

interface BadgeProps {
    status: RiskLevel;
    label: string;
    className?: string;
}

export function StatusBadge({ status, label, className }: BadgeProps) {
    const cfg = statusConfig[status];
    return (
        <span
            className={clsx(
                "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium",
                cfg.bg,
                cfg.text,
                className
            )}
        >
            <span className={clsx("w-1.5 h-1.5 rounded-full", cfg.dot)} />
            {label}
        </span>
    );
}

interface MealStatusBadgeProps {
    status: "COMPLETED" | "PENDING" | "SKIPPED";
}

export function MealStatusBadge({ status }: MealStatusBadgeProps) {
    const config = {
        COMPLETED: "text-emerald-600 font-semibold text-xs tracking-wide",
        PENDING: "text-amber-500 font-semibold text-xs tracking-wide",
        SKIPPED: "text-gray-400 font-semibold text-xs tracking-wide",
    };
    return <span className={config[status]}>{status}</span>;
}
