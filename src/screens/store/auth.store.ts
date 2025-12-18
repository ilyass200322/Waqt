
import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createJSONStorage, persist } from 'zustand/middleware';
import { User } from '../types/models';
import { fakeLogin } from '../services/fakeApi';

interface AuthState {
    user: User | null;
    isLoading: boolean;
    login: (email: string) => Promise<void>;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isLoading: false,
            login: async (email: string) => {
                set({ isLoading: true });
                try {
                    const user = await fakeLogin(email);
                    set({ user, isLoading: false });
                } catch (error) {
                    set({ isLoading: false });
                    console.error(error);
                }
            },
            logout: () => set({ user: null }),
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
