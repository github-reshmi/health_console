// ============================================================
// Health Intelligence Console — Strict TypeScript Types
// ============================================================

export type RiskLevel = "good" | "normal" | "warning" | "critical";
export type TrendDirection = "up" | "down" | "stable";

// ── Auth ─────────────────────────────────────────────────────
export interface User {
    id: string;
    name: string;
    email: string;
    avatarInitials: string;
    age: number;
    gender: "Male" | "Female" | "Other";
    activityLevel: "Sedentary" | "Light" | "Moderate" | "Active" | "Very Active";
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
}

// ── Dashboard ─────────────────────────────────────────────────
export interface MicronutrientCard {
    id: string;
    name: string;
    value: string;
    unit: string;
    status: RiskLevel;
    statusLabel: string;
}

export interface RespiratoryMetric {
    id: string;
    name: string;
    value: number;
    unit: string;
    status: RiskLevel;
    statusLabel: string;
}

export interface MealNutrition {
    calories: number;
    protein: string;
    carbs: string;
    fat: string;
}

export interface MealItem {
    id: string;
    mealType: "Breakfast" | "Mid-Morning Snack" | "Lunch" | "Evening Snack" | "Dinner";
    name: string;
    nutrition: MealNutrition;
    foodItems: string[];
    tags: string[];
    date: string;
    status: "COMPLETED" | "PENDING" | "SKIPPED";
}

export interface DailyHealthScore {
    score: number;
    maxScore: number;
    label: string;
    message: string;
}

export interface DashboardData {
    date: string;
    micronutrients: MicronutrientCard[];
    respiratoryMetrics: RespiratoryMetric[];
    mealPlan: MealItem[];
    healthScore: DailyHealthScore;
}

// ── Trends ────────────────────────────────────────────────────
export type TrendRange = "30d" | "3m" | "12m" | "3y";

export interface TrendPoint {
    date: string;
    value: number;
}

export interface TrendMetric {
    id: string;
    name: string;
    unit: string;
    color: string;
    dataKey: string;
    data: TrendPoint[];
    average: number;
    rangeLabel: string;
    goalLabel: string;
}

export interface TrendInsight {
    id: string;
    text: string;
}

export interface TrendData {
    range: TrendRange;
    metrics: TrendMetric[];
    insights: TrendInsight[];
}

// ── Peer Benchmarking ─────────────────────────────────────────
export type AgeGroup = "18-24" | "25-29" | "30-35" | "36-40" | "41-50" | "51-60" | "60+";
export type Gender = "Male" | "Female" | "All";
export type ActivityLevel = "Sedentary" | "Light" | "Moderate" | "Active" | "Very Active";

export interface PeerFilter {
    ageGroup: AgeGroup;
    gender: Gender;
    activityLevel: ActivityLevel;
}

export interface PeerMetricCard {
    id: string;
    name: string;
    unit: string;
    yourValue: number;
    peerAverage: number;
    percentDiff: number;
    isAbove: boolean;
    isBetter: boolean;
}

export interface BenchmarkChartPoint {
    metric: string;
    you: number;
    peerAverage: number;
}

export interface RadarPoint {
    subject: string;
    you: number;
    peer: number;
}

export interface PopulationStats {
    sampleSize: number;
    topPercentile: number;
    bestMetric: string;
    bestMetricPercentile: number;
    focusArea: string;
    focusAreaImprovement: string;
}

export interface BenchmarkInsight {
    id: string;
    text: string;
}

export interface PeerBenchmarkData {
    filters: PeerFilter;
    metrics: PeerMetricCard[];
    barChartData: BenchmarkChartPoint[];
    radarData: RadarPoint[];
    populationStats: PopulationStats;
    insights: BenchmarkInsight[];
}

// ── Family Health ─────────────────────────────────────────────
export interface FamilyMemberMetrics {
    heartRate: number;
    steps: number;
    sleep: number;
    bmi: number;
}

export interface FamilyMember {
    id: string;
    name: string;
    relation: string;
    age: number;
    gender: "Male" | "Female" | "Other";
    avatarInitials: string;
    metrics: FamilyMemberMetrics;
}

export interface FamilyChartPoint {
    name: string;
    heartRate: number;
    steps: number;
    sleep: number;
    bmi: number;
}

export interface FamilySummary {
    activeMembers: number;
    totalSteps: number;
    avgSleep: number;
    avgHealthScore: number;
}

export interface FamilyInsight {
    id: string;
    text: string;
    highlight?: string;
}

export interface FamilyData {
    members: FamilyMember[];
    chartData: FamilyChartPoint[];
    summary: FamilySummary;
    insights: FamilyInsight[];
}

// ── New Family Member Form ────────────────────────────────────
export interface NewFamilyMemberForm {
    name: string;
    relation: string;
    age: number;
    gender: "Male" | "Female" | "Other";
}
