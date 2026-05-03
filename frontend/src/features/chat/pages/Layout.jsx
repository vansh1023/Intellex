import { useState } from "react";
import { 
  Home, Compass, History, Bookmark, Settings, Plus, Mic, Send, Bell, Zap, Menu, Pencil, FileText, RefreshCw, Code2,
  MessageSquare, ChevronRight,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";





const chips = [
  { icon: Pencil, label: "Explain simply" },
  { icon: FileText, label: "Summarize this" },
  { icon: RefreshCw, label: "Latest updates" },
  { icon: Code2, label: "Debug code" },
];

export default function Layout() {
  

  return (
    <div
      className="flex h-screen w-full overflow-hidden font-sans "
      style={{
        background: "linear-gradient(135deg, #070d0b 0%, #0e1a16 50%, #111918 100%)",
        fontFamily: "'DM Sans', 'Outfit', sans-serif",
      }}
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        {/* Radial glow background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 50% 55%, rgba(16,185,129,0.09) 0%, rgba(5,150,105,0.04) 40%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 20%, rgba(16,185,129,0.04) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(5,150,105,0.03) 0%, transparent 50%)",
          }}
        />

        {/* Top Navbar */}
        <Navbar />

        {/* 🔥 Dynamic Content (VERY IMPORTANT) */}
        <main className="flex-1 relative z-10 overflow-y-auto px-8 pb-6">
          <Outlet />
        </main>

        {/* Bottom hint */}
        <div className="relative z-10 flex justify-center pb-5">
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.15)", letterSpacing: "0.02em" }}>
            Intellex may produce inaccurate information · Premium plan active
          </p>
        </div>
      </div>
    </div>
  );
}