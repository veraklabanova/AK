"use client";
import { useState, useRef } from "react";
import { Search, FileText, Award, ExternalLink, Clock, Sparkles, ArrowRight, AlertCircle } from "lucide-react";
import { demoSearchResults, getMatter, getClientName } from "@/data/sample-data";
import type { SearchResult } from "@/data/sample-data";

const suggestedQueries = [
  "výpověď organizační změna",
  "SLA smluvní pokuta cloud",
  "GDPR zpracování osobních údajů",
  "due diligence nemovitosti",
];

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedResult, setSelectedResult] = useState<SearchResult | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearch = (q: string) => {
    const searchQuery = q || query;
    if (!searchQuery.trim()) return;

    setQuery(searchQuery);
    setIsSearching(true);
    setHasSearched(true);
    setSelectedResult(null);

    // Simulate search delay
    setTimeout(() => {
      // Find best matching demo results
      const key = Object.keys(demoSearchResults).find(k =>
        searchQuery.toLowerCase().includes(k.split(" ")[0]) ||
        k.toLowerCase().includes(searchQuery.toLowerCase().split(" ")[0])
      );
      setResults(key ? demoSearchResults[key] : []);
      setIsSearching(false);
    }, 800);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Sémantické hledání</h1>
        <p className="text-sm text-gray-500 mt-1">Vyhledávání podle právního významu v indexovaných dokumentech</p>
      </div>

      {/* Search Box */}
      <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-6">
        <div className="relative">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch("")}
            placeholder='Popište, co hledáte – např. "vzor licenční smlouvy pro SaaS s SLA"'
            className="w-full rounded-lg border border-gray-200 bg-surface py-3 pl-12 pr-4 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <button
            onClick={() => handleSearch("")}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-primary px-4 py-1.5 text-sm font-medium text-white hover:bg-primary-light transition-colors"
          >
            Hledat
          </button>
        </div>

        {/* Suggested queries */}
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="text-xs text-gray-400">Zkuste:</span>
          {suggestedQueries.map((sq) => (
            <button
              key={sq}
              onClick={() => { setQuery(sq); handleSearch(sq); }}
              className="text-xs px-2.5 py-1 rounded-full bg-primary/5 text-primary hover:bg-primary/10 transition-colors"
            >
              {sq}
            </button>
          ))}
        </div>

        {/* Info banner */}
        <div className="mt-4 flex items-start gap-2 rounded-lg bg-blue-50 p-3">
          <Sparkles size={16} className="text-blue-500 shrink-0 mt-0.5" />
          <div className="text-xs text-blue-700">
            <strong>Czech Semantic Search:</strong> Systém vyhledává podle právního významu, nikoliv jen klíčových slov.
            Výsledky jsou filtrovány dle vašich Kleos oprávnění (Ethical Walls).
          </div>
        </div>
      </div>

      {/* Results */}
      {isSearching && (
        <div className="flex items-center justify-center py-12">
          <div className="flex items-center gap-3 text-gray-500">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            <span className="text-sm">Prohledávám {267} dokumentů...</span>
          </div>
        </div>
      )}

      {!isSearching && hasSearched && results.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-gray-400">
          <AlertCircle size={40} className="mb-3" />
          <p className="text-sm">Žádné výsledky pro zadaný dotaz</p>
          <p className="text-xs mt-1">Zkuste přeformulovat dotaz nebo použijte navrhované hledání</p>
        </div>
      )}

      {!isSearching && results.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Results list */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs text-gray-400 mb-2">
              Nalezeno {results.length} relevantních dokumentů &middot; Filtrováno dle Kleos oprávnění
            </div>
            {results.map((r, i) => {
              const matter = getMatter(r.document.matterId);
              const isSelected = selectedResult?.document.id === r.document.id;
              return (
                <button
                  key={r.document.id}
                  onClick={() => setSelectedResult(r)}
                  className={`w-full text-left rounded-xl border p-4 transition-all animate-fade-in ${
                    isSelected
                      ? "border-primary bg-primary/5 shadow-md"
                      : "border-gray-100 bg-white hover:border-primary/30 hover:shadow-sm"
                  }`}
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-primary bg-primary/10 rounded px-1.5 py-0.5">
                          {Math.round(r.score * 100)}%
                        </span>
                        {r.document.validationStatus === "gold" && (
                          <Award size={14} className="text-amber-500" />
                        )}
                        <span className="text-xs text-gray-400 uppercase">{r.document.type}</span>
                      </div>
                      <h3 className="mt-1 text-sm font-semibold text-gray-900 truncate">{r.document.title}</h3>
                      <p className="mt-1 text-xs text-gray-500">{matter?.title} &middot; {getClientName(r.document.clientId)}</p>
                      <p className="mt-2 text-xs text-gray-600 leading-relaxed">
                        &ldquo;...{r.snippet}...&rdquo;
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {r.highlights.map((h) => (
                          <span key={h} className="text-[10px] px-1.5 py-0.5 rounded bg-yellow-100 text-yellow-800 font-medium">{h}</span>
                        ))}
                      </div>
                    </div>
                    <ArrowRight size={16} className={`shrink-0 mt-1 ${isSelected ? "text-primary" : "text-gray-300"}`} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-2">
            {selectedResult ? (
              <div className="rounded-xl bg-white border border-gray-100 shadow-sm p-5 sticky top-6 animate-fade-in">
                <div className="flex items-center gap-2 mb-3">
                  <FileText size={18} className="text-primary" />
                  <h3 className="font-semibold text-gray-900 text-sm">Detail dokumentu</h3>
                </div>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-xs text-gray-400">Název</span>
                    <p className="font-medium text-gray-800">{selectedResult.document.title}</p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-400">Citace (Deep Citation)</span>
                    <div className="mt-1 flex items-center gap-2 rounded-lg bg-blue-50 p-2.5">
                      <ExternalLink size={14} className="text-blue-500 shrink-0" />
                      <span className="text-xs text-blue-700 font-medium">{selectedResult.citation}</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-gray-400">Cesta k souboru</span>
                    <p className="text-xs text-gray-600 font-mono break-all">{selectedResult.document.path}</p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-400">Status</span>
                    <div className="mt-1">
                      {selectedResult.document.validationStatus === "gold" ? (
                        <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 font-medium">
                          <Award size={12} /> Gold Standard
                        </span>
                      ) : (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 font-medium capitalize">
                          {selectedResult.document.validationStatus}
                        </span>
                      )}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-gray-400">Autor</span>
                    <p className="text-xs text-gray-700">{selectedResult.document.author}</p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-400">Datum vytvoření</span>
                    <p className="text-xs text-gray-700">{new Date(selectedResult.document.createdDate).toLocaleDateString("cs-CZ")}</p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-400">Náhled obsahu</span>
                    <p className="text-xs text-gray-600 leading-relaxed mt-1 max-h-40 overflow-y-auto">
                      {selectedResult.document.contentPreview}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-gray-100 flex gap-2">
                    <button className="flex-1 text-xs font-medium bg-primary text-white rounded-lg py-2 hover:bg-primary-light transition-colors">
                      Vložit do Wordu
                    </button>
                    <button className="flex-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-lg py-2 hover:bg-gray-200 transition-colors">
                      Ověřit v dokumentu
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-xl bg-white border border-gray-100 shadow-sm p-8 text-center text-gray-400 sticky top-6">
                <FileText size={32} className="mx-auto mb-2 text-gray-300" />
                <p className="text-sm">Vyberte výsledek pro zobrazení detailu</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
