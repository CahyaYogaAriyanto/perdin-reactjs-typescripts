import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { BusinessTrip } from '../../types';
import { format, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';

interface MonthlyTripChartProps {
  trips: BusinessTrip[];
}

export function MonthlyTripChart({ trips }: MonthlyTripChartProps) {
  // Group trips by month
  const monthlyData = trips.reduce((acc, trip) => {
    const month = format(parseISO(trip.createdAt), 'MMM yyyy', { locale: id });
    
    if (!acc[month]) {
      acc[month] = { month, count: 0 };
    }
    acc[month].count++;
    
    return acc;
  }, {} as Record<string, { month: string; count: number }>);

  const data = Object.values(monthlyData).sort((a, b) => 
    new Date(a.month).getTime() - new Date(b.month).getTime()
  );

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500 dark:text-gray-400">
        Tidak ada data untuk ditampilkan
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
        <XAxis 
          dataKey="month" 
          tick={{ fontSize: 12 }}
          className="text-gray-600 dark:text-gray-400"
        />
        <YAxis 
          tick={{ fontSize: 12 }}
          className="text-gray-600 dark:text-gray-400"
        />
        <Tooltip 
          contentStyle={{
            backgroundColor: 'var(--tw-colors-white)',
            border: '1px solid var(--tw-colors-gray-200)',
            borderRadius: '8px',
          }}
        />
        <Bar 
          dataKey="count" 
          fill="#3b82f6" 
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}