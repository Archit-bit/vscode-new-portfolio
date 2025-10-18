"use client";
import { useState } from "react";

export default function Chatbot() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-[var(--pink)] text-white text-2xl p-4 rounded-full shadow-lg"
      >
        🤖
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 bg-[var(--panel)] rounded-xl shadow-xl w-80 h-96 p-4 flex flex-col border border-[var(--border)]">
          <div className="flex justify-between items-center border-b border-[var(--border)] pb-2 mb-2">
            <p className="font-bold text-[var(--text)]">Ask Archit 🤖</p>
            <button onClick={() => setOpen(false)}>❌</button>
          </div>

          <div className="flex-1 overflow-auto text-sm space-y-2">
            <div className="text-[var(--muted)] bg-[var(--panel-light)] p-2 rounded">
              👋 Hi there! How can I help?
            </div>
            <div className="self-end text-[var(--text)] bg-[var(--pink)]/20 p-2 rounded">
              What can you do?
            </div>
          </div>

          <input
            type="text"
            placeholder="Type your message..."
            className="mt-2 p-2 rounded bg-[var(--panel-light)] border border-[var(--border)] text-[var(--text)]"
          />
        </div>
      )}
    </>
  );
}
