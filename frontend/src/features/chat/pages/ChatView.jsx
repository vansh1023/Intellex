import { useParams } from "react-router-dom";
import { useState } from "react";
import InputBox from "../components/InputBox";
import { useSelector } from "react-redux";

export default function ChatView() {
  const { chatId } = useParams();

  const chats = useSelector((state) => state.chat.chats)

  const [messages, setMessages] = useState([
    {
      role: "user",
      content: "What is React and how does it work?",
    },
    {
      role: "ai",
      content:
        "React is a JavaScript library for building user interfaces. It uses a component-based architecture and virtual DOM for efficient updates.",
    },
  ]);


  return (
    <div className="flex flex-col h-full relative">

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">

        {chats[chatId].map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-175 px-5 py-3 rounded-2xl text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-emerald-500 text-black rounded-br-md"
                  : "bg-white/5 text-white border border-white/10 rounded-bl-md backdrop-blur-lg"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

      </div>

      {/* Input Bottom */}
      <div className="p-4 border-t border-white/10 backdrop-blur-xl bg-black/30">
        <InputBox />
      </div>

    </div>
  );
}