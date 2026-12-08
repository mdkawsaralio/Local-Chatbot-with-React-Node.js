import { useState } from "react";

function ChatBox() {
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    const userMessage = message.trim();

    if (userMessage.length === 0 || loading) return;

    const previousChats = chats;

    setChats([...chats, { role: "user", content: userMessage }]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:55/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          history: previousChats,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setChats((prev) => [
        ...prev,
        { role: "assistant", content: data.answer },
      ]);
    } catch (error) {
      setChats((prev) => [
        ...prev,
        { role: "assistant", content: error.message },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="h-screen bg-gray-100 flex justify-center p-4">
      <div className="w-full max-w-3xl flex flex-col gap-3">
        {/* First Box: Chat Screen */}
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

        {/* Second Box: Message Input */}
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
