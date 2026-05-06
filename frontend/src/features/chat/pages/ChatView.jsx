import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import InputBox from "../components/InputBox";
import { useSelector } from "react-redux";
import { useChat } from "../hook/useChat";

export default function ChatView() {
  const { chatId } = useParams();
  const { handleGetMessages } = useChat()

  const messages = useSelector((state) => state.chat.messages)
  // console.log(message)

  // const [messages, setMessages] = useState([
  //   {
  //     role: "user",
  //     content: "What is React and how does it work?",
  //   },
  //   {
  //     role: "ai",
  //     content:
  //       "React is a JavaScript library for building user interfaces. It uses a component-based architecture and virtual DOM for efficient updates.",
  //   },
  // ]);

  useEffect(() => {
    handleGetMessages(chatId)
  }, [chatId])
  

  return (
    <div className="flex flex-col h-full relative">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="max-w-3xl mx-auto w-full space-y-6">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-5 py-3 rounded-2xl text-[15px] leading-7 transition-all duration-200 ${
                  msg.role === "user"
                    ? "max-w-[75%] bg-emerald-500 text-black rounded-br-md shadow-lg"
                    : "max-w-[85%] bg-white/3 text-white/90 border border-white/10 rounded-bl-md backdrop-blur-xl"
                }`}
                style={{
                  letterSpacing: "-0.01em",
                }}
              >
                {msg.content}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Input Bottom */}
      <div className="p-4 border-t border-white/10  flex items-center justify-center">
        <InputBox chatId={chatId} />
      </div>
    </div>
  );
}
