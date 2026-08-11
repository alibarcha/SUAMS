import React from 'react';
import {
  Shield,
  LayoutDashboard,
  Building2,
  GraduationCap,
  Users,
  Layers,
  BookOpen,
  Calendar,
  FileBarChart,
  FileText,
  Bell,
  ShieldCheck,
  Settings,
  Building,
  QrCode,
  ScanLine,
  User,
  UserCheck,
  History,
  Percent,
  LogOut,
  ChevronLeft,
  ChevronRight,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useUIStore } from '../../store/useUIStore';
import { UserRole } from '../../types';
import { RoleBadge } from './RoleBadge';
import { UserAvatar } from './UserAvatar';

interface SidebarProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  onOpenDocs: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, onTabChange, onOpenDocs }) => {
  const { user, role, logout } = useAuth();
  const {
    sidebarOpen,
    closeSidebar,
    sidebarCollapsed,
    toggleSidebarCollapsed,
  } = useUIStore();

  const getNavItems = (userRole: UserRole) => {
    if (userRole === 'dept_admin') {
      return [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'students', label: 'Student Accounts', icon: Users },
        { id: 'teachers', label: 'Teacher Accounts', icon: GraduationCap },
        { id: 'courses', label: 'Courses', icon: BookOpen },
        { id: 'classrooms', label: 'Classrooms', icon: Building },
        { id: 'sections', label: 'Sections', icon: Layers },
        { id: 'reports', label: 'Reports', icon: FileBarChart },
      ];
    }

    if (userRole === 'super_admin') {
      return [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'dept_admins', label: 'Dept Admin Accounts', icon: UserCheck },
        { id: 'departments', label: 'Departments', icon: Building2 },
        { id: 'reports', label: 'Reports & Audit Logs', icon: FileBarChart },
        { id: 'settings', label: 'System Settings', icon: Settings },
      ];
    }

    if (userRole === 'teacher') {
      return [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'todays_classes', label: "Today's Classes", icon: Calendar },
        { id: 'attendance', label: 'Attendance', icon: UserCheck },
        { id: 'generate_qr', label: 'Generate QR', icon: QrCode },
        { id: 'attendance_history', label: 'Attendance History', icon: History },
        { id: 'reports', label: 'Reports', icon: FileBarChart },
        { id: 'profile', label: 'Profile', icon: User },
      ];
    }

    // Default: Student
    return [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'scan_qr', label: 'Scan QR', icon: ScanLine },
      { id: 'attendance_history', label: 'Attendance History', icon: History },
      { id: 'attendance_percentage', label: 'Attendance Percentage', icon: Percent },
      { id: 'notifications', label: 'Notifications', icon: Bell, badge: '3' },
      { id: 'profile', label: 'Profile', icon: User },
    ];
  };

  const navItems = getNavItems(role);

  const handleNavClick = (tabId: string) => {
    onTabChange(tabId);
    closeSidebar(); // Close mobile drawer if open
  };

  return (
    <>
      {/* Mobile/Tablet Backdrop Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-40 lg:hidden transition-opacity"
          onClick={closeSidebar}
        />
      )}

      {/* Main Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen bg-[#090f20] text-slate-300 flex flex-col justify-between font-sans border-r border-slate-800 transition-all duration-300 ease-in-out shrink-0 select-none ${
          /* Desktop collapsed vs expanded width */
          sidebarCollapsed ? 'lg:w-20' : 'lg:w-64'
        } ${
          /* Mobile / Tablet slide in/out */
          sidebarOpen ? 'translate-x-0 w-64 shadow-2xl' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Header Branding */}
          <div className="p-4 flex items-center justify-between border-b border-slate-800/80">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="bg-blue-600 p-2.5 rounded-xl shadow-lg shadow-blue-500/20 shrink-0">
                <Shield className="w-6 h-6 text-white" />
              </div>

              {(!sidebarCollapsed || sidebarOpen) && (
                <div className="overflow-hidden">
                  <div className="text-lg font-black tracking-tight text-white leading-none">SUAMS</div>
                  <div className="text-[10px] text-blue-400 font-semibold capitalize tracking-wider mt-0.5 truncate">
                    {role === 'dept_admin' ? 'Dept Admin Portal' : `${role} Portal`}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Close Button */}
            <button
              onClick={closeSidebar}
              className="lg:hidden p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Desktop Collapse Toggle Button */}
            <button
              onClick={toggleSidebarCollapsed}
              className="hidden lg:flex p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
              title={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="w-5 h-5 text-blue-400" />
              ) : (
                <PanelLeftClose className="w-5 h-5 text-slate-400" />
              )}
            </button>
          </div>

          {/* Navigation Items */}
          <div className="p-3 space-y-1">
            {(!sidebarCollapsed || sidebarOpen) && (
              <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                NAVIGATION
              </div>
            )}

            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    title={sidebarCollapsed ? item.label : undefined}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition cursor-pointer ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 font-semibold'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                    } ${sidebarCollapsed && !sidebarOpen ? 'justify-center px-0' : ''}`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-white' : 'text-slate-400'
                        }`}
                      />
                      {(!sidebarCollapsed || sidebarOpen) && <span>{item.label}</span>}
                    </div>

                    {item.badge && (!sidebarCollapsed || sidebarOpen) && (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          isActive ? 'bg-white text-blue-600' : 'bg-blue-600 text-white'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Footer & User Profile Section */}
        <div className="p-3 border-t border-slate-800/80 space-y-2">
          {(!sidebarCollapsed || sidebarOpen) ? (
            <>
              <div className="bg-slate-900/80 p-3 rounded-2xl flex items-center justify-between border border-slate-800">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <UserAvatar
                    src={user?.avatarUrl}
                    name={user?.name || 'Ahmad Raza'}
                    size="sm"
                    status="online"
                  />
                  <div className="overflow-hidden text-left">
                    <div className="text-xs font-bold text-white truncate">
                      {user?.name || 'Ahmad Raza'}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">
                      {user?.email || 'Student'}
                    </div>
                  </div>
                </div>

                <button
                  onClick={logout}
                  className="text-slate-400 hover:text-red-400 p-1.5 rounded-lg hover:bg-slate-800 transition cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <UserAvatar
                src={user?.avatarUrl}
                name={user?.name || 'Ahmad Raza'}
                size="sm"
                status="online"
              />
              <button
                onClick={logout}
                className="text-slate-400 hover:text-red-400 p-2 rounded-lg hover:bg-slate-800 transition cursor-pointer"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};
