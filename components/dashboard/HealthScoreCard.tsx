import type { DailyHealthScore } from "@/lib/types";

export function HealthScoreCard({ score }: { score: DailyHealthScore }) {
    return (
        <div className="rounded-xl bg-blue-600 p-5 text-white flex items-center justify-between">
            <div>
                <p className="text-sm font-semibold text-blue-100 mb-1">{score.label}</p>
                <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">{score.score}</span>
                    <span className="text-lg text-blue-200">/{score.maxScore}</span>
                </div>
                <p className="text-sm text-blue-100 mt-2 max-w-md">{score.message}</p>
            </div>
            <div className="hidden sm:block">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                    <circle cx="32" cy="32" r="28" stroke="rgba(255,255,255,0.2)" strokeWidth="4" />
                    <circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke="white"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 28 * (score.score / score.maxScore)} ${2 * Math.PI * 28}`}
                        transform="rotate(-90 32 32)"
                    />
                    <text x="32" y="37" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">
                        {score.score}
                    </text>
                </svg>
            </div>
        </div>
    );
}
