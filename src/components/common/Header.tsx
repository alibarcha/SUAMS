import React, { useState } from 'react';
import {
  Menu,
  Search,
  Wifi,
  WifiOff,
  RefreshCw,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  Download
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useUIStore } from '../../store/useUIStore';
import { usePWA } from '../../hooks/usePWA';
import { ThemeToggle } from './ThemeToggle';
import { NotificationMenu } from './NotificationMenu';
import { ProfileMenu } from './ProfileMenu';
import { PWAInstallModal } from '../pwa/PWAInstallModal';
import { showToast } from '../ui/toast';

interface HeaderProps {
  title?: string;
  onOpenDocs: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
  const { offlineQueue, syncOfflineScans, isOffline, setIsOffline } = useAuth();
  const { toggleSidebar, sidebarCollapsed, toggleSidebarCollapsed } = useUIStore();
  const { isInstallable, promptInstall } = usePWA();
  const [syncing, setSyncing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showPWAModal, setShowPWAModal] = useState(false);

  const handleSync = async () => {
    setSyncing(true);
    const count = await syncOfflineScans();
    setSyncing(false);
    if (count > 0) {
      showToast.success('Sync Complete', `Synced ${count} offline attendance records successfully!`);
    }
  };

  return (
    <>
      <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 font-sans transition-colors duration-200">
        {/* Left Section: Menu Toggle + Title */}
        <div className="flex items-center gap-3 md:gap-4 overflow-hidden">
          {/* Mobile/Tablet Menu Drawer Toggle */}
          <button
            onClick={toggleSidebar}
            className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition cursor-pointer"
            title="Toggle Navigation Menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Desktop Collapse Toggle Button */}
          <button
            onClick={toggleSidebarCollapsed}
            className="hidden lg:flex p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition cursor-pointer"
            title={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            ) : (
              <PanelLeftClose className="w-5 h-5" />
            )}
          </button>

          {title && (
            <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 truncate">
              {title}
            </h1>
          )}
        </div>

        {/* Right Section: Controls, Search, Notification & Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* PWA Install Button */}
          <button
            onClick={() => {
              if (isInstallable) {
                promptInstall();
              } else {
                setShowPWAModal(true);
              }
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition shadow-xs cursor-pointer animate-pulse"
            title="Install SUAMS Progressive Web App"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Install App</span>
          </button>

          {/* Search Input (Responsive) */}
          <div className="relative hidden md:block w-48 lg:w-64">
            <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search portal (⌘K)..."
              className="w-full pl-9 pr-8 py-1.5 bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:bg-white dark:focus:bg-slate-900 transition"
            />
            {searchQuery ? (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <kbd className="hidden lg:inline-block absolute right-2.5 top-2 px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded">
                ⌘K
              </kbd>
            )}
          </div>

          {/* Network & Offline Queue Switcher */}
          <div className="hidden lg:flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs">
            <button
              onClick={() => setIsOffline(!isOffline)}
              className={`px-2 py-1 rounded-lg flex items-center gap-1 font-medium transition cursor-pointer ${
                isOffline
                  ? 'bg-amber-500 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
              title="Toggle Offline Network Simulation"
            >
              {isOffline ? <WifiOff className="w-3.5 h-3.5" /> : <Wifi className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />}
              <span className="hidden xl:inline">{isOffline ? 'Offline' : 'Online'}</span>
            </button>

            {offlineQueue.length > 0 && (
              <button
                onClick={handleSync}
                disabled={syncing}
                className="px-2 py-1 bg-emerald-600 text-white rounded-lg flex items-center gap-1 font-medium text-[11px] animate-pulse cursor-pointer"
              >
                <RefreshCw className={`w-3 h-3 ${syncing ? 'animate-spin' : ''}`} />
                Sync ({offlineQueue.length})
              </button>
            )}
          </div>

          {/* Theme Mode Toggle Button */}
          <ThemeToggle />

          {/* Notification Menu Dropdown */}
          <NotificationMenu />

          {/* Profile Menu Dropdown */}
          <ProfileMenu />
        </div>
      </header>

      {/* PWA Install Modal */}
      <PWAInstallModal isOpen={showPWAModal} onClose={() => setShowPWAModal(false)} />
    </>
  );
};
