"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Sparkles, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

// 1. Strict Types for the Chat State
interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
}

const QUICK_QUESTIONS = [
  "What should I wear to the Sangeet?",
  "Am I allowed to take photos?",
  "What is the significance of Haldi?",
];

export function WeddingBuddy() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome-1",
      text: "Namaste! I'm your Cultural Companion. Whether you need dress code advice, ritual translations, or etiquette tips, I'm here to ensure you have a beautiful and respectful experience. How can I help?",
      sender: "ai",
      timestamp: new Date(),
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to the bottom when new messages appear
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  // 2. The secure submit handler
  const handleSend = async (e?: React.FormEvent, presetText?: string) => {
    if (e) e.preventDefault();
    
    const text = presetText || inputValue;
    if (!text.trim()) return;

    // Add user message immediately
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI network delay and contextual response
    setTimeout(() => {
      let aiResponse = "That is a great question. Let me check the host's specific preferences for this event.";
      
      if (text.toLowerCase().includes("wear") || text.toLowerCase().includes("sangeet")) {
        aiResponse = "For the Sangeet, vibrant colors and comfortable traditional wear are perfect! Women often wear Lehengas or Anarkalis, and men wear Kurta Pajamas. Avoid pure black or white. Would you like to see our rental partners?";
      } else if (text.toLowerCase().includes("photos")) {
        aiResponse = "Based on this host's privacy settings, photos are welcome during the Sangeet, but they have requested a 'No-Phone Zone' during the main Muhurtham (wedding ceremony).";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          text: aiResponse,
          sender: "ai",
          timestamp: new Date(),
        },
      ]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {/* THE CHAT WINDOW */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="absolute bottom-16 right-0 w-[340px] sm:w-[380px] h-[500px] bg-white rounded-2xl shadow-2xl border border-indigo/10 flex flex-col overflow-hidden origin-bottom-right"
          >
            {/* Header */}
            <div className="bg-indigo p-4 flex justify-between items-center text-white shrink-0">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-marigold" />
                <div>
                  <h3 className="font-serif font-bold tracking-tight">Cultural Companion</h3>
                  <p className="text-[10px] text-white/70 font-sans uppercase tracking-wider">AI Powered Guide</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/70 hover:text-white transition-colors p-1"
                aria-label="Close chat"
              >
                <X size={20} />
              </button>
            </div>

            {/* Message History */}
            <div className="flex-1 overflow-y-auto p-4 bg-ivory/50 space-y-4 font-sans">
              {messages.map((msg) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={msg.id}
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm shadow-sm",
                    msg.sender === "user" 
                      ? "bg-indigo-light text-white ml-auto rounded-tr-sm" 
                      : "bg-white border border-indigo/5 text-indigo rounded-tl-sm"
                  )}
                >
                  {msg.text}
                </motion.div>
              ))}

              {isTyping && (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="bg-white border border-indigo/5 text-indigo/50 max-w-[85%] rounded-2xl rounded-tl-sm px-4 py-3 text-sm shadow-sm flex gap-1 w-fit"
                >
                  <span className="w-1.5 h-1.5 bg-indigo/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 bg-indigo/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 bg-indigo/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions (Chips) */}
            <div className="px-3 pb-2 pt-2 bg-white overflow-x-auto whitespace-nowrap scrollbar-hide shrink-0 border-t border-indigo/5">
              <div className="flex gap-2">
                {QUICK_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => handleSend(undefined, q)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ivory border border-indigo/10 text-xs font-medium text-indigo hover:border-marigold/50 hover:text-marigold transition-colors"
                  >
                    <HelpCircle size={12} />
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-3 bg-white border-t border-indigo/10 flex gap-2 shrink-0">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about attire, rituals..."
                className="flex-1 bg-ivory rounded-full px-4 py-2 text-sm outline-none border border-indigo/10 focus:border-marigold focus:ring-1 focus:ring-marigold transition-all"
              />
              <button
                type="submit"
                disabled={!inputValue.trim()}
                className="bg-marigold text-white w-10 h-10 rounded-full flex items-center justify-center shadow-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-marigold-dark transition-colors shrink-0"
              >
                <Send size={16} className="ml-0.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* THE FAB (Floating Action Button) */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-colors",
          isOpen ? "bg-pink text-indigo border border-indigo/10" : "bg-marigold text-black"
        )}
        aria-label="Toggle Cultural Companion"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
        
        {/* Notification Dot */}
        {!isOpen && (
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-mehendi border-2 border-white rounded-full"></span>
        )}
      </motion.button>
    </div>
  );
}