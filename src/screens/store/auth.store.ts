
import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createJSONStorage, persist } from 'zustand/middleware';
import { User } from '../types/models';
import { firebaseLogin, firebaseRegister, firebaseLogout, getCurrentUser } from '../services/firebaseApi';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../services/firebase';

interface AuthState {
    user: User | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (email: string, password: string, name: string) => Promise<void>;
    logout: () => Promise<void>;
    initializeAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            isLoading: false,
            login: async (email: string, password: string) => {
                set({ isLoading: true });
                try {
                    const user = await firebaseLogin(email, password);
                    set({ user, isLoading: false });
                } catch (error) {
                    set({ isLoading: false });
                    console.error('Login failed:', error);
                    throw error;
                }
            },
            register: async (email: string, password: string, name: string) => {
                set({ isLoading: true });
                try {
                    const user = await firebaseRegister(email, password, name);
                    set({ user, isLoading: false });
                } catch (error) {
                    set({ isLoading: false });
                    console.error('Registration failed:', error);
                    throw error;
                }
            },
            logout: async () => {
                try {
                    await firebaseLogout();
                    set({ user: null });
                } catch (error) {
                    console.error('Logout failed:', error);
                    throw error;
                }
            },
            initializeAuth: () => {
                onAuthStateChanged(auth, async (firebaseUser) => {
                    if (firebaseUser) {
                        try {
                            const user = await getCurrentUser();
                            set({ user });
                        } catch (error) {
                            console.error('Error getting current user:', error);
                        }
                    } else {
                        set({ user: null });
                    }
                });
            },
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => AsyncStorage),
            partialize: (state) => ({ user: state.user }), // Only persist user data
        }
    )
);
