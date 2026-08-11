import { useAuthStore } from '../store/useAuthStore';

export function useAuth() {
  const { user, token, role, isAuthenticated, login, logout, switchRole } = useAuthStore();

  return {
    user,
    token,
    role,
    isAuthenticated,
    login,
    logout,
    switchRole,
  };
}
