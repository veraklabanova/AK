"use client";
import { useState } from "react";
import { Award, CheckCircle, Clock, XCircle, FileText, User, Calendar, Shield, ThumbsUp, ThumbsDown } from "lucide-react";
import { documents, getMatter, getClientName } from "@/data/sample-data";

const statusConfig: Record<string, { color: string; bg: string; label: string }> = {
  gold: { color: "text-amber-700", bg: "bg-amber-100", label: "Gold Standard" },
  final: { color: "text-green-700", bg: "bg-green-100", label: "Final" },
  draft: { color: "text-blue-700", bg: "bg-blue-100", label: "Draft" },
  pending: { color: "text-gray-600", bg: "bg-gray-100", label: "Čeká na validaci" },
};

export default function GoldStandardsPage() {
  const [tab, setTab] = useState<"gold" | "pending">("gold");

  const goldDocs = documents.filter(d => d.validationStatus === "gold");
  const pendingDocs = documents.filter(d => d.validationStatus === "draft" || d.validationStatus === "pending");
  const displayDocs = tab === "gold" ? goldDocs : pendingDocs;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Curator Dashboard – Gold Standards</h1>
        <p className="text-sm text-gray-500 mt-1">Správa vzorových dokumentů a validace kvality (role Data Stewarda)</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="rounded-xl bg-amber-50 border border-amber-100 p-4">
          <div className="flex items-center gap-2">
            <Award size={20} className="text-amber-600" />
            <div>
              <div className="text-xl font-bold text-amber-800">{goldDocs.length}</div>
              <div className="text-xs text-amber-600">Gold Standards</div>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-blue-50 border border-blue-100 p-4">
          <div className="flex items-center gap-2">
            <Clock size={20} className="text-blue-600" />
            <div>
              <div className="text-xl font-bold text-blue-800">{pendingDocs.length}</div>
              <div className="text-xs text-blue-600">Čeká na validaci</div>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-green-50 border border-green-100 p-4">
          <div className="flex items-center gap-2">
            <CheckCircle size={20} className="text-green-600" />
            <div>
              <div className="text-xl font-bold text-green-800">{documents.filter(d => d.validationStatus === "final").length}</div>
              <div className="text-xs text-green-600">Final dokumentů</div>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-purple-50 border border-purple-100 p-4">
          <div className="flex items-center gap-2">
            <Shield size={20} className="text-purple-600" />
            <div>
              <div className="text-xl font-bold text-purple-800">92%</div>
              <div className="text-xs text-purple-600">Informační čistota</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit">
        <button
          onClick={() => setTab("gold")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            tab === "gold" ? "bg-white text-amber-700 shadow-sm" : "text-gray-500 hover:text-gray-700"
          }`}
        >
          <span className="flex items-center gap-1.5"><Award size={14} /> Gold Standards ({goldDocs.length})</span>
        </button>
        <button
          onClick={() => setTab("pending")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            tab === "pending" ? "bg-white text-blue-700 shadow-sm" : "text-gray-500 hover:text-gray-700"
          }`}
        >
          <span className="flex items-center gap-1.5"><Clock size={14} /> K validaci ({pendingDocs.length})</span>
        </button>
      </div>

      {/* Document Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {displayDocs.map((doc) => {
          const matter = getMatter(doc.matterId);
          const cfg = statusConfig[doc.validationStatus];
          return (
            <div key={doc.id} className="rounded-xl bg-white border border-gray-100 shadow-sm p-5 animate-fade-in hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    {doc.validationStatus === "gold" && <Award size={16} className="text-amber-500 shrink-0" />}
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${cfg.bg} ${cfg.color}`}>{cfg.label}</span>
                    <span className="text-[10px] text-gray-400 uppercase">{doc.type}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 truncate">{doc.title}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{matter?.title} &middot; {getClientName(doc.clientId)}</p>
                </div>
              </div>

              <p className="mt-3 text-xs text-gray-600 leading-relaxed line-clamp-3">
                {doc.contentPreview}
              </p>

              <div className="mt-3 flex flex-wrap gap-1">
                {doc.tags.slice(0, 3).map(t => (
                  <span key={t} className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">{t}</span>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-gray-400">
                <span className="flex items-center gap-1"><User size={11} />{doc.author}</span>
                <span className="flex items-center gap-1"><Calendar size={11} />{new Date(doc.createdDate).toLocaleDateString("cs-CZ")}</span>
              </div>

              {/* Actions for pending docs */}
              {tab === "pending" && (
                <div className="mt-3 pt-3 border-t border-gray-100 flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-1 text-xs font-medium bg-amber-100 text-amber-700 rounded-lg py-2 hover:bg-amber-200 transition-colors">
                    <ThumbsUp size={12} /> Schválit jako Gold
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1 text-xs font-medium bg-green-100 text-green-700 rounded-lg py-2 hover:bg-green-200 transition-colors">
                    <CheckCircle size={12} /> Označit Final
                  </button>
                  <button className="flex items-center justify-center gap-1 text-xs font-medium bg-gray-100 text-gray-500 rounded-lg py-2 px-3 hover:bg-gray-200 transition-colors">
                    <ThumbsDown size={12} />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
