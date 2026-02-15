import { create } from 'zustand';

interface LocationState {
  latitude: number;
  longitude: number;
  hasPermission: boolean;
  isLoaded: boolean;

  setLocation: (lat: number, lng: number) => void;
  setPermission: (granted: boolean) => void;
}

// Default to Colombo, Sri Lanka
const DEFAULT_LAT = 6.9271;
const DEFAULT_LNG = 79.8612;

export const useLocationStore = create<LocationState>((set) => ({
  latitude: DEFAULT_LAT,
  longitude: DEFAULT_LNG,
  hasPermission: false,
  isLoaded: false,

  setLocation: (latitude, longitude) =>
    set({ latitude, longitude, isLoaded: true }),

  setPermission: (granted) => set({ hasPermission: granted }),
}));
