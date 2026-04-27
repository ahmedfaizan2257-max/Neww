import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Send, Mic, HeadphoneOff, Save, Trash2, Cpu, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLeads } from '../hooks/useLeads';
import { useAuth } from '../context/AuthContext';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

interface Message {
  role: 'user' | 'model';
  content: string;
}

export function AIConversationAgent() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: "Hello! I'm your Nexus Sales Assistant. How can I help grow your business today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const { addLead } = useLeads();
  const { user } = useAuth();
  const scrollRef = useRef<HTMLDivElement>(null);

  const ai = new GoogleGenAI({ apiKey: (process as any).env.GEMINI_API_KEY });

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: `You are a helpful sales assistant for Project Nexus. 
          Your goal is to converse with prospects, understand their needs, and collect their:
          - Name
          - Email
          - Company
          - Interest Level (score 0-100)
          
          If they provide this info, be prepared to summarize it. 
          Be professional, concise, and focused on lead conversion.
          If you detect they are interested, try to get their contact details.`,
        }
      });

      const result = await chat.sendMessage({
        message: input,
      });

      setMessages(prev => [...prev, { role: 'model', content: result.text || 'I understand. Let me help with that.' }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'model', content: "I'm having a technical glitch, but I'm still here to help!" }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSaveLead = async () => {
    // Basic AI Extraction Simulation
    setIsTyping(true);
    try {
       const response = await ai.models.generateContent({
         model: "gemini-3-flash-preview",
         contents: `Extract lead details from this transcript as JSON: ${JSON.stringify(messages)}. 
         Required schema: { "name": string, "email": string, "company": string, "score": number, "summary": string }.
         If info missing, use "Unknown" or 0.`,
         config: { responseMimeType: "application/json" }
       });

       const data = JSON.parse(response.text || '{}');
       
       await addLead({
         name: data.name || 'Anonymous Lead',
         email: data.email || 'no-email@example.com',
         phone: '',
         company: data.company || 'Unknown',
         status: 'new',
         score: data.score || 50,
         notes: data.summary || 'Captured via AI conversation.',
         ownerId: user?.uid || ''
       });

       // Also save conversation
       await addDoc(collection(db, 'conversations'), {
         leadId: data.name,
         transcript: messages,
         summary: data.summary,
         createdAt: serverTimestamp()
       });

       setMessages(prev => [...prev, { role: 'model', content: "Lead successfully synced to Nexus Pipeline and CRM." }]);
    } catch (error) {
       console.error("Extraction error:", error);
    } finally {
       setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/5 backdrop-blur-md z-10 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600/20 p-2 rounded-xl border border-blue-500/20">
            <Cpu className="text-blue-400" size={20} />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-widest uppercase">Nexus Core Stream</h2>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Neural Engine v3.1</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handleSaveLead}
            className="flex items-center gap-2 rounded-full bg-blue-600 px-6 py-2 text-xs font-bold text-white hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/20"
          >
            <Save size={14} />
            SYNC TO PIPELINE
          </button>
          <button 
            onClick={() => setMessages([{ role: 'model', content: "Session reset. Ready for next prospect." }])}
            className="p-2.5 rounded-full bg-white/5 text-slate-500 hover:text-white transition-all border border-white/5"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8">
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`flex ${msg.role === 'model' ? 'justify-start' : 'justify-end'}`}
            >
              <div className={`flex gap-4 max-w-[75%] ${msg.role === 'model' ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className={`h-10 w-10 rounded-2xl flex items-center justify-center flex-shrink-0 border ${
                  msg.role === 'model' ? 'bg-blue-600 border-blue-400 text-white shadow-lg' : 'bg-white/5 border-white/10 text-slate-400'
                }`}>
                  {msg.role === 'model' ? <Cpu size={18} /> : <User size={18} />}
                </div>
                <div className={`rounded-3xl p-5 text-sm leading-relaxed shadow-xl border ${
                  msg.role === 'model' 
                    ? 'bg-white/5 border-white/10 text-slate-200 rounded-tl-none' 
                    : 'bg-blue-600 border-blue-400 text-white rounded-tr-none'
                }`}>
                  {msg.content}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isTyping && (
          <div className="flex gap-4">
             <div className="h-10 w-10 rounded-2xl bg-blue-600 border border-blue-400 flex items-center justify-center animate-pulse">
                <Cpu size={18} className="text-white" />
             </div>
             <div className="bg-white/5 border border-white/10 rounded-3xl p-5 flex gap-1.5 items-center">
               <div className="h-1.5 w-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
               <div className="h-1.5 w-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
               <div className="h-1.5 w-1.5 bg-blue-400 rounded-full animate-bounce" />
             </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-6 bg-white/5 backdrop-blur-3xl border-t border-white/10">
        <div className="max-w-4xl mx-auto flex gap-3">
          <div className="flex-1 relative group">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Transmit neural command..."
              className="w-full rounded-2xl bg-white/5 border border-white/10 px-6 py-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium"
            />
          </div>
          <button 
            disabled={isTyping}
            onClick={handleSend}
            className="rounded-2xl bg-blue-600 px-8 py-4 font-bold text-white shadow-lg shadow-blue-900/30 hover:bg-blue-500 transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2"
          >
            <Send size={18} />
          </button>
          <button className="rounded-2xl bg-white/5 border border-white/10 px-4 flex items-center justify-center text-slate-500 hover:text-blue-400 transition-all">
             <Mic size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
