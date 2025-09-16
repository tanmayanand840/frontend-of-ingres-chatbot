"use client";

import { useState } from "react";
import ChatHeader from "./components/ChatHeader";
import ChatMessages from "./components/ChatMessages";
import ChatInput from "./components/ChatInput";

export default function Home() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! I am the INGRES AI Assistant." },
  ]);

  const handleSend = (text) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { sender: "user", text }]);

    // Mock AI reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "This is a demo response from AI." },
      ]);
    }, 700);
  };

  return (
    <div className="flex flex-col h-[90vh] max-w-3xl mx-auto border rounded-xl shadow-2xl bg-white my-8">
      <ChatHeader />
      <ChatMessages messages={messages} />
      <ChatInput onSend={handleSend} />
    </div>
  );
}
