import React, { useState, useEffect } from 'react';
import { Slot, SlotStatus } from '../types';
import { Lock, LockOpen, Calendar, Clock, User, Scissors, LayoutGrid, List, Plus, Minus, DollarSign } from 'lucide-react';
import { SERVICE_MENU } from '../constants';

interface AdminDashboardProps {
  slots: Slot[];
  onToggleSlot: (id: string) => void;
  onInitializeDate: (date: string) => void;
  onUpdateBookingDuration: (slotId: string, action: 'EXTEND' | 'REDUCE') => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ slots, onToggleSlot, onInitializeDate, onUpdateBookingDuration }) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    onInitializeDate(selectedDate);
  }, [selectedDate]);

  const dailySlots = slots.filter(s => s.date === selectedDate);
  const availableCount = dailySlots.filter(s => s.status === SlotStatus.AVAILABLE).length;
  const bookedCount = dailySlots.filter(s => s.status === SlotStatus.BOOKED).length;
  
  const uniqueBookings = new Set(dailySlots.filter(s => s.status === SlotStatus.BOOKED).map(s => s.bookingId));
  let totalRevenue = 0;
  uniqueBookings.forEach(bid => {
      const slot = dailySlots.find(s => s.bookingId === bid);
      if(slot && slot.serviceType) {
          const service = SERVICE_MENU.find(s => s.name === slot.serviceType);
          if(service) totalRevenue += service.price;
      }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <header className="mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
                <h2 className="text-3xl font-bold text-white mb-1 font-display uppercase tracking-wide">Barber Dashboard</h2>
                <p className="text-zinc-400">Manage schedule and appointments.</p>
            </div>
            
            <div className="flex items-center gap-4 bg-zinc-900 p-2 rounded-xl border border-zinc-800">
                <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                    <input 
                        type="date" 
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="bg-zinc-800 border border-zinc-700 text-white text-sm rounded-lg pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-amber-500 font-sans"
                    />
                </div>
                <div className="flex bg-zinc-800 rounded-lg p-1 border border-zinc-700">
                    <button 
                        onClick={() => setViewMode('grid')}
                        className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
                    >
                        <LayoutGrid size={18} />
                    </button>
                    <button 
                         onClick={() => setViewMode('list')}
                         className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
                    >
                        <List size={18} />
                    </button>
                </div>
            </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 relative overflow-hidden group hover:border-zinc-700 transition-all">
             <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                 <LayoutGrid size={64} className="text-white" />
             </div>
            <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Occupancy</span>
            <div className="flex items-baseline gap-2 mt-2">
                <p className="text-4xl font-bold text-white font-display">{bookedCount}</p>
                <span className="text-zinc-500 text-sm font-medium">/ {dailySlots.length} slots</span>
            </div>
          </div>
          <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 relative overflow-hidden group hover:border-green-900/50 transition-all">
             <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                 <LockOpen size={64} className="text-green-500" />
             </div>
            <span className="text-green-500 text-xs font-bold uppercase tracking-widest">Open for Booking</span>
            <p className="text-4xl font-bold text-green-400 mt-2 font-display">{availableCount}</p>
          </div>
          <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 relative overflow-hidden group hover:border-amber-900/50 transition-all">
            <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                 <DollarSign size={64} className="text-amber-500" />
             </div>
            <span className="text-amber-500 text-xs font-bold uppercase tracking-widest">Projected Revenue</span>
            <p className="text-4xl font-bold text-amber-500 mt-2 font-display">${totalRevenue}</p>
          </div>
        </div>
      </header>

      {viewMode === 'list' ? (
          <div className="bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-zinc-400">
                      <thead className="bg-zinc-950 text-zinc-200 uppercase font-bold tracking-wider text-xs font-display">
                          <tr>
                              <th className="px-6 py-4">Time</th>
                              <th className="px-6 py-4">Status</th>
                              <th className="px-6 py-4">Customer</th>
                              <th className="px-6 py-4">Service</th>
                              <th className="px-6 py-4">Actions</th>
                          </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800/50">
                          {dailySlots.map(slot => (
                              <tr key={slot.id} className="hover:bg-zinc-800/30 transition-colors">
                                  <td className="px-6 py-4 font-bold text-white font-mono">{slot.time}</td>
                                  <td className="px-6 py-4">
                                      <span className={`px-2 py-1 rounded-sm text-[10px] font-bold uppercase tracking-wider ${
                                          slot.status === SlotStatus.AVAILABLE ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                                          slot.status === SlotStatus.BOOKED ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                                          'bg-zinc-800 text-zinc-500 border border-zinc-700'
                                      }`}>
                                          {slot.status}
                                      </span>
                                  </td>
                                  <td className="px-6 py-4 text-white font-medium">{slot.customerName || '-'}</td>
                                  <td className="px-6 py-4 text-zinc-300">{slot.serviceType || '-'}</td>
                                  <td className="px-6 py-4">
                                      {slot.status !== SlotStatus.BOOKED && (
                                          <button 
                                            onClick={() => onToggleSlot(slot.id)}
                                            className={`text-xs font-bold uppercase tracking-wider ${
                                                slot.status === SlotStatus.LOCKED 
                                                ? 'text-green-500 hover:text-green-400' 
                                                : 'text-zinc-500 hover:text-zinc-400'
                                            }`}
                                          >
                                              {slot.status === SlotStatus.LOCKED ? '+ Open Slot' : 'x Lock Slot'}
                                          </button>
                                      )}
                                      {slot.status === SlotStatus.BOOKED && (
                                          <div className="flex items-center gap-2">
                                              <button 
                                                onClick={() => onUpdateBookingDuration(slot.id, 'REDUCE')}
                                                className="p-1 hover:bg-zinc-700 rounded text-zinc-500 hover:text-red-400 transition-colors" title="Reduce Time"
                                              >
                                                  <Minus size={14} />
                                              </button>
                                               <button 
                                                onClick={() => onUpdateBookingDuration(slot.id, 'EXTEND')}
                                                className="p-1 hover:bg-zinc-700 rounded text-zinc-500 hover:text-green-400 transition-colors" title="Extend Time"
                                              >
                                                  <Plus size={14} />
                                              </button>
                                          </div>
                                      )}
                                  </td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
              </div>
          </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {dailySlots.map((slot, index) => {
                const isPartOfMultiSlot = !!slot.bookingId;
                const prevSlot = dailySlots[index - 1];
                const nextSlot = dailySlots[index + 1];
                const isStart = !prevSlot || prevSlot.bookingId !== slot.bookingId;
                const isEnd = !nextSlot || nextSlot.bookingId !== slot.bookingId;
                
                const borderClasses = isPartOfMultiSlot && slot.status === SlotStatus.BOOKED
                    ? `
                        ${!isStart ? 'border-t-0 rounded-t-none mt-[-1px]' : ''} 
                        ${!isEnd ? 'border-b-0 rounded-b-none' : ''}
                      `
                    : '';

            return (
            <div 
                key={slot.id} 
                className={`relative p-6 rounded-xl border transition-all duration-300 group ${borderClasses} ${
                slot.status === SlotStatus.BOOKED 
                    ? 'bg-gradient-to-br from-amber-900/20 to-zinc-900 border-amber-500/40 z-10' 
                    : slot.status === SlotStatus.AVAILABLE
                    ? 'bg-zinc-900 border-green-500/30 hover:border-green-500/60'
                    : 'bg-zinc-900/50 border-zinc-800 opacity-60 hover:opacity-100'
                }`}
            >
                <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2 text-white">
                    <Clock size={16} className={slot.status === SlotStatus.AVAILABLE ? "text-green-500" : "text-zinc-600"} />
                    <span className="font-bold text-lg font-display tracking-wide">{slot.time}</span>
                </div>
                
                {slot.status !== SlotStatus.BOOKED && (
                    <button
                    onClick={() => onToggleSlot(slot.id)}
                    className={`p-2 rounded-lg transition-colors flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest ${
                        slot.status === SlotStatus.AVAILABLE
                        ? 'bg-green-500/10 text-green-500 hover:bg-green-500/20'
                        : 'bg-zinc-800 text-zinc-500 hover:bg-zinc-700 hover:text-zinc-300'
                    }`}
                    >
                    {slot.status === SlotStatus.AVAILABLE ? (
                        <><LockOpen size={12} /> Live</>
                    ) : (
                        <><Lock size={12} /> Closed</>
                    )}
                    </button>
                )}
                {slot.status === SlotStatus.BOOKED && (
                    <div className="flex items-center gap-2">
                         <span className="bg-amber-500 text-black px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-wider">
                            Booked
                        </span>
                        <div className="flex items-center bg-zinc-950 rounded border border-zinc-800 ml-1">
                            <button 
                                onClick={() => onUpdateBookingDuration(slot.id, 'REDUCE')}
                                className="p-1 hover:bg-zinc-800 text-zinc-500 hover:text-red-400 transition-colors"
                            >
                                <Minus size={10} />
                            </button>
                            <div className="w-[1px] h-3 bg-zinc-800"></div>
                            <button 
                                onClick={() => onUpdateBookingDuration(slot.id, 'EXTEND')}
                                className="p-1 hover:bg-zinc-800 text-zinc-500 hover:text-green-400 transition-colors"
                            >
                                <Plus size={10} />
                            </button>
                        </div>
                    </div>
                )}
                </div>

                {slot.status === SlotStatus.BOOKED ? (
                <div className={`space-y-3 pt-3 ${isStart ? 'border-t border-amber-500/10' : ''}`}>
                    {(isStart || !isPartOfMultiSlot) && (
                        <>
                            <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-md bg-zinc-950 border border-zinc-800 flex items-center justify-center text-amber-500 shadow-inner">
                                <User size={14} />
                            </div>
                            <div>
                                <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Client</p>
                                <p className="text-sm font-bold text-white font-display tracking-wide">{slot.customerName}</p>
                            </div>
                            </div>
                            <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-md bg-zinc-950 border border-zinc-800 flex items-center justify-center text-amber-500 shadow-inner">
                                <Scissors size={14} />
                            </div>
                            <div>
                                <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Service</p>
                                <p className="text-sm font-bold text-white font-display tracking-wide">{slot.serviceType}</p>
                            </div>
                            </div>
                        </>
                    )}
                    {!isStart && (
                         <div className="flex items-center justify-center py-2 opacity-50">
                             <span className="text-[10px] uppercase tracking-[0.2em] text-amber-500/50 font-bold">Session Continued</span>
                         </div>
                    )}
                </div>
                ) : (
                <div className="pt-2">
                    <p className="text-xs text-zinc-500 leading-relaxed">
                        {slot.status === SlotStatus.AVAILABLE 
                            ? "Slot is active. Waiting for client reservation." 
                            : "Slot is currently locked. Toggle to open availability."}
                    </p>
                </div>
                )}
            </div>
            )})}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;