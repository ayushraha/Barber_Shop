import React, { useState, useEffect } from 'react';
import { User, Slot, SlotStatus, InspirationPost } from './types';
import { INITIAL_SLOTS, SERVICE_MENU, generateDailySlots, INITIAL_POSTS } from './constants';
import AdminDashboard from './components/AdminDashboard';
import CustomerBooking from './components/CustomerBooking';
import Auth from './components/Auth';
import Logo from './components/Logo';
import VirtualTryOn from './components/VirtualTryOn';
import GeoNotification from './components/GeoNotification';
import InspirationWall from './components/InspirationWall';
import { RefreshCw, LogOut, User as UserIcon, Camera, Layout, Image } from 'lucide-react';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isTryOnOpen, setIsTryOnOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'BOOKING' | 'INSPIRATION'>('BOOKING');
  
  const [slots, setSlots] = useState<Slot[]>(() => {
    const saved = localStorage.getItem('barber_slots');
    return saved ? JSON.parse(saved) : INITIAL_SLOTS;
  });

  const [posts, setPosts] = useState<InspirationPost[]>(() => {
    const saved = localStorage.getItem('inspiration_posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  useEffect(() => {
    localStorage.setItem('barber_slots', JSON.stringify(slots));
  }, [slots]);

  useEffect(() => {
    localStorage.setItem('inspiration_posts', JSON.stringify(posts));
  }, [posts]);

  const handleInitializeDate = (dateStr: string) => {
    const hasSlotsForDate = slots.some(s => s.date === dateStr);
    if (!hasSlotsForDate) {
      const newSlots = generateDailySlots(dateStr);
      setSlots(prev => [...prev, ...newSlots]);
    }
  };

  const handleToggleSlot = (id: string) => {
    setSlots(prev => prev.map(slot => {
      if (slot.id === id) {
        if (slot.status === SlotStatus.BOOKED) return slot;
        return {
          ...slot,
          status: slot.status === SlotStatus.LOCKED ? SlotStatus.AVAILABLE : SlotStatus.LOCKED
        };
      }
      return slot;
    }));
  };

  const handleBookSlot = (startSlotId: string, customerName: string, serviceName: string) => {
    const service = SERVICE_MENU.find(s => s.name === serviceName);
    if (!service) return;

    const slotsNeeded = Math.ceil(service.durationMin / 30);
    const bookingId = crypto.randomUUID();

    setSlots(prev => {
      const newSlots = [...prev];
      const startIndex = newSlots.findIndex(s => s.id === startSlotId);
      
      if (startIndex === -1) return prev;

      let canBook = true;
      for (let i = 0; i < slotsNeeded; i++) {
        const currentSlot = newSlots[startIndex + i];
        if (!currentSlot || currentSlot.status !== SlotStatus.AVAILABLE) {
          canBook = false;
          break;
        }
      }

      if (!canBook) {
        alert("Selected service requires consecutive available slots which are no longer available.");
        return prev;
      }

      for (let i = 0; i < slotsNeeded; i++) {
        newSlots[startIndex + i] = {
          ...newSlots[startIndex + i],
          status: SlotStatus.BOOKED,
          customerName,
          serviceType: serviceName,
          bookingId: bookingId
        };
      }

      return newSlots;
    });
  };
  
  const handleUpdateBookingDuration = (slotId: string, action: 'EXTEND' | 'REDUCE') => {
    setSlots(prev => {
        const targetSlot = prev.find(s => s.id === slotId);
        if(!targetSlot || !targetSlot.bookingId) return prev;
        
        const bookingId = targetSlot.bookingId;
        const bookingSlotsIndices = prev
            .map((s, idx) => ({ ...s, originalIndex: idx }))
            .filter(s => s.bookingId === bookingId)
            .sort((a, b) => a.originalIndex - b.originalIndex);

        if (bookingSlotsIndices.length === 0) return prev;

        const newSlots = [...prev];

        if (action === 'EXTEND') {
            const lastSlot = bookingSlotsIndices[bookingSlotsIndices.length - 1];
            const nextIndex = lastSlot.originalIndex + 1;
            const nextSlot = newSlots[nextIndex];

            if (nextSlot && nextSlot.date === lastSlot.date && nextSlot.status !== SlotStatus.BOOKED) {
                newSlots[nextIndex] = {
                    ...newSlots[nextIndex],
                    status: SlotStatus.BOOKED,
                    customerName: lastSlot.customerName,
                    serviceType: lastSlot.serviceType,
                    bookingId: bookingId
                };
            } else {
                alert("Cannot extend booking: Next slot is unavailable or end of day reached.");
            }
        } else if (action === 'REDUCE') {
            if (bookingSlotsIndices.length > 1) {
                const lastSlot = bookingSlotsIndices[bookingSlotsIndices.length - 1];
                newSlots[lastSlot.originalIndex] = {
                    ...newSlots[lastSlot.originalIndex],
                    status: SlotStatus.AVAILABLE,
                    customerName: undefined,
                    serviceType: undefined,
                    bookingId: undefined
                };
            } else {
                 alert("Cannot reduce booking: Minimum duration reached.");
            }
        }

        return newSlots;
    });
  };

  const handleResetDay = () => {
      if(window.confirm("Are you sure you want to reset all slots for the CURRENT view?")) {
          setSlots(INITIAL_SLOTS);
      }
  }

  const handleAddPost = (post: InspirationPost) => {
    setPosts(prev => [post, ...prev]);
  };

  const handleScrollToBooking = () => {
    setCurrentView('BOOKING');
    setTimeout(() => {
        document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  if (!user) {
    return <Auth onLogin={setUser} />;
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col font-sans">
      <nav className="bg-zinc-900 border-b border-zinc-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-6">
              <Logo />
              {user.role === 'CUSTOMER' && (
                <div className="hidden md:flex bg-zinc-800 p-1 rounded-lg">
                   <button 
                     onClick={() => setCurrentView('BOOKING')}
                     className={`px-4 py-2 rounded-md text-sm font-bold uppercase tracking-wider transition-all ${currentView === 'BOOKING' ? 'bg-zinc-700 text-white shadow' : 'text-zinc-400 hover:text-zinc-200'}`}
                   >
                      Book
                   </button>
                   <button 
                     onClick={() => setCurrentView('INSPIRATION')}
                     className={`px-4 py-2 rounded-md text-sm font-bold uppercase tracking-wider transition-all ${currentView === 'INSPIRATION' ? 'bg-zinc-700 text-white shadow' : 'text-zinc-400 hover:text-zinc-200'}`}
                   >
                      Wall
                   </button>
                </div>
              )}
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 bg-zinc-950 px-4 py-2 rounded-full border border-zinc-800 shadow-inner">
                <UserIcon size={14} className="text-zinc-400" />
                <span className="text-sm font-medium text-zinc-200">{user.name}</span>
                <span className="text-[10px] text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded ml-2 uppercase font-bold tracking-wider border border-amber-500/20">
                  {user.role}
                </span>
              </div>

               {user.role === 'CUSTOMER' && (
                 <>
                  {/* Mobile View Toggle */}
                  <button 
                      onClick={() => setCurrentView(currentView === 'BOOKING' ? 'INSPIRATION' : 'BOOKING')}
                      className="md:hidden p-2 text-zinc-400 hover:text-amber-500 transition-colors bg-zinc-800 rounded-lg border border-zinc-700"
                  >
                      {currentView === 'BOOKING' ? <Image size={18} /> : <Layout size={18} />}
                  </button>

                  <button 
                    onClick={() => setIsTryOnOpen(true)}
                    className="p-2 text-zinc-400 hover:text-amber-500 transition-colors bg-zinc-800 rounded-lg border border-zinc-700"
                    title="Virtual Haircut Try-On"
                  >
                    <Camera size={18} />
                  </button>
                 </>
               )}

               {user.role === 'ADMIN' && (
                   <button 
                    onClick={handleResetDay}
                    title="Reset System"
                    className="p-2 text-zinc-500 hover:text-red-400 transition-colors bg-zinc-800 rounded-lg border border-zinc-700 hover:border-red-500/50"
                   >
                       <RefreshCw size={18} />
                   </button>
               )}
               
               <button
                 onClick={() => { setUser(null); setIsTryOnOpen(false); setCurrentView('BOOKING'); }}
                 className="group p-2 text-zinc-500 hover:text-white transition-colors flex items-center gap-2 hover:bg-zinc-800 rounded-lg"
                 title="Logout"
               >
                 <LogOut size={18} className="group-hover:text-amber-500 transition-colors" />
               </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {user.role === 'CUSTOMER' && !isTryOnOpen && (
            <GeoNotification slots={slots} onBookClick={handleScrollToBooking} />
        )}

        {isTryOnOpen ? (
          <VirtualTryOn onClose={() => setIsTryOnOpen(false)} />
        ) : (
          user.role === 'ADMIN' ? (
            <AdminDashboard 
              slots={slots} 
              onToggleSlot={handleToggleSlot}
              onInitializeDate={handleInitializeDate}
              onUpdateBookingDuration={handleUpdateBookingDuration}
            />
          ) : (
            currentView === 'BOOKING' ? (
              <CustomerBooking 
                slots={slots} 
                onBookSlot={handleBookSlot}
                currentUser={user}
                onOpenTryOn={() => setIsTryOnOpen(true)}
              />
            ) : (
              <InspirationWall 
                posts={posts}
                onAddPost={handleAddPost}
                currentUser={user}
              />
            )
          )
        )}
      </main>

      {!isTryOnOpen && (
        <footer className="bg-zinc-900 border-t border-zinc-800 py-12 mt-auto">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              <Logo size="sm" />
            </div>
            <p className="text-zinc-600 text-sm">
              &copy; {new Date().getFullYear()} Trim & Trend Barbershop. <span className="text-zinc-700 mx-2">|</span> Styled for Success.
            </p>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;