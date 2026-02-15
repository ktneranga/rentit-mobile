import { create } from 'zustand';
import { Vehicle } from '@/types/vehicle';
import { MOCK_VEHICLES } from '@/constants/mockData';

interface VehicleState {
  vehicles: Vehicle[];
  ownerVehicles: Vehicle[];

  addVehicle: (vehicle: Vehicle) => void;
  updateVehicle: (id: string, updates: Partial<Vehicle>) => void;
  toggleAvailability: (id: string) => void;
  getVehicleById: (id: string) => Vehicle | undefined;
  getOwnerVehicles: (ownerId: string) => Vehicle[];
}

export const useVehicleStore = create<VehicleState>((set, get) => ({
  vehicles: MOCK_VEHICLES,
  ownerVehicles: [],

  addVehicle: (vehicle) =>
    set((state) => ({ vehicles: [vehicle, ...state.vehicles] })),

  updateVehicle: (id, updates) =>
    set((state) => ({
      vehicles: state.vehicles.map((v) =>
        v.id === id ? { ...v, ...updates } : v
      ),
    })),

  toggleAvailability: (id) =>
    set((state) => ({
      vehicles: state.vehicles.map((v) =>
        v.id === id ? { ...v, isAvailable: !v.isAvailable } : v
      ),
    })),

  getVehicleById: (id) => get().vehicles.find((v) => v.id === id),

  getOwnerVehicles: (ownerId) =>
    get().vehicles.filter((v) => v.ownerId === ownerId),
}));
