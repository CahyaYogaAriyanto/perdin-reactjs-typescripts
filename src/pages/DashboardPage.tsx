import {
  Clock,
  CheckCircle,
  XCircle,
  MapPin,
  TrendingUp,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { TripStatusChart } from '../components/charts/TripStatusChart';
import { MonthlyTripChart } from '../components/charts/MonthlyTripChart';
import { useTripStore } from '../store/tripStore';
import { useCityStore } from '../store/cityStore';
import { useAuthStore } from '../store/authStore';
import { formatCurrency } from '../utils/allowance';
import { getRelativeTime } from '../utils/date';
import logo from '../assets/logo.png';
import { motion } from 'framer-motion';
import type { StatCard } from '../types';

export function DashboardPage() {
  const { trips, activities } = useTripStore();
  const { cities } = useCityStore();
  const { user } = useAuthStore();
  
  // Calculate statistics
  const userTrips = user?.role === 'PEGAWAI' 
    ? trips.filter(t => t.userId === user.id)
    : trips;
    
  // Calculate total allowance by currency
  const allowanceByCurrency = userTrips
    .filter(t => t.status === 'APPROVED')
    .reduce((acc, t) => {
      if (t.currency === 'USD') {
        acc.USD += t.totalAllowance;
      } else {
        acc.IDR += t.totalAllowance;
      }
      return acc;
    }, { IDR: 0, USD: 0 });

  const stats = {
    total: userTrips.length,
    pending: userTrips.filter(t => t.status === 'PENDING').length,
    approved: userTrips.filter(t => t.status === 'APPROVED').length,
    rejected: userTrips.filter(t => t.status === 'REJECTED').length,
    cities: cities.length,
    allowanceByCurrency,
  };
  
  const statCards: StatCard[] = [
    {
      title: 'Total Pengajuan',
      value: stats.total,
      icon: logo,
      isImage: true,
      color: 'from-blue-500 to-blue-600',
      trend: '+12%',
    },
    {
      title: 'Menunggu Approval',
      value: stats.pending,
      icon: Clock,
      color: 'from-yellow-500 to-yellow-600',
      trend: '+5%',
    },
    {
      title: 'Disetujui',
      value: stats.approved,
      icon: CheckCircle,
      color: 'from-green-500 to-green-600',
      trend: '+18%',
    },
    {
      title: 'Ditolak',
      value: stats.rejected,
      icon: XCircle,
      color: 'from-red-500 to-red-600',
      trend: '-3%',
    },
  ];
  
  if (user?.role === 'ADMIN') {
    statCards.push(
      {
        title: 'Total Kota',
        value: stats.cities,
        icon: MapPin,
        color: 'from-purple-500 to-purple-600',
        trend: '+2',
      },
      {
        title: 'Total Uang Saku',
        value: stats.allowanceByCurrency,
        icon: TrendingUp,
        color: 'from-indigo-500 to-indigo-600',
        trend: '+25%',
      }
    );
  }
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Ringkasan perjalanan dinas Anda
        </p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {stat.title === 'Total Uang Saku' 
                        ? (
                          <div className="space-y-1">
                            {stat.value.IDR > 0 && <div>{formatCurrency(stat.value.IDR, 'IDR')}</div>}
                            {stat.value.USD > 0 && <div>{formatCurrency(stat.value.USD, 'USD')}</div>}
                            {stat.value.IDR === 0 && stat.value.USD === 0 && <div>Rp 0</div>}
                          </div>
                        )
                        : stat.value}
                    </p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                      <span className="text-sm text-green-600 dark:text-green-400">
                        {stat.trend}
                      </span>
                    </div>
                  </div>
                  <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg ${stat.isImage ? 'p-2' : ''}`}>
                    {stat.isImage ? (
                      <img src={stat.icon as string} alt="icon" className="w-full h-full object-cover" />
                    ) : (
                      <stat.icon className="w-6 h-6 text-white" />
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trip Status Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Status Pengajuan</CardTitle>
            </CardHeader>
            <CardContent>
              <TripStatusChart trips={userTrips} />
            </CardContent>
          </Card>
        </motion.div>
        
        {/* Monthly Trend Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Tren Bulanan</CardTitle>
            </CardHeader>
            <CardContent>
              <MonthlyTripChart trips={userTrips} />
            </CardContent>
          </Card>
        </motion.div>
      </div>
      
      {/* Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Trips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Pengajuan Terbaru</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {userTrips.slice(0, 5).map((trip) => (
                  <div
                    key={trip.id}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 dark:text-gray-100">
                        {trip.originCityName} → {trip.destinationCityName}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {trip.purpose}
                      </p>
                    </div>
                    <Badge
                      variant={
                        trip.status === 'APPROVED'
                          ? 'success'
                          : trip.status === 'REJECTED'
                          ? 'danger'
                          : 'warning'
                      }
                    >
                      {trip.status}
                    </Badge>
                  </div>
                ))}
                
                {userTrips.length === 0 && (
                  <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                    Belum ada pengajuan
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
        
        {/* Activity Log */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Aktivitas Terbaru</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activities.slice(0, 5).map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mt-2" />
                    <div className="flex-1">
                      <p className="text-sm text-gray-900 dark:text-gray-100">
                        {activity.description}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {activity.user} • {getRelativeTime(activity.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
                
                {activities.length === 0 && (
                  <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                    Belum ada aktivitas
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
