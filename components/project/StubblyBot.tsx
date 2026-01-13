"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export default function StubblyBot() {
  const [messages, setMessages] = useState<Array<{ id: number; text: string; isBot: boolean }>>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!inputValue.trim() || isTyping) return;
    
    // Add user message
    const userMessage = inputValue.trim();
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), text: userMessage, isBot: false },
    ]);
    
    setInputValue("");
    setIsTyping(true);
    
    // Dummy bot response (no real AI) - simulate typing delay
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, text: "I'm here to help! This is a placeholder response.", isBot: true },
      ]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="flex-shrink-0 border-b border-gray-100 bg-gray-50 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-500 via-pink-500 to-orange-500 flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-white" />
          </div>
          <span className="text-sm font-medium text-gray-900">Stubbly Bot</span>
          <CheckCircle2 className="w-4 h-4 text-yellow-500" />
        </div>
      </div>

      {/* Messages Area - Scrollable */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
        {messages.length === 0 && !isTyping ? (
          <div className="flex items-center justify-center h-full text-center">
            <div className="text-gray-400 text-sm">
              <p className="mb-2">Stubbly Bot is ready to help!</p>
              <p className="text-xs">Ask anything about your project.</p>
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-2 ${
                    message.isBot
                      ? "bg-gray-100 text-gray-900"
                      : ""
                  }`}
                  style={!message.isBot ? { backgroundColor: "#EAB30A", color: "#1F2937" } : undefined}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-lg px-4 py-3 bg-gray-100 text-gray-900">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-typing-dot-1" />
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-typing-dot-2" />
                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-typing-dot-3" />
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Input Area - Sticky at Bottom */}
      <div className="flex-shrink-0 border-t border-gray-100 p-4 bg-white">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask anything"
            className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none text-sm transition-all duration-200"
            onFocus={(e) => {
              e.target.style.borderColor = '#EAB30A';
              e.target.style.boxShadow = '0 0 0 2px rgba(234, 179, 10, 0.2)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '';
              e.target.style.boxShadow = '';
            }}
          />
          <button
            onClick={handleSend}
            disabled={isTyping || !inputValue.trim()}
            className="flex-shrink-0 p-2 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
            style={{ 
              color: "#EAB30A",
            }}
            onMouseEnter={(e) => {
              if (!isTyping && inputValue.trim()) {
                e.currentTarget.style.color = "#D4A008";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#EAB30A";
            }}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

