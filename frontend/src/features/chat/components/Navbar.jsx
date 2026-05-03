import React from 'react'
import { 
  Home, Compass, History, Bookmark, Settings, Plus, Mic, Send, Bell, Zap, Menu, Pencil, FileText, RefreshCw, Code2,
  MessageSquare, ChevronRight,
} from "lucide-react";

const Navbar = () => {
  return (
    <header className="relative z-10 flex items-center justify-end px-8 pt-6 pb-4 gap-3">
          <button
            className="flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-200 hover:bg-white/5"
            style={{ border: "1px solid rgba(255,255,255,0.07)" }}
          >
            <Bell size={16} style={{ color: "rgba(255,255,255,0.45)" }} />
          </button>
          <button
            className="flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-200 hover:bg-white/5"
            style={{ border: "1px solid rgba(255,255,255,0.07)" }}
          >
            <Zap size={16} style={{ color: "rgba(255,255,255,0.45)" }} />
          </button>
          <div
            className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center text-sm font-bold cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #f97316, #ef4444)",
              boxShadow: "0 0 12px rgba(249,115,22,0.3)",
            }}
          >
            <span className="text-white text-xs">JD</span>
          </div>
        </header>
  )
}

export default Navbar