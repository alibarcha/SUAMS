import {
  User,
  Department,
  Course,
  Session,
  AttendanceRecord,
  AppNotification,
  AuditLog,
  DepartmentAttendanceStat,
  LowAttendanceAlert
} from '../types';

export const INITIAL_USERS: User[] = [
  {
    id: 'u-super-1',
    name: 'Super Admin (System Administrator)',
    email: 'admin@kiu.edu.pk',
    role: 'super_admin',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    isActive: true,
    status: 'active',
    mustChangePassword: false,
    createdBy: 'System First Installation Seed',
    updatedBy: 'System First Installation Seed',
    createdAt: '2026-01-01T08:00:00Z',
    updatedAt: '2026-01-01T08:00:00Z',
    lastLoginAt: '2026-07-27',
    lastLoginTime: '07:30 AM',
    passwordChangedAt: null
  },
  {
    id: 'u-admin-1',
    name: 'Prof. Muhammad Ali (CS Dept Admin)',
    email: 'deptadmin.cs@kiu.edu.pk',
    role: 'dept_admin',
    departmentId: 'dept-1',
    departmentName: 'Computer Science',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    isActive: true,
    status: 'active',
    mustChangePassword: false,
    createdBy: 'Super Admin',
    updatedBy: 'Super Admin',
    createdAt: '2025-06-10T08:00:00Z',
    updatedAt: '2025-06-10T08:00:00Z',
    lastLoginAt: '2026-07-27',
    lastLoginTime: '10:00 AM',
    passwordChangedAt: '2025-06-11T12:00:00Z'
  },
  {
    id: 'u-teacher-1',
    name: 'Dr. Fatima Khan',
    email: 'ahmad.khan@kiu.edu.pk',
    role: 'teacher',
    departmentId: 'dept-1',
    departmentName: 'Computer Science',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    isActive: true,
    status: 'active',
    mustChangePassword: false,
    createdBy: 'Prof. Muhammad Ali',
    updatedBy: 'Prof. Muhammad Ali',
    createdAt: '2025-01-15T08:00:00Z',
    updatedAt: '2025-01-15T08:00:00Z',
    lastLoginAt: '2026-07-27',
    lastLoginTime: '09:15 AM',
    passwordChangedAt: '2025-01-16T10:00:00Z'
  },
  {
    id: 'u-student-1',
    name: 'Ahmad Raza',
    email: '2022-KIU-BS2281@students.kiu.edu.pk',
    role: 'student',
    departmentId: 'dept-1',
    departmentName: 'Computer Science',
    rollNumber: '2022-KIU-BS2281',
    yearOfStudy: '3rd Year',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    isActive: true,
    status: 'active',
    mustChangePassword: false,
    createdBy: 'Prof. Muhammad Ali',
    updatedBy: 'Prof. Muhammad Ali',
    createdAt: '2025-09-01T08:00:00Z',
    updatedAt: '2025-09-01T08:00:00Z',
    lastLoginAt: '2026-07-27',
    lastLoginTime: '08:30 AM',
    passwordChangedAt: null,
    programName: 'BS Computer Science',
    semesterName: '6th Semester',
    section: 'BSCS-6A'
  },
  {
    id: 'u-student-2',
    name: 'Hamza Iqbal',
    email: 'hamza.iqbal@student.suams.edu.pk',
    role: 'student',
    departmentId: 'dept-1',
    departmentName: 'Computer Science',
    rollNumber: 'CS-2021-145',
    yearOfStudy: '3rd Year',
    isActive: true,
    status: 'active',
    mustChangePassword: false,
    createdBy: 'Prof. Muhammad Ali',
    updatedBy: 'Prof. Muhammad Ali',
    createdAt: '2025-09-01T08:00:00Z',
    updatedAt: '2025-09-01T08:00:00Z',
    lastLoginAt: '2026-07-23',
    lastLoginTime: '02:45 PM',
    passwordChangedAt: '2025-09-02T11:00:00Z',
    programName: 'BS Computer Science',
    semesterName: 'Fall 2026',
    section: 'BS-CS 6B'
  },
  {
    id: 'u-student-3',
    name: 'Maryam Shakeel',
    email: 'maryam.s@student.suams.edu.pk',
    role: 'student',
    departmentId: 'dept-1',
    departmentName: 'Computer Science',
    rollNumber: 'CS-2021-140',
    yearOfStudy: '3rd Year',
    isActive: true,
    status: 'active',
    mustChangePassword: false,
    createdBy: 'Prof. Muhammad Ali',
    updatedBy: 'Prof. Muhammad Ali',
    createdAt: '2025-09-01T08:00:00Z',
    updatedAt: '2025-09-01T08:00:00Z',
    lastLoginAt: '2026-07-22',
    lastLoginTime: '11:15 AM',
    passwordChangedAt: '2025-09-02T11:30:00Z',
    programName: 'BS Computer Science',
    semesterName: 'Fall 2026',
    section: 'BS-CS 6A'
  }
];

export const INITIAL_DEPARTMENTS: Department[] = [
  {
    id: 'dept-1',
    name: 'Computer Science',
    code: 'CS',
    adminId: 'u-admin-1',
    adminName: 'Prof. Muhammad Ali',
    universityId: 'uni-1',
    totalStudents: 450,
    totalTeachers: 18,
    attendanceRate: 76.0,
  },
  {
    id: 'dept-2',
    name: 'Electrical Engineering',
    code: 'EE',
    adminId: 'u-admin-2',
    adminName: 'Dr. Tariq Mahmood',
    universityId: 'uni-1',
    totalStudents: 320,
    totalTeachers: 12,
    attendanceRate: 71.0,
  },
  {
    id: 'dept-3',
    name: 'Mechanical Engineering',
    code: 'ME',
    adminId: 'u-admin-3',
    adminName: 'Dr. Usman Ghani',
    universityId: 'uni-1',
    totalStudents: 280,
    totalTeachers: 10,
    attendanceRate: 82.0,
  },
  {
    id: 'dept-4',
    name: 'Business Administration',
    code: 'BBA',
    adminId: 'u-admin-4',
    adminName: 'Prof. Ayesha Hassan',
    universityId: 'uni-1',
    totalStudents: 200,
    totalTeachers: 8,
    attendanceRate: 68.0,
  },
  {
    id: 'dept-5',
    name: 'Law',
    code: 'LAW',
    adminId: 'u-admin-5',
    adminName: 'Adv. Bilal Ahmed',
    universityId: 'uni-1',
    totalStudents: 150,
    totalTeachers: 6,
    attendanceRate: 79.0,
  }
];

export const DEPARTMENT_STATS: DepartmentAttendanceStat[] = [
  { department: 'Computer Science (CS)', code: 'CS', rate: 76, color: '#2563eb' },
  { department: 'Electrical Eng (EE)', code: 'EE', rate: 71, color: '#7c3aed' },
  { department: 'Mechanical Eng (ME)', code: 'ME', rate: 82, color: '#10b981' },
  { department: 'Business Admin (BBA)', code: 'BBA', rate: 68, color: '#f97316' },
  { department: 'Law', code: 'LAW', rate: 79, color: '#a855f7' }
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'course-1',
    name: 'Data Science',
    code: 'CSC301',
    departmentId: 'dept-1',
    departmentName: 'Computer Science',
    teacherId: 'u-teacher-1',
    teacherName: 'Dr. Fatima Khan',
    enrolledStudentsCount: 35,
    studentIds: ['u-student-1', 'u-student-2', 'u-student-3'],
    attendanceRate: 82,
    status: 'Good'
  },
  {
    id: 'course-2',
    name: 'Web Engineering',
    code: 'CSC302',
    departmentId: 'dept-1',
    departmentName: 'Computer Science',
    teacherId: 'u-teacher-1',
    teacherName: 'Dr. Fatima Khan',
    enrolledStudentsCount: 35,
    studentIds: ['u-student-1', 'u-student-2'],
    attendanceRate: 65,
    status: 'Low'
  },
  {
    id: 'course-3',
    name: 'Database Systems',
    code: 'CSC303',
    departmentId: 'dept-1',
    departmentName: 'Computer Science',
    teacherId: 'u-teacher-2',
    teacherName: 'Dr. Kamran Akmal',
    enrolledStudentsCount: 38,
    studentIds: ['u-student-1', 'u-student-3'],
    attendanceRate: 91,
    status: 'Good'
  },
  {
    id: 'course-4',
    name: 'Object Oriented Programming',
    code: 'CSC201',
    departmentId: 'dept-1',
    departmentName: 'Computer Science',
    teacherId: 'u-teacher-1',
    teacherName: 'Dr. Fatima Khan',
    enrolledStudentsCount: 40,
    studentIds: ['u-student-1'],
    attendanceRate: 58,
    status: 'Critical'
  },
  {
    id: 'course-5',
    name: 'Software Engineering',
    code: 'CSC304',
    departmentId: 'dept-1',
    departmentName: 'Computer Science',
    teacherId: 'u-teacher-3',
    teacherName: 'Prof. Hassan Raza',
    enrolledStudentsCount: 32,
    studentIds: ['u-student-1', 'u-student-2'],
    attendanceRate: 76,
    status: 'Good'
  }
];

export const INITIAL_ACTIVE_SESSION: Session = {
  id: 'sess_abc123',
  courseId: 'course-2',
  courseName: 'Web Engineering',
  courseCode: 'CSC302',
  section: 'Section B',
  teacherId: 'u-teacher-1',
  teacherName: 'Dr. Fatima Khan',
  date: new Date().toISOString().split('T')[0],
  startTime: '07:00 PM',
  endTime: '08:00 PM',
  status: 'active',
  currentQRToken: 'suams_qr_sess_abc123_token_9f3c2d1',
  qrExpiresAt: Date.now() + 30000,
  presentCount: 24,
  totalEnrolled: 35
};

export const INITIAL_ATTENDANCE_RECORDS: AttendanceRecord[] = [
  {
    id: 'att-1',
    sessionId: 'sess_abc123',
    studentId: 'u-student-2',
    studentName: 'Hamza Iqbal',
    rollNumber: 'CS-2021-145',
    courseId: 'course-2',
    courseName: 'Web Engineering',
    markedAt: '07:23 PM',
    method: 'qr_scan',
    syncStatus: 'synced',
    ipAddress: '192.168.1.45'
  },
  {
    id: 'att-2',
    sessionId: 'sess_abc123',
    studentId: 'u-student-3',
    studentName: 'Maryam Shakeel',
    rollNumber: 'CS-2021-140',
    courseId: 'course-2',
    courseName: 'Web Engineering',
    markedAt: '07:22 PM',
    method: 'qr_scan',
    syncStatus: 'synced',
    ipAddress: '192.168.1.52'
  },
  {
    id: 'att-3',
    sessionId: 'sess_abc123',
    studentId: 'u-student-1',
    studentName: 'Ahmad Raza',
    rollNumber: 'FA21-BSE-089',
    courseId: 'course-1',
    courseName: 'Data Science',
    markedAt: '06:15 PM',
    method: 'qr_scan',
    syncStatus: 'synced',
    ipAddress: '192.168.1.12'
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    userId: 'u-student-1',
    type: 'alert',
    title: 'Low Attendance Warning',
    message: 'You have dropped below the 75% threshold in Object Oriented Programming (58%). Immediate action is required to avoid examination penalties.',
    isRead: false,
    createdAt: '10 mins ago',
    courseId: 'course-4'
  },
  {
    id: 'notif-2',
    userId: 'u-student-1',
    type: 'warning',
    title: 'Web Engineering Warning',
    message: 'Your attendance in Web Engineering is currently 65%, which is below the mandatory 75% target.',
    isRead: false,
    createdAt: '2 hours ago',
    courseId: 'course-2'
  },
  {
    id: 'notif-3',
    userId: 'u-student-1',
    type: 'info',
    title: 'QR Attendance Verification',
    message: 'Successfully marked present for Data Science session at 06:15 PM.',
    isRead: true,
    createdAt: '1 day ago',
    courseId: 'course-1'
  }
];

export const LOW_ATTENDANCE_ALERTS: LowAttendanceAlert[] = [
  {
    id: 'alert-1',
    studentId: 'u-student-1',
    studentName: 'Ahmad Raza',
    rollNumber: 'FA21-BSE-089',
    courseName: 'Object Oriented Programming',
    courseCode: 'CSC201',
    attendanceRate: 58,
    threshold: 75,
    status: 'pending'
  },
  {
    id: 'alert-2',
    studentId: 'u-student-1',
    studentName: 'Ahmad Raza',
    rollNumber: 'FA21-BSE-089',
    courseName: 'Web Engineering',
    courseCode: 'CSC302',
    attendanceRate: 65,
    threshold: 75,
    status: 'pending'
  },
  {
    id: 'alert-3',
    studentId: 'u-student-4',
    studentName: 'Usman Ali',
    rollNumber: 'FA21-BCS-012',
    courseName: 'Database Systems',
    courseCode: 'CSC303',
    attendanceRate: 62,
    threshold: 75,
    status: 'sent'
  }
];

export const mockUsers = INITIAL_USERS;
export const mockSessions = [INITIAL_ACTIVE_SESSION];
export const mockAttendanceRecords = INITIAL_ATTENDANCE_RECORDS;

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    actorId: 'u-teacher-1',
    actorName: 'Dr. Fatima Khan',
    actorRole: 'teacher',
    action: 'SESSION_START',
    targetId: 'sess_abc123',
    targetType: 'Session',
    timestamp: '2026-07-23 19:00:00',
    ipAddress: '10.0.4.12',
    details: 'Initiated active QR session for Web Engineering Section B'
  },
  {
    id: 'log-2',
    actorId: 'u-student-2',
    actorName: 'Hamza Iqbal',
    actorRole: 'student',
    action: 'ATTENDANCE_MARKED',
    targetId: 'att-1',
    targetType: 'Attendance',
    timestamp: '2026-07-23 19:23:15',
    ipAddress: '192.168.1.45',
    details: 'Valid Dynamic QR token signature verified via mobile PWA'
  },
  {
    id: 'log-3',
    actorId: 'u-admin-1',
    actorName: 'Prof. Muhammad Ali',
    actorRole: 'dept_admin',
    action: 'ALERT_BROADCAST',
    targetId: 'alert-1',
    targetType: 'Notification',
    timestamp: '2026-07-23 18:30:00',
    ipAddress: '10.0.2.88',
    details: 'Triggered automated low attendance threshold warning to CS students'
  }
];


