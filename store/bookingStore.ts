import { create } from 'zustand';
import { Booking, BookingStatus } from '@/types/booking';
import { MOCK_BOOKINGS } from '@/constants/mockData';

interface BookingState {
  bookings: Booking[];

  addBooking: (booking: Booking) => void;
  updateBookingStatus: (id: string, status: BookingStatus) => void;
  getRenterBookings: (renterId: string) => Booking[];
  getOwnerBookings: (ownerId: string) => Booking[];
  getBookingById: (id: string) => Booking | undefined;
}

export const useBookingStore = create<BookingState>((set, get) => ({
  bookings: MOCK_BOOKINGS,

  addBooking: (booking) =>
    set((state) => ({ bookings: [booking, ...state.bookings] })),

  updateBookingStatus: (id, status) =>
    set((state) => ({
      bookings: state.bookings.map((b) =>
        b.id === id ? { ...b, status } : b
      ),
    })),

  getRenterBookings: (renterId) =>
    get().bookings.filter((b) => b.renterId === renterId),

  getOwnerBookings: (ownerId) =>
    get().bookings.filter((b) => b.ownerId === ownerId),

  getBookingById: (id) => get().bookings.find((b) => b.id === id),
}));
