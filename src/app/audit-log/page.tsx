"use client";
import { useState } from "react";
import { ClipboardList, Search, Download, Filter, FileText, Eye, ShieldAlert, Award } from "lucide-react";
import { auditLog, getUser, documents, getMatter } from "@/data/sample-data";

const actionConfig: Record<string, { color: string; icon: React.ElementType; label: string }> = {
  search: { color: "bg-green-100 text-green-700", icon: Search, label: "Hledání" },
  view: { color: "bg-blue-100 text-blue-700", icon: Eye, label: "Zobrazení" },
  download: { color: "bg-purple-100 text-purple-700", icon: Download, label: "Stažení" },
  risk_analysis: { color: "bg-orange-100 text-orange-700", icon: ShieldAlert, label: "Analýza rizik" },
  gold_standard_update: { color: "bg-amber-100 text-amber-700", icon: Award, label: "Gold Standard" },
};

export default function AuditLogPage() {
  const [filterAction, setFilterAction] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = auditLog.filter(e => {
    if (filterAction !== "all" && e.action !== filterAction) return false;
    if (searchTerm) {
      const user = getUser(e.userId);
      const text = `${user?.name} ${e.details}`.toLowerCase();
      if (!text.includes(searchTerm.toLowerCase())) return false;
    }
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Audit Log</h1>
          <p className="text-sm text-gray-500 mt-1">Logování každého přístupu k citlivým dokumentům (kdo, kdy, co hledal)</p>
        </div>
        <button className="flex items-center gap-1.5 text-xs font-medium bg-gray-100 text-gray-600 rounded-lg py-2 px-3 hover:bg-gray-200 transition-colors">
          <Download size={14} /> Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Hledat uživatele nebo detail..."
            className="w-full rounded-lg border border-gray-200 bg-surface py-2 pl-9 pr-3 text-sm focus:border-primary focus:outline-none"
          />
        </div>
        <select
          value={filterAction}
          onChange={e => setFilterAction(e.target.value)}
          className="rounded-lg border border-gray-200 bg-surface py-2 px-3 text-sm focus:border-primary focus:outline-none"
        >
          <option value="all">Všechny akce</option>
          <option value="search">Hledání</option>
          <option value="view">Zobrazení</option>
          <option value="download">Stažení</option>
          <option value="risk_analysis">Analýza rizik</option>
          <option value="gold_standard_update">Gold Standard</option>
        </select>
      </div>

      {/* Log entries */}
      <div className="rounded-xl bg-white shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="text-left py-3 px-4 text-xs text-gray-400 font-medium">Čas</th>
              <th className="text-left py-3 px-4 text-xs text-gray-400 font-medium">Uživatel</th>
              <th className="text-left py-3 px-4 text-xs text-gray-400 font-medium">Akce</th>
              <th className="text-left py-3 px-4 text-xs text-gray-400 font-medium">Detail</th>
              <th className="text-left py-3 px-4 text-xs text-gray-400 font-medium">Spis / Dokument</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((entry) => {
              const user = getUser(entry.userId);
              const config = actionConfig[entry.action];
              const Icon = config.icon;
              const doc = entry.documentId ? documents.find(d => d.id === entry.documentId) : null;
              const matter = entry.matterId ? getMatter(entry.matterId) : null;
              return (
                <tr key={entry.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="text-xs text-gray-600">
                      {new Date(entry.timestamp).toLocaleDateString("cs-CZ")}
                    </div>
                    <div className="text-[10px] text-gray-400">
                      {new Date(entry.timestamp).toLocaleTimeString("cs-CZ", { hour: "2-digit", minute: "2-digit" })}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white text-[10px] font-medium">
                        {user?.avatar}
                      </div>
                      <div>
                        <div className="text-sm text-gray-800">{user?.name}</div>
                        <div className="text-[10px] text-gray-400 capitalize">{user?.role}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-medium ${config.color}`}>
                      <Icon size={10} /> {config.label}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-xs text-gray-600 max-w-xs truncate block">{entry.details}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-xs text-gray-500">
                      {matter && <div>{matter.title}</div>}
                      {doc && <div className="text-[10px] text-gray-400 flex items-center gap-1"><FileText size={10} />{doc.title}</div>}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="text-xs text-gray-400 text-center">
        Zobrazeno {filtered.length} z {auditLog.length} záznamů &middot; NFR-02: Auditovatelnost každého přístupu
      </div>
    </div>
  );
}
