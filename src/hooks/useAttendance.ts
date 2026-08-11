import { useAttendanceStore } from '../store/useAttendanceStore';
import { attendanceService } from '../services/attendanceService';

export function useAttendance() {
  const { records, sessions, addRecord, setSessions, updateSessionQR } = useAttendanceStore();

  const markAttendance = async (
    sessionId: string,
    studentId: string,
    method: 'qr_scan' | 'manual_override' | 'offline_sync'
  ) => {
    const record = await attendanceService.markAttendance(sessionId, studentId, method);
    addRecord(record);
    return record;
  };

  return {
    records,
    sessions,
    markAttendance,
    setSessions,
    updateSessionQR,
  };
}
