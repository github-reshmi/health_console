import { StatusBadge } from "@/components/shared/Badge";
import type { RespiratoryMetric } from "@/lib/types";

export function RespiratorySection({ items }: { items: RespiratoryMetric[] }) {
    return (
        <section className="mb-8">
            <h2 className="flex items-center gap-2 text-base font-semibold text-gray-800 mb-4">
                <span className="text-orange-400">🫁</span> Respiratory Metrics
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white rounded-xl border border-[#E6E8EC] p-5 hover:shadow-sm transition-shadow"
                    >
                        <div className="flex items-start justify-between mb-3">
                            <p className="text-sm font-medium text-gray-600">{item.name}</p>
                            <span className="text-orange-300">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                                    <path d="M8 12h8M12 8v8" />
                                </svg>
                            </span>
                        </div>
                        <p className="text-3xl font-bold text-gray-900 mb-1">{item.value}</p>
                        <p className="text-xs text-gray-400 mb-3">{item.unit}</p>
                        <StatusBadge status={item.status} label={item.statusLabel} />
                    </div>
                ))}
            </div>
        </section>
    );
}
