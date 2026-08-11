import { create } from 'zustand';
import { User, UserRole } from '../types';
import { mockUsers } from '../data/dummyData';

interface AuthState {
  user: User | null;
  token: string | null;
  role: UserRole;
  isAuthenticated: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

const getInitialUser = (): User | null => {
  const saved = localStorage.getItem('suams_user');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      // fallback
    }
  }
  return mockUsers[0]; // Default student demo user
};

const initialUser = getInitialUser();

export const useAuthStore = create<AuthState>((set) => ({
  user: initialUser,
  token: localStorage.getItem('suams_token') || 'demo-token',
  role: initialUser ? initialUser.role : 'student',
  isAuthenticated: !!initialUser,

  login: (user, token) => {
    localStorage.setItem('suams_user', JSON.stringify(user));
    localStorage.setItem('suams_token', token);
    set({
      user,
      token,
      role: user.role,
      isAuthenticated: true,
    });
  },

  logout: () => {
    localStorage.removeItem('suams_user');
    localStorage.removeItem('suams_token');
    set({
      user: null,
      token: null,
      role: 'student',
      isAuthenticated: false,
    });
  },

  switchRole: (role) => {
    const matchedUser = mockUsers.find((u) => u.role === role) || {
      ...mockUsers[0],
      role,
      name: `Demo ${role.toUpperCase()}`,
    };
    localStorage.setItem('suams_user', JSON.stringify(matchedUser));
    set({
      user: matchedUser,
      role,
    });
  },
}));
