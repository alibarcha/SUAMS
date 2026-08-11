import { create } from 'zustand';
import { AttendanceRecord, Session } from '../types';
import { mockAttendanceRecords, mockSessions } from '../data/dummyData';

interface AttendanceState {
  records: AttendanceRecord[];
  sessions: Session[];
  addRecord: (record: AttendanceRecord) => void;
  setSessions: (sessions: Session[]) => void;
  updateSessionQR: (sessionId: string, newQRToken: string) => void;
}

export const useAttendanceStore = create<AttendanceState>((set) => ({
  records: mockAttendanceRecords,
  sessions: mockSessions,

  addRecord: (record) =>
    set((state) => ({
      records: [record, ...state.records],
    })),

  setSessions: (sessions) => set({ sessions }),

  updateSessionQR: (sessionId, newQRToken) =>
    set((state) => ({
      sessions: state.sessions.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              currentQRToken: newQRToken,
              qrExpiresAt: Date.now() + 10000,
            }
          : s
      ),
    })),
}));
