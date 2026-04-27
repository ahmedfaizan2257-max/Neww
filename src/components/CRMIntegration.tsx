import React from 'react';
import { Database, CheckCircle2, Cloud, Zap, ArrowRightLeft, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export function CRMIntegration() {
  const crms = [
    { name: 'Salesforce', icon: Cloud, status: 'Active', color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { name: 'HubSpot', icon: Zap, status: 'Connected', color: 'text-orange-400', bg: 'bg-orange-400/10' },
    { name: 'Zoho CRM', icon: Database, status: 'Ready', color: 'text-red-400', bg: 'bg-red-400/10' },
    { name: 'Pipedrive', icon: ShieldCheck, status: 'Disabled', color: 'text-green-400', bg: 'bg-green-400/10' },
  ];

  return (
    <div className="p-8">
       <header className="mb-10">
        <h2 className="text-3xl font-bold tracking-tight text-white uppercase tracking-tighter">Neural Connect</h2>
        <p className="text-slate-500">Bi-directional synchronization for your sales ecosystem.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {crms.map((crm, i) => (
          <div key={i} className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 transition-all hover:border-blue-500/50 overflow-hidden shadow-lg shadow-black/20">
            <div className="flex items-center justify-between mb-8">
              <div className={`p-4 rounded-2xl ${crm.bg} border border-white/5 shadow-inner`}>
                <crm.icon className={crm.color} size={28} />
              </div>
              <div className="flex items-center gap-2">
                <div className={`h-2 w-2 rounded-full ${crm.status === 'Active' || crm.status === 'Connected' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-slate-700'}`} />
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{crm.status}</span>
              </div>
            </div>

            <div className="flex items-end justify-between z-10 relative">
              <div>
                <h3 className="text-xl font-bold text-white mb-1 uppercase tracking-tight">{crm.name}</h3>
                <p className="text-xs text-slate-500 font-medium">Auto-sync contacts, deals, and AI call transcripts.</p>
              </div>
              <button className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all transition-all duration-300 ${
                crm.status === 'Disabled' 
                ? 'bg-white/5 text-slate-500 hover:text-white border border-white/5' 
                : 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-900/20 active:scale-95'
              }`}>
                {crm.status === 'Disabled' ? 'ENABLE' : 'CONFIGURE'}
              </button>
            </div>

            {/* Decorative Grid Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none group-hover:opacity-[0.05] transition-opacity duration-700">
               <svg width="100%" height="100%">
                 <pattern id="grid-pattern" width="12" height="12" patternUnits="userSpaceOnUse">
                   <path d="M 12 0 L 0 0 0 12" fill="none" stroke="white" strokeWidth="0.5"/>
                 </pattern>
                 <rect width="100%" height="100%" fill="url(#grid-pattern)" />
               </svg>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-[2.5rem] shadow-2xl shadow-black/40 overflow-hidden relative group">
        <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white mb-4 tracking-tight uppercase">Real-time Node Sync</h2>
            <p className="text-slate-400 mb-8 leading-relaxed text-sm">
              Every interaction captured by the Nexus AI Agent is instantly serialized and pushed to your chosen CRM. 
              Our low-latency pipeline ensures that your sales team is always looking at the most up-to-date data.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {[
                 'Zero-latency contact creation',
                 'AI-generated activity notes',
                 'Sentiment analysis fields',
                 'Automated lead scoring mapping'
               ].map((text, i) => (
                 <div key={i} className="flex items-center gap-3 text-[11px] font-bold text-slate-300 uppercase tracking-tight">
                   <div className="h-5 w-5 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                     <CheckCircle2 size={12} className="text-blue-400" />
                   </div>
                   {text}
                 </div>
               ))}
            </div>
          </div>
          <div className="flex-shrink-0 bg-[#020617] p-10 rounded-[2rem] border border-white/5 flex items-center justify-center gap-8 relative overflow-hidden shadow-2xl group-hover:border-white/10 transition-colors">
             <div className="flex flex-col items-center gap-3 z-10">
               <div className="h-16 w-16 rounded-2xl bg-blue-600 flex items-center justify-center shadow-xl shadow-blue-900/40 border border-blue-400 group-hover:scale-110 transition-transform duration-500">
                 <Zap className="text-white" />
               </div>
               <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Nexus Core</span>
             </div>
             
             <div className="flex flex-col items-center gap-4 py-8 z-10">
               <div className="h-[2px] w-14 bg-gradient-to-r from-blue-600 to-indigo-600 relative overflow-hidden">
                 <motion.div 
                   animate={{ x: [-56, 56] }}
                   transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                   className="absolute inset-x-0 h-full bg-white w-4 blur-sm"
                 />
               </div>
               <div className="p-2 rounded-full bg-white/5 border border-white/5">
                 <ArrowRightLeft className="text-slate-500" size={18} />
               </div>
               <div className="h-[2px] w-14 bg-gradient-to-r from-indigo-600 to-blue-600" />
             </div>

             <div className="flex flex-col items-center gap-3 z-10">
                <div className="h-16 w-16 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-xl shadow-indigo-900/40 border border-indigo-400 group-hover:scale-110 transition-transform duration-500">
                 <Cloud className="text-white" />
               </div>
               <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Global CRM</span>
             </div>

             {/* Animated Pulsing Background */}
             <div className="absolute inset-0 bg-blue-500/5 animate-pulse" />
          </div>
        </div>
        
        {/* Decorative elements for the long banner */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none group-hover:bg-blue-600/15 transition-all"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      </div>
    </div>
  );
}
