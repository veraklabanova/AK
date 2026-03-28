"use client";
import { useState } from "react";
import { Lock, Shield, Users, AlertTriangle, CheckCircle, Eye, EyeOff, FileText } from "lucide-react";
import { matters, users, clients, getClientName, getDocumentsByMatter } from "@/data/sample-data";

export default function EthicalWallsPage() {
  const [selectedMatter, setSelectedMatter] = useState(matters[2]); // m3 with ethical wall

  const wallMatters = matters.filter(m => m.ethicalWall);
  const openMatters = matters.filter(m => !m.ethicalWall);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Ethical Walls (Kleos Integration)</h1>
        <p className="text-sm text-gray-500 mt-1">Dynamické řízení přístupu k dokumentům na základě oprávnění v systému Kleos</p>
      </div>

      {/* Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl bg-red-50 border border-red-100 p-5">
          <div className="flex items-center gap-3">
            <Lock size={24} className="text-red-500" />
            <div>
              <div className="text-2xl font-bold text-red-800">{wallMatters.length}</div>
              <div className="text-sm text-red-600">Spisy s Ethical Wall</div>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-green-50 border border-green-100 p-5">
          <div className="flex items-center gap-3">
            <Shield size={24} className="text-green-500" />
            <div>
              <div className="text-2xl font-bold text-green-800">{openMatters.length}</div>
              <div className="text-sm text-green-600">Spisy bez omezení</div>
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-blue-50 border border-blue-100 p-5">
          <div className="flex items-center gap-3">
            <Users size={24} className="text-blue-500" />
            <div>
              <div className="text-2xl font-bold text-blue-800">{users.length}</div>
              <div className="text-sm text-blue-600">Uživatelů v systému</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Matters list */}
        <div className="space-y-3">
          <h2 className="font-semibold text-gray-900">Spisy</h2>
          {matters.map((m) => {
            const client = clients.find(c => c.id === m.clientId);
            const isSelected = selectedMatter.id === m.id;
            const docs = getDocumentsByMatter(m.id);
            return (
              <button
                key={m.id}
                onClick={() => setSelectedMatter(m)}
                className={`w-full text-left rounded-lg border p-3 transition-all ${
                  isSelected ? "border-primary bg-primary/5 shadow-sm" : "border-gray-100 bg-white hover:border-gray-200"
                }`}
              >
                <div className="flex items-start gap-2">
                  {m.ethicalWall ? (
                    <Lock size={16} className="text-red-500 shrink-0 mt-0.5" />
                  ) : (
                    <Shield size={16} className="text-green-500 shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-900 truncate">{m.title}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] text-gray-400">{client?.name}</span>
                      <span className="text-[10px] text-gray-300">&middot;</span>
                      <span className="text-[10px] text-gray-400">{m.area}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-1 text-[10px]">
                      <span className="text-gray-400"><Users size={10} className="inline" /> {m.assignedUsers.length} osob</span>
                      <span className="text-gray-400"><FileText size={10} className="inline" /> {docs.length} dok.</span>
                      {m.ethicalWall && (
                        <span className="text-red-500 font-medium">ETHICAL WALL</span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Access matrix */}
        <div className="lg:col-span-2">
          <div className="rounded-xl bg-white border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-900 flex items-center gap-2">
                {selectedMatter.ethicalWall ? <Lock size={16} className="text-red-500" /> : <Shield size={16} className="text-green-500" />}
                {selectedMatter.title}
              </h2>
              {selectedMatter.ethicalWall && (
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-red-100 text-red-700 flex items-center gap-1">
                  <AlertTriangle size={12} /> Ethical Wall aktivní
                </span>
              )}
            </div>

            <div className="mb-4 text-xs text-gray-500">
              Klient: <strong>{getClientName(selectedMatter.clientId)}</strong> &middot;
              Oblast: <strong>{selectedMatter.area}</strong> &middot;
              Status: <strong className="capitalize">{selectedMatter.status}</strong>
            </div>

            {/* Access table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-2 px-3 text-xs text-gray-400 font-medium">Uživatel</th>
                    <th className="text-left py-2 px-3 text-xs text-gray-400 font-medium">Role</th>
                    <th className="text-center py-2 px-3 text-xs text-gray-400 font-medium">Přístup</th>
                    <th className="text-center py-2 px-3 text-xs text-gray-400 font-medium">Zdroj oprávnění</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => {
                    const hasAccess = user.kleosAccess.includes(selectedMatter.id);
                    const isAssigned = selectedMatter.assignedUsers.includes(user.id);
                    return (
                      <tr key={user.id} className={`border-b border-gray-50 ${!hasAccess ? "opacity-50" : ""}`}>
                        <td className="py-2.5 px-3">
                          <div className="flex items-center gap-2">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white text-[10px] font-medium">
                              {user.avatar}
                            </div>
                            <span className="text-sm text-gray-800">{user.name}</span>
                          </div>
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="text-xs text-gray-500 capitalize">{user.role}</span>
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          {hasAccess ? (
                            <span className="inline-flex items-center gap-1 text-xs text-green-600">
                              <Eye size={14} /> Povoleno
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs text-red-500">
                              <EyeOff size={14} /> Blokováno
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-50 text-blue-600 font-medium">
                            Kleos {isAssigned ? "přiřazen" : "oprávnění"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {selectedMatter.ethicalWall && (
              <div className="mt-4 rounded-lg bg-red-50 border border-red-100 p-3 flex items-start gap-2">
                <AlertTriangle size={16} className="text-red-500 shrink-0 mt-0.5" />
                <div className="text-xs text-red-700">
                  <strong>Ethical Wall:</strong> Uživatelé bez oprávnění v Kleos nemohou vidět žádné dokumenty tohoto spisu
                  ve výsledcích vyhledávání. Filtr Client_ID je hardcodován do každého dotazu do Vector DB.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
