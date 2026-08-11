import { AttendanceRecord, Session } from '../types';
import { mockAttendanceRecords, mockSessions } from '../data/dummyData';

export const attendanceService = {
  async getStudentRecords(studentId: string): Promise<AttendanceRecord[]> {
    await new Promise((r) => setTimeout(r, 200));
    return mockAttendanceRecords.filter((rec) => rec.studentId === studentId);
  },

  async markAttendance(
    sessionId: string,
    studentId: string,
    method: 'qr_scan' | 'manual_override' | 'offline_sync'
  ): Promise<AttendanceRecord> {
    await new Promise((r) => setTimeout(r, 300));
    const session = mockSessions.find((s) => s.id === sessionId);
    const newRecord: AttendanceRecord = {
      id: `rec-${Date.now()}`,
      sessionId,
      studentId,
      studentName: 'Active User',
      rollNumber: 'CS-2024-101',
      courseId: session?.courseId || 'crs-1',
      courseName: session?.courseName || 'Computer Networks',
      markedAt: new Date().toISOString(),
      method,
      syncStatus: 'synced',
    };
    return newRecord;
  },

  async getActiveSessions(): Promise<Session[]> {
    await new Promise((r) => setTimeout(r, 200));
    return mockSessions;
  },
};
