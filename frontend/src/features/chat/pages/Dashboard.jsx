// import React, { useEffect } from 'react'
// import { useSelector } from 'react-redux'
// import { useChat } from '../hook/useChat'

// const Dashboard = () => {

//   const chat = useChat()

//   const user = useSelector(state => state.auth.user)


//   useEffect(() => {
//     chat.initializeSocketConnection
//   }, [])
  

//   return (
//     <div>Dashboard</div>
//   )
// }

// export default Dashboard

// bg-neutral-800



// import { useState } from "react";
// import { 
//   Home, Compass, History, Bookmark, Settings, Plus, Mic, Send, Bell, Zap, Menu, Pencil, FileText, RefreshCw, Code2,
//   MessageSquare, ChevronRight,
// } from "lucide-react";
// import Sidebar from "../components/Sidebar";
// import InputBox from "../components/InputBox";
// import Navbar from "../components/Navbar";

// const recentChats = [
//   { id: 1, title: "Marketing Strategy", time: "2m ago" },
//   { id: 2, title: "Quantum Computing", time: "1h ago" },
//   { id: 3, title: "React Performance", time: "3h ago" },
//   { id: 4, title: "Startup Ideas", time: "Yesterday" },
//   { id: 5, title: "AI Trends 2026", time: "2d ago" },
// ];

// const navItems = [
//   { icon: Home, label: "Home", active: true },
//   { icon: Compass, label: "Explore", active: false },
//   { icon: History, label: "History", active: false },
//   { icon: Bookmark, label: "Saved", active: false },
//   { icon: Settings, label: "Settings", active: false },
// ];

// const chips = [
//   { icon: Pencil, label: "Explain simply" },
//   { icon: FileText, label: "Summarize this" },
//   { icon: RefreshCw, label: "Latest updates" },
//   { icon: Code2, label: "Debug code" },
// ];

// export default function Dashboard() {
//   const [query, setQuery] = useState("");
//   const [focused, setFocused] = useState(false);
//   const [activeNav, setActiveNav] = useState("Home");

//   return (
//     <div
//       className="flex h-screen w-full overflow-hidden font-sans "
//       style={{
//         background: "linear-gradient(135deg, #070d0b 0%, #0e1a16 50%, #111918 100%)",
//         fontFamily: "'DM Sans', 'Outfit', sans-serif",
//       }}
//     >
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main */}
//       <div className="flex-1 flex flex-col relative overflow-hidden">
//         {/* Radial glow background */}
//         <div
//           className="absolute inset-0 pointer-events-none"
//           style={{
//             background:
//               "radial-gradient(ellipse 70% 55% at 50% 55%, rgba(16,185,129,0.09) 0%, rgba(5,150,105,0.04) 40%, transparent 70%)",
//           }}
//         />
//         <div
//           className="absolute inset-0 pointer-events-none"
//           style={{
//             backgroundImage:
//               "radial-gradient(circle at 30% 20%, rgba(16,185,129,0.04) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(5,150,105,0.03) 0%, transparent 50%)",
//           }}
//         />

//         {/* Top Navbar */}
//         <Navbar />

//         {/* Center Content */}
//         <main className="flex-1 flex flex-col items-center justify-center relative z-10 px-8 pb-16">
//           {/* Hero */}
//           <div className="text-center mb-12 select-none">
//             <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-6 text-xs font-medium"
//               style={{
//                 background: "rgba(16,185,129,0.08)",
//                 border: "1px solid rgba(16,185,129,0.2)",
//                 color: "#34d399",
//                 letterSpacing: "0.06em",
//               }}
//             >
//               <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 6px #34d399" }} />
//               INTELLEX
//             </div>

//             <h1
//               className="text-5xl font-black leading-tight mb-4"
//               style={{
//                 letterSpacing: "-0.04em",
//                 color: "#fff",
//               }}
//             >
//               Think deeper.{" "}
//               <span
//                 style={{
//                   background: "linear-gradient(135deg, #34d399 0%, #10b981 50%, #6ee7b7 100%)",
//                   WebkitBackgroundClip: "text",
//                   WebkitTextFillColor: "transparent",
//                   backgroundClip: "text",
//                   filter: "drop-shadow(0 0 20px rgba(52,211,153,0.4))",
//                 }}
//               >
//                 Find faster.
//               </span>
//             </h1>
//             <p
//               className="text-base max-w-md mx-auto leading-relaxed"
//               style={{ color: "rgba(255,255,255,0.3)", letterSpacing: "-0.01em" }}
//             >
//               Your premium AI companion for research, creation, and deep exploration — all in one place.
//             </p>
//           </div>

//           {/* Input Box */}
//           <InputBox />

//           {/* Suggestion Chips */}
//           {/* <div className="flex flex-wrap items-center justify-center gap-2.5">
//             {chips.map(({ icon: Icon, label }) => (
//               <button
//                 key={label}
//                 className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
//                 style={{
//                   background: "rgba(255,255,255,0.04)",
//                   border: "1px solid rgba(255,255,255,0.08)",
//                   color: "rgba(255,255,255,0.45)",
//                   backdropFilter: "blur(10px)",
//                   letterSpacing: "-0.01em",
//                   boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
//                 }}
//                 onMouseEnter={(e) => {
//                   e.currentTarget.style.background = "rgba(16,185,129,0.08)";
//                   e.currentTarget.style.borderColor = "rgba(52,211,153,0.2)";
//                   e.currentTarget.style.color = "rgba(52,211,153,0.9)";
//                   e.currentTarget.style.boxShadow = "0 4px 16px rgba(16,185,129,0.1)";
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.style.background = "rgba(255,255,255,0.04)";
//                   e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
//                   e.currentTarget.style.color = "rgba(255,255,255,0.45)";
//                   e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.2)";
//                 }}
//               >
//                 <Icon size={13} />
//                 {label}
//               </button>
//             ))}
//           </div> */}
//         </main>

//         {/* Bottom hint */}
//         <div className="relative z-10 flex justify-center pb-5">
//           <p className="text-xs" style={{ color: "rgba(255,255,255,0.15)", letterSpacing: "0.02em" }}>
//             Intellex may produce inaccurate information · Premium plan active
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }


import React from 'react'
import InputBox from '../components/InputBox'

const Dashboard = () => {
  return (
        // Center Content
        <div className="flex-1 flex flex-col items-center justify-center relative z-10 px-8 pb-16">
          {/* Hero */}
          <div className="text-center mb-12 select-none">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-6 text-xs font-medium"
              style={{
                background: "rgba(16,185,129,0.08)",
                border: "1px solid rgba(16,185,129,0.2)",
                color: "#34d399",
                letterSpacing: "0.06em",
              }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 6px #34d399" }} />
              INTELLEX
            </div>

            <h1
              className="text-5xl font-black leading-tight mb-4"
              style={{
                letterSpacing: "-0.04em",
                color: "#fff",
              }}
            >
              Think deeper.{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #34d399 0%, #10b981 50%, #6ee7b7 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  filter: "drop-shadow(0 0 20px rgba(52,211,153,0.4))",
                }}
              >
                Find faster.
              </span>
            </h1>
            <p
              className="text-base max-w-md mx-auto leading-relaxed"
              style={{ color: "rgba(255,255,255,0.3)", letterSpacing: "-0.01em" }}
            >
              Your premium AI companion for research, creation, and deep exploration — all in one place.
            </p>
          </div>

          {/* Input Box */}
          <InputBox />

          {/* Suggestion Chips */}
          {/* <div className="flex flex-wrap items-center justify-center gap-2.5">
            {chips.map(({ icon: Icon, label }) => (
              <button
                key={label}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.45)",
                  backdropFilter: "blur(10px)",
                  letterSpacing: "-0.01em",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(16,185,129,0.08)";
                  e.currentTarget.style.borderColor = "rgba(52,211,153,0.2)";
                  e.currentTarget.style.color = "rgba(52,211,153,0.9)";
                  e.currentTarget.style.boxShadow = "0 4px 16px rgba(16,185,129,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.color = "rgba(255,255,255,0.45)";
                  e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.2)";
                }}
              >
                <Icon size={13} />
                {label}
              </button>
            ))}
          </div> */}
        </div>
  )
}

export default Dashboard