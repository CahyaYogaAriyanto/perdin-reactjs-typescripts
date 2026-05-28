import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  MapPin,
  CheckSquare,
  Users,
  ChevronLeft,
} from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';
import { cn } from '../../utils/cn';
import logo from '../../assets/logo.png';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', roles: ['ADMIN', 'PEGAWAI', 'SDM'] },
  { icon: null, label: 'Pengajuan Perdin', path: '/trips', roles: ['ADMIN', 'PEGAWAI'], isLogo: true },
  { icon: MapPin, label: 'Master Kota', path: '/cities', roles: ['ADMIN'] },
  { icon: CheckSquare, label: 'Approval SDM', path: '/approval', roles: ['ADMIN', 'SDM'] },
  { icon: Users, label: 'Manajemen User', path: '/users', roles: ['ADMIN'] },
];

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const { user } = useAuthStore();
  
  const filteredMenuItems = menuItems.filter((item) =>
    user?.role && item.roles.includes(user.role)
  );
  
  return (
    <>
      {/* Mobile Overlay - hanya muncul di mobile ketika sidebar terbuka */}
      {!sidebarCollapsed && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}
      
      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 z-50 w-[280px]',
          'transition-transform duration-300 ease-in-out',
          // Di mobile: slide in/out berdasarkan sidebarCollapsed
          sidebarCollapsed ? '-translate-x-full lg:translate-x-0' : 'translate-x-0',
          // Di desktop: selalu tampil
          'lg:relative lg:translate-x-0'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-800">
            <div className="flex items-center space-x-3">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center overflow-hidden bg-white dark:bg-gray-800 p-1">
                <img src={logo} alt="PERDIN Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                  PERDIN
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Perjalanan Dinas
                </p>
              </div>
            </div>
            
            {/* Tombol close hanya muncul di mobile */}
            <button
              onClick={toggleSidebar}
              className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
          
          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {filteredMenuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => {
                  // Auto close sidebar di mobile setelah klik menu
                  if (window.innerWidth < 1024) {
                    toggleSidebar();
                  }
                }}
                className={({ isActive }) =>
                  cn(
                    'flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200',
                    'hover:bg-gray-100 dark:hover:bg-gray-800',
                    isActive
                      ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                      : 'text-gray-700 dark:text-gray-300'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {item.isLogo ? (
                      <img src={logo} alt="icon" className="w-5 h-5 object-contain" />
                    ) : item.icon ? (
                      <item.icon className={cn('w-5 h-5', isActive && 'text-primary-600 dark:text-primary-400')} />
                    ) : null}
                    <span className="font-medium">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          
          {/* User Info */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-800">
            <div className="flex items-center space-x-3 px-4 py-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  {user?.name.charAt(0)}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                  {user?.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {user?.role}
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
