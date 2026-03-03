import type {
    DashboardData,
    TrendData,
    TrendRange,
    PeerFilter,
    PeerBenchmarkData,
    FamilyData,
} from "./types";

// ─────────────────────────────────────────────────────────────
// Mock Dashboard Data
// ─────────────────────────────────────────────────────────────
export const mockDashboardData: DashboardData = {
    date: "Tuesday, February 24, 2026",
    micronutrients: [
        { id: "vit-d3", name: "Vitamin D3", value: "72", unit: "ng/mL", status: "normal", statusLabel: "Normal Range" },
        { id: "vit-b12", name: "Vitamin B12", value: "120/80", unit: "pg/mL", status: "normal", statusLabel: "Normal Range" },
        { id: "iron", name: "Iron", value: "85", unit: "μg/dL", status: "good", statusLabel: "Above Target" },
        { id: "ldl", name: "LDL Cholesterol", value: "8,543", unit: "mg/dL", status: "good", statusLabel: "Above Target" },
    ],
    respiratoryMetrics: [
        { id: "breath-in", name: "Breathe In Hold", value: 55, unit: "sec", status: "normal", statusLabel: "Normal Range" },
        { id: "breath-out", name: "Breathe Out Hold", value: 28, unit: "sec", status: "normal", statusLabel: "Normal Range" },
        { id: "o2-sat", name: "Oxygen Saturation", value: 45, unit: "kPa", status: "good", statusLabel: "Above Target" },
    ],
    mealPlan: [
        {
            id: "meal-1",
            mealType: "Breakfast",
            name: "Greek Yogurt Power Bowl",
            nutrition: { calories: 420, protein: "32g", carbs: "48g", fat: "12g" },
            foodItems: ["Greek Yogurt 200g", "Granola 50g", "Blueberries 120g", "Honey 15g"],
            tags: ["High Protein"],
            date: "Feb 13, 2026",
            status: "COMPLETED",
        },
        {
            id: "meal-2",
            mealType: "Mid-Morning Snack",
            name: "Protein Shake",
            nutrition: { calories: 185, protein: "25g", carbs: "15g", fat: "3g" },
            foodItems: ["Whey Protein 30g", "Banana 1 medium", "Almond Milk 250ml"],
            tags: [],
            date: "Feb 13, 2026",
            status: "COMPLETED",
        },
        {
            id: "meal-3",
            mealType: "Lunch",
            name: "Grilled Chicken Salad",
            nutrition: { calories: 520, protein: "45g", carbs: "38g", fat: "3g" },
            foodItems: ["Grilled Chicken Breast 200g", "Mixed Greens 150g", "Quinoa 120g", "Olive Oil 2 tbsp"],
            tags: ["High Protein", "Balanced Macros"],
            date: "Feb 13, 2026",
            status: "COMPLETED",
        },
        {
            id: "meal-4",
            mealType: "Evening Snack",
            name: "Apple & Almond Butter",
            nutrition: { calories: 210, protein: "8g", carbs: "22g", fat: "12g" },
            foodItems: ["Apple 1 medium", "Almond Butter 2 tbsp"],
            tags: [],
            date: "Feb 13, 2026",
            status: "PENDING",
        },
        {
            id: "meal-5",
            mealType: "Dinner",
            name: "Salmon with Sweet Potato",
            nutrition: { calories: 580, protein: "42g", carbs: "45g", fat: "22g" },
            foodItems: ["Grilled Salmon 200g", "Roasted Sweet Potato 200g", "Steamed Broccoli 150g", "Butter 10g"],
            tags: ["Omega 3 Rich", "Balanced Macros"],
            date: "Feb 13, 2026",
            status: "PENDING",
        },
    ],
    healthScore: {
        score: 87,
        maxScore: 100,
        label: "Daily Health Score",
        message: "Your health metrics are performing well today. Keep up the good work!",
    },
};

// ─────────────────────────────────────────────────────────────
// Mock Trend Data Helper
// ─────────────────────────────────────────────────────────────
function generateDateSeries(days: number): string[] {
    const dates: string[] = [];
    const now = new Date(2026, 1, 24); // Feb 24, 2026
    for (let i = days - 1; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(now.getDate() - i);
        dates.push(`${d.toLocaleString("en-US", { month: "short" })} ${d.getDate()}`);
    }
    return dates;
}

function wave(base: number, amp: number, days: number): number[] {
    return Array.from({ length: days }, (_, i) =>
        Math.round((base + Math.sin(i * 0.4) * amp + (Math.random() - 0.5) * (amp * 0.4)) * 10) / 10
    );
}

function buildTrendData(days: number): TrendData {
    const dates = generateDateSeries(days);
    const hrValues = wave(72, 6, days);
    const stepsValues = wave(9250, 1800, days).map((v) => Math.max(0, Math.round(v)));
    const sleepValues = wave(7.3, 1.2, days).map((v) => Math.max(4, Math.round(v * 10) / 10));
    const weightValues = wave(70.5, 0.5, days).map((v) => Math.round(v * 10) / 10);

    return {
        range: `${days}d` as TrendRange,
        metrics: [
            {
                id: "heart-rate",
                name: "Heart Rate Trend",
                unit: "bpm",
                color: "#EF4444",
                dataKey: "value",
                data: dates.map((date, i) => ({ date, value: hrValues[i] })),
                average: Math.round(hrValues.reduce((a, b) => a + b, 0) / days),
                rangeLabel: "Range: 65–80 bpm",
                goalLabel: "",
            },
            {
                id: "steps",
                name: "Daily Steps",
                unit: "steps",
                color: "#10B981",
                dataKey: "value",
                data: dates.map((date, i) => ({ date, value: stepsValues[i] })),
                average: Math.round(stepsValues.reduce((a, b) => a + b, 0) / days),
                rangeLabel: "",
                goalLabel: "Goal: 10,000 steps",
            },
            {
                id: "sleep",
                name: "Sleep Duration",
                unit: "hours",
                color: "#6366F1",
                dataKey: "value",
                data: dates.map((date, i) => ({ date, value: sleepValues[i] })),
                average: Math.round((sleepValues.reduce((a, b) => a + b, 0) / days) * 10) / 10,
                rangeLabel: "",
                goalLabel: "Target: 7–9 hours",
            },
            {
                id: "weight",
                name: "Weight Trend",
                unit: "kg",
                color: "#F59E0B",
                dataKey: "value",
                data: dates.map((date, i) => ({ date, value: weightValues[i] })),
                average: Math.round((weightValues.reduce((a, b) => a + b, 0) / days) * 10) / 10,
                rangeLabel: "",
                goalLabel: `Change: ${(weightValues[days - 1] - weightValues[0]).toFixed(1)} kg`,
            },
        ],
        insights: [
            { id: "i1", text: "Your heart rate shows consistent stability within normal range over the selected period" },
            { id: "i2", text: "Daily step count is 7% below target — consider increasing activity levels" },
            { id: "i3", text: "Sleep duration is optimal and consistent with recommended guidelines" },
            { id: "i4", text: "Weight trend shows gradual decrease, indicating successful health management" },
        ],
    };
}

export const mockTrendData: Record<TrendRange, TrendData> = {
    "30d": buildTrendData(30),
    "3m": buildTrendData(90),
    "12m": buildTrendData(365),
    "3y": buildTrendData(365 * 3),
};

// ─────────────────────────────────────────────────────────────
// Mock Peer Benchmark Data
// ─────────────────────────────────────────────────────────────
export const mockPeerBenchmarkData: PeerBenchmarkData = {
    filters: { ageGroup: "30-35", gender: "Male", activityLevel: "Moderate" },
    metrics: [
        { id: "hr", name: "Heart Rate", unit: "bpm", yourValue: 72, peerAverage: 70, percentDiff: 2.9, isAbove: true, isBetter: false },
        { id: "steps", name: "Daily Steps", unit: "steps", yourValue: 8543, peerAverage: 8200, percentDiff: 4.2, isAbove: true, isBetter: true },
        { id: "sleep", name: "Sleep", unit: "hours", yourValue: 7.5, peerAverage: 7.2, percentDiff: 4.2, isAbove: true, isBetter: true },
        { id: "bmi", name: "BMI", unit: "", yourValue: 23.5, peerAverage: 24.5, percentDiff: 4.1, isAbove: false, isBetter: true },
    ],
    barChartData: [
        { metric: "Heart Rate", you: 72, peerAverage: 70 },
        { metric: "Daily Steps", you: 8543, peerAverage: 8200 },
        { metric: "Sleep", you: 7.5, peerAverage: 7.2 },
        { metric: "BMI", you: 23.5, peerAverage: 24.5 },
    ],
    radarData: [
        { subject: "Heart Rate", you: 72, peer: 70 },
        { subject: "Steps", you: 85, peer: 82 },
        { subject: "Sleep", you: 83, peer: 80 },
        { subject: "BMI", you: 88, peer: 75 },
    ],
    populationStats: {
        sampleSize: 12458,
        topPercentile: 68,
        bestMetric: "Sleep",
        bestMetricPercentile: 85,
        focusArea: "Steps",
        focusAreaImprovement: "12%",
    },
    insights: [
        { id: "b1", text: "Your heart rate is within optimal range for your demographic cohort" },
        { id: "b2", text: "Daily steps are 4.2% above peer average — maintain this activity level" },
        { id: "b3", text: "Sleep duration exceeds cohort average by 4.2%, indicating excellent rest habits" },
        { id: "b4", text: "BMI is 4.1% below peer average, placing you in a healthier range" },
    ],
};

// ─────────────────────────────────────────────────────────────
// Mock Family Data
// ─────────────────────────────────────────────────────────────
export const mockFamilyData: FamilyData = {
    members: [
        {
            id: "you",
            name: "You",
            relation: "Self",
            age: 35,
            gender: "Male",
            avatarInitials: "Y",
            metrics: { heartRate: 72, steps: 8543, sleep: 7.5, bmi: 23.5 },
        },
        {
            id: "sarah",
            name: "Sarah Johnson",
            relation: "Spouse",
            age: 33,
            gender: "Female",
            avatarInitials: "SJ",
            metrics: { heartRate: 68, steps: 9200, sleep: 8, bmi: 21.8 },
        },
        {
            id: "michael",
            name: "Michael Johnson",
            relation: "Child",
            age: 10,
            gender: "Male",
            avatarInitials: "MJ",
            metrics: { heartRate: 85, steps: 12000, sleep: 9.5, bmi: 18.2 },
        },
        {
            id: "emma",
            name: "Emma Johnson",
            relation: "Child",
            age: 7,
            gender: "Female",
            avatarInitials: "EJ",
            metrics: { heartRate: 90, steps: 11500, sleep: 10, bmi: 16.5 },
        },
    ],
    chartData: [
        { name: "You", heartRate: 72, steps: 8543, sleep: 7.5, bmi: 23.5 },
        { name: "Sarah", heartRate: 68, steps: 9200, sleep: 8, bmi: 21.8 },
        { name: "Michael", heartRate: 85, steps: 12000, sleep: 9.5, bmi: 18.2 },
        { name: "Emma", heartRate: 90, steps: 11500, sleep: 10, bmi: 16.5 },
    ],
    summary: {
        activeMembers: 4,
        totalSteps: 41243,
        avgSleep: 8.75,
        avgHealthScore: 85,
    },
    insights: [
        { id: "f1", text: "Michael leads the family in daily steps with an average of 12,000 steps", highlight: "Michael" },
        { id: "f2", text: "All family members are maintaining sleep schedules within recommended guidelines" },
        { id: "f3", text: "Family average BMI is 20.0, indicating a healthy weight distribution" },
        { id: "f4", text: "Consider setting family fitness challenges to maintain high activity levels" },
    ],
};

// ─────────────────────────────────────────────────────────────
// Peer data generator for different filter combos
// ─────────────────────────────────────────────────────────────
export function getMockPeerData(filters: PeerFilter): PeerBenchmarkData {
    return {
        ...mockPeerBenchmarkData,
        filters,
    };
}
