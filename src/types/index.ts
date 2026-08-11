export type UserRole = 'student' | 'teacher' | 'dept_admin' | 'super_admin';
export type UserStatus = 'active' | 'inactive' | 'suspended';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  departmentId?: string;
  departmentName?: string;
  rollNumber?: string;
  yearOfStudy?: string;
  avatarUrl?: string;
  isActive: boolean;
  status: UserStatus;
  mustChangePassword?: boolean;
  createdBy?: string;
  updatedBy?: string;
  createdAt: string;
  updatedAt?: string;
  lastLoginAt?: string;
  lastLoginTime?: string;
  passwordChangedAt?: string | null;
  programId?: string;
  programName?: string;
  semesterId?: string;
  semesterName?: string;
  section?: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  adminId: string;
  adminName: string;
  universityId: string;
  totalStudents: number;
  totalTeachers: number;
  attendanceRate: number;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  departmentId: string;
  departmentName: string;
  teacherId: string;
  teacherName: string;
  enrolledStudentsCount: number;
  studentIds: string[];
  attendanceRate: number;
  status: 'Good' | 'Low' | 'Critical';
}

export interface Session {
  id: string;
  courseId: string;
  courseName: string;
  courseCode: string;
  section: string;
  teacherId: string;
  teacherName: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'active' | 'completed' | 'paused';
  currentQRToken?: string;
  qrExpiresAt?: number;
  presentCount: number;
  totalEnrolled: number;
}

export interface DynamicQRToken {
  sessionId: string;
  courseId: string;
  issuedAt: number;
  expiresAt: number;
  nonce: string;
  signature: string;
  qrDataUrl?: string;
}

export interface AttendanceRecord {
  id: string;
  sessionId: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  courseId: string;
  courseName: string;
  markedAt: string;
  method: 'qr_scan' | 'manual_override' | 'offline_sync';
  syncStatus: 'synced' | 'pending';
  ipAddress?: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  type: 'alert' | 'info' | 'success' | 'warning';
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  courseId?: string;
}

export interface AuditLog {
  id: string;
  actorId: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  targetId: string;
  targetType: string;
  timestamp: string;
  ipAddress: string;
  details?: string;
}

export interface DepartmentAttendanceStat {
  department: string;
  code: string;
  rate: number;
  color: string;
}

export interface LowAttendanceAlert {
  id: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  courseName: string;
  courseCode: string;
  attendanceRate: number;
  threshold: number;
  status: 'pending' | 'resolved' | 'sent';
}
