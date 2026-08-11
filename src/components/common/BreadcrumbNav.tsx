import React from 'react';
import { Breadcrumb, BreadcrumbItem } from '../ui/breadcrumb';
import { useUIStore } from '../../store/useUIStore';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, FileBarChart, QrCode, ScanLine, Users, Calendar, Settings, ShieldCheck, BookOpen, Building2 } from 'lucide-react';

interface BreadcrumbNavProps {
  className?: string;
}

export const BreadcrumbNav: React.FC<BreadcrumbNavProps> = ({ className }) => {
  const { activeTab, setActiveTab } = useUIStore();
  const { role } = useAuth();

  const getPortalName = () => {
    if (role === 'super_admin') return 'Super Admin Portal';
    if (role === 'dept_admin') return 'Dept Admin Portal';
    if (role === 'teacher') return 'Faculty Portal';
    return 'Student Portal';
  };

  const getTabDetails = (tab: string): { label: string; icon?: React.ReactNode } => {
    switch (tab) {
      case 'overview':
      case 'dashboard':
        return { label: 'Dashboard Overview', icon: <LayoutDashboard className="w-3.5 h-3.5" /> };
      case 'departments':
        return { label: 'Department Management', icon: <Building2 className="w-3.5 h-3.5" /> };
      case 'teachers':
        return { label: 'Faculty Directory', icon: <Users className="w-3.5 h-3.5" /> };
      case 'students':
        return { label: 'Student Directory', icon: <Users className="w-3.5 h-3.5" /> };
      case 'courses':
        return { label: 'Course Catalog', icon: <BookOpen className="w-3.5 h-3.5" /> };
      case 'sessions':
      case 'my_sessions':
        return { label: 'Attendance Sessions', icon: <Calendar className="w-3.5 h-3.5" /> };
      case 'reports':
      case 'my_attendance':
        return { label: 'Attendance Reports', icon: <FileBarChart className="w-3.5 h-3.5" /> };
      case 'qr_generator':
        return { label: 'Dynamic QR Generator', icon: <QrCode className="w-3.5 h-3.5" /> };
      case 'qr_scanner':
        return { label: 'QR Scanner Portal', icon: <ScanLine className="w-3.5 h-3.5" /> };
      case 'notifications':
        return { label: 'Notifications & Alerts', icon: <ShieldCheck className="w-3.5 h-3.5" /> };
      case 'settings':
        return { label: 'System Settings', icon: <Settings className="w-3.5 h-3.5" /> };
      case 'docs':
        return { label: 'FYP Architecture Docs', icon: <BookOpen className="w-3.5 h-3.5" /> };
      default:
        return { label: tab.replace('_', ' '), icon: <LayoutDashboard className="w-3.5 h-3.5" /> };
    }
  };

  const currentTabInfo = getTabDetails(activeTab);

  const breadcrumbItems: BreadcrumbItem[] = [
    {
      label: getPortalName(),
      onClick: () => setActiveTab('dashboard'),
    },
    {
      label: currentTabInfo.label,
      icon: currentTabInfo.icon,
    },
  ];

  return (
    <Breadcrumb
      items={breadcrumbItems}
      onHomeClick={() => setActiveTab('dashboard')}
      className={className}
    />
  );
};
