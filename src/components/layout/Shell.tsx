import React from 'react';
import { LayoutDashboard, Users, MessageSquare, Database, LogOut, Cpu, Settings } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'motion/react';

interface ShellProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Shell({ children, activeTab, setActiveTab }: ShellProps) {
  const { logout, user } = useAuth();

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'leads', label: 'Lead Pipeline', icon: Users },
    { id: 'agent', label: 'Conversations', icon: MessageSquare },
    { id: 'crm', label: 'Integrations', icon: Database },
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden relative">
      {/* Decorative Mesh Gradients */}
      <div className="absolute top-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-purple-600/20 blur-[120px] pointer-events-none"></div>
      <div className="absolute top-[30%] left-[40%] w-[300px] h-[300px] rounded-full bg-indigo-500/10 blur-[100px] pointer-events-none"></div>

      {/* Sidebar Navigation */}
      <aside className="w-64 h-full bg-white/5 backdrop-blur-2xl border-r border-white/10 flex flex-col z-10">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center font-bold text-white shadow-lg">N</div>
            <h1 className="text-xl font-semibold tracking-tight text-white uppercase tracking-tighter">Nexus AI</h1>
          </div>
          
          <nav className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex w-full items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === item.id 
                    ? 'bg-white/10 text-white font-medium shadow-sm' 
                    : 'text-slate-400 hover:bg-white/5'
                }`}
              >
                <item.icon size={18} className={activeTab === item.id ? 'text-blue-400' : ''} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6">
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10 mb-4">
            <p className="text-[10px] text-slate-400 uppercase tracking-widest mb-2 font-semibold">System Status</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-sm font-medium">GPT-4o Online</span>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-4 px-2">
            <img src={user?.photoURL || ''} alt="" className="h-8 w-8 rounded-full border border-white/10" />
            <div className="flex flex-col overflow-hidden text-left">
               <span className="text-xs font-bold truncate text-white">{user?.displayName}</span>
               <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Senior Rep</span>
            </div>
          </div>
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all text-sm font-medium"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto z-10 relative">
        <motion.div
           key={activeTab}
           initial={{ opacity: 0, scale: 0.99 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.4, ease: "easeOut" }}
           className="h-full"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
