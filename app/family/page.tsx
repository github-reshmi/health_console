"use client";

import { AppShell } from "@/components/layout/AppShell";
import { useAuth } from "@/context/AuthContext";
import { getFamilyMembers, createFamilyMember } from "@/lib/api";
import type { FamilyData, FamilyMember, NewFamilyMemberForm } from "@/lib/types";
import { useEffect, useState } from "react";
import { FamilyBarChart } from "@/components/charts/FamilyBarChart";
import { Modal } from "@/components/shared/Modal";
import { FormInput, Dropdown } from "@/components/shared/FormInput";
import { CardSkeleton, ChartSkeleton } from "@/components/shared/Skeleton";

function MemberCard({ member, isYou }: { member: FamilyMember; isYou: boolean }) {
    return (
        <div className={`bg-white rounded-xl border p-4 hover:shadow-sm transition-shadow ${isYou ? "border-blue-200 ring-1 ring-blue-100" : "border-[#E6E8EC]"}`}>
            <div className="flex items-center gap-2.5 mb-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${isYou ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-600"}`}>
                    {member.avatarInitials}
                </div>
                <div>
                    <p className="text-sm font-semibold text-gray-900">{member.name}</p>
                    <p className="text-xs text-gray-400">{member.relation}</p>
                </div>
            </div>
            <div className="space-y-1.5 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Age</span><span className="font-medium text-gray-800">{member.age} years</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Gender</span><span className="font-medium text-gray-800">{member.gender}</span></div>
            </div>
            <div className="mt-3 pt-3 border-t border-[#F0F1F3] space-y-1.5 text-sm">
                <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1 text-gray-500">
                        <span className="text-rose-400">♥</span> Heart Rate
                    </span>
                    <span className="font-medium text-gray-800">{member.metrics.heartRate} bpm</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1 text-gray-500">
                        <span className="text-emerald-500">↑</span> Steps
                    </span>
                    <span className="font-medium text-gray-800">{member.metrics.steps.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1 text-gray-500">
                        <span className="text-blue-400">😴</span> Sleep
                    </span>
                    <span className="font-medium text-gray-800">{member.metrics.sleep}h</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1 text-gray-500">
                        <span className="text-amber-400">↗</span> BMI
                    </span>
                    <span className="font-medium text-gray-800">{member.metrics.bmi}</span>
                </div>
            </div>
        </div>
    );
}

export default function FamilyPage() {
    const { user } = useAuth();
    const [data, setData] = useState<FamilyData | null>(null);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [form, setForm] = useState<NewFamilyMemberForm>({ name: "", relation: "", age: 0, gender: "Male" });
    const [saving, setSaving] = useState(false);
    const [formError, setFormError] = useState("");

    useEffect(() => {
        if (!user) return;
        getFamilyMembers(user.id).then((d) => { setData(d); setLoading(false); });
    }, [user]);

    async function handleAddMember() {
        if (!form.name || !form.relation || form.age <= 0) {
            setFormError("Please fill in all fields with valid values.");
            return;
        }
        setFormError("");
        setSaving(true);
        try {
            const newMember = await createFamilyMember(user!.id, form);
            setData((prev) => {
                if (!prev) return prev;
                const newChartPt = { name: form.name.split(" ")[0], heartRate: newMember.metrics.heartRate, steps: newMember.metrics.steps, sleep: newMember.metrics.sleep, bmi: newMember.metrics.bmi };
                return {
                    ...prev,
                    members: [...prev.members, newMember],
                    chartData: [...prev.chartData, newChartPt],
                    summary: { ...prev.summary, activeMembers: prev.summary.activeMembers + 1 },
                };
            });
            setModalOpen(false);
            setForm({ name: "", relation: "", age: 0, gender: "Male" });
        } finally {
            setSaving(false);
        }
    }

    return (
        <AppShell>
            <div className="flex items-start justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">Family Health Comparison</h1>
                    <p className="text-sm text-gray-500 mt-0.5">Track and compare health metrics across your household</p>
                </div>
                <button
                    onClick={() => setModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><line x1="19" y1="8" x2="19" y2="14" /><line x1="22" y1="11" x2="16" y2="11" />
                    </svg>
                    Add Family Member
                </button>
            </div>

            {/* Member Cards */}
            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)}
                </div>
            ) : data ? (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                        {data.members.map((m, i) => <MemberCard key={m.id} member={m} isYou={i === 0} />)}
                    </div>

                    {/* 2x2 Family Charts */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <FamilyBarChart data={data.chartData} metric="heartRate" label="Heart Rate" color="#EF4444" unit="bpm" />
                        <FamilyBarChart data={data.chartData} metric="steps" label="Daily Steps" color="#10B981" unit="steps" />
                        <FamilyBarChart data={data.chartData} metric="sleep" label="Sleep Duration" color="#6366F1" unit="h" />
                        <FamilyBarChart data={data.chartData} metric="bmi" label="BMI" color="#F59E0B" unit="" />
                    </div>

                    {/* Family Summary */}
                    <div className="bg-white rounded-xl border border-[#E6E8EC] p-5 mb-6">
                        <h3 className="text-base font-semibold text-gray-900 mb-4">Family Health Summary</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                            <div>
                                <div className="flex items-center gap-1.5 text-blue-500 mb-1">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /></svg>
                                    <p className="text-xs text-gray-400">Active Members</p>
                                </div>
                                <p className="text-2xl font-bold text-gray-900">{data.summary.activeMembers}</p>
                                <p className="text-xs text-gray-400">tracking health data</p>
                            </div>
                            <div>
                                <div className="flex items-center gap-1.5 text-emerald-500 mb-1">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
                                    <p className="text-xs text-gray-400">Total Steps Today</p>
                                </div>
                                <p className="text-2xl font-bold text-gray-900">{data.summary.totalSteps.toLocaleString()}</p>
                                <p className="text-xs text-gray-400">family combined</p>
                            </div>
                            <div>
                                <div className="flex items-center gap-1.5 text-blue-400 mb-1">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                                    <p className="text-xs text-gray-400">Avg Sleep</p>
                                </div>
                                <p className="text-2xl font-bold text-gray-900">{data.summary.avgSleep}h</p>
                                <p className="text-xs text-gray-400">family average</p>
                            </div>
                            <div>
                                <div className="flex items-center gap-1.5 text-rose-400 mb-1">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
                                    <p className="text-xs text-gray-400">Health Score</p>
                                </div>
                                <p className="text-2xl font-bold text-gray-900">{data.summary.avgHealthScore}/100</p>
                                <p className="text-xs text-gray-400">family average</p>
                            </div>
                        </div>
                    </div>

                    {/* Family Insights */}
                    <div className="bg-white rounded-xl border border-[#E6E8EC] p-5 mb-6">
                        <h3 className="text-base font-semibold text-gray-900 mb-3">Family Insights</h3>
                        <ul className="space-y-2">
                            {data.insights.map((insight) => (
                                <li key={insight.id} className="flex items-start gap-2 text-sm text-gray-600">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                                    {insight.highlight ? (
                                        <>
                                            <span className="font-semibold text-blue-600">{insight.highlight}</span>{" "}
                                            {insight.text.replace(insight.highlight, "").trim()}
                                        </>
                                    ) : insight.text}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Upsell Banner */}
                    <div className="bg-blue-600 rounded-xl p-5 flex items-center justify-between gap-4">
                        <div>
                            <p className="text-white font-semibold mb-1">Unlock Full Family Features</p>
                            <p className="text-blue-100 text-sm max-w-md">Create a family account to enable shared health goals, family challenges, and detailed comparative analytics across all members.</p>
                            <button className="mt-3 px-4 py-2 bg-white text-blue-700 text-sm font-semibold rounded-lg hover:bg-blue-50 transition">
                                Create Family Account
                            </button>
                        </div>
                        <div className="hidden sm:block text-white opacity-30">
                            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                        </div>
                    </div>
                </>
            ) : (
                <div className="text-center py-20 text-gray-400">Failed to load family data.</div>
            )}

            {/* Add Member Modal */}
            <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add Family Member">
                <div className="space-y-4">
                    <FormInput
                        id="member-name"
                        label="Full Name"
                        placeholder="Sarah Johnson"
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    />
                    <FormInput
                        id="member-relation"
                        label="Relationship"
                        placeholder="Spouse, Child, Parent…"
                        value={form.relation}
                        onChange={(e) => setForm((f) => ({ ...f, relation: e.target.value }))}
                    />
                    <FormInput
                        id="member-age"
                        label="Age"
                        type="number"
                        min={1} max={120}
                        placeholder="33"
                        value={form.age || ""}
                        onChange={(e) => setForm((f) => ({ ...f, age: Number(e.target.value) }))}
                    />
                    <Dropdown
                        id="member-gender"
                        label="Gender"
                        value={form.gender}
                        options={[
                            { value: "Male", label: "Male" },
                            { value: "Female", label: "Female" },
                            { value: "Other", label: "Other" },
                        ]}
                        onChange={(v) => setForm((f) => ({ ...f, gender: v as "Male" | "Female" | "Other" }))}
                    />
                    {formError && <p className="text-sm text-red-500 bg-red-50 rounded-lg px-3 py-2">{formError}</p>}
                    <div className="flex justify-end gap-3 pt-2">
                        <button onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border border-[#E6E8EC] text-sm text-gray-600 hover:bg-gray-50 transition">Cancel</button>
                        <button
                            onClick={handleAddMember}
                            disabled={saving}
                            className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition disabled:opacity-60"
                        >
                            {saving ? "Adding…" : "Add Member"}
                        </button>
                    </div>
                </div>
            </Modal>
        </AppShell>
    );
}
