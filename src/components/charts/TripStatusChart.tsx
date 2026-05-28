import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import type { BusinessTrip } from '../../types';

interface TripStatusChartProps {
  trips: BusinessTrip[];
}

export function TripStatusChart({ trips }: TripStatusChartProps) {
  const data = [
    {
      name: 'Pending',
      value: trips.filter(t => t.status === 'PENDING').length,
      color: '#f59e0b',
    },
    {
      name: 'Approved',
      value: trips.filter(t => t.status === 'APPROVED').length,
      color: '#10b981',
    },
    {
      name: 'Rejected',
      value: trips.filter(t => t.status === 'REJECTED').length,
      color: '#ef4444',
    },
  ].filter(item => item.value > 0);

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500 dark:text-gray-400">
        Tidak ada data untuk ditampilkan
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={5}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}