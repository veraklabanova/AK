"use client";
import { useState } from "react";
import { ShieldAlert, Upload, FileText, AlertTriangle, AlertCircle, Info, CheckCircle, ArrowRight, Award, Eye } from "lucide-react";
import { demoRiskResults, documents } from "@/data/sample-data";
import type { RiskItem } from "@/data/sample-data";

const severityConfig: Record<string, { color: string; icon: React.ElementType; label: string }> = {
  high: { color: "border-red-200 bg-red-50", icon: AlertTriangle, label: "Vysoké riziko" },
  medium: { color: "border-orange-200 bg-orange-50", icon: AlertCircle, label: "Střední riziko" },
  low: { color: "border-yellow-200 bg-yellow-50", icon: Info, label: "Nízké riziko" },
};

const typeLabels: Record<string, string> = {
  missing_clause: "Chybějící ustanovení",
  contradiction: "Rozpor s judikaturou",
  outdated_reference: "Zastaralý odkaz",
  non_standard: "Nestandardní formulace",
};

export default function RiskAnalysisPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [selectedRisk, setSelectedRisk] = useState<RiskItem | null>(null);
  const [selectedDoc, setSelectedDoc] = useState("d2");

  const analyzableDocuments = documents.filter(d => d.validationStatus === "draft" || d.validationStatus === "pending");
  const currentDoc = documents.find(d => d.id === selectedDoc);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setShowResults(false);
    setSelectedRisk(null);
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 2000);
  };

  const riskCounts = {
    high: demoRiskResults.filter(r => r.severity === "high").length,
    medium: demoRiskResults.filter(r => r.severity === "medium").length,
    low: demoRiskResults.filter(r => r.severity === "low").length,
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Aktivní analýza rizik</h1>
        <p className="text-sm text-gray-500 mt-1">Srovnání dokumentů proti Gold Standards a identifikace rizikových oblastí</p>
      </div>

      {/* Upload / Select Section */}
      <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-6">
        <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Upload size={18} className="text-primary" />
          Vyberte dokument k analýze
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <select
              value={selectedDoc}
              onChange={e => setSelectedDoc(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-surface py-2.5 px-3 text-sm focus:border-primary focus:outline-none"
            >
              {analyzableDocuments.map(d => (
                <option key={d.id} value={d.id}>{d.title} ({d.validationStatus})</option>
              ))}
            </select>
            {currentDoc && (
              <p className="mt-2 text-xs text-gray-400">{currentDoc.path}</p>
            )}
          </div>
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="flex items-center justify-center gap-2 rounded-lg bg-primary text-white py-2.5 px-4 text-sm font-medium hover:bg-primary-light transition-colors disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Analyzuji...
              </>
            ) : (
              <>
                <ShieldAlert size={16} />
                Spustit analýzu
              </>
            )}
          </button>
        </div>

        {/* Drag & drop zone */}
        <div className="mt-4 rounded-lg border-2 border-dashed border-gray-200 p-6 text-center hover:border-primary/30 transition-colors">
          <Upload size={24} className="mx-auto text-gray-300 mb-2" />
          <p className="text-sm text-gray-400">Nebo přetáhněte externí dokument pro srovnání</p>
          <p className="text-xs text-gray-300 mt-1">Podporované formáty: .docx, .pdf</p>
        </div>
      </div>

      {/* Progress */}
      {isAnalyzing && (
        <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-6 animate-fade-in">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              Parsování dokumentu...
            </div>
            <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
              <div className="h-full bg-primary rounded-full animate-pulse" style={{ width: "60%" }} />
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <CheckCircle size={12} className="text-green-500" /> Porovnávání s 8 Gold Standards
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {showResults && (
        <div className="space-y-4 animate-fade-in">
          {/* Summary */}
          <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-5">
            <h2 className="font-semibold text-gray-900 mb-3">Souhrn analýzy</h2>
            <div className="grid grid-cols-3 gap-4">
              <div className="flex items-center gap-3 rounded-lg bg-red-50 p-3">
                <AlertTriangle size={20} className="text-red-500" />
                <div>
                  <div className="text-lg font-bold text-red-700">{riskCounts.high}</div>
                  <div className="text-xs text-red-600">Vysoké riziko</div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-orange-50 p-3">
                <AlertCircle size={20} className="text-orange-500" />
                <div>
                  <div className="text-lg font-bold text-orange-700">{riskCounts.medium}</div>
                  <div className="text-xs text-orange-600">Střední riziko</div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-yellow-50 p-3">
                <Info size={20} className="text-yellow-600" />
                <div>
                  <div className="text-lg font-bold text-yellow-700">{riskCounts.low}</div>
                  <div className="text-xs text-yellow-600">Nízké riziko</div>
                </div>
              </div>
            </div>
          </div>

          {/* Risk items */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 space-y-3">
              {demoRiskResults.map((risk) => {
                const config = severityConfig[risk.severity];
                const Icon = config.icon;
                const isSelected = selectedRisk?.id === risk.id;
                return (
                  <button
                    key={risk.id}
                    onClick={() => setSelectedRisk(risk)}
                    className={`w-full text-left rounded-xl border p-4 transition-all ${
                      isSelected ? "border-primary shadow-md ring-1 ring-primary/20" : config.color + " hover:shadow-sm"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Icon size={18} className={`shrink-0 mt-0.5 ${
                        risk.severity === "high" ? "text-red-500" :
                        risk.severity === "medium" ? "text-orange-500" : "text-yellow-600"
                      }`} />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium uppercase text-gray-400">{typeLabels[risk.type]}</span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                            risk.severity === "high" ? "bg-red-100 text-red-700" :
                            risk.severity === "medium" ? "bg-orange-100 text-orange-700" : "bg-yellow-100 text-yellow-700"
                          }`}>{config.label}</span>
                        </div>
                        <p className="mt-1 text-sm text-gray-800">{risk.description}</p>
                      </div>
                      <ArrowRight size={16} className="shrink-0 text-gray-300" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Detail panel */}
            <div className="lg:col-span-2">
              {selectedRisk ? (
                <div className="rounded-xl bg-white border border-gray-100 shadow-sm p-5 sticky top-6 animate-fade-in">
                  <h3 className="font-semibold text-gray-900 text-sm mb-4 flex items-center gap-2">
                    <Eye size={16} className="text-primary" /> Detail rizika
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <span className="text-xs text-gray-400">Popis</span>
                      <p className="text-sm text-gray-800 mt-1">{selectedRisk.description}</p>
                    </div>
                    <div className="rounded-lg bg-green-50 border border-green-100 p-3">
                      <span className="text-xs text-green-600 font-medium flex items-center gap-1 mb-1">
                        <CheckCircle size={12} /> Doporučení AI
                      </span>
                      <p className="text-sm text-green-800">{selectedRisk.suggestion}</p>
                    </div>
                    <div>
                      <span className="text-xs text-gray-400">Zdrojový dokument</span>
                      <p className="text-xs text-gray-700 mt-1 flex items-center gap-1">
                        <FileText size={12} />
                        {documents.find(d => d.id === selectedRisk.sourceDocId)?.title}
                      </p>
                    </div>
                    <div>
                      <span className="text-xs text-gray-400">Gold Standard reference</span>
                      <p className="text-xs text-amber-700 mt-1 flex items-center gap-1">
                        <Award size={12} />
                        {documents.find(d => d.id === selectedRisk.goldStandardId)?.title}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-gray-100 flex gap-2">
                      <button className="flex-1 text-xs font-medium bg-primary text-white rounded-lg py-2 hover:bg-primary-light transition-colors">
                        Aplikovat opravu
                      </button>
                      <button className="flex-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-lg py-2 hover:bg-gray-200 transition-colors">
                        Porovnat vedle sebe
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl bg-white border border-gray-100 p-8 text-center text-gray-400 sticky top-6">
                  <ShieldAlert size={32} className="mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">Vyberte riziko pro detail</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
