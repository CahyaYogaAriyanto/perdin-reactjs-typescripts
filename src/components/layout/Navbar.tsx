import { Menu, Moon, Sun } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';
import { NotificationDropdown } from '../ui/NotificationDropdown';
import { UserDropdown } from '../ui/UserDropdown';

export function Navbar() {
  const { theme, toggleTheme, toggleSidebar } = useUIStore();
  const { user } = useAuthStore();
  
  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left */}
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleSidebar}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors lg:hidden"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Selamat Datang, {user?.name}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Kelola perjalanan dinas Anda dengan mudah
            </p>
          </div>
        </div>
        
        {/* Right */}
        <div className="flex items-center space-x-2">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </button>
          
          {/* Notifications */}
          <NotificationDropdown />
          
          {/* User Menu */}
          <UserDropdown />
        </div>
      </div>
    </header>
  );
}
