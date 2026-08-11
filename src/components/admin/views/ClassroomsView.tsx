import React, { useState } from 'react';
import { Building, Plus, Search, Trash2, Wifi, MapPin, Users } from 'lucide-react';
import { showToast } from '../../ui/toast';

interface Classroom {
  id: string;
  roomNumber: string;
  buildingName: string;
  capacity: number;
  hasGeofence: boolean;
  hasQrBeacon: boolean;
  status: 'Available' | 'In Use' | 'Maintenance';
}

const INITIAL_CLASSROOMS: Classroom[] = [
  {
    id: 'room-1',
    roomNumber: 'CS Lab 01',
    buildingName: 'Academic Block A',
    capacity: 60,
    hasGeofence: true,
    hasQrBeacon: true,
    status: 'In Use',
  },
  {
    id: 'room-2',
    roomNumber: 'Auditorium 102',
    buildingName: 'Central Block',
    capacity: 200,
    hasGeofence: true,
    hasQrBeacon: true,
    status: 'Available',
  },
  {
    id: 'room-3',
    roomNumber: 'EE Room 204',
    buildingName: 'Engineering Wing',
    capacity: 45,
    hasGeofence: false,
    hasQrBeacon: true,
    status: 'Available',
  },
  {
    id: 'room-4',
    roomNumber: 'AI Innovation Lab',
    buildingName: 'Academic Block A',
    capacity: 35,
    hasGeofence: true,
    hasQrBeacon: true,
    status: 'In Use',
  },
];

export const ClassroomsView: React.FC = () => {
  const [rooms, setRooms] = useState<Classroom[]>(INITIAL_CLASSROOMS);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ roomNumber: '', buildingName: 'Academic Block A', capacity: 50 });

  const filtered = rooms.filter(
    (r) =>
      r.roomNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.buildingName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.roomNumber) return;

    const created: Classroom = {
      id: `room-${Date.now()}`,
      roomNumber: form.roomNumber,
      buildingName: form.buildingName,
      capacity: form.capacity,
      hasGeofence: true,
      hasQrBeacon: true,
      status: 'Available',
    };

    setRooms([created, ...rooms]);
    setShowModal(false);
    setForm({ roomNumber: '', buildingName: 'Academic Block A', capacity: 50 });
    showToast.success('Classroom Registered', `${created.roomNumber} added to campus geofence.`);
  };

  const handleDelete = (id: string, roomNum: string) => {
    setRooms(rooms.filter((r) => r.id !== id));
    showToast.info('Room Removed', `${roomNum} deleted.`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Building className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <span>Classrooms & Lecture Halls</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Manage lecture halls, smart labs, GPS geofencing radius, and Bluetooth QR beacons.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search rooms..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-semibold shadow-xs transition cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Venue</span>
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((r) => (
          <div
            key={r.id}
            className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 rounded-2xl shadow-2xs hover:shadow-md transition space-y-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <span
                  className={`px-2 py-0.5 font-bold text-[10px] rounded-md ${
                    r.status === 'In Use'
                      ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                      : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                  }`}
                >
                  {r.status}
                </span>
                <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base mt-1">
                  {r.roomNumber}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-slate-400" />
                  {r.buildingName}
                </p>
              </div>

              <button
                onClick={() => handleDelete(r.id, r.roomNumber)}
                className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl flex items-center gap-2">
                <Users className="w-3.5 h-3.5 text-slate-400" />
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {r.capacity} Seats
                </span>
              </div>
              <div className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl flex items-center gap-2">
                <Wifi className="w-3.5 h-3.5 text-emerald-500" />
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  GPS Verified
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Add Classroom / Lab</h3>
            <form onSubmit={handleAddRoom} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Room Name / Number
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. CS Hall 301"
                  value={form.roomNumber}
                  onChange={(e) => setForm({ ...form, roomNumber: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Building Block
                </label>
                <input
                  type="text"
                  placeholder="e.g. Academic Block B"
                  value={form.buildingName}
                  onChange={(e) => setForm({ ...form, buildingName: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-600 text-white rounded-xl text-xs font-semibold hover:bg-amber-700 shadow-xs cursor-pointer"
                >
                  Save Classroom
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
