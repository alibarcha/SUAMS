import { User } from '../types';
import { mockUsers } from '../data/dummyData';
import { LoginFormData, RegisterFormData } from '../utils/validators';

export const authService = {
  async login(credentials: LoginFormData): Promise<{ user: User; token: string }> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 400));
    const foundUser = mockUsers.find(
      (u) => u.email.toLowerCase() === credentials.email.toLowerCase()
    );

    if (!foundUser) {
      throw new Error('Invalid email or password. Try a demo account.');
    }

    const token = `mock-jwt-token-${foundUser.id}-${Date.now()}`;
    return { user: foundUser, token };
  },

  async register(data: RegisterFormData): Promise<{ user: User; token: string }> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: data.name,
      email: data.email,
      role: data.role,
      departmentId: data.departmentId || 'dept-cs',
      departmentName: 'Computer Science',
      rollNumber: data.rollNumber || 'CS-2024-999',
      status: 'active',
      isActive: true,
      createdAt: new Date().toISOString(),
    };

    const token = `mock-jwt-token-${newUser.id}-${Date.now()}`;
    return { user: newUser, token };
  },

  async getCurrentUser(): Promise<User | null> {
    const savedUser = localStorage.getItem('suams_user');
    if (savedUser) {
      return JSON.parse(savedUser);
    }
    return null;
  },
};
