"use client";

import { useState, useEffect, useRef } from "react";
import Script from "next/script";
import { Send, MessageSquare } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

interface Message {
  id: string;
  role: "user" | "ai";
  content: string;
  timestamp: Date;
}

interface Chat {
  id: string;
  title: string;
  messages: Message[];
  createdAt?: Date;
}

// Thinking indicator component
function ThinkingIndicator() {
  return (
    <div className="flex justify-start animate-fade-in">
      <div className="max-w-[75%] rounded-lg px-3.5 py-2.5 bg-primary-50/50 text-gray-900 border border-primary-100/50">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: "0ms", animationDuration: "1.4s" }}></div>
          <div className="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: "200ms", animationDuration: "1.4s" }}></div>
          <div className="w-2 h-2 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: "400ms", animationDuration: "1.4s" }}></div>
        </div>
      </div>
    </div>
  );
}

export default function AITutorContent() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [loadingChats, setLoadingChats] = useState(true);
  const lottieRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const promptSuggestions = [
    "Explain this concept for me like I'm a beginner...",
    "Teach me this concept using simple examples...",
    "Evaluate my understanding and tell me what I'm missing...",
  ];

  const activeChat = activeChatId ? chats.find((chat) => chat.id === activeChatId) : null;
  const messages = activeChat?.messages || [];

  // Initialize Lottie animation when empty state is shown
  useEffect(() => {
    // Only show animation when in empty state
    if (activeChatId && messages.length > 0) {
      // Clear animation when showing messages
      if (lottieRef.current) {
        lottieRef.current.innerHTML = "";
      }
      return;
    }

    let intervalId: NodeJS.Timeout | null = null;
    let timeoutId: NodeJS.Timeout | null = null;

    const createLottieElement = async () => {
      if (!lottieRef.current || lottieRef.current.querySelector("dotlottie-wc")) {
        return;
      }

      try {
        // Wait for custom element to be defined
        if (!customElements.get("dotlottie-wc")) {
          await customElements.whenDefined("dotlottie-wc");
        }

        // Use innerHTML approach for better compatibility
        if (lottieRef.current) {
          lottieRef.current.innerHTML = `
            <dotlottie-wc
              src="https://lottie.host/2f96c0a0-3c03-43b2-b50d-2ea3abda915a/FkcP61uW5Z.lottie"
              style="width: 100px; height: 100px"
              autoplay
              loop
            ></dotlottie-wc>
          `;
        }
      } catch (error) {
        console.error("Error creating lottie element:", error);
        // Retry after a delay
        setTimeout(() => {
          createLottieElement();
        }, 500);
      }
    };

    // Wait for script to load, then create element
    const checkAndCreate = () => {
      if (customElements.get("dotlottie-wc")) {
        createLottieElement();
      } else {
        // Poll for custom element
        intervalId = setInterval(() => {
          if (customElements.get("dotlottie-wc")) {
            if (intervalId) clearInterval(intervalId);
            createLottieElement();
          }
        }, 100);

        // Stop polling after 5 seconds
        setTimeout(() => {
          if (intervalId) clearInterval(intervalId);
        }, 5000);
      }
    };

    // Start checking after a short delay to ensure script has loaded
    timeoutId = setTimeout(checkAndCreate, 200);

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [activeChatId, messages.length]);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  const { user } = useAuth();
  const [currentPlanId, setCurrentPlanId] = useState<string | null>(null);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);

  // Load chats on mount
  useEffect(() => {
    const loadChats = async () => {
      if (!user) {
        setLoadingChats(false);
        return;
      }

      try {
        const response = await fetch(`/api/ai/chats?userId=${user.id}`);
        const result = await response.json();

        if (result.success && result.data) {
          const loadedChats: Chat[] = result.data.map((chat: any) => ({
            id: chat.id,
            title: chat.title || "New Chat",
            messages: [],
            createdAt: new Date(chat.created_at),
          }));
          setChats(loadedChats);
        }
      } catch (error) {
        console.error("[AITutorContent] Error loading chats:", error);
      } finally {
        setLoadingChats(false);
      }
    };

    loadChats();
  }, [user]);

  // Load messages when chat is selected
  useEffect(() => {
    const loadMessages = async () => {
      if (!activeChatId || !user) return;

      try {
        const response = await fetch(`/api/ai/messages?chatId=${activeChatId}`);
        const result = await response.json();

        if (result.success && result.data) {
          const loadedMessages: Message[] = result.data.map((msg: any) => ({
            id: msg.id,
            role: msg.role === "user" ? "user" : "ai",
            content: msg.content,
            timestamp: new Date(msg.created_at),
          }));

          setChats((prevChats) =>
            prevChats.map((chat) =>
              chat.id === activeChatId
                ? { ...chat, messages: loadedMessages }
                : chat
            )
          );
        }
      } catch (error) {
        console.error("[AITutorContent] Error loading messages:", error);
      }
    };

    loadMessages();
  }, [activeChatId, user]);

  const handleSend = async () => {
    if (!input.trim() || isThinking) return;
    
    const userMessage = input.trim();
    
    setInput("");
    setIsThinking(true);
    
    try {
      if (!user) {
        const errorResponse: Message = {
          id: `temp-${Date.now()}`,
          role: "ai",
          content: "Please sign in to use the AI Tutor.",
          timestamp: new Date(),
        };
        
        if (activeChatId) {
          setChats((prevChats) =>
            prevChats.map((chat) =>
              chat.id === activeChatId
                ? { ...chat, messages: [...chat.messages, errorResponse] }
                : chat
            )
          );
        }
        setIsThinking(false);
        return;
      }

      // Optimistically add user message to UI
      const tempUserMessage: Message = {
        id: `temp-user-${Date.now()}`,
        role: "user",
        content: userMessage,
        timestamp: new Date(),
      };

      let currentChatId = activeChatId;
      
      // If no active chat, create placeholder
      if (!currentChatId) {
        const tempChatId = `temp-${Date.now()}`;
        const newChat: Chat = {
          id: tempChatId,
          title: userMessage.substring(0, 30) + (userMessage.length > 30 ? "..." : ""),
          messages: [tempUserMessage],
        };
        setChats([newChat, ...chats]);
        currentChatId = tempChatId;
        setActiveChatId(tempChatId);
      } else {
        // Add user message to existing chat
        setChats((prevChats) =>
          prevChats.map((chat) =>
            chat.id === currentChatId
              ? { ...chat, messages: [...chat.messages, tempUserMessage] }
              : chat
          )
        );
      }

      // Call API route (will create chat if needed and save messages)
      const response = await fetch("/api/ai/tutor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          userId: user.id,
          userFullName: user.user_metadata?.full_name || user.email,
          userRole: "student",
          chatId: currentChatId?.startsWith("temp-") ? undefined : currentChatId,
          context: {
            planId: currentPlanId || undefined,
            sessionId: currentSessionId || undefined,
          },
        }),
      });

      const result = await response.json();
      
      setIsThinking(false);
      
      if (result.success && result.data) {
        const responseData = result.data as { role: string; content: string; chatId?: string };
        const content = responseData.content || "I apologize, but I couldn't generate a response.";
        const realChatId = responseData.chatId || currentChatId;
        
        // If we got a real chat ID, update it
        if (realChatId !== currentChatId && currentChatId?.startsWith("temp-")) {
          setActiveChatId(realChatId);
          // Replace temp chat with real one
          setChats((prevChats) => {
            const updated = prevChats.map((chat) =>
              chat.id === currentChatId
                ? { ...chat, id: realChatId }
                : chat
            );
            return updated;
          });
        }
        
        // Remove temp user message and add real messages
        const aiResponse: Message = {
          id: `temp-ai-${Date.now()}`,
          role: "ai",
          content: content,
          timestamp: new Date(),
        };
        
        setChats((prevChats) =>
          prevChats.map((chat) =>
            chat.id === realChatId
              ? {
                  ...chat,
                  messages: chat.messages
                    .filter((msg) => !msg.id.startsWith("temp-"))
                    .concat([tempUserMessage, aiResponse]),
                }
              : chat
          )
        );
        
        // Reload messages from DB to get real IDs
        setTimeout(async () => {
          try {
            const msgResponse = await fetch(`/api/ai/messages?chatId=${realChatId}`);
            const msgResult = await msgResponse.json();
            if (msgResult.success && msgResult.data) {
              const loadedMessages: Message[] = msgResult.data.map((msg: any) => ({
                id: msg.id,
                role: msg.role === "user" ? "user" : "ai",
                content: msg.content,
                timestamp: new Date(msg.created_at),
              }));
              setChats((prevChats) =>
                prevChats.map((chat) =>
                  chat.id === realChatId
                    ? { ...chat, messages: loadedMessages }
                    : chat
                )
              );
            }
          } catch (error) {
            console.error("[AITutorContent] Error reloading messages:", error);
          }
        }, 500);
      } else {
        const errorMsg = result.error || "Unknown error occurred";
        console.error("[AITutorContent] Error:", errorMsg);
        
        const errorResponse: Message = {
          id: `temp-error-${Date.now()}`,
          role: "ai",
          content: `I'm sorry, I encountered an error: ${errorMsg}. Please try again.`,
          timestamp: new Date(),
        };
        
        setChats((prevChats) =>
          prevChats.map((chat) =>
            chat.id === currentChatId
              ? { ...chat, messages: [...chat.messages, errorResponse] }
              : chat
          )
        );
      }
    } catch (error: any) {
      setIsThinking(false);
      console.error("[AITutorContent] Exception:", error);
      
      const errorResponse: Message = {
        id: `temp-error-${Date.now()}`,
        role: "ai",
        content: "I'm sorry, I encountered an unexpected error. Please try again.",
        timestamp: new Date(),
      };
      
      setChats((prevChats) =>
        prevChats.map((chat) =>
          chat.id === activeChatId
            ? { ...chat, messages: [...chat.messages, errorResponse] }
            : chat
        )
      );
    }
  };

  const handleNewChat = () => {
    setActiveChatId(null);
    setInput("");
  };

  const handleChatClick = (chatId: string) => {
    setActiveChatId(chatId);
    setInput("");
  };

  return (
    <div className="flex h-screen">
      <Script
        src="https://unpkg.com/@lottiefiles/dotlottie-wc@0.8.5/dist/dotlottie-wc.js"
        strategy="afterInteractive"
        type="module"
      />
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {!activeChatId || messages.length === 0 ? (
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="max-w-3xl w-full text-center">
              <div ref={lottieRef} className="w-[100px] h-[100px] mx-auto mb-4 flex items-center justify-center"></div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Stubbly AI Tutor – Smart Learning, Faster Progress
              </h1>
              <p className="text-gray-500 text-sm mb-6">
                Your intelligent companion for studying, summarizing, and mastering any material. 
                Instant explanations, quizzes, flashcards, and page-aware insights personalized to your goals.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
                {promptSuggestions.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setInput(prompt);
                      // Chat will be created when user sends the message
                    }}
                    className="p-3.5 bg-white border border-gray-100 rounded-lg text-left hover:border-primary-200 hover:bg-primary-50/50 hover:scale-[1.02] hover:shadow-sm transition-all active:scale-[0.98]"
                  >
                    <p className="text-gray-700 text-sm font-medium">{prompt}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-6">
            <div className="max-w-3xl mx-auto space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"} animate-fade-in`}
                >
                  <div
                    className={`max-w-[75%] rounded-lg px-3.5 py-2.5 ${
                      message.role === "user"
                        ? "bg-gradient-to-b from-primary-500 to-primary-600 text-white"
                        : "bg-primary-50/50 text-gray-900 border border-primary-100/50"
                    }`}
                  >
                    <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
                  </div>
                </div>
              ))}
              {isThinking && <ThinkingIndicator />}
              <div ref={messagesEndRef} />
            </div>
          </div>
        )}

        {/* Input Bar */}
        <div className="border-t border-gray-100 bg-white/80 backdrop-blur-sm p-4">
          <div className="max-w-3xl mx-auto flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask anything..."
              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm card-shadow"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className={`p-2.5 rounded-lg transition-all ${
                input.trim()
                  ? "bg-gradient-to-b from-primary-500 to-primary-600 text-white hover:shadow-md hover:scale-110 active:scale-[0.95]"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Right Panel - Chat History */}
      <div className="w-72 bg-white border-l border-gray-100 p-5 overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Chats</h2>
          <button
            onClick={handleNewChat}
            className="px-3 py-1.5 bg-gradient-to-b from-primary-500 to-primary-600 text-white text-xs font-medium rounded-lg hover:shadow-md hover:scale-105 transition-all active:scale-[0.95]"
          >
            New Chat
          </button>
        </div>
        
        {loadingChats ? (
          <div className="text-sm text-gray-500">Loading chats...</div>
        ) : (
          <div className="space-y-1">
            {chats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => handleChatClick(chat.id)}
                className={`w-full text-left p-2.5 rounded-lg transition-all ${
                  chat.id === activeChatId && activeChatId !== null
                    ? "bg-primary-50 text-primary-500 shadow-sm"
                    : "hover:bg-gray-50/50 hover:scale-[1.02] text-gray-600"
                }`}
              >
                <div className="flex items-center gap-2">
                  <MessageSquare
                    className={`w-3.5 h-3.5 ${
                      chat.id === activeChatId && activeChatId !== null ? "text-primary-500" : "text-gray-400"
                    }`}
                  />
                  <span className="font-medium text-xs">{chat.title}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

