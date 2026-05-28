import { format, differenceInDays, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';

// Format tanggal ke bahasa Indonesia
export function formatDate(date: string | Date, formatStr: string = 'dd MMMM yyyy'): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatStr, { locale: id });
}

// Hitung durasi hari antara 2 tanggal
export function calculateDuration(startDate: string, endDate: string): number {
  const start = parseISO(startDate);
  const end = parseISO(endDate);
  return differenceInDays(end, start) + 1;
}

// Format tanggal untuk input field
export function formatDateForInput(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

// Tampilkan waktu relatif (misal: "2 jam yang lalu")
export function getRelativeTime(date: string): string {
  const now = new Date();
  const past = parseISO(date);
  const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

  if (diffInSeconds < 60) return 'Baru saja';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} menit yang lalu`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} jam yang lalu`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} hari yang lalu`;
  
  return formatDate(date, 'dd MMM yyyy');
}
