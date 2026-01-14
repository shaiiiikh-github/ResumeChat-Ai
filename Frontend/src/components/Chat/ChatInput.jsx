import { useState } from "react";

export default function ChatInput({ onSend }) {
  const [text, setText] = useState("");

  const send = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  return (
    <div className="mt-4 flex gap-2">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ask something from your resume..."
        className="flex-1 bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-sm
        focus:outline-none focus:ring-2 focus:ring-indigo-500/60"
      />
      <button
        onClick={send}
        disabled={!text.trim()}
        className="bg-indigo-500 hover:bg-indigo-600 transition-all px-6 rounded-xl font-medium
  hover:shadow-lg hover:shadow-indigo-500/30 disabled:opacity-40"
      >
        Send
      </button>
    </div>
  );
}
