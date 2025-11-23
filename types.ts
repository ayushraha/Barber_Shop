export type Role = 'ADMIN' | 'CUSTOMER';

export enum SlotStatus {
  LOCKED = 'LOCKED',       // Admin has not opened this yet
  AVAILABLE = 'AVAILABLE', // Admin gave green signal
  BOOKED = 'BOOKED'        // Customer booked it
}

export interface User {
  name: string;
  email: string;
  role: Role;
}

export interface Slot {
  id: string;
  time: string; // e.g., "09:00 AM"
  date: string; // ISO date string YYYY-MM-DD
  status: SlotStatus;
  customerName?: string;
  serviceType?: string;
  notes?: string;
  bookingId?: string; // Unique ID to group multiple slots for a single appointment
}

export interface ServiceOption {
  id: string;
  name: string;
  duration: string; // Display string e.g. "30 min"
  durationMin: number; // Logic number e.g. 30
  price: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface HairStyle {
  id: string;
  name: string;
  path: string; // SVG Path data
  viewBox: string;
}

export interface InspirationPost {
  id: string;
  imageUrl: string;
  customerName: string;
  barberName: string; // Tagged barber
  rating: number; // 1-5
  description: string;
  likes: number;
  date: string;
}