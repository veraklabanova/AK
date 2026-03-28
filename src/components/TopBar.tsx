"use client";
import { Bell, ShieldCheck, User } from "lucide-react";

export function TopBar() {
  return (
    <header className="flex h-14 items-center justify-between border-b border-gray-200 bg-white px-6">
      <div className="flex items-center gap-2 text-sm text-gray-500">
        <ShieldCheck size={16} className="text-success" />
        <span>Azure EU &middot; Kleos Sync aktivní &middot; Ethical Walls ON</span>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
          <Bell size={18} className="text-gray-500" />
          <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-danger text-white text-[10px] flex items-center justify-center font-medium">
            3
          </span>
        </button>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white text-xs font-medium">
            MN
          </div>
          <div className="text-sm">
            <div className="font-medium text-gray-800">JUDr. Martin Novák</div>
            <div className="text-[11px] text-gray-400">Partner</div>
          </div>
        </div>
      </div>
    </header>
  );
}
