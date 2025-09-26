import React, { useState } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  sender: "bot" | "user";
  text: string;
}

const KirshiMitarChat: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isCallOpen, setIsCallOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);

  // Chatbot states
  const [messages, setMessages] = useState<Message[]>([
    { sender: "bot", text: "Please select a language:\n1. English\n2. हिंदी\n3. বাংলা" },
  ]);
  const [input, setInput] = useState("");
  const [chatLanguage, setChatLanguage] = useState<string | null>(null);

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessage: Message = { sender: "user", text: input };
    setMessages((prev) => [...prev, newMessage]);

    if (!chatLanguage) {
      if (input === "1") {
        setChatLanguage("English");
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: "Hello 👋 How can I help you today?" },
        ]);
      } else if (input === "2") {
        setChatLanguage("Hindi");
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: "नमस्ते 👋 मैं आपकी कैसे मदद कर सकता हूँ?" },
        ]);
      } else if (input === "3") {
        setChatLanguage("Bengali");
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: "নমস্কার 👋 আমি কীভাবে আপনাকে সাহায্য করতে পারি?" },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: "❌ Invalid choice. Please type 1, 2, or 3." },
        ]);
      }
    } else {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⏳ Processing your request..." },
      ]);
    }

    setInput("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-end">
      {/* 📞 Call Button */}
      {!isCallOpen && (
        <motion.button
          onClick={() => setIsCallOpen(true)}
          className="w-14 h-14 rounded-full bg-blue-600 text-white flex flex-col items-center justify-center shadow-lg hover:bg-blue-700 transition"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        >
          📞
          <span className="text-[10px] mt-1">Call</span>
        </motion.button>
      )}

      {/* 🌱 Chatbot Button */}
      {!isChatOpen && (
        <motion.button
          onClick={() => setIsChatOpen(true)}
          className="w-14 h-14 rounded-full bg-green-600 text-white flex flex-col items-center justify-center shadow-lg hover:bg-green-700 transition"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        >
          🌱
          <span className="text-[10px] mt-1">Chat</span>
        </motion.button>
      )}

      {/* 📞 Call Popup */}
      <AnimatePresence>
        {isCallOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-20 right-4 w-[90vw] max-w-xs h-[30vh] bg-white border rounded-2xl shadow-2xl flex flex-col"
          >
            <div className="bg-blue-600 text-white flex justify-between items-center px-4 py-2 rounded-t-2xl">
              <h2 className="font-bold">📞 Call Support</h2>
              <button
                onClick={() => {
                  setIsCallOpen(false);
                  setSelectedLanguage(null);
                }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center px-3">
              {!selectedLanguage ? (
                <>
                  <p className="text-sm font-medium">
                    Please choose your preferred language:
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedLanguage("English")}
                      className="px-3 py-1 bg-gray-100 rounded-lg hover:bg-gray-200"
                    >
                      English
                    </button>
                    <button
                      onClick={() => setSelectedLanguage("Hindi")}
                      className="px-3 py-1 bg-gray-100 rounded-lg hover:bg-gray-200"
                    >
                      हिंदी
                    </button>
                    <button
                      onClick={() => setSelectedLanguage("Bengali")}
                      className="px-3 py-1 bg-gray-100 rounded-lg hover:bg-gray-200"
                    >
                      বাংলা
                    </button>
                  </div>
                </>
              ) : (
                <p className="text-lg font-semibold">
                  Connecting in {selectedLanguage}...
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🌱 Chat Popup */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-20 right-4 w-[90vw] max-w-sm h-[60vh] bg-white border rounded-2xl shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="bg-green-600 text-white flex justify-between items-center px-4 py-2 rounded-t-2xl">
              <h2 className="font-bold">🌱 Krishi Mitra</h2>
              <button onClick={() => setIsChatOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 text-sm text-gray-700 space-y-2">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`px-3 py-2 rounded-lg max-w-[80%] ${
                    msg.sender === "bot"
                      ? "bg-gray-100 text-left"
                      : "bg-green-600 text-white ml-auto"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-2 border-t flex gap-2">
              <input
                type="text"
                placeholder="Type here..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 border rounded-lg px-3 py-1 text-sm"
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
              />
              <button
                onClick={handleSend}
                className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700"
              >
                Send
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default KirshiMitarChat;
