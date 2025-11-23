import React, { useState, useEffect } from 'react';
import { SHOP_COORDINATES } from '../constants';
import { Slot, SlotStatus } from '../types';
import { MapPin, X, ArrowRight, Clock } from 'lucide-react';

interface GeoNotificationProps {
  slots: Slot[];
  onBookClick: () => void;
}

const GeoNotification: React.FC<GeoNotificationProps> = ({ slots, onBookClick }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [distance, setDistance] = useState<number | null>(null);
  const [hasDismissed, setHasDismissed] = useState(false);

  // Threshold in meters (150m as requested)
  const NOTIFICATION_THRESHOLD_METERS = 150; 

  // Haversine formula to calculate distance between two lat/lng points
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371e3; // Earth radius in meters
    const φ1 = (lat1 * Math.PI) / 180;
    const φ2 = (lat2 * Math.PI) / 180;
    const Δφ = ((lat2 - lat1) * Math.PI) / 180;
    const Δλ = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c; // Distance in meters
  };

  useEffect(() => {
    if (!navigator.geolocation) return;

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const userLat = position.coords.latitude;
        const userLng = position.coords.longitude;

        const dist = calculateDistance(
          userLat,
          userLng,
          SHOP_COORDINATES.latitude,
          SHOP_COORDINATES.longitude
        );

        setDistance(Math.round(dist));

        // Check availability
        const todayStr = new Date().toISOString().split('T')[0];
        const hasAvailableSlots = slots.some(
          (s) => s.date === todayStr && s.status === SlotStatus.AVAILABLE
        );

        // Logic: Within 150m AND has available slots AND hasn't dismissed manually
        if (dist <= NOTIFICATION_THRESHOLD_METERS && hasAvailableSlots && !hasDismissed) {
          setIsVisible(true);
        } else {
            // If they walk away, hide it automatically
             if(dist > NOTIFICATION_THRESHOLD_METERS) {
                 setIsVisible(false);
             }
        }
      },
      (error) => {
        console.log('Error getting location', error);
      },
      { enableHighAccuracy: true, maximumAge: 10000, timeout: 5000 }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, [slots, hasDismissed]);

  const handleDismiss = () => {
    setIsVisible(false);
    setHasDismissed(true);
  };

  if (!isVisible || distance === null) return null;

  return (
    <div className="fixed bottom-24 left-4 z-50 w-80 animate-in slide-in-from-bottom-5 duration-500">
      <div className="bg-zinc-900/95 backdrop-blur-md border border-amber-500/50 rounded-xl shadow-2xl overflow-hidden">
        {/* Header with Pulse */}
        <div className="bg-gradient-to-r from-amber-600 to-amber-700 p-3 flex justify-between items-center">
            <div className="flex items-center gap-2 text-white">
                <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
                </span>
                <span className="font-display font-bold uppercase tracking-wider text-sm">Walk-in Special</span>
            </div>
            <button onClick={handleDismiss} className="text-white/80 hover:text-white">
                <X size={16} />
            </button>
        </div>

        <div className="p-4">
            <div className="flex items-start gap-3 mb-3">
                <div className="bg-zinc-800 p-2 rounded-lg text-amber-500">
                    <MapPin size={24} />
                </div>
                <div>
                    <h4 className="text-white font-bold text-lg leading-none mb-1">You're Close!</h4>
                    <p className="text-zinc-400 text-sm">
                        Only <span className="text-amber-500 font-bold">{distance}m</span> away from us.
                    </p>
                </div>
            </div>

            <p className="text-zinc-300 text-sm mb-4 leading-relaxed">
                We have chairs available <strong className="text-white">right now</strong>. No waiting line.
            </p>

            <button 
                onClick={() => {
                    handleDismiss();
                    onBookClick();
                }}
                className="w-full bg-white text-zinc-950 hover:bg-zinc-200 font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors text-sm uppercase tracking-wide"
            >
                <Clock size={16} />
                Book Instant Slot
                <ArrowRight size={16} />
            </button>
        </div>
      </div>
    </div>
  );
};

export default GeoNotification;