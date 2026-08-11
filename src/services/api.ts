import { User, Session, AttendanceRecord, UserRole } from '../types';

export const api = {
  async login(email: string, password?: string, role?: UserRole) {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, role })
    });
    return res.json();
  },

  async register(data: {
    name: string;
    email: string;
    role: UserRole;
    departmentId?: string;
    rollNumber?: string;
    yearOfStudy?: string;
  }) {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async getActiveSession(): Promise<{
    success: boolean;
    session: Session;
    qrToken: any;
    qrDataUrl: string;
    refreshIntervalSeconds: number;
  }> {
    const res = await fetch('/api/sessions/active');
    return res.json();
  },

  async generateFreshQR(sessionId?: string, courseId?: string) {
    const res = await fetch('/api/qr/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, courseId })
    });
    return res.json();
  },

  async markAttendance(data: {
    qrToken: any;
    studentId: string;
    isOffline?: boolean;
  }): Promise<{
    success: boolean;
    message: string;
    record?: AttendanceRecord;
    updatedPresentCount?: number;
  }> {
    const res = await fetch('/api/attendance/mark', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async manualAttendance(studentName: string, rollNumber: string) {
    const res = await fetch('/api/attendance/manual', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentName, rollNumber })
    });
    return res.json();
  },

  async changePassword(userId: string, currentPassword?: string, newPassword?: string) {
    const res = await fetch('/api/auth/change-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, currentPassword, newPassword })
    });
    return res.json();
  },

  async createUser(userData: Partial<User> & { creatorId?: string; creatorName?: string }) {
    const res = await fetch('/api/users/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return res.json();
  },

  async importStudentsCSV(students: any[], creatorId?: string, creatorName?: string) {
    const res = await fetch('/api/users/import-csv', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ students, creatorId, creatorName })
    });
    return res.json();
  },

  async resetUserPassword(targetUserId: string, newTempPassword?: string, adminId?: string, adminName?: string) {
    const res = await fetch('/api/users/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ targetUserId, newTempPassword, adminId, adminName })
    });
    return res.json();
  },

  async updateUserStatus(targetUserId: string, status: 'active' | 'inactive' | 'suspended', adminId?: string, adminName?: string) {
    const res = await fetch('/api/users/update-status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ targetUserId, status, adminId, adminName })
    });
    return res.json();
  },

  async updateUserProfile(userId: string, profileData: Partial<User>) {
    const res = await fetch(`/api/users/${userId}/profile`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profileData)
    });
    return res.json();
  },

  async getUsers(role?: UserRole) {
    const url = role ? `/api/users?role=${role}` : '/api/users';
    const res = await fetch(url);
    return res.json();
  },

  async getAdminOverview() {
    const res = await fetch('/api/admin/overview');
    return res.json();
  },

  async getStudentCourses(studentId: string) {
    const res = await fetch(`/api/student/${studentId}/courses`);
    return res.json();
  },

  async getTodaysTimetable(teacherId?: string) {
    const url = teacherId ? `/api/timetable/today?teacherId=${teacherId}` : '/api/timetable/today';
    const res = await fetch(url);
    return res.json();
  },

  async startAttendanceSession(timetableId: string, teacherId?: string, teacherName?: string) {
    const res = await fetch('/api/sessions/start', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ timetableId, teacherId, teacherName })
    });
    return res.json();
  },

  async closeAttendanceSession(sessionId?: string, teacherId?: string, teacherName?: string) {
    const res = await fetch('/api/sessions/close', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, teacherId, teacherName })
    });
    return res.json();
  },

  async getSessionRecords(sessionId: string) {
    const res = await fetch(`/api/sessions/${sessionId}/records`);
    return res.json();
  },

  async getNotifications(userId: string) {
    const res = await fetch(`/api/notifications/${userId}`);
    return res.json();
  },

  async getSrsDocs() {
    const res = await fetch('/api/docs/srs');
    return res.json();
  }
};
