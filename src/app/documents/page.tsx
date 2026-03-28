"use client";
import { useState } from "react";
import { FileText, Filter, Award, Search, Calendar, User, FolderOpen, Eye } from "lucide-react";
import { documents, matters, getClientName, getMatter } from "@/data/sample-data";
import type { Document } from "@/data/sample-data";

const statusColors: Record<string, string> = {
  gold: "bg-amber-100 text-amber-700",
  final: "bg-green-100 text-green-700",
  draft: "bg-blue-100 text-blue-700",
  pending: "bg-gray-100 text-gray-600",
};

const statusLabels: Record<string, string> = {
  gold: "Gold Standard",
  final: "Final",
  draft: "Draft",
  pending: "Čeká na validaci",
};

const typeIcons: Record<string, string> = {
  docx: "📄",
  pdf: "📕",
  msg: "✉️",
};

export default function DocumentsPage() {
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterMatter, setFilterMatter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);

  const filtered = documents.filter(d => {
    if (filterStatus !== "all" && d.validationStatus !== filterStatus) return false;
    if (filterMatter !== "all" && d.matterId !== filterMatter) return false;
    if (searchTerm && !d.title.toLowerCase().includes(searchTerm.toLowerCase()) && !d.contentPreview.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dokumenty</h1>
          <p className="text-sm text-gray-500 mt-1">Indexované dokumenty s metadaty a validačním statusem</p>
        </div>
        <div className="text-sm text-gray-500">{documents.length} dokumentů v indexu</div>
      </div>

      {/* Filters */}
      <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Hledat v názvu nebo obsahu..."
              className="w-full rounded-lg border border-gray-200 bg-surface py-2 pl-9 pr-3 text-sm focus:border-primary focus:outline-none"
            />
          </div>
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
            className="rounded-lg border border-gray-200 bg-surface py-2 px-3 text-sm focus:border-primary focus:outline-none"
          >
            <option value="all">Všechny statusy</option>
            <option value="gold">Gold Standard</option>
            <option value="final">Final</option>
            <option value="draft">Draft</option>
            <option value="pending">Čeká na validaci</option>
          </select>
          <select
            value={filterMatter}
            onChange={e => setFilterMatter(e.target.value)}
            className="rounded-lg border border-gray-200 bg-surface py-2 px-3 text-sm focus:border-primary focus:outline-none"
          >
            <option value="all">Všechny spisy</option>
            {matters.map(m => (
              <option key={m.id} value={m.id}>{m.title}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Document list */}
        <div className="lg:col-span-2 space-y-2">
          {filtered.map((doc) => {
            const matter = getMatter(doc.matterId);
            const isSelected = selectedDoc?.id === doc.id;
            return (
              <button
                key={doc.id}
                onClick={() => setSelectedDoc(doc)}
                className={`w-full text-left rounded-lg border p-4 transition-all ${
                  isSelected ? "border-primary bg-primary/5" : "border-gray-100 bg-white hover:border-gray-200"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">{typeIcons[doc.type]}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-medium text-gray-900 truncate">{doc.title}</h3>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${statusColors[doc.validationStatus]}`}>
                        {statusLabels[doc.validationStatus]}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><FolderOpen size={11} />{matter?.title}</span>
                      <span className="flex items-center gap-1"><User size={11} />{doc.author}</span>
                      <span className="flex items-center gap-1"><Calendar size={11} />{new Date(doc.createdDate).toLocaleDateString("cs-CZ")}</span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detail */}
        <div>
          {selectedDoc ? (
            <div className="rounded-xl bg-white border border-gray-100 shadow-sm p-5 sticky top-6 animate-fade-in">
              <h3 className="font-semibold text-gray-900 text-sm mb-4 flex items-center gap-2">
                <Eye size={16} className="text-primary" /> Náhled dokumentu
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-xs text-gray-400">Název</span>
                  <p className="font-medium">{selectedDoc.title}</p>
                </div>
                <div>
                  <span className="text-xs text-gray-400">Typ &middot; Status</span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs uppercase font-mono bg-gray-100 px-1.5 py-0.5 rounded">{selectedDoc.type}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${statusColors[selectedDoc.validationStatus]}`}>
                      {statusLabels[selectedDoc.validationStatus]}
                    </span>
                  </div>
                </div>
                <div>
                  <span className="text-xs text-gray-400">Spis</span>
                  <p className="text-xs">{getMatter(selectedDoc.matterId)?.title}</p>
                </div>
                <div>
                  <span className="text-xs text-gray-400">Klient</span>
                  <p className="text-xs">{getClientName(selectedDoc.clientId)}</p>
                </div>
                <div>
                  <span className="text-xs text-gray-400">Cesta</span>
                  <p className="text-xs font-mono text-gray-500 break-all">{selectedDoc.path}</p>
                </div>
                <div>
                  <span className="text-xs text-gray-400">Tagy</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {selectedDoc.tags.map(t => (
                      <span key={t} className="text-[10px] bg-primary/5 text-primary px-1.5 py-0.5 rounded">{t}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-xs text-gray-400">Obsah (náhled)</span>
                  <p className="text-xs text-gray-600 leading-relaxed mt-1 max-h-48 overflow-y-auto scrollbar-thin">
                    {selectedDoc.contentPreview}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-white border border-gray-100 p-8 text-center text-gray-400 sticky top-6">
              <FileText size={32} className="mx-auto mb-2 text-gray-300" />
              <p className="text-sm">Klikněte na dokument</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
