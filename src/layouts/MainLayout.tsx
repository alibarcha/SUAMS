import React, { useRef } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '../components/common/Header';
import { Sidebar } from '../components/common/Sidebar';
import { ScrollToTopButton } from '../components/common/ScrollToTopButton';
import { ChatbotWidget } from '../components/common/ChatbotWidget';
import { Toaster } from 'sonner';
import { useAuth } from '../context/AuthContext';
import { useUIStore } from '../store/useUIStore';

export const MainLayout: React.FC = () => {
  const { role } = useAuth();
  const { activeTab, setActiveTab } = useUIStore();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const getHeaderTitle = () => {
    if (activeTab === 'docs') return 'FYP Specification & Documentation Hub';
    if (role === 'dept_admin' || role === 'super_admin') return 'Admin Panel';
    if (role === 'teacher') return 'Faculty Portal';
    return 'Student Portal';
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex font-sans transition-colors duration-200">
      {/* Collapsible & Mobile Drawer Sidebar */}
      <Sidebar
        currentTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
        onOpenDocs={() => setActiveTab('docs')}
      />

      {/* Main Content Viewport */}
      <div ref={scrollContainerRef} className="flex-1 flex flex-col min-w-0 overflow-y-auto h-screen relative">
        <Header
          title={getHeaderTitle()}
          onOpenDocs={() => setActiveTab('docs')}
        />

        <main className="flex-1 pb-12 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      {/* Floating Utilities: Scroll-to-Top and AI Chatbot Widget */}
      <ScrollToTopButton scrollContainerRef={scrollContainerRef} />
      <ChatbotWidget />

      <Toaster position="top-right" richColors />
    </div>
  );
};

export default MainLayout;
