"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Search,
  FileText,
  ShieldAlert,
  Award,
  Lock,
  ClipboardList,
  Settings,
  Scale,
} from "lucide-react";

const nav = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/search", label: "Sémantické hledání", icon: Search },
  { href: "/documents", label: "Dokumenty", icon: FileText },
  { href: "/risk-analysis", label: "Aktivní analýza rizik", icon: ShieldAlert },
  { href: "/gold-standards", label: "Gold Standards", icon: Award },
  { href: "/ethical-walls", label: "Ethical Walls", icon: Lock },
  { href: "/audit-log", label: "Audit Log", icon: ClipboardList },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 flex-col bg-sidebar text-white">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-primary-dark font-bold text-sm">
          <Scale size={20} />
        </div>
        <div>
          <div className="font-bold text-sm tracking-wide">AK Legal AI</div>
          <div className="text-[10px] text-gray-400 tracking-wider uppercase">Knowledge Assistant</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 scrollbar-thin">
        {nav.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-5 py-2.5 text-sm transition-colors ${
                active
                  ? "bg-sidebar-hover text-accent border-r-2 border-accent"
                  : "text-gray-300 hover:bg-sidebar-hover hover:text-white"
              }`}
            >
              <item.icon size={18} className={active ? "text-accent" : ""} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-white/10 px-5 py-3">
        <Link
          href="/settings"
          className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors"
        >
          <Settings size={16} />
          Nastavení
        </Link>
        <div className="mt-2 text-[10px] text-gray-500">
          Prototyp v1.2 &middot; Kleos Integrated
        </div>
      </div>
    </aside>
  );
}
