import { useLeads } from '../hooks/useLeads';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Users, TrendingUp, DollarSign, Target, PlusCircle } from 'lucide-react';

export function Dashboard() {
  const { leads, loading } = useLeads();

  if (loading) return (
    <div className="flex h-full items-center justify-center">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
    </div>
  );

  const stats = [
    { label: 'Total Leads', value: leads.length, icon: Users, color: 'text-blue-400' },
    { label: 'Qualified', value: leads.filter(l => l.status === 'qualified').length, icon: Target, color: 'text-emerald-400' },
    { label: 'Conversion Rate', value: `${leads.length ? ((leads.filter(l => l.status === 'qualified').length / leads.length) * 100).toFixed(1) : 0}%`, icon: TrendingUp, color: 'text-purple-400' },
    { label: 'Pipeline Value', value: `$${leads.length * 1250}`, icon: DollarSign, color: 'text-indigo-400' },
  ];

  const statusData = [
    { name: 'New', value: leads.filter(l => l.status === 'new').length },
    { name: 'Contacted', value: leads.filter(l => l.status === 'contacted').length },
    { name: 'Qualified', value: leads.filter(l => l.status === 'qualified').length },
    { name: 'Lost', value: leads.filter(l => l.status === 'lost').length },
  ];

  const COLORS = ['#3b82f6', '#f59e0b', '#10b981', '#6366f1'];

  return (
    <div className="p-8 flex flex-col gap-6">
      <header className="flex justify-between items-end mb-2">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Dashboard</h2>
          <p className="text-slate-400">Real-time Sales Operations & Lead Analysis</p>
        </div>
        <div className="flex gap-3">
          <div className="bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm flex items-center gap-2">
            <span className="text-blue-400 font-bold">Twilio</span> US-EAST-1 Active
          </div>
          <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-full font-semibold text-sm shadow-lg shadow-blue-500/20 cursor-pointer transition-all flex items-center gap-2">
             <PlusCircle size={16} /> Deploy New Agent
          </button>
        </div>
      </header>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-3xl group hover:bg-white/10 transition-all">
            <p className="text-sm text-slate-400 mb-1">{stat.label}</p>
            <div className="flex items-center justify-between">
              <h3 className={`text-2xl font-bold ${stat.label === 'Conversion Rate' ? 'text-emerald-400' : 'text-white'}`}>{stat.value}</h3>
              <stat.icon size={18} className={stat.color} />
            </div>
            <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
               <div className={`h-full bg-blue-500 transition-all duration-1000`} style={{ width: i === 0 ? '65%' : i === 1 ? '40%' : i === 2 ? '88%' : '75%' }}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Insights Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        <div className="lg:col-span-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h4 className="text-lg font-bold text-white tracking-tight">Lead Status Pipeline</h4>
            <span className="text-[10px] bg-white/10 px-3 py-1 rounded-full uppercase tracking-widest text-slate-300">Live Sync Active</span>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', backdropFilter: 'blur(12px)' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} fillOpacity={0.8} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-6">
          <h4 className="text-lg font-bold text-white mb-6 tracking-tight text-center">Score Mix</h4>
          <div className="h-[250px] w-full flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={90}
                    paddingAngle={8}
                    dataKey="value"
                 >
                   {statusData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} fillOpacity={0.8} />
                   ))}
                 </Pie>
                 <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', backdropFilter: 'blur(12px)' }}
                    itemStyle={{ color: '#fff' }}
                  />
               </PieChart>
             </ResponsiveContainer>
          </div>
          <div className="mt-6 space-y-3">
            {statusData.map((d, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.2)]" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-slate-400 font-medium">{d.name}</span>
                </div>
                <span className="font-bold text-white">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recents Section matching sidebar style */}
      <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-6 overflow-hidden">
        <div className="flex justify-between items-center mb-6">
          <h4 className="text-lg font-bold text-white tracking-tight">Recent Lead Catch</h4>
          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Updated Just Now</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase tracking-widest text-slate-500 border-b border-white/5">
                <th className="pb-4 font-bold">Prospect</th>
                <th className="pb-4 font-bold">Status</th>
                <th className="pb-4 font-bold">AI Intent Score</th>
                <th className="pb-4 font-bold">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {leads.slice(0, 4).map((lead) => (
                <tr key={lead.id} className="group hover:bg-white/5 transition-colors cursor-pointer">
                  <td className="py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500/10 to-indigo-500/10 border border-white/5 flex items-center justify-center font-bold text-blue-400 text-xs">
                        {lead.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{lead.name}</span>
                        <span className="text-[10px] text-slate-500">{lead.company}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono tracking-tighter uppercase border ${
                      lead.status === 'qualified' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                      lead.status === 'lost' ? 'bg-slate-500/10 text-slate-400 border-slate-500/20' :
                      'bg-blue-500/10 text-blue-400 border-blue-500/20'
                    }`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                       <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden">
                         <div className="h-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" style={{ width: `${lead.score}%` }} />
                       </div>
                       <span className="text-[10px] font-bold text-slate-400">{lead.score}</span>
                    </div>
                  </td>
                  <td className="py-4 text-[10px] text-slate-500 font-bold uppercase tracking-tighter">
                    {lead.createdAt?.toDate ? lead.createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Capture...'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
