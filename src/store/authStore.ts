import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types';
import { DUMMY_CREDENTIALS } from '../constants/dummy-data';
import { useUserStore } from './userStore';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  updateCurrentUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      
      login: (username: string, password: string) => {
        const credential = Object.values(DUMMY_CREDENTIALS).find(
          (cred) => cred.username === username && cred.password === password
        );

        if (credential) {
          const userStore = useUserStore.getState();
          userStore.initializeUsers();
          const user = userStore.getUserById(credential.userId);
          
          if (user) {
            set({ user, isAuthenticated: true });
            return true;
          }
        }
        
        return false;
      },
      
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
      
      updateCurrentUser: (user: User) => {
        set({ user });
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
