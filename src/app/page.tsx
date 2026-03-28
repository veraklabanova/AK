"use client";
import {
  FileText,
  Search,
  ShieldAlert,
  Award,
  Lock,
  Users,
  Clock,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  Activity,
} from "lucide-react";
import { dashboardStats, auditLog, users, getUser, matters, documents } from "@/data/sample-data";
import Link from "next/link";

function StatCard({ icon: Icon, label, value, color, sub }: { icon: React.ElementType; label: string; value: string | number; color: string; sub?: string }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm border border-gray-100 animate-fade-in">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">{label}</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
          {sub && <p className="mt-0.5 text-xs text-gray-400">{sub}</p>}
        </div>
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${color}`}>
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const recentActivity = auditLog.slice(0, 6);
  const goldDocs = documents.filter(d => d.validationStatus === "gold");
  const pendingDocs = documents.filter(d => d.validationStatus === "pending" || d.validationStatus === "draft");

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Přehled AI Legal Knowledge Assistant</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon={FileText} label="Indexováno dokumentů" value={dashboardStats.indexedDocuments} color="bg-blue-50 text-blue-600" sub={`z ${dashboardStats.totalDocuments} celkem`} />
        <StatCard icon={Award} label="Gold Standards" value={dashboardStats.goldStandards} color="bg-amber-50 text-amber-600" sub="schválených vzorů" />
        <StatCard icon={Search} label="Hledání dnes" value={dashboardStats.searchesToday} color="bg-green-50 text-green-600" sub={`Ø odezva ${dashboardStats.avgResponseTime}`} />
        <StatCard icon={Lock} label="Ethical Wall bloky" value={dashboardStats.ethicalWallBlocks} color="bg-red-50 text-red-600" sub="za posledních 30 dní" />
        <StatCard icon={Users} label="Aktivní uživatelé" value={dashboardStats.usersActive} color="bg-purple-50 text-purple-600" sub="z 10 registrovaných" />
        <StatCard icon={ShieldAlert} label="Analýzy rizik" value={dashboardStats.riskAnalysesThisWeek} color="bg-orange-50 text-orange-600" sub="tento týden" />
        <StatCard icon={AlertTriangle} label="Čeká na validaci" value={dashboardStats.pendingValidation} color="bg-yellow-50 text-yellow-700" sub="dokumentů k revizi" />
        <StatCard icon={Activity} label="Aktivní spisy" value={dashboardStats.activeMatters} color="bg-teal-50 text-teal-600" sub={`${matters.length} celkem`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 rounded-xl bg-white shadow-sm border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">Poslední aktivita</h2>
            <Link href="/audit-log" className="text-xs text-primary hover:underline">Zobrazit vše</Link>
          </div>
          <div className="space-y-3">
            {recentActivity.map((entry) => {
              const user = getUser(entry.userId);
              const actionColors: Record<string, string> = {
                search: "bg-green-100 text-green-700",
                view: "bg-blue-100 text-blue-700",
                download: "bg-purple-100 text-purple-700",
                risk_analysis: "bg-orange-100 text-orange-700",
                gold_standard_update: "bg-amber-100 text-amber-700",
              };
              const actionLabels: Record<string, string> = {
                search: "Hledání",
                view: "Zobrazení",
                download: "Stažení",
                risk_analysis: "Analýza rizik",
                gold_standard_update: "Gold Standard",
              };
              return (
                <div key={entry.id} className="flex items-start gap-3 animate-slide-in">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-white text-[10px] font-medium mt-0.5">
                    {user?.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-800">{user?.name}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${actionColors[entry.action]}`}>
                        {actionLabels[entry.action]}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5 truncate">{entry.details}</p>
                  </div>
                  <span className="text-[11px] text-gray-400 shrink-0">
                    {new Date(entry.timestamp).toLocaleString("cs-CZ", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions + Gold Standards */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-5">
            <h2 className="font-semibold text-gray-900 mb-3">Rychlé akce</h2>
            <div className="space-y-2">
              <Link href="/search" className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors group">
                <Search size={18} className="text-primary" />
                <span className="text-sm font-medium text-primary group-hover:underline">Sémantické hledání</span>
              </Link>
              <Link href="/risk-analysis" className="flex items-center gap-3 p-3 rounded-lg bg-orange-50 hover:bg-orange-100 transition-colors group">
                <ShieldAlert size={18} className="text-orange-600" />
                <span className="text-sm font-medium text-orange-700 group-hover:underline">Analyzovat dokument</span>
              </Link>
              <Link href="/gold-standards" className="flex items-center gap-3 p-3 rounded-lg bg-amber-50 hover:bg-amber-100 transition-colors group">
                <Award size={18} className="text-amber-600" />
                <span className="text-sm font-medium text-amber-700 group-hover:underline">Spravovat Gold Standards</span>
              </Link>
            </div>
          </div>

          {/* Gold Standards */}
          <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-gray-900">Gold Standards</h2>
              <span className="text-xs text-amber-600 font-medium bg-amber-50 px-2 py-0.5 rounded-full">{goldDocs.length} schváleno</span>
            </div>
            <div className="space-y-2">
              {goldDocs.slice(0, 4).map((doc) => (
                <div key={doc.id} className="flex items-center gap-2 text-sm">
                  <Award size={14} className="text-amber-500 shrink-0" />
                  <span className="truncate text-gray-700">{doc.title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Ethical Wall Status */}
          <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-5">
            <h2 className="font-semibold text-gray-900 mb-3">Ethical Walls</h2>
            <div className="space-y-2">
              {matters.filter(m => m.ethicalWall).map((m) => (
                <div key={m.id} className="flex items-center gap-2">
                  <Lock size={14} className="text-red-500 shrink-0" />
                  <span className="text-sm text-gray-700 truncate">{m.title}</span>
                  <CheckCircle size={12} className="text-green-500 ml-auto shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
