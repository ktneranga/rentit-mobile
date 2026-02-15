import { Vehicle } from './vehicle';

export type BookingStatus = 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';

export interface Booking {
  id: string;
  vehicleId: string;
  vehicle: Vehicle;
  renterId: string;
  renterName: string;
  renterPhone: string;
  ownerId: string;
  startDate: string;
  endDate: string;
  withDriver: boolean;
  totalPrice: number;
  status: BookingStatus;
  renterNote?: string;
  ownerNote?: string;
  createdAt: string;
}
