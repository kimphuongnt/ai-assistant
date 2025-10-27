"use client";
import { useState } from "react";

export default function Home() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Xin chào! Cô là Trợ lý AI, cùng con học Toán nhé 🤗" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: "user", text: input }, { role: "assistant", text: "Hay lắm! Cô sẽ giúp con giải bài này nhé 📘" }]);
    setInput("");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-100 to-yellow-50 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold text-sky-700 mb-4">Trợ lý AI - Học cùng bé 🎓</h1>

      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-4 flex flex-col space-y-3">
        <div className="flex-1 overflow-y-auto space-y-2 max-h-[60vh]">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`p-2 rounded-xl text-sm ${
                msg.role === "assistant"
                  ? "bg-sky-100 text-sky-900 self-start"
                  : "bg-yellow-100 text-yellow-900 self-end text-right"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        <div className="flex space-x-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            className="flex-1 border border-gray-300 rounded-xl p-2 text-sm"
            placeholder="Nhập câu hỏi của con..."
          />
          <button
            onClick={sendMessage}
            className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-xl"
          >
            Gửi
          </button>
        </div>
      </div>

      <p className="text-xs text-gray-500 mt-3">© 2025 Trợ lý học tập AI</p>
    </main>
  );
}
