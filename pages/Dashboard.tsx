
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { 
  Users, 
  MessageSquare, 
  Target, 
  TrendingUp,
  Clock,
  ArrowUpRight,
  ChevronRight,
  Calendar,
  Megaphone
} from 'lucide-react';

const data = [
  { name: 'Mon', messages: 400, conv: 240 },
  { name: 'Tue', messages: 300, conv: 139 },
  { name: 'Wed', messages: 200, conv: 980 },
  { name: 'Thu', messages: 278, conv: 390 },
  { name: 'Fri', messages: 189, conv: 480 },
  { name: 'Sat', messages: 239, conv: 380 },
  { name: 'Sun', messages: 349, conv: 430 },
];

const StatCard = ({ icon: Icon, label, value, trend, color }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
    <div className="flex items-start justify-between mb-4">
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
      <div className="flex items-center gap-1 text-emerald-600 text-sm font-semibold">
        <ArrowUpRight size={16} />
        {trend}
      </div>
    </div>
    <div className="text-slate-500 text-sm font-medium mb-1">{label}</div>
    <div className="text-2xl font-bold text-slate-800">{value}</div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Business Overview</h2>
          <p className="text-slate-500">Monitoring your WhatsApp performance this week</p>
        </div>
        <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
          <button className="px-4 py-2 text-sm font-medium bg-slate-100 text-slate-800 rounded-lg">Last 7 Days</button>
          <button className="px-4 py-2 text-sm font-medium text-slate-500 hover:bg-slate-50 rounded-lg">Last 30 Days</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={MessageSquare} 
          label="Total Messages" 
          value="12,482" 
          trend="12.5%" 
          color="bg-indigo-500" 
        />
        <StatCard 
          icon={Users} 
          label="Active Contacts" 
          value="1,842" 
          trend="8.2%" 
          color="bg-purple-500" 
        />
        <StatCard 
          icon={Target} 
          label="Conversion Rate" 
          value="24.8%" 
          trend="4.3%" 
          color="bg-blue-500" 
        />
        <StatCard 
          icon={Clock} 
          label="Avg. Response Time" 
          value="45s" 
          trend="15%" 
          color="bg-emerald-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-800">Growth Analytics</h3>
            <div className="flex items-center gap-4 text-xs font-medium uppercase tracking-wider text-slate-400">
              <div className="flex items-center gap-2"><span className="w-3 h-3 bg-indigo-500 rounded-full" /> Messages</div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 bg-indigo-200 rounded-full" /> Conversions</div>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorMsg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                  itemStyle={{fontWeight: 'bold'}}
                />
                <Area type="monotone" dataKey="messages" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorMsg)" />
                <Area type="monotone" dataKey="conv" stroke="#e0e7ff" strokeWidth={3} fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {[
              { title: 'New Appointment', desc: 'Alice Smith booked for 3:00 PM', time: '5m ago', icon: Calendar, color: 'text-indigo-600 bg-indigo-50' },
              { title: 'Campaign Completed', desc: 'Flash Sale (Sent to 450 contacts)', time: '1h ago', icon: Megaphone, color: 'text-purple-600 bg-purple-50' },
              { title: 'Auto Reply Triggered', desc: 'Price request handled by AI', time: '2h ago', icon: MessageSquare, color: 'text-blue-600 bg-blue-50' },
              { title: 'New Contact', desc: '+55 11 98877-6655 joined via QR', time: '3h ago', icon: Users, color: 'text-emerald-600 bg-emerald-50' },
            ].map((activity, idx) => (
              <div key={idx} className="flex gap-4">
                <div className={`p-2.5 rounded-xl shrink-0 h-fit ${activity.color}`}>
                  <activity.icon size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <p className="text-sm font-bold text-slate-800 truncate">{activity.title}</p>
                    <span className="text-[10px] font-medium text-slate-400 uppercase">{activity.time}</span>
                  </div>
                  <p className="text-xs text-slate-500 truncate">{activity.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors flex items-center justify-center gap-2">
            View All Reports <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
