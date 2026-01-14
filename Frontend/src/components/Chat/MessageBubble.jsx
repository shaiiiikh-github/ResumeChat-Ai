import ReactMarkdown from "react-markdown";

export default function MessageBubble({ role, text }) {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} animate-fadeIn`}>
      <div
        className={`max-w-[70%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? "bg-indigo-500 text-white"
            : "bg-white/10 text-gray-200"
        }`}
      >
        <ReactMarkdown
          components={{
            h3: ({ children }) => (
              <h3 className="font-semibold text-indigo-400 mt-2 mb-1">
                {children}
              </h3>
            ),
            ul: ({ children }) => (
              <ul className="list-disc ml-5 space-y-1">{children}</ul>
            ),
            li: ({ children }) => <li>{children}</li>,
            p: ({ children }) => <p className="mb-1">{children}</p>,
          }}
        >
          {text}
        </ReactMarkdown>
      </div>
    </div>
  );
}
