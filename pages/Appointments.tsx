
import React from 'react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Phone, 
  CheckCircle, 
  XCircle,
  MoreVertical,
  Plus
} from 'lucide-react';

const Appointments: React.FC = () => {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Appointment Bookings</h2>
          <p className="text-slate-500">Automated scheduling and confirmation via WhatsApp</p>
        </div>
        <div className="flex gap-3">
           <button className="bg-white border border-slate-200 text-slate-700 px-5 py-2.5 rounded-xl font-semibold hover:bg-slate-50 transition-all shadow-sm">
            View Settings
          </button>
          <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
            <Plus size={20} /> Add Booking
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
             <h3 className="font-bold text-slate-800 mb-4">Summary</h3>
             <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Today's Bookings</span>
                  <span className="font-bold text-slate-800">12</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Confirmed (AI)</span>
                  <span className="font-bold text-emerald-600">9</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Pending</span>
                  <span className="font-bold text-amber-500">3</span>
                </div>
             </div>
          </div>
          
          <div className="bg-indigo-600 p-6 rounded-3xl text-white shadow-lg shadow-indigo-100">
            <div className="flex items-center gap-2 mb-2">
              <Clock size={18} className="text-indigo-300" />
              <span className="text-xs font-bold uppercase tracking-widest opacity-80">Automation Tip</span>
            </div>
            <p className="text-sm font-medium leading-relaxed">
              Enable "Reminders" to automatically send a message 1 hour before each appointment.
            </p>
            <button className="mt-4 text-xs font-bold underline">Enable Now</button>
          </div>
        </div>

        <div className="md:col-span-3">
          <div className="space-y-4">
            {[
              { name: 'Sarah Johnson', phone: '+55 11 91234-5678', time: '10:00 AM', status: 'confirmed', service: 'iPhone Screen Repair' },
              { name: 'Michael Chen', phone: '+55 11 98877-6655', time: '11:30 AM', status: 'pending', service: 'MacBook Pro Setup' },
              { name: 'Emma Davis', phone: '+55 11 93344-5566', time: '02:00 PM', status: 'confirmed', service: 'Consultation' },
              { name: 'Robert Wilson', phone: '+55 11 97766-5544', time: '04:15 PM', status: 'cancelled', service: 'Battery Replacement' },
              { name: 'Jennifer Lee', phone: '+55 11 95544-3322', time: '05:00 PM', status: 'confirmed', service: 'iPhone Screen Repair' },
            ].map((app, i) => (
              <div key={i} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group hover:shadow-md hover:border-indigo-100 transition-all">
                <div className="flex items-center gap-6">
                  <div className="flex flex-col items-center justify-center p-3 bg-slate-50 rounded-xl min-w-[70px]">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Today</span>
                    <span className="text-lg font-black text-slate-800">{app.time.split(' ')[0]}</span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase">{app.time.split(' ')[1]}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{app.name}</h4>
                    <div className="flex items-center gap-4 mt-1 text-slate-400">
                      <div className="flex items-center gap-1.5 text-xs">
                        <Phone size={12} /> {app.phone}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs">
                        <CalendarIcon size={12} /> {app.service}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    app.status === 'confirmed' ? 'bg-emerald-50 text-emerald-600' :
                    app.status === 'pending' ? 'bg-amber-50 text-amber-600' :
                    'bg-red-50 text-red-600'
                  }`}>
                    {app.status}
                  </div>
                  <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg">
                    <MoreVertical size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appointments;
