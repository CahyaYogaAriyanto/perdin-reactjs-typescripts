import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserRole } from '../types';
import { DUMMY_USERS } from '../constants/dummy-data';

interface UserState {
  users: User[];
  updateUserRole: (userId: string, newRole: UserRole) => void;
  getUserById: (userId: string) => User | undefined;
  initializeUsers: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      users: [],
      
      initializeUsers: () => {
        const currentUsers = get().users;
        if (currentUsers.length === 0) {
          set({ users: DUMMY_USERS });
        }
      },
      
      updateUserRole: (userId: string, newRole: UserRole) => {
        set((state) => ({
          users: state.users.map((user) =>
            user.id === userId ? { ...user, role: newRole } : user
          ),
        }));
      },
      
      getUserById: (userId: string) => {
        return get().users.find((user) => user.id === userId);
      },
    }),
    {
      name: 'user-storage',
    }
  )
);
