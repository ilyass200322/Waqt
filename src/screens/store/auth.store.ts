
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
    clearPersistedUser: () => void;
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
                if (!auth) {
                    console.log('Firebase not configured, using mock authentication');
                    // For development, check if there's a persisted user
                    const persistedUser = get().user;
                    if (persistedUser) {
                        console.log('Found persisted user, staying logged in');
                    } else {
                        console.log('No persisted user, will show login screen');
                    }
                    return;
                }

                console.log('Firebase configured, setting up auth state listener');
                onAuthStateChanged(auth, async (firebaseUser) => {
                    if (firebaseUser) {
                        try {
                            const user = await getCurrentUser();
                            set({ user });
                            console.log('Firebase user authenticated:', user.name);
                        } catch (error) {
                            console.error('Error getting current user:', error);
                        }
                    } else {
                        set({ user: null });
                        console.log('Firebase user logged out');
                    }
                });
            },
            clearPersistedUser: () => {
                set({ user: null });
            },
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => AsyncStorage),
            partialize: (state) => ({ user: state.user }), // Only persist user data
        }
    )
);
