import { create } from 'zustand';
import { VehicleType } from '@/constants/vehicleTypes';

interface FilterState {
  selectedType: VehicleType | null;
  selectedBrand: string | null;
  selectedArea: string | null;
  driverAvailable: boolean | null;
  minPrice: number | null;
  maxPrice: number | null;
  sortBy: 'distance' | 'price_low' | 'price_high' | 'rating';
  searchQuery: string;

  setType: (type: VehicleType | null) => void;
  setBrand: (brand: string | null) => void;
  setArea: (area: string | null) => void;
  setDriverFilter: (available: boolean | null) => void;
  setPriceRange: (min: number | null, max: number | null) => void;
  setSortBy: (sort: FilterState['sortBy']) => void;
  setSearchQuery: (query: string) => void;
  clearFilters: () => void;
  hasActiveFilters: () => boolean;
}

export const useFilterStore = create<FilterState>((set, get) => ({
  selectedType: null,
  selectedBrand: null,
  selectedArea: null,
  driverAvailable: null,
  minPrice: null,
  maxPrice: null,
  sortBy: 'distance',
  searchQuery: '',

  setType: (type) => set({ selectedType: type }),
  setBrand: (brand) => set({ selectedBrand: brand }),
  setArea: (area) => set({ selectedArea: area }),
  setDriverFilter: (available) => set({ driverAvailable: available }),
  setPriceRange: (min, max) => set({ minPrice: min, maxPrice: max }),
  setSortBy: (sort) => set({ sortBy: sort }),
  setSearchQuery: (query) => set({ searchQuery: query }),

  clearFilters: () =>
    set({
      selectedType: null,
      selectedBrand: null,
      selectedArea: null,
      driverAvailable: null,
      minPrice: null,
      maxPrice: null,
      sortBy: 'distance',
      searchQuery: '',
    }),

  hasActiveFilters: () => {
    const s = get();
    return !!(
      s.selectedType ||
      s.selectedBrand ||
      s.selectedArea ||
      s.driverAvailable !== null ||
      s.minPrice !== null ||
      s.maxPrice !== null
    );
  },
}));
