import React, { useState, useEffect, useRef } from 'react';
import { Send, X, Zap, Globe, Loader2 } from 'lucide-react';
import { UserProfile, ChatMessage } from '../types';

interface ChatSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile | null;
}

const ChatSidebar: React.FC<ChatSidebarProps> = ({ isOpen, onClose, user }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', userId: 'system', username: 'DeepSpace_Net', text: 'Connection established. Grid online.', timestamp: Date.now() - 100000 },
    { id: '2', userId: 'ai', username: 'CosmoAI', text: 'I am tracking active anomalies. Telemetry synced.', timestamp: Date.now() - 50000 },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !user) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      userId: user.id,
      username: user.username,
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, newMessage]);
    const currentInput = input;
    setInput('');
    setIsTyping(true);

    try {
      // Pointing to the backend proxy
      const response = await fetch('http://localhost:4000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: currentInput })
      });

      const data = await response.json();

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        userId: 'ai',
        username: 'CosmoAI',
        text: data.text || "Signal interference. Try again.",
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("Chat Error:", error);
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        userId: 'system',
        username: 'Error',
        text: "Relay failure. Backend unreachable.",
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className={`fixed right-0 top-0 h-full w-80 glass border-l border-slate-800 z-[60] flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
        <div className="flex items-center gap-2">
          <Globe className="text-sky-500" size={18} />
          <h3 className="font-space font-bold">Cosmic Comm</h3>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-slate-800 rounded-full transition-colors">
          <X size={20} />
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.userId === user?.id ? 'items-end' : 'items-start'}`}>
            <div className="flex items-center gap-2 mb-1">
              {msg.userId === 'ai' && <Zap size={12} className="text-amber-500" />}
              <span className={`text-[10px] font-bold uppercase tracking-widest ${msg.userId === 'ai' ? 'text-amber-500' : msg.userId === 'system' ? 'text-slate-500' : 'text-sky-400'}`}>
                {msg.username}
              </span>
            </div>
            <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${msg.userId === user?.id ? 'bg-sky-500/20 text-sky-100 rounded-tr-none border border-sky-500/20' : msg.userId === 'ai' ? 'bg-amber-500/10 text-amber-100 rounded-tl-none border border-amber-500/20' : 'bg-slate-800/50 text-slate-300 rounded-tl-none border border-slate-700/50'}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && <div className="p-2 text-xs text-slate-500 animate-pulse">Syncing AI Response...</div>}
      </div>

      <div className="p-4 border-t border-slate-800 bg-slate-900/50">
        <form onSubmit={sendMessage} className="relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={user ? "Enter telemetry query..." : "Unauthorized"}
            disabled={!user || isTyping}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-4 pr-12 text-sm focus:border-sky-500/50 outline-none transition-all disabled:opacity-50"
          />
          <button type="submit" disabled={!user || !input.trim() || isTyping} className="absolute right-2 top-2 p-1.5 bg-sky-500 text-white rounded-lg">
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatSidebar;