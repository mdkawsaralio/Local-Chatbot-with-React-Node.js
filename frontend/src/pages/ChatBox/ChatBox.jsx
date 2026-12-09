import { useState } from "react";
import axios from "axios";

function ChatBox() {
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(false);

  // Start a new conversation
  const handleNewChat = () => {
    setChats([]);
    setMessage("");
  };

  // Clear conversation history
  const handleClearHistory = () => {
    setChats([]);
    setMessage("");
  };

  const handleSend = async () => {
    const userMessage = message.trim();

    if (userMessage.length === 0 || loading) return;

    const previousChats = chats;

    setChats((prev) => [...prev, { role: "user", content: userMessage }]);

    setMessage("");
    setLoading(true);

    try {
      const startTime = performance.now();
      const response = await axios.post("http://localhost:55/chat", {
        message: userMessage,
        history: previousChats,
      });

      setChats((prev) => [
        ...prev,
        { role: "assistant", content: response.data.answer },
      ]);
      const endTime = performance.now();
      const responseTime = ((endTime - startTime) / 1000).toFixed(2);

      console.log("Response Time:", responseTime, "seconds");
    } catch (error) {
      setChats((prev) => [
        ...prev,
        {
          role: "assistant",
          content: error.response?.data?.error || error.message,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen bg-gray-100 flex justify-center p-4">
      <div className="w-full max-w-3xl flex flex-col gap-3">
        {/* New Chat and Clear History Buttons */}
        <div className="flex justify-between">
          <button
            onClick={handleNewChat}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            New Conversation
          </button>

          <button
            onClick={handleClearHistory}
            disabled={loading}
            className="bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Clear History
          </button>
        </div>

        {/* Chat Screen */}
        <div className="flex-1 bg-white border rounded-xl p-5 overflow-y-auto">
          {chats.map((chat, index) => (
            <div
              key={index}
              className={`mb-5 ${
                chat.role === "user" ? "text-right" : "text-left"
              }`}
            >
              <div
                className={`inline-block max-w-[85%] rounded-xl px-4 py-3 ${
                  chat.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                {chat.content}
              </div>
            </div>
          ))}

          {loading && <p className="text-gray-500">AI is thinking...</p>}
        </div>

        {/* Message Input */}
        <div className="bg-white border rounded-xl p-3 flex gap-3">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend();
            }}
            placeholder="Ask anything..."
            className="flex-1 outline-none px-3"
          />

          <button
            onClick={handleSend}
            disabled={loading}
            className="bg-black text-white px-6 py-3 rounded-lg disabled:opacity-50"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatBox;
