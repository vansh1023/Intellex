import React, { useEffect, useState } from "react";
import {
  Home,
  Compass,
  History,
  Bookmark,
  Settings,
  Plus,
  Mic,
  Send,
  Bell,
  Zap,
  Menu,
  Pencil,
  FileText,
  RefreshCw,
  Code2,
  MessageSquare,
  ChevronRight,
  MoreHorizontal,
} from "lucide-react";
import { useSelector } from "react-redux";
import { useChat } from "../hook/useChat";
import { useNavigate } from "react-router";

const navItems = [
  { icon: Home, label: "Home", active: true },
  { icon: Compass, label: "Explore", active: false },
  { icon: History, label: "History", active: false },
  { icon: Bookmark, label: "Saved", active: false },
  { icon: Settings, label: "Settings", active: false },
];

const recentChats = [
  { id: 1, title: "Marketing Strategy", time: "2m ago" },
  { id: 2, title: "Quantum Computing", time: "1h ago" },
  { id: 3, title: "React Performance", time: "3h ago" },
  { id: 4, title: "Startup Ideas", time: "Yesterday" },
  { id: 5, title: "AI Trends 2026", time: "2d ago" },
];

const Sidebar = () => {
  const [activeNav, setActiveNav] = useState("Home");

  const navigate = useNavigate()

  const chats = useSelector((state) => state.chat.chats);
  // console.log(chats)

  const { handleGetChats } = useChat();

  useEffect(() => {
    handleGetChats();
  }, []);

  return (
    <aside
      className="relative flex flex-col h-full z-20 shrink-0"
      style={{
        width: "248px",
        background: "rgba(10, 20, 17, 0.85)",
        backdropFilter: "blur(24px)",
        borderRight: "1px solid rgba(52, 211, 153, 0.08)",
      }}
    >
      {/* Sidebar top glow */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(52,211,153,0.3), transparent)",
        }}
      />

      {/* Logo area */}
      <div className="flex items-center gap-3 px-5 pt-6 pb-5">
        <button
          className="flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-200 hover:bg-white/5"
          style={{ border: "1px solid rgba(255,255,255,0.07)" }}
        >
          <Menu size={16} color="rgba(255,255,255,0.6)" />
        </button>
        <div>
          <div
            className="text-white font-bold text-base tracking-tight"
            style={{ letterSpacing: "-0.02em" }}
          >
            Intellex
          </div>
          <div
            className="text-xs mt-0.5"
            style={{ color: "rgba(52,211,153,0.7)", letterSpacing: "0.04em" }}
          >
            Premium Intelligence
          </div>
        </div>
      </div>

      {/* New Chat */}
      <div className="px-4 mb-6">
        <button
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 active:scale-[0.98] cursor-pointer"
          style={{
            background: "linear-gradient(135deg, #10b981, #059669)",
            // boxShadow: "0 0 20px rgba(16,185,129,0.35), 0 4px 12px rgba(0,0,0,0.3)",
            color: "#fff",
            letterSpacing: "-0.01em",
          }}
          onClick={() => {navigate('/')}}
        >
          <Plus size={15} strokeWidth={2.5} />
          New Chat
        </button>
      </div>

      {/* Nav */}
      {/* <nav className="px-3 flex flex-col gap-0.5">
          {navItems.map(({ icon: Icon, label }) => {
            const isActive = activeNav === label;
            return (
              <button
                key={label}
                onClick={() => setActiveNav(label)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 w-full text-left group"
                style={{
                  background: isActive ? "rgba(16,185,129,0.12)" : "transparent",
                  color: isActive ? "#34d399" : "rgba(255,255,255,0.45)",
                  boxShadow: isActive ? "inset 0 0 0 1px rgba(52,211,153,0.15)" : "none",
                }}
              >
                <Icon
                  size={16}
                  style={{ color: isActive ? "#34d399" : "rgba(255,255,255,0.35)" }}
                  strokeWidth={isActive ? 2 : 1.5}
                />
                {label}
                {isActive && (
                  <div
                    className="ml-auto w-1.5 h-1.5 rounded-full"
                    style={{ background: "#34d399", boxShadow: "0 0 6px #34d399" }}
                  />
                )}
              </button>
            );
          })}
        </nav> */}

      {/* Recent Chats */}
      <div className="mt-6 px-4 flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent custom-scrollbar">
        <div
          className="text-xs font-semibold uppercase tracking-widest mb-3 flex items-center gap-2"
          style={{ color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em" }}
        >
          <div
            className="h-px flex-1"
            style={{ background: "rgba(255,255,255,0.06)" }}
          />
          Recents
          <div
            className="h-px flex-1"
            style={{ background: "rgba(255,255,255,0.06)" }}
          />
        </div>
        <div className="flex flex-col gap-0.5">
          {chats.map((chat) => (
            <div
              key={chat._id}
              className="group flex items-center gap-2 w-full px-3 py-1.5 rounded-xl transition-all duration-200 hover:bg-white/10 cursor-pointer"
              onClick={() => {navigate(`/chat/${chat._id}`)}}
            >
              {/* Chat Title */}
              <div
                className="flex-1 truncate text-[14px] font-normal text-white/80 group-hover:text-white transition-colors"
                style={{
                  letterSpacing: "-0.01em",
                }}
              >
                {chat.title}
              </div>

              {/* 3 Dots */}
              <button className="opacity-0 group-hover:opacity-100 transition-all duration-200 flex items-center justify-center w-7 h-7 rounded-lg hover:bg-white/10">
                <MoreHorizontal size={16} className="text-white/50" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="px-4 py-5 mt-auto">
        <div
          className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div
            className="w-2 h-2 rounded-full shrink-0"
            style={{ background: "#34d399", boxShadow: "0 0 8px #34d399" }}
          />
          <span
            className="text-sm font-medium"
            style={{ color: "rgba(255,255,255,0.6)" }}
          >
            Intellex
          </span>
          <button className="ml-auto opacity-40 hover:opacity-80 transition-opacity">
            <Settings size={13} color="white" />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
