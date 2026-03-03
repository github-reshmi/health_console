"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import clsx from "clsx";

const navItems = [
    { label: "Today's Overview", href: "/dashboard", icon: "overview" },
    { label: "Health Trend Analysis", href: "/trends", icon: "trend" },
    { label: "Peer Benchmarking", href: "/benchmarks", icon: "peer" },
    { label: "Family Health Comparison", href: "/family", icon: "family" },
];

function NavIcon({ type }: { type: string }) {
    switch (type) {
        case "overview":
            return (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
            );
        case "trend":
            return (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                    <polyline points="17 6 23 6 23 12" />
                </svg>
            );
        case "peer":
            return (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
            );
        case "family":
            return (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            );
        default:
            return null;
    }
}

export function Topbar() {
    const pathname = usePathname();
    const { user, logout } = useAuth();

    return (
        <header className="h-[60px] bg-white border-b border-[#E6E8EC] px-6 flex items-center justify-between sticky top-0 z-40">
            {/* Logo */}
            <div className="flex items-center gap-8">
                <div className="flex flex-col leading-none select-none">
                    <span className="text-[18px] font-bold tracking-tight text-gray-900" style={{ fontFamily: "Georgia, serif" }}>
                        nir<span className="text-blue-600">ā</span>
                    </span>
                    <span className="text-[9px] font-medium text-gray-400 tracking-widest uppercase -mt-0.5">
                        balance
                    </span>
                </div>

                {/* Nav */}
                <nav className="hidden md:flex items-center gap-0.5">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={clsx(
                                    "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
                                    isActive
                                        ? "text-blue-600 border-b-2 border-blue-600 rounded-none pb-[13px] -mb-px"
                                        : "text-gray-500 hover:text-gray-800"
                                )}
                            >
                                <NavIcon type={item.icon} />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* User area */}
            <div className="flex items-center gap-3">
                <span className="text-sm text-gray-700 font-medium hidden sm:block">
                    {user?.name ?? "John Doe"}
                </span>
                <button
                    onClick={logout}
                    title="Sign out"
                    className="h-9 w-9 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold hover:bg-blue-700 transition"
                >
                    {user?.avatarInitials ?? "JD"}
                </button>
            </div>
        </header>
    );
}
