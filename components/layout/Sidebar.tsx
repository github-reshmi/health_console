"use client";

import { useState } from "react";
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
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
            );
        case "trend":
            return (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                    <polyline points="17 6 23 6 23 12" />
                </svg>
            );
        case "peer":
            return (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
            );
        case "family":
            return (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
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

function Logo() {
    return (
        <div className="flex flex-col leading-none select-none">
            <span className="text-[22px] font-bold tracking-tight text-gray-900" style={{ fontFamily: "Georgia, serif" }}>
                nir<span className="text-blue-600">ā</span>
            </span>
            <span className="text-[9px] font-medium text-gray-400 tracking-widest uppercase -mt-0.5">
                balance
            </span>
        </div>
    );
}

/* ─── Desktop Sidebar ─────────────────────────────────────── */
function DesktopSidebar() {
    const pathname = usePathname();
    const { user, logout } = useAuth();

    return (
        <aside className="hidden md:flex flex-col w-[260px] h-screen sticky top-0 bg-white border-r border-[#E6E8EC] shrink-0">
            {/* Logo */}
            <div className="px-6 pt-6 pb-8">
                <Logo />
            </div>

            {/* Navigation */}
            <nav className="flex-1 flex flex-col gap-1 px-3">
                {navItems.map((item) => {
                    const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={clsx(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-blue-50 text-blue-600 border-l-[3px] border-blue-600 pl-[9px]"
                                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                            )}
                        >
                            <NavIcon type={item.icon} />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            {/* User area */}
            <div className="px-4 py-4 border-t border-[#E6E8EC]">
                <div className="flex items-center gap-3">
                    <button
                        onClick={logout}
                        title="Sign out"
                        className="h-9 w-9 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold hover:bg-blue-700 transition shrink-0"
                    >
                        {user?.avatarInitials ?? "JD"}
                    </button>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{user?.name ?? "John Doe"}</p>
                        <p className="text-xs text-gray-400 truncate">{user?.email ?? ""}</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}

/* ─── Mobile Header ───────────────────────────────────────── */
function MobileHeader() {
    const pathname = usePathname();
    const { user, logout } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="md:hidden">
            <header className="h-[60px] bg-white border-b border-[#E6E8EC] px-4 flex items-center justify-between sticky top-0 z-40">
                <Logo />
                <div className="flex items-center gap-2">
                    <button
                        onClick={logout}
                        title="Sign out"
                        className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold hover:bg-blue-700 transition"
                    >
                        {user?.avatarInitials ?? "JD"}
                    </button>
                    <button
                        onClick={() => setMenuOpen((prev) => !prev)}
                        className="flex items-center justify-center w-9 h-9 rounded-lg text-gray-500 hover:bg-gray-100 transition"
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                    >
                        {menuOpen ? (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        ) : (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <line x1="3" y1="12" x2="21" y2="12" />
                                <line x1="3" y1="18" x2="21" y2="18" />
                            </svg>
                        )}
                    </button>
                </div>
            </header>

            {/* Mobile dropdown menu */}
            {menuOpen && (
                <div className="bg-white border-b border-[#E6E8EC] shadow-sm sticky top-[60px] z-30">
                    <nav className="flex flex-col px-4 py-2">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setMenuOpen(false)}
                                    className={clsx(
                                        "flex items-center gap-2.5 px-3 py-3 rounded-lg text-sm font-medium transition-colors",
                                        isActive
                                            ? "text-blue-600 bg-blue-50"
                                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                    )}
                                >
                                    <NavIcon type={item.icon} />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            )}
        </div>
    );
}

/* ─── Export ───────────────────────────────────────────────── */
export function Sidebar() {
    return (
        <>
            <DesktopSidebar />
            <MobileHeader />
        </>
    );
}
