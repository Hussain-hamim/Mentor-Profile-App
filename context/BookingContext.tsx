import React, { createContext, useContext, useState, ReactNode } from 'react';

interface BookingData {
  sessionId: string;
  sessionTitle: string;
  formData: Record<string, any>;
  submittedAt: string;
}

interface BookingContextType {
  currentBooking: BookingData | null;
  setCurrentBooking: (booking: BookingData | null) => void;
  completedBookings: BookingData[];
  addCompletedBooking: (booking: BookingData) => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [currentBooking, setCurrentBooking] = useState<BookingData | null>(null);
  const [completedBookings, setCompletedBookings] = useState<BookingData[]>([]);

  const addCompletedBooking = (booking: BookingData) => {
    setCompletedBookings(prev => [...prev, booking]);
    setCurrentBooking(null);
  };

  return (
    <BookingContext.Provider value={{
      currentBooking,
      setCurrentBooking,
      completedBookings,
      addCompletedBooking,
    }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}