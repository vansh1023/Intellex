import React, { useState } from 'react'
import { 
  Home, Compass, History, Bookmark, Settings, Plus, Mic, Send, Bell, Zap, Menu, Pencil, FileText, RefreshCw, Code2,
  MessageSquare, ChevronRight,
} from "lucide-react";
import { useChat } from '../hook/useChat';
import { useNavigate } from 'react-router';

const InputBox = ({ chatId = null }) => {

    const { handleSendMessage } = useChat()

    const [query, setQuery] = useState("");
    const [focused, setFocused] = useState(false);

    const navigate = useNavigate()



    const handleSubmit = async (e) => {
      e.preventDefault()

      const trimmedMessage = query.trim()
      if(!trimmedMessage){
        return
      }

      const data = await handleSendMessage({ message: trimmedMessage, chatId: chatId })
      console.log(data)

      if(!chatId){
        navigate(`/chat/${data.chat._id}`)
      }

      setQuery('')
    }

  return (
    <div className="w-full max-w-2xl mb-5">
            <div
              className="relative flex items-center rounded-2xl transition-all duration-300"
              style={{
                background: "rgba(14, 28, 23, 0.8)",
                backdropFilter: "blur(20px)",
                border: focused
                  ? "1px solid rgba(52,211,153,0.5)"
                  : "1px solid rgba(52,211,153,0.15)",
                boxShadow: focused
                  ? "0 0 0 4px rgba(16,185,129,0.08), 0 0 40px rgba(16,185,129,0.12), 0 8px 32px rgba(0,0,0,0.4)"
                  : "0 0 20px rgba(16,185,129,0.05), 0 8px 32px rgba(0,0,0,0.3)",
              }}
            >
              {/* Top shimmer line */}
              <div
                className="absolute top-0 left-6 right-6 h-px"
                style={{
                  background: "linear-gradient(90deg, transparent, rgba(52,211,153,0.2), transparent)",
                  opacity: focused ? 1 : 0.5,
                  transition: "opacity 0.3s",
                }}
              />

              <form onSubmit={handleSubmit} className='flex items-center w-full'>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  placeholder="Ask Intellex anything..."
                  className="flex-1 bg-transparent py-5 pl-6 pr-4 text-base outline-none placeholder:transition-colors"
                  style={{
                    color: "rgba(255,255,255,0.85)",
                    caretColor: "#34d399",
                    fontSize: "15px",
                    letterSpacing: "-0.01em",
                  }}
                />

                <div className="flex items-center gap-2 pr-3">
                  <button
                    className="flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-200 hover:bg-white/5"
                  >
                    <Mic size={17} style={{ color: "rgba(255,255,255,0.35)" }} />
                  </button>
                  <button
                    type='submit'
                    className="flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95"
                    style={{
                      background: query
                        ? "linear-gradient(135deg, #10b981, #059669)"
                        : "rgba(16,185,129,0.15)",
                      boxShadow: query ? "0 0 16px rgba(16,185,129,0.4)" : "none",
                      border: query ? "none" : "1px solid rgba(16,185,129,0.2)",
                    }}
                  >
                    <Send size={15} style={{ color: query ? "#fff" : "rgba(52,211,153,0.5)" }} />
                  </button>
                </div>
              </form>
            </div>
          </div>
  )
}

export default InputBox