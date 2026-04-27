import React, { useState } from 'react';
import { useLeads, Lead } from '../hooks/useLeads';
import { Search, Filter, MoreVertical, Mail, Phone, Building2, Trash2, CheckCircle2, XCircle, Clock, Contact } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function LeadsList() {
  const { leads, loading, updateLeadStatus, deleteLead } = useLeads();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<Lead['status'] | 'all'>('all');

  const filteredLeads = leads
    .filter(lead => 
      (statusFilter === 'all' || lead.status === statusFilter) &&
      (lead.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
       lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
       lead.company.toLowerCase().includes(searchTerm.toLowerCase()))
    );

  if (loading) return (
    <div className="flex h-full items-center justify-center">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
    </div>
  );

  return (
    <div className="p-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Lead Pipeline</h2>
          <p className="text-slate-400">Managing {leads.length} active prospects in the ecosystem.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={14} />
            <input
              type="text"
              placeholder="Filter leads..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-white/20 transition-all w-64 shadow-inner"
            />
          </div>
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest text-slate-400 rounded-xl px-4 py-2.5 outline-none focus:border-white/20 appearance-none cursor-pointer"
          >
            <option value="all" className="bg-[#0f172a]">All Streams</option>
            <option value="new" className="bg-[#0f172a]">New</option>
            <option value="contacted" className="bg-[#0f172a]">Contacted</option>
            <option value="qualified" className="bg-[#0f172a]">Qualified</option>
            <option value="lost" className="bg-[#0f172a]">Lost</option>
          </select>
        </div>
      </header>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredLeads.map((lead) => (
            <motion.div
              layout
              key={lead.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-5 transition-all hover:bg-white/10 hover:border-white/20"
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                {/* Score Avatar */}
                <div className="flex-shrink-0 relative">
                  <div className="h-16 w-16 flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 overflow-hidden group-hover:scale-105 transition-transform duration-500">
                    <span className="text-xl font-bold text-white z-10">{lead.score}</span>
                    <div className="absolute bottom-0 left-0 w-full bg-blue-600/20 shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all duration-1000" style={{ height: `${lead.score}%` }} />
                  </div>
                  <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-emerald-500 border-2 border-[#020617] z-20 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                </div>

                {/* Lead Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors uppercase tracking-tight">{lead.name}</h3>
                    <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-lg border ${
                      lead.status === 'qualified' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                      lead.status === 'lost' ? 'bg-slate-500/10 text-slate-400 border-slate-500/20' :
                      'bg-blue-500/10 text-blue-400 border-blue-500/20'
                    }`}>
                      {lead.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-[11px] text-slate-500 font-medium">
                    <span className="flex items-center gap-2 transition-colors hover:text-slate-300"><Mail size={12} className="text-blue-500/60" /> {lead.email}</span>
                    <span className="flex items-center gap-2 transition-colors hover:text-slate-300"><Building2 size={12} className="text-indigo-500/60" /> {lead.company}</span>
                    <span className="flex items-center gap-2 text-[10px] opacity-40 uppercase tracking-tighter"><Clock size={12} /> Captured {lead.createdAt?.toDate ? lead.createdAt.toDate().toLocaleDateString() : 'Just now'}</span>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex items-center gap-2 border-t lg:border-t-0 lg:border-l border-white/5 pt-4 lg:pt-0 lg:pl-6">
                  <button 
                    onClick={() => updateLeadStatus(lead.id, 'contacted')}
                    className="p-3 rounded-xl bg-white/5 text-slate-400 hover:text-blue-400 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] transition-all title-tooltip" title="Mark Contacted"
                  >
                    <Mail size={16} />
                  </button>
                  <button 
                    onClick={() => updateLeadStatus(lead.id, 'qualified')}
                    className="p-3 rounded-xl bg-white/5 text-slate-400 hover:text-emerald-400 hover:shadow-[0_0_15px_rgba(16,185,129,0.2)] transition-all"
                  >
                    <CheckCircle2 size={16} />
                  </button>
                  <button 
                    onClick={() => updateLeadStatus(lead.id, 'lost')}
                    className="p-3 rounded-xl bg-white/5 text-slate-400 hover:text-red-400 hover:shadow-[0_0_15px_rgba(239,68,68,0.2)] transition-all"
                  >
                    <XCircle size={16} />
                  </button>
                  <button 
                    onClick={() => deleteLead(lead.id)}
                    className="p-3 rounded-xl bg-white/5 text-slate-500 hover:text-white transition-all ml-2"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredLeads.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center glass-card">
            <div className="h-16 w-16 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/5 shadow-inner">
              <Contact className="text-slate-600" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No leads in this stream</h3>
            <p className="text-slate-500 max-w-sm text-sm">Adjust your filters or deploy a new AI agent to begin capturing more sales intent.</p>
          </div>
        )}
      </div>
    </div>
  );
}
