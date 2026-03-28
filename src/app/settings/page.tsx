"use client";
import { Settings, Server, Database, Shield, Key, Globe, Clock, CheckCircle } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Nastavení systému</h1>
        <p className="text-sm text-gray-500 mt-1">Konfigurace AI Legal Knowledge Assistant</p>
      </div>

      <div className="space-y-4">
        {/* Azure / AI */}
        <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-5">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2"><Server size={18} className="text-primary" /> Azure OpenAI</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-xs text-gray-400">Tenant</span>
              <p className="font-mono text-gray-700">ak-legal-eu-west.openai.azure.com</p>
            </div>
            <div>
              <span className="text-xs text-gray-400">Region</span>
              <p className="text-gray-700 flex items-center gap-1"><Globe size={12} /> West Europe (EU)</p>
            </div>
            <div>
              <span className="text-xs text-gray-400">Model</span>
              <p className="text-gray-700">GPT-4o (2024-08-06)</p>
            </div>
            <div>
              <span className="text-xs text-gray-400">Data Residency</span>
              <p className="text-green-600 flex items-center gap-1"><CheckCircle size={12} /> NFR-01: Data v EU</p>
            </div>
            <div>
              <span className="text-xs text-gray-400">Zero-Training</span>
              <p className="text-green-600 flex items-center gap-1"><CheckCircle size={12} /> NFR-03: Aktivní</p>
            </div>
          </div>
        </div>

        {/* Vector DB */}
        <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-5">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2"><Database size={18} className="text-primary" /> Vector Database</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-xs text-gray-400">Engine</span>
              <p className="text-gray-700">Azure AI Search</p>
            </div>
            <div>
              <span className="text-xs text-gray-400">Index</span>
              <p className="font-mono text-gray-700">ak-legal-docs-v2</p>
            </div>
            <div>
              <span className="text-xs text-gray-400">Klíčová pole</span>
              <p className="text-xs text-gray-500">content, content_vector, Kleos_Matter_ID, Kleos_Client_ID, Source_Path, Validation_Status, Created_Date</p>
            </div>
            <div>
              <span className="text-xs text-gray-400">Indexováno</span>
              <p className="text-gray-700">267 / 280 dokumentů</p>
            </div>
          </div>
        </div>

        {/* Kleos */}
        <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-5">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2"><Key size={18} className="text-primary" /> Kleos Integration</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-xs text-gray-400">Status</span>
              <p className="text-green-600 flex items-center gap-1"><CheckCircle size={12} /> Připojeno</p>
            </div>
            <div>
              <span className="text-xs text-gray-400">Sync interval</span>
              <p className="text-gray-700 flex items-center gap-1"><Clock size={12} /> Každých 5 minut</p>
            </div>
            <div>
              <span className="text-xs text-gray-400">Ethical Walls</span>
              <p className="text-green-600 flex items-center gap-1"><Shield size={12} /> Hard-coded Client_ID filter</p>
            </div>
            <div>
              <span className="text-xs text-gray-400">Poslední sync</span>
              <p className="text-gray-700">Dnes, 12:34</p>
            </div>
          </div>
        </div>

        {/* Ingest */}
        <div className="rounded-xl bg-white shadow-sm border border-gray-100 p-5">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2"><Settings size={18} className="text-primary" /> Data Ingest</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-xs text-gray-400">Zdroje</span>
              <p className="text-gray-700">File Server (SMB), Exchange Online (M365)</p>
            </div>
            <div>
              <span className="text-xs text-gray-400">Podporované formáty</span>
              <p className="text-gray-700">.docx, .pdf (s OCR), .msg</p>
            </div>
            <div>
              <span className="text-xs text-gray-400">Deduplikace</span>
              <p className="text-green-600 flex items-center gap-1"><CheckCircle size={12} /> Recency & Finality Bias</p>
            </div>
            <div>
              <span className="text-xs text-gray-400">Historie indexace</span>
              <p className="text-gray-700">3 roky (od 2022)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
