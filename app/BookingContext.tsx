import React, { createContext, useContext, useState } from 'react';
import { MENU_ITEMS, MenuItem } from './data';

export interface OrderItem {
  item: MenuItem;
  quantity: number;
}

export type BookingStatus = 'confirmed' | 'cancelled';

export interface Booking {
  id: string;
  customerName: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  status: BookingStatus;
  items: OrderItem[];
  totalUzs: number;
  maxPrepMinutes: number;
}

interface BookingDraft {
  customerName: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
}

interface BookingContextValue {
  draft: BookingDraft;
  setDraft: React.Dispatch<React.SetStateAction<BookingDraft>>;
  cart: OrderItem[];
  addToCart: (item: MenuItem) => void;
  updateQty: (id: string, delta: number) => void;
  clearCart: () => void;
  totalUzs: number;
  maxPrepMinutes: number;
  bookings: Booking[];
  confirmBooking: () => Booking;
  cancelBooking: (id: string) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [draft, setDraft] = useState<BookingDraft>({
    customerName: '',
    phone: '',
    date: 'Friday',
    time: '19:00',
    guests: 4,
  });

  const [cart, setCart] = useState<OrderItem[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) => (i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.item.id === id ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const totalUzs = cart.reduce((sum, i) => sum + i.item.priceUzs * i.quantity, 0);
  const maxPrepMinutes = cart.reduce((max, i) => Math.max(max, i.item.prepMinutes), 0);

  const confirmBooking = (): Booking => {
    const newBooking: Booking = {
      id: `#SRK-${104 + bookings.length}`,
      customerName: draft.customerName.trim() || 'Guest',
      phone: draft.phone.trim() || '+998 90 000 00 00',
      date: draft.date,
      time: draft.time,
      guests: draft.guests,
      status: 'confirmed',
      items: cart,
      totalUzs,
      maxPrepMinutes,
    };
    setBookings((prev) => [newBooking, ...prev]);
    setCart([]);
    return newBooking;
  };

  const cancelBooking = (id: string) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b)));
  };

  return (
    <BookingContext.Provider
      value={{
        draft,
        setDraft,
        cart,
        addToCart,
        updateQty,
        clearCart,
        totalUzs,
        maxPrepMinutes,
        bookings,
        confirmBooking,
        cancelBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used inside BookingProvider');
  return ctx;
}
