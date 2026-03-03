/**
 * API Abstraction Layer
 *
 * All functions return Promises with typed data.
 * In production: replace mock imports with real HTTP calls.
 * UI layer will NOT change when backend is connected.
 */

import type {
    DashboardData,
    TrendData,
    TrendRange,
    PeerFilter,
    PeerBenchmarkData,
    FamilyData,
    NewFamilyMemberForm,
    FamilyMember,
    User,
} from "./types";

import {
    mockDashboardData,
    mockTrendData,
    mockFamilyData,
    getMockPeerData,
} from "./mockData";

// Simulate network latency in dev
const delay = (ms = 400) => new Promise((res) => setTimeout(res, ms));

// ── Auth ─────────────────────────────────────────────────────
export async function loginUser(
    _email: string,
    _password: string
): Promise<User> {
    await delay(600);
    return {
        id: "usr_001",
        name: "John Doe",
        email: "john.doe@nira.health",
        avatarInitials: "JD",
        age: 35,
        gender: "Male",
        activityLevel: "Moderate",
    };
}

export async function signupUser(
    _name: string,
    _email: string,
    _password: string
): Promise<User> {
    await delay(800);
    return {
        id: "usr_002",
        name: "John Doe",
        email: "john.doe@nira.health",
        avatarInitials: "JD",
        age: 35,
        gender: "Male",
        activityLevel: "Moderate",
    };
}

// ── Dashboard ─────────────────────────────────────────────────
export async function getDashboardData(_userId: string): Promise<DashboardData> {
    await delay();
    return mockDashboardData;
}

// ── Trends ────────────────────────────────────────────────────
export async function getTrendData(
    _userId: string,
    range: TrendRange
): Promise<TrendData> {
    await delay();
    return mockTrendData[range];
}

// ── Peer Benchmarking ─────────────────────────────────────────
export async function getPeerComparison(
    _userId: string,
    filters: PeerFilter
): Promise<PeerBenchmarkData> {
    await delay();
    return getMockPeerData(filters);
}

// ── Family Health ─────────────────────────────────────────────
export async function getFamilyMembers(_userId: string): Promise<FamilyData> {
    await delay();
    return mockFamilyData;
}

export async function createFamilyMember(
    _userId: string,
    data: NewFamilyMemberForm
): Promise<FamilyMember> {
    await delay(600);
    const initials = data.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
    return {
        id: `member_${Date.now()}`,
        name: data.name,
        relation: data.relation,
        age: data.age,
        gender: data.gender,
        avatarInitials: initials,
        metrics: { heartRate: 72, steps: 8000, sleep: 7.5, bmi: 22 },
    };
}
