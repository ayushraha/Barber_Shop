import React, { useState, useEffect } from 'react';
import { ServiceOption, Slot, SlotStatus, User } from '../types';
import { SERVICE_MENU } from '../constants';
import { Check, Clock, Scissors, X, AlertCircle, Calendar, Star, Camera } from 'lucide-react';
import StyleConsultant from './StyleConsultant';

interface CustomerBookingProps {
  slots: Slot[];
  onBookSlot: (slotId: string, customerName: string, serviceName: string) => void;
  currentUser: User;
  onOpenTryOn: () => void;
}

const CustomerBooking: React.FC<CustomerBookingProps> = ({ slots, onBookSlot, currentUser, onOpenTryOn }) => {
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [customerName, setCustomerName] = useState(currentUser.name || '');
  const [selectedService, setSelectedService] = useState<ServiceOption | null>(null);

  useEffect(() => {
    if (currentUser.name) {
      setCustomerName(currentUser.name);
    }
  }, [currentUser]);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSlot && customerName && selectedService) {
      onBookSlot(selectedSlot.id, customerName, selectedService.name);
      setSelectedSlot(null);
      setSelectedService(null);
    }
  };

  const availableSlots = slots.filter(s => s.status === SlotStatus.AVAILABLE);

  const checkServiceAvailability = (service: ServiceOption, startSlot: Slot): boolean => {
    const slotsNeeded = Math.ceil(service.durationMin / 30);
    const startIndex = slots.findIndex(s => s.id === startSlot.id);
    
    if (startIndex === -1) return false;

    for (let i = 0; i < slotsNeeded; i++) {
      const slotToCheck = slots[startIndex + i];
      if (!slotToCheck || slotToCheck.date !== startSlot.date || slotToCheck.status !== SlotStatus.AVAILABLE) {
        return false;
      }
    }
    return true;
  };

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Hero Section */}
      <div className="relative h-96 md:h-[500px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent z-20" />
        <img 
          src="https://images.unsplash.com/photo-1503951914875-452162b7f300?q=80&w=2070&auto=format&fit=crop" 
          alt="Barber Shop" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-30 h-full max-w-7xl mx-auto px-4 flex flex-col justify-center items-center text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white font-display uppercase tracking-wider mb-4 drop-shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-700">
                Masterful <span className="text-amber-500">Cuts</span>
            </h1>
            <p className="text-xl md:text-2xl text-zinc-300 font-light max-w-2xl font-display mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
                Experience the art of grooming. Classic shaves, modern cuts.
            </p>
            
            <div className="flex flex-col md:flex-row items-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
                 <button 
                  onClick={() => document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-amber-500 hover:bg-amber-600 text-black px-8 py-3 rounded-full font-bold uppercase tracking-widest transition-all transform hover:scale-105"
                 >
                     Book Appointment
                 </button>
                 <button 
                    onClick={onOpenTryOn}
                    className="bg-zinc-800/80 backdrop-blur hover:bg-zinc-700 text-white border border-zinc-600 px-8 py-3 rounded-full font-bold uppercase tracking-widest transition-all transform hover:scale-105 flex items-center gap-2"
                 >
                     <Camera size={18} />
                     Virtual Try-On
                 </button>
            </div>

            <div className="mt-12 flex items-center gap-2 bg-zinc-900/80 backdrop-blur px-4 py-2 rounded-full border border-zinc-700 animate-in fade-in duration-1000">
                <Star size={16} className="text-amber-500 fill-amber-500" />
                <span className="text-sm font-bold text-white uppercase tracking-widest">Premium Barber Services</span>
                <Star size={16} className="text-amber-500 fill-amber-500" />
            </div>
        </div>
      </div>

      <div id="booking-section" className="max-w-7xl mx-auto px-4 py-12 relative z-30 -mt-10">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-2xl">
            <header className="mb-8 flex items-center justify-between border-b border-zinc-800 pb-6">
                <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white font-display">Available Appointments</h2>
                    <p className="text-zinc-500 mt-1">Select a time slot to begin your booking.</p>
                </div>
                <div className="hidden md:flex items-center gap-2 text-zinc-400 text-sm">
                    <Calendar size={18} />
                    <span>Today's Schedule</span>
                </div>
            </header>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {slots.map((slot) => {
                    const isAvailable = slot.status === SlotStatus.AVAILABLE;
                    const isBooked = slot.status === SlotStatus.BOOKED;
                    
                    return (
                        <button
                            key={slot.id}
                            disabled={!isAvailable}
                            onClick={() => setSelectedSlot(slot)}
                            className={`
                                relative p-4 rounded-xl border text-center transition-all duration-300 flex flex-col items-center justify-center gap-2 h-32 group
                                ${isAvailable 
                                    ? 'bg-zinc-800 border-zinc-700 hover:border-amber-500 hover:bg-zinc-800 cursor-pointer hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/10' 
                                    : isBooked
                                        ? 'bg-zinc-950/50 border-zinc-900 text-zinc-700 cursor-not-allowed'
                                        : 'bg-zinc-950/30 border-zinc-900 text-zinc-700 cursor-not-allowed opacity-50'
                                }
                            `}
                        >
                            <Clock size={20} className={`transition-colors ${isAvailable ? "text-amber-500 group-hover:text-amber-400" : "text-zinc-700"}`} />
                            <span className={`font-bold text-lg font-display ${isAvailable ? "text-white" : "text-zinc-700"}`}>
                                {slot.time}
                            </span>
                            <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${
                                isAvailable 
                                    ? "bg-amber-500/10 text-amber-500"
                                    : "bg-zinc-900 text-zinc-800"
                            }`}>
                                {isAvailable ? "Available" : isBooked ? "Booked" : "Locked"}
                            </span>
                        </button>
                    )
                })}
            </div>

             {availableSlots.length === 0 && (
                <div className="text-center py-16 bg-zinc-900/50 rounded-2xl border-2 border-dashed border-zinc-800 mt-4">
                    <Clock size={48} className="text-zinc-700 mx-auto mb-4" />
                    <h3 className="text-xl text-zinc-300 font-display mb-2">No Openings Right Now</h3>
                    <p className="text-zinc-500">The barber hasn't opened any slots yet. Check back soon!</p>
                </div>
            )}
        </div>
      </div>

      {/* Booking Modal */}
      {selectedSlot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl transform transition-all animate-in fade-in zoom-in duration-200">
            <div className="p-6 bg-gradient-to-r from-zinc-900 to-zinc-800 border-b border-zinc-700 flex justify-between items-start">
                <div>
                    <h3 className="text-2xl font-bold text-white font-display">Confirm Booking</h3>
                    <div className="flex items-center gap-2 mt-2 text-amber-500 bg-amber-500/10 px-3 py-1 rounded-lg w-fit">
                        <Clock size={16} />
                        <span className="font-mono font-bold">{selectedSlot.time}</span>
                    </div>
                </div>
                <button 
                    onClick={() => setSelectedSlot(null)}
                    className="text-zinc-500 hover:text-white transition-colors bg-zinc-800 hover:bg-zinc-700 p-2 rounded-lg"
                >
                    <X size={20} />
                </button>
            </div>

            <form onSubmit={handleBookingSubmit} className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Your Name</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all font-medium"
                  placeholder="John Doe"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Select Service</label>
                <div className="grid grid-cols-1 gap-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                  {SERVICE_MENU.map((service) => {
                    const fits = checkServiceAvailability(service, selectedSlot);
                    return (
                        <button
                        key={service.id}
                        type="button"
                        disabled={!fits}
                        onClick={() => setSelectedService(service)}
                        className={`flex items-center justify-between p-3 rounded-lg border transition-all text-left group ${
                            !fits 
                                ? 'bg-zinc-900/50 border-zinc-800 opacity-40 cursor-not-allowed grayscale'
                                : selectedService?.id === service.id
                                    ? 'bg-amber-600/10 border-amber-600 text-white shadow-md shadow-amber-900/20'
                                    : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200 hover:bg-zinc-750'
                        }`}
                        >
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-md ${selectedService?.id === service.id ? 'bg-amber-600 text-white' : 'bg-zinc-900 text-zinc-500'}`}>
                                <Scissors size={18} />
                            </div>
                            <div>
                                <span className={`font-bold font-display block ${selectedService?.id === service.id ? 'text-amber-500' : ''}`}>{service.name}</span>
                                {!fits && <span className="text-[10px] text-red-400 flex items-center gap-1 mt-0.5"><AlertCircle size={10} /> Needs {Math.ceil(service.durationMin / 30)} slots</span>}
                            </div>
                        </div>
                        <div className="text-right">
                            <span className="block text-lg font-bold font-display">${service.price}</span>
                            <span className="text-xs opacity-70 font-mono">{service.duration}</span>
                        </div>
                        </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                disabled={!customerName || !selectedService}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold font-display uppercase tracking-widest py-4 rounded-xl shadow-lg shadow-amber-900/20 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 mt-4"
              >
                <Check size={20} />
                Confirm Booking
              </button>
            </form>
          </div>
        </div>
      )}

      {/* AI Assistant FAB */}
      <StyleConsultant />
    </div>
  );
};

export default CustomerBooking;