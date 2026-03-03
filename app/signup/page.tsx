"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { signupUser } from "@/lib/api";
import { FormInput } from "@/components/shared/FormInput";

export default function SignupPage() {
    const { login } = useAuth();
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!name || !email || !password) { setError("Please fill in all fields."); return; }
        if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
        setError("");
        setLoading(true);
        try {
            const user = await signupUser(name, email, password);
            login(user);
            router.push("/dashboard");
        } catch {
            setError("Could not create account. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-[#F5F6F8] flex items-center justify-center p-4">
            <div className="w-full max-w-[420px]">
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="inline-flex flex-col items-center">
                        <span className="text-3xl font-bold tracking-tight text-gray-900" style={{ fontFamily: "Georgia, serif" }}>
                            nir<span className="text-gray-900">ā</span>
                        </span>
                        <span className="text-[10px] font-medium text-gray-400 tracking-widest uppercase mt-0.5">
                            balance
                        </span>
                    </div>
                    <p className="mt-3 text-sm text-gray-500">Health Intelligence Console</p>
                </div>

                {/* Card */}
                <div className="bg-white rounded-2xl border border-[#E6E8EC] shadow-sm p-8">
                    <h1 className="text-xl font-semibold text-gray-900 mb-6">Create your account</h1>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <FormInput
                            id="signup-name"
                            label="Full name"
                            type="text"
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            autoComplete="name"
                        />
                        <FormInput
                            id="signup-email"
                            label="Email address"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                        />
                        <FormInput
                            id="signup-password"
                            label="Password"
                            type="password"
                            placeholder="Min. 6 characters"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="new-password"
                        />

                        {error && (
                            <p className="text-sm text-red-500 bg-red-50 rounded-lg px-3 py-2">{error}</p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full h-10 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                        >
                            {loading ? "Creating account…" : "Create Account"}
                        </button>
                    </form>
                </div>

                <p className="text-center text-sm text-gray-500 mt-6">
                    Already have an account?{" "}
                    <Link href="/login" className="text-blue-600 font-medium hover:underline">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}
