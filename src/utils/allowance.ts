import type { City, TripCategory } from '../types';

interface AllowanceCalculation {
  category: TripCategory;
  dailyAllowance: number;
  totalAllowance: number;
  currency: 'IDR' | 'USD';
}

// Hitung uang saku berdasarkan jarak dan lokasi
// Aturan: 0-60km tidak dapat, >60km satu provinsi 200rb, beda provinsi 250rb, beda pulau 300rb, luar negeri $50
export function calculateAllowance(
  distance: number,
  duration: number,
  originCity: City,
  destinationCity: City
): AllowanceCalculation {
  // Jarak kurang dari 60 km tidak dapat uang saku
  if (distance < 60) {
    return {
      category: 'SAME_PROVINCE',
      dailyAllowance: 0,
      totalAllowance: 0,
      currency: 'IDR',
    };
  }

  // Perjalanan luar negeri dapat USD 50 per hari
  if (originCity.isInternational || destinationCity.isInternational) {
    const dailyAllowance = 50;
    return {
      category: 'INTERNATIONAL',
      dailyAllowance,
      totalAllowance: dailyAllowance * duration,
      currency: 'USD',
    };
  }

  // Beda pulau dapat 300 ribu per hari
  if (originCity.island !== destinationCity.island) {
    const dailyAllowance = 300000;
    return {
      category: 'DIFFERENT_ISLAND',
      dailyAllowance,
      totalAllowance: dailyAllowance * duration,
      currency: 'IDR',
    };
  }

  // Beda provinsi tapi satu pulau dapat 250 ribu per hari
  if (originCity.province !== destinationCity.province) {
    const dailyAllowance = 250000;
    return {
      category: 'DIFFERENT_PROVINCE',
      dailyAllowance,
      totalAllowance: dailyAllowance * duration,
      currency: 'IDR',
    };
  }

  // Satu provinsi dapat 200 ribu per hari
  const dailyAllowance = 200000;
  return {
    category: 'SAME_PROVINCE',
    dailyAllowance,
    totalAllowance: dailyAllowance * duration,
    currency: 'IDR',
  };
}

// Format ke rupiah atau USD
export function formatCurrency(amount: number, currency: 'IDR' | 'USD' = 'IDR'): string {
  if (currency === 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  }
  
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
}

// Label kategori
export function getCategoryLabel(category: TripCategory): string {
  const labels: Record<TripCategory, string> = {
    SAME_PROVINCE: 'Satu Provinsi',
    DIFFERENT_PROVINCE: 'Beda Provinsi',
    DIFFERENT_ISLAND: 'Beda Pulau',
    INTERNATIONAL: 'Luar Negeri',
  };
  return labels[category];
}

// Warna badge kategori
export function getCategoryColor(category: TripCategory): string {
  const colors: Record<TripCategory, string> = {
    SAME_PROVINCE: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    DIFFERENT_PROVINCE: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    DIFFERENT_ISLAND: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    INTERNATIONAL: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  };
  return colors[category];
}
