import React, { useState, useRef, useEffect } from 'react';
import { X, Send, MessageCircle } from 'lucide-react';
import { sendMessageToGemini } from '../services/gemini';
import { Message } from '../types';

const AiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hi! I am the Media Valley assistant. Ask me anything about our protocol.' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const responseText = await sendMessageToGemini(input);
      const botMessage: Message = { role: 'model', text: responseText || "I encountered an error." };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = { role: 'model', text: "Connection issue.", isError: true };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="clickable bg-[#D1F26D] text-black p-5 rounded-full shadow-2xl hover:scale-110 transition-transform cursor-pointer hover:rotate-12"
        >
          <MessageCircle className="w-8 h-8" />
        </button>
      )}

      {isOpen && (
        <div className="w-[350px] sm:w-[400px] h-[600px] bg-[#1A1A1A] rounded-[2rem] shadow-2xl border border-white/10 flex flex-col overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="bg-[#1F1F1F] p-5 flex justify-between items-center border-b border-white/5">
            <div className="flex items-center gap-3">
               <div className="w-3 h-3 rounded-full bg-[#D1F26D] animate-pulse"></div>
               <span className="font-bold text-white text-base">Media Valley AI</span>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="clickable text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#101010]">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] px-5 py-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#D1F26D] text-black rounded-br-none font-medium'
                      : 'bg-[#1F1F1F] text-gray-200 border border-white/5 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                 <div className="bg-[#1F1F1F] border border-white/5 px-5 py-4 rounded-2xl rounded-bl-none">
                    <span className="flex gap-1.5">
                       <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
                       <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-100"></span>
                       <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200"></span>
                    </span>
                 </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-5 bg-[#1F1F1F] border-t border-white/5">
            <div className="relative group">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask..."
                className="w-full bg-[#101010] text-white rounded-full pl-6 pr-14 py-4 text-base focus:outline-none focus:ring-2 focus:ring-[#D1F26D]/50 border border-white/10 transition-all placeholder:text-gray-600"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="clickable absolute right-2 top-2 p-2 bg-[#D1F26D] text-black rounded-full hover:bg-white disabled:opacity-50 transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AiAssistant;