import { StatusBadge } from "@/components/shared/Badge";
import type { MicronutrientCard } from "@/lib/types";

export function MicronutrientSection({ items }: { items: MicronutrientCard[] }) {
    return (
        <section className="mb-8">
            <h2 className="flex items-center gap-2 text-base font-semibold text-gray-800 mb-4">
                <span className="text-orange-400">💊</span> Micronutrients
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white rounded-xl border border-[#E6E8EC] p-5 hover:shadow-sm transition-shadow"
                    >
                        <div className="flex items-start justify-between mb-3">
                            <p className="text-sm font-medium text-gray-600">{item.name}</p>
                            <span className="text-orange-300">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                                    <circle cx="12" cy="12" r="10" />
                                    <path d="M12 8v4M12 16h.01" />
                                </svg>
                            </span>
                        </div>
                        <p className="text-2xl font-bold text-gray-900 mb-1">{item.value}</p>
                        <p className="text-xs text-gray-400 mb-3">{item.unit}</p>
                        <StatusBadge status={item.status} label={item.statusLabel} />
                    </div>
                ))}
            </div>
        </section>
    );
}
