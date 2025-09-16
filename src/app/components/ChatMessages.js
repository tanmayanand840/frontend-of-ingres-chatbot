export default function ChatMessages({ messages }) {
  return (
    <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-gray-50">
      {messages.map((msg, index) => (
        <div
          key={index}
          className={`flex ${
            msg.sender === "user" ? "justify-end" : "justify-start"
          }`}
        >
          <div
            className={`px-6 py-3 rounded-2xl max-w-md shadow-sm ${
              msg.sender === "user"
                ? "bg-blue-600 text-white rounded-br-none"
                : "bg-white text-gray-800 rounded-bl-none border border-gray-100"
            }`}
          >
            {msg.text}
          </div>
        </div>
      ))}
    </div>
  );
}
