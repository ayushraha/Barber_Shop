import { ServiceOption, Slot, SlotStatus, HairStyle, InspirationPost } from './types';

export const SERVICE_MENU: ServiceOption[] = [
  { id: '1', name: 'Classic Haircut', duration: '30 min', durationMin: 30, price: 30 },
  { id: '2', name: 'Beard Trim & Shape', duration: '20 min', durationMin: 20, price: 20 }, // Fits in 30
  { id: '3', name: 'Full Service (Cut + Shave)', duration: '60 min', durationMin: 60, price: 45 }, // Takes 2 slots
  { id: '4', name: 'Buzz Cut', duration: '15 min', durationMin: 15, price: 20 }, // Fits in 30
];

export const DAILY_TIMES = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '01:00 PM', '01:30 PM',
  '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
  '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM'
];

export const TEAM_MEMBERS = [
  "Master Barber James",
  "Stylist Sarah",
  "Barber Mike",
  "Senior Barber Nico"
];

// Mock Coordinates for the Barber Shop (Example: New York City Hall)
// You can use Chrome DevTools -> Sensors to fake your location to these coords to test.
export const SHOP_COORDINATES = {
  latitude: 40.7128, 
  longitude: -74.0060
};

// Helper to generate slots for a specific date
export const generateDailySlots = (dateStr?: string): Slot[] => {
  const targetDate = dateStr || new Date().toISOString().split('T')[0];

  return DAILY_TIMES.map((time, index) => ({
    id: `slot-${targetDate}-${index}`,
    time,
    date: targetDate,
    status: SlotStatus.LOCKED, // Default to locked until admin opens them
  }));
};

export const INITIAL_SLOTS = generateDailySlots();

export const HAIR_STYLES: HairStyle[] = [
  {
    id: 'pompadour',
    name: 'Pompadour',
    viewBox: "0 0 200 200",
    path: "M40,90 C40,50 70,10 100,10 C130,10 160,50 160,90 C160,110 155,100 155,100 L155,70 C155,70 140,30 100,30 C60,30 45,70 45,70 L45,100 C45,100 40,110 40,90 Z" 
  },
  {
    id: 'fade',
    name: 'Modern Fade',
    viewBox: "0 0 200 200",
    path: "M50,80 C50,40 70,20 100,20 C130,20 150,40 150,80 L150,110 C150,110 140,120 140,90 C140,90 140,50 100,50 C60,50 60,90 60,90 C60,120 50,110 50,110 Z"
  },
  {
    id: 'undercut',
    name: 'Undercut',
    viewBox: "0 0 200 200",
    path: "M45,95 C40,60 60,15 100,15 C140,15 160,60 155,95 L155,80 C155,80 150,40 100,40 C50,40 45,80 45,80 Z"
  },
  {
    id: 'fringe',
    name: 'Textured Fringe',
    viewBox: "0 0 200 200",
    path: "M45,90 C45,50 70,20 100,20 C130,20 155,50 155,90 C155,100 150,110 140,90 C130,70 120,80 100,85 C80,80 70,70 60,90 C50,110 45,100 45,90 Z"
  },
  {
    id: 'buzz',
    name: 'Buzz Cut',
    viewBox: "0 0 200 200",
    path: "M55,90 C55,60 70,40 100,40 C130,40 145,60 145,90 L145,100 C145,100 140,90 140,80 C140,60 120,50 100,50 C80,50 60,60 60,80 C60,90 55,100 55,100 Z"
  }
];

export const INITIAL_POSTS: InspirationPost[] = [
  {
    id: '1',
    imageUrl: 'https://images.unsplash.com/photo-1593702295094-aea22597af65?q=80&w=2070&auto=format&fit=crop',
    customerName: 'Alex M.',
    barberName: 'Master Barber James',
    rating: 5,
    description: "Best fade I've ever had. James is a wizard with the clippers!",
    likes: 24,
    date: '2024-03-10'
  },
  {
    id: '2',
    imageUrl: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2070&auto=format&fit=crop',
    customerName: 'David K.',
    barberName: 'Stylist Sarah',
    rating: 5,
    description: "Sharp lines and great atmosphere.",
    likes: 18,
    date: '2024-03-12'
  },
  {
    id: '3',
    imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b7f300?q=80&w=2070&auto=format&fit=crop',
    customerName: 'Marcus R.',
    barberName: 'Barber Mike',
    rating: 4,
    description: "Solid beard trim, feeling fresh.",
    likes: 12,
    date: '2024-03-14'
  }
];