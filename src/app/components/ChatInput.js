import { useState } from "react";

export default function ChatInput({ onSend }) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    onSend(input);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="p-6 bg-white border-t border-gray-100 shadow-lg">
      <div className="flex items-center space-x-3 max-w-4xl mx-auto">
        <input
          type="text"
          className="flex-1 border border-gray-200 rounded-xl px-6 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition-colors duration-200 font-medium"
          onClick={handleSend}
        >
          Send
        </button>
        <button className="p-3 hover:bg-gray-100 rounded-xl transition-colors duration-200">
          <span className="text-xl">🎤</span>
        </button>
      </div>
    </div>
  );
}
