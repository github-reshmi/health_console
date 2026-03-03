import type { MealItem } from "@/lib/types";

const mealTypeLabels: Record<MealItem["mealType"], string> = {
    Breakfast: "BREAKFAST",
    "Mid-Morning Snack": "MID-MORNING SNACK",
    Lunch: "LUNCH",
    "Evening Snack": "EVENING SNACK",
    Dinner: "DINNER",
};

const nutrientBg: Record<string, string> = {
    Calories: "bg-gray-50",
    Protein: "bg-blue-50",
    Carbs: "bg-rose-50",
    Fat: "bg-rose-50",
};

const nutrientLabelColor: Record<string, string> = {
    Calories: "text-gray-500",
    Protein: "text-blue-500",
    Carbs: "text-rose-400",
    Fat: "text-rose-400",
};

function NutrientCard({ label, value }: { label: string; value: string }) {
    return (
        <div className={`rounded-lg px-3 py-2.5 ${nutrientBg[label] ?? "bg-gray-50"}`}>
            <p className={`text-[10px] font-medium uppercase tracking-wide mb-1 ${nutrientLabelColor[label] ?? "text-gray-400"}`}>
                {label}
            </p>
            <p className="text-base font-bold text-gray-900">{value}</p>
        </div>
    );
}

function StatusIcon({ status }: { status: MealItem["status"] }) {
    if (status === "COMPLETED") {
        return (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-emerald-400">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={1.8} />
                <polyline points="8 12 11 15 16 9" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
        );
    }
    if (status === "PENDING") {
        return (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-amber-400">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={1.8} />
                <polyline points="12 7 12 12 15 14" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
        );
    }
    return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-gray-300">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={1.8} />
            <line x1="8" y1="8" x2="16" y2="16" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
            <line x1="16" y1="8" x2="8" y2="16" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
        </svg>
    );
}

const statusTextColor: Record<MealItem["status"], string> = {
    COMPLETED: "text-emerald-600",
    PENDING: "text-amber-500",
    SKIPPED: "text-gray-400",
};

export function MealPlanSection({ meals }: { meals: MealItem[] }) {
    return (
        <section className="mb-8">
            <h2 className="flex items-center gap-2 text-base font-semibold text-gray-800 mb-4">
                <span className="text-orange-400">🍽️</span> {"Today's Meal Plan"}
            </h2>
            <div className="flex flex-col gap-4">
                {meals.map((meal) => {
                    const label = mealTypeLabels[meal.mealType];
                    return (
                        <div
                            key={meal.id}
                            className="bg-white rounded-xl border border-[#E6E8EC] border-l-[3px] border-l-blue-500 overflow-hidden hover:shadow-sm transition-shadow"
                        >
                            {/* Meal Type Header */}
                            <div className="flex items-center justify-between px-5 py-3 border-b border-[#F0F1F3]">
                                <span className="flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase text-gray-700">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="text-orange-400">
                                        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                                        <path d="M7 2v20" />
                                        <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                                    </svg>
                                    {label}
                                </span>
                                <StatusIcon status={meal.status} />
                            </div>

                            {/* Meal Body */}
                            <div className="px-5 py-4">
                                <h3 className="text-base font-semibold text-gray-900 mb-3">{meal.name}</h3>

                                {/* Macros */}
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                                    <NutrientCard label="Calories" value={String(meal.nutrition.calories)} />
                                    <NutrientCard label="Protein" value={meal.nutrition.protein} />
                                    <NutrientCard label="Carbs" value={meal.nutrition.carbs} />
                                    <NutrientCard label="Fat" value={meal.nutrition.fat} />
                                </div>

                                {/* Food items */}
                                <div className="mb-4">
                                    <p className="text-xs font-medium text-gray-500 mb-1.5">Food Items:</p>
                                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                                        {meal.foodItems.map((item) => (
                                            <span key={item} className="text-xs text-gray-500">{item}</span>
                                        ))}
                                    </div>
                                </div>

                                {/* Tags */}
                                {meal.tags.length > 0 && (
                                    <div className="flex flex-wrap gap-1.5 mb-4">
                                        {meal.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="inline-block px-2.5 py-0.5 rounded-md bg-white border border-blue-200 text-[10px] font-semibold text-blue-600"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                {/* Date + Status footer */}
                                <div className="flex items-center justify-between pt-3 border-t border-[#F0F1F3]">
                                    <span className="text-xs text-gray-400">{meal.date}</span>
                                    <span className={`text-xs font-semibold tracking-wide ${statusTextColor[meal.status]}`}>
                                        {meal.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
