import React from 'react';
import { DashboardContentArea } from '../components/common/DashboardContentArea';

interface DashboardLayoutProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  title,
  subtitle,
  actions,
  children,
}) => {
  return (
    <DashboardContentArea title={title} subtitle={subtitle} actions={actions}>
      {children}
    </DashboardContentArea>
  );
};

export default DashboardLayout;
