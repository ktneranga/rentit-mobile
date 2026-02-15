import { create } from 'zustand';
import { User } from '@/types/user';
import { storeUser, getStoredUser, clearAll } from '@/utils/storage';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  phoneNumber: string;

  setPhoneNumber: (phone: string) => void;
  login: (user: User) => Promise<void>;
  logout: () => Promise<void>;
  setRole: (role: 'renter' | 'owner') => void;
  updateUser: (updates: Partial<User>) => void;
  loadStoredUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  phoneNumber: '',

  setPhoneNumber: (phone) => set({ phoneNumber: phone }),

  login: async (user) => {
    await storeUser(JSON.stringify(user));
    set({ user, isAuthenticated: true, isLoading: false });
  },

  logout: async () => {
    await clearAll();
    set({ user: null, isAuthenticated: false, phoneNumber: '' });
  },

  setRole: (role) => {
    const user = get().user;
    if (user) {
      const updated = { ...user, role };
      storeUser(JSON.stringify(updated));
      set({ user: updated });
    }
  },

  updateUser: (updates) => {
    const user = get().user;
    if (user) {
      const updated = { ...user, ...updates };
      storeUser(JSON.stringify(updated));
      set({ user: updated });
    }
  },

  loadStoredUser: async () => {
    try {
      const stored = await getStoredUser();
      if (stored) {
        const user = JSON.parse(stored) as User;
        set({ user, isAuthenticated: true, isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch {
      set({ isLoading: false });
    }
  },
}));
