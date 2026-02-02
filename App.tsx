
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Megaphone, 
  Calendar, 
  Filter, 
  Settings, 
  Zap,
  Menu,
  X,
  Bell,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import Dashboard from './pages/Dashboard';
import AutoReplies from './pages/AutoReplies';
import Campaigns from './pages/Campaigns';
import Appointments from './pages/Appointments';
import Funnels from './pages/Funnels';

// Using React.FC to ensure standard React props like 'key' are correctly handled by TypeScript for component mapped arrays
const SidebarItem: React.FC<{ icon: any, label: string, path: string, active: boolean }> = ({ icon: Icon, label, path, active }) => (
  <Link 
    to={path}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      active 
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
        : 'text-slate-500 hover:bg-slate-100'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </Link>
);

const App: React.FC = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isConnected, setIsConnected] = useState(true);

  return (
    <HashRouter>
      <div className="flex min-h-screen bg-slate-50">
        {/* Sidebar */}
        <aside 
          className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transition-transform duration-300 lg:static lg:translate-x-0 ${
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex flex-col h-full p-6">
            <div className="flex items-center gap-3 mb-10 px-2">
              <div className="p-2 bg-indigo-600 rounded-lg text-white">
                <Zap fill="white" size={24} />
              </div>
              <h1 className="text-xl font-bold tracking-tight text-slate-800">Fluxeo</h1>
            </div>

            <nav className="flex-1 space-y-2">
              <SidebarContent />
            </nav>

            <div className="mt-auto pt-6 border-t border-slate-100">
              <div className="flex items-center gap-3 px-2 mb-4">
                <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-emerald-500' : 'bg-red-500'} animate-pulse`} />
                <span className="text-sm font-medium text-slate-600">
                  {isConnected ? 'WhatsApp Connected' : 'Disconnected'}
                </span>
              </div>
              <button 
                onClick={() => setIsConnected(!isConnected)}
                className="w-full py-2.5 px-4 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                {isConnected ? 'Disconnect' : 'Connect Device'}
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex items-center justify-between">
            <button 
              className="lg:hidden p-2 hover:bg-slate-100 rounded-lg"
              onClick={() => setSidebarOpen(!isSidebarOpen)}
            >
              {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            
            <div className="hidden lg:block text-slate-500 text-sm">
              Welcome back, <span className="font-semibold text-slate-800">Elite Tech Store</span>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-all relative">
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
              </button>
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border-2 border-white shadow-sm" />
            </div>
          </header>

          <div className="p-6 overflow-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/replies" element={<AutoReplies />} />
              <Route path="/campaigns" element={<Campaigns />} />
              <Route path="/appointments" element={<Appointments />} />
              <Route path="/funnels" element={<Funnels />} />
            </Routes>
          </div>
        </main>
      </div>
    </HashRouter>
  );
};

const SidebarContent = () => {
  const location = useLocation();
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: MessageSquare, label: 'Auto Replies', path: '/replies' },
    { icon: Megaphone, label: 'Campaigns', path: '/campaigns' },
    { icon: Calendar, label: 'Appointments', path: '/appointments' },
    { icon: Filter, label: 'Sales Funnels', path: '/funnels' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <>
      {menuItems.map((item) => (
        <SidebarItem 
          key={item.path}
          icon={item.icon}
          label={item.label}
          path={item.path}
          active={location.pathname === item.path}
        />
      ))}
    </>
  );
};

export default App;
