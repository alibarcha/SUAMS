import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { INITIAL_USERS } from '../data/dummyData';
import { api } from '../services/api';
import { ForceChangePasswordModal } from '../components/auth/ForceChangePasswordModal';

interface LoginResult {
  success: boolean;
  message?: string;
  mustChangePassword?: boolean;
  user?: User;
}

interface AuthContextType {
  user: User | null;
  role: UserRole;
  login: (email: string, password?: string, role?: UserRole) => Promise<LoginResult>;
  loginAsDemo: (demoRole: UserRole) => void;
  logout: () => void;
  register: (data: any) => Promise<boolean>;
  switchRole: (newRole: UserRole) => void;
  changePassword: (userId: string, currentPass: string, newPass: string) => Promise<{ success: boolean; message?: string }>;
  updateCurrentUserProfile: (profile: Partial<User>) => Promise<boolean>;
  offlineQueue: any[];
  addOfflineScan: (scanData: any) => void;
  syncOfflineScans: () => Promise<number>;
  isOffline: boolean;
  setIsOffline: React.Dispatch<React.SetStateAction<boolean>>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(INITIAL_USERS[0]); // Default initial user
  const [role, setRole] = useState<UserRole>('student');
  const [offlineQueue, setOfflineQueue] = useState<any[]>([]);
  const [isOffline, setIsOffline] = useState<boolean>(false);

  useEffect(() => {
    if (user) {
      setRole(user.role);
    }
  }, [user]);

  const login = async (email: string, password?: string, reqRole?: UserRole): Promise<LoginResult> => {
    try {
      const res = await api.login(email, password, reqRole);
      if (res.success && res.user) {
        // Account Status Check
        if (res.user.status && res.user.status !== 'active') {
          return {
            success: false,
            message: `Account is currently ${res.user.status.toUpperCase()}. Access denied. Please contact your Department Administrator.`
          };
        }

        setUser(res.user);
        setRole(res.user.role);
        return {
          success: true,
          mustChangePassword: !!res.mustChangePassword,
          user: res.user
        };
      }
      return {
        success: false,
        message: res.message || 'Invalid login credentials for selected role.'
      };
    } catch (err: any) {
      console.error('Login error', err);
    }

    // Fallback to initial users list if offline
    const found = INITIAL_USERS.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() ||
        (u.rollNumber && u.rollNumber.toLowerCase() === email.toLowerCase())
    );

    if (found) {
      if (found.status && found.status !== 'active') {
        return {
          success: false,
          message: `Account is currently ${found.status.toUpperCase()}. Contact your administrator.`
        };
      }
      setUser(found);
      setRole(found.role);
      return { success: true, mustChangePassword: !!found.mustChangePassword, user: found };
    }

    return { success: false, message: 'User not found in system database.' };
  };

  const changePassword = async (userId: string, currentPass: string, newPass: string) => {
    try {
      const res = await api.changePassword(userId, currentPass, newPass);
      if (res.success && res.user) {
        setUser({
          ...res.user,
          mustChangePassword: false,
          passwordChangedAt: new Date().toISOString()
        });
        return { success: true };
      }
      return { success: false, message: res.message || 'Failed to update password.' };
    } catch (e: any) {
      return { success: false, message: e.message || 'Server error updating password.' };
    }
  };

  const updateCurrentUserProfile = async (profileData: Partial<User>): Promise<boolean> => {
    if (!user) return false;
    try {
      const res = await api.updateUserProfile(user.id, profileData);
      if (res.success && res.user) {
        setUser(res.user);
        return true;
      }
    } catch (err) {
      console.error('Profile update error', err);
    }
    // Local fallback update
    setUser({ ...user, ...profileData, updatedAt: new Date().toISOString() });
    return true;
  };

  const loginAsDemo = (demoRole: UserRole) => {
    const found = INITIAL_USERS.find((u) => u.role === demoRole);
    if (found) {
      setUser(found);
      setRole(found.role);
    }
  };

  const logout = () => {
    setUser(null);
  };

  const register = async (data: any): Promise<boolean> => {
    try {
      const res = await api.register(data);
      if (res.success && res.user) {
        setUser(res.user);
        setRole(res.user.role);
        return true;
      }
    } catch (err) {
      console.error('Register error', err);
    }
    return false;
  };

  const switchRole = (newRole: UserRole) => {
    loginAsDemo(newRole);
  };

  const addOfflineScan = (scanData: any) => {
    setOfflineQueue((prev) => [...prev, { ...scanData, queuedAt: new Date().toISOString() }]);
  };

  const syncOfflineScans = async (): Promise<number> => {
    if (offlineQueue.length === 0) return 0;
    let count = 0;
    for (const item of offlineQueue) {
      try {
        await api.markAttendance({
          qrToken: item.qrToken,
          studentId: item.studentId,
          isOffline: true
        });
        count++;
      } catch (e) {
        console.error('Error syncing item', e);
      }
    }
    setOfflineQueue([]);
    return count;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        login,
        loginAsDemo,
        logout,
        register,
        switchRole,
        changePassword,
        updateCurrentUserProfile,
        offlineQueue,
        addOfflineScan,
        syncOfflineScans,
        isOffline,
        setIsOffline
      }}
    >
      {children}

      {/* Mandatory First Login Password Change Modal */}
      {user && user.mustChangePassword && (
        <ForceChangePasswordModal
          userId={user.id}
          userName={user.name}
          userEmail={user.email}
          onSuccess={() => {
            setUser({
              ...user,
              mustChangePassword: false,
              passwordChangedAt: new Date().toISOString()
            });
          }}
        />
      )}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
