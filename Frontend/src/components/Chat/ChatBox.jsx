import { useState } from "react";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";
import API from "../../services/api";

export default function ChatBox() {
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hi! Upload your resume and ask me anything about it." },
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (text) => {
    setMessages((prev) => [...prev, { role: "user", text }]);
    setLoading(true);

    try {
      const res = await API.post("/chat", {
        question: text,
      });

      setMessages((prev) => [
        ...prev,
        { role: "ai", text: res.data.answer },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "⚠️ Error talking to server." },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="flex flex-col w-full">
      <div className="flex-1 overflow-y-auto space-y-3 pr-2">
        {messages.map((msg, i) => (
          <MessageBubble key={i} role={msg.role} text={msg.text} />
        ))}

        {loading && (
          <MessageBubble role="ai" text="Thinking..." />
        )}
      </div>

      <ChatInput onSend={handleSend} />
    </div>
  );
}
