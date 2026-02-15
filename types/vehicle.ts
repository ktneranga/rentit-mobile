import { VehicleType } from '@/constants/vehicleTypes';

export interface Vehicle {
  id: string;
  ownerId: string;
  ownerName: string;
  ownerPhone: string;
  ownerAvatar?: string;
  title: string;
  description: string;
  type: VehicleType;
  brand: string;
  model: string;
  year: number;
  color: string;
  images: string[];
  pricePerDay: number;
  pricePerHour?: number;
  driverAvailable: boolean;
  driverPricePerDay?: number;
  location: {
    latitude: number;
    longitude: number;
  };
  area: string;
  isAvailable: boolean;
  rating: number;
  totalBookings: number;
}
