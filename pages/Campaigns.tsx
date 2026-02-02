
import React, { useState } from 'react';
import { 
  Plus, 
  Send, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  UserPlus,
  BarChart3,
  Calendar,
  Layers,
  ChevronRight
} from 'lucide-react';

const Campaigns: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Campaign Manager</h2>
          <p className="text-slate-500">Engage your audience with mass personalized messages</p>
        </div>
        <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
          <Plus size={20} /> New Campaign
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-800">4,281</div>
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Messages Delivered</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl">
            <Send size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-800">12%</div>
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Click Rate</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="p-4 bg-purple-50 text-purple-600 rounded-2xl">
            <UserPlus size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-800">856</div>
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">New Leads</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/30 flex items-center justify-between">
          <h3 className="font-bold text-slate-800">Active & Recent Campaigns</h3>
          <div className="flex gap-2">
            <select className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20">
              <option>All Status</option>
              <option>Completed</option>
              <option>Scheduled</option>
              <option>Sending</option>
            </select>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-50 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <th className="px-6 py-4">Campaign Name</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Reach</th>
                <th className="px-6 py-4">Conversion</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {[
                { name: 'Black Friday VIP Access', status: 'Completed', reach: '1,200', conv: '18.4%', date: 'Nov 24, 2024', color: 'bg-emerald-500' },
                { name: 'iPhone 15 Pro Launch', status: 'Sending', reach: '450/1,500', conv: '5.2%', date: 'Running now', color: 'bg-indigo-500 animate-pulse' },
                { name: 'Weekly Newsletter #42', status: 'Scheduled', reach: '2,800', conv: '-', date: 'Dec 01, 2024', color: 'bg-slate-300' },
                { name: 'Customer Loyalty Bonus', status: 'Completed', reach: '800', conv: '12.1%', date: 'Nov 15, 2024', color: 'bg-emerald-500' },
              ].map((campaign, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="font-bold text-slate-800 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                        <Layers size={14} />
                      </div>
                      {campaign.name}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${campaign.color}`} />
                      <span className="text-sm font-medium text-slate-600">{campaign.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="text-sm font-bold text-slate-700">{campaign.reach}</div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase">Contacts</div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="text-sm font-bold text-emerald-600">{campaign.conv}</div>
                  </td>
                  <td className="px-6 py-5 text-sm text-slate-500">
                    {campaign.date}
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="p-2 text-slate-400 hover:text-indigo-600 opacity-0 group-hover:opacity-100 transition-all">
                      <BarChart3 size={18} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-indigo-600">
                      <ChevronRight size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Campaigns;
