export default function ChatHeader() {
  return (
    <div className="p-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white flex justify-between items-center rounded-t-xl shadow-lg">
      <div className="flex items-center space-x-3">
        <div className="h-8 w-8 bg-white/20 rounded-lg flex items-center justify-center">
          <span className="text-xl">🤖</span>
        </div>
        <h1 className="text-xl font-bold tracking-tight">INGRES AI Chatbot</h1>
      </div>
      <select className="bg-white/10 text-white px-4 py-2 rounded-lg backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all">
        <option>English</option>
        <option>हिन्दी</option>
        <option>తెలుగు</option>
        <option>தமிழ்</option>
      </select>
    </div>
  );
}
