import type { User, City, BusinessTrip, Activity } from '../types';

// Dummy Users
export const DUMMY_USERS: User[] = [
  {
    id: '1',
    username: 'admin',
    name: 'Administrator',
    email: 'admin@perdin.com',
    role: 'ADMIN',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    username: 'pegawai',
    name: 'John Doe',
    email: 'john.doe@perdin.com',
    role: 'PEGAWAI',
    createdAt: '2024-01-15T00:00:00Z',
  },
  {
    id: '3',
    username: 'sdm',
    name: 'Jane Smith',
    email: 'jane.smith@perdin.com',
    role: 'SDM',
    createdAt: '2024-01-20T00:00:00Z',
  },
];

// Dummy Cities - Comprehensive Indonesian Cities (55 cities with varying distances)
export const DUMMY_CITIES: City[] = [
  // ========== JAWA (20 cities) ==========
  // DKI Jakarta & Sekitarnya - Jarak dekat 10-50 km
  { id: '1', name: 'Jakarta Pusat', latitude: -6.2088, longitude: 106.8456, province: 'DKI Jakarta', island: 'Jawa', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '2', name: 'Tangerang', latitude: -6.1783, longitude: 106.6319, province: 'Banten', island: 'Jawa', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '3', name: 'Bekasi', latitude: -6.2383, longitude: 106.9756, province: 'Jawa Barat', island: 'Jawa', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '4', name: 'Depok', latitude: -6.4025, longitude: 106.7942, province: 'Jawa Barat', island: 'Jawa', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '5', name: 'Bogor', latitude: -6.5950, longitude: 106.8167, province: 'Jawa Barat', island: 'Jawa', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  
  // Jawa Barat - Jarak sedang 100-200 km
  { id: '6', name: 'Bandung', latitude: -6.9175, longitude: 107.6191, province: 'Jawa Barat', island: 'Jawa', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '7', name: 'Cirebon', latitude: -6.7063, longitude: 108.5571, province: 'Jawa Barat', island: 'Jawa', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '8', name: 'Sukabumi', latitude: -6.9278, longitude: 106.9271, province: 'Jawa Barat', island: 'Jawa', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '9', name: 'Tasikmalaya', latitude: -7.3506, longitude: 108.2050, province: 'Jawa Barat', island: 'Jawa', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  
  // Jawa Tengah - Jarak sedang-jauh 200-500 km
  { id: '10', name: 'Semarang', latitude: -6.9667, longitude: 110.4167, province: 'Jawa Tengah', island: 'Jawa', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '11', name: 'Solo (Surakarta)', latitude: -7.5705, longitude: 110.8285, province: 'Jawa Tengah', island: 'Jawa', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '12', name: 'Tegal', latitude: -6.8694, longitude: 109.1402, province: 'Jawa Tengah', island: 'Jawa', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '13', name: 'Purwokerto', latitude: -7.4246, longitude: 109.2379, province: 'Jawa Tengah', island: 'Jawa', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  
  // DI Yogyakarta
  { id: '14', name: 'Yogyakarta', latitude: -7.7956, longitude: 110.3695, province: 'DI Yogyakarta', island: 'Jawa', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  
  // Jawa Timur - Jarak jauh 500-800 km
  { id: '15', name: 'Surabaya', latitude: -7.2575, longitude: 112.7521, province: 'Jawa Timur', island: 'Jawa', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '16', name: 'Malang', latitude: -7.9797, longitude: 112.6304, province: 'Jawa Timur', island: 'Jawa', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '17', name: 'Kediri', latitude: -7.8167, longitude: 112.0167, province: 'Jawa Timur', island: 'Jawa', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '18', name: 'Probolinggo', latitude: -7.7543, longitude: 113.2159, province: 'Jawa Timur', island: 'Jawa', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '19', name: 'Jember', latitude: -8.1667, longitude: 113.7000, province: 'Jawa Timur', island: 'Jawa', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '20', name: 'Banyuwangi', latitude: -8.2192, longitude: 114.3691, province: 'Jawa Timur', island: 'Jawa', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  
  // ========== SUMATERA (10 cities) ==========
  { id: '21', name: 'Banda Aceh', latitude: 5.5483, longitude: 95.3238, province: 'Aceh', island: 'Sumatera', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '22', name: 'Medan', latitude: 3.5952, longitude: 98.6722, province: 'Sumatera Utara', island: 'Sumatera', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '23', name: 'Pematang Siantar', latitude: 2.9667, longitude: 99.0667, province: 'Sumatera Utara', island: 'Sumatera', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '24', name: 'Padang', latitude: -0.9471, longitude: 100.4172, province: 'Sumatera Barat', island: 'Sumatera', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '25', name: 'Pekanbaru', latitude: 0.5071, longitude: 101.4478, province: 'Riau', island: 'Sumatera', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '26', name: 'Batam', latitude: 1.0456, longitude: 104.0305, province: 'Kepulauan Riau', island: 'Sumatera', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '27', name: 'Jambi', latitude: -1.6101, longitude: 103.6131, province: 'Jambi', island: 'Sumatera', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '28', name: 'Palembang', latitude: -2.9761, longitude: 104.7754, province: 'Sumatera Selatan', island: 'Sumatera', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '29', name: 'Bengkulu', latitude: -3.7928, longitude: 102.2608, province: 'Bengkulu', island: 'Sumatera', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '30', name: 'Bandar Lampung', latitude: -5.4292, longitude: 105.2625, province: 'Lampung', island: 'Sumatera', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  
  // ========== KALIMANTAN (7 cities) ==========
  { id: '31', name: 'Pontianak', latitude: -0.0263, longitude: 109.3425, province: 'Kalimantan Barat', island: 'Kalimantan', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '32', name: 'Singkawang', latitude: 0.9063, longitude: 108.9896, province: 'Kalimantan Barat', island: 'Kalimantan', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '33', name: 'Palangkaraya', latitude: -2.2089, longitude: 113.9213, province: 'Kalimantan Tengah', island: 'Kalimantan', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '34', name: 'Banjarmasin', latitude: -3.3194, longitude: 114.5906, province: 'Kalimantan Selatan', island: 'Kalimantan', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '35', name: 'Balikpapan', latitude: -1.2379, longitude: 116.8529, province: 'Kalimantan Timur', island: 'Kalimantan', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '36', name: 'Samarinda', latitude: -0.5022, longitude: 117.1536, province: 'Kalimantan Timur', island: 'Kalimantan', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '37', name: 'Tarakan', latitude: 3.3000, longitude: 117.6333, province: 'Kalimantan Utara', island: 'Kalimantan', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  
  // ========== SULAWESI (5 cities) ==========
  { id: '38', name: 'Manado', latitude: 1.4748, longitude: 124.8421, province: 'Sulawesi Utara', island: 'Sulawesi', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '39', name: 'Gorontalo', latitude: 0.5435, longitude: 123.0672, province: 'Gorontalo', island: 'Sulawesi', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '40', name: 'Palu', latitude: -0.8999, longitude: 119.8707, province: 'Sulawesi Tengah', island: 'Sulawesi', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '41', name: 'Makassar', latitude: -5.1477, longitude: 119.4327, province: 'Sulawesi Selatan', island: 'Sulawesi', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '42', name: 'Kendari', latitude: -3.9450, longitude: 122.5989, province: 'Sulawesi Tenggara', island: 'Sulawesi', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  
  // ========== BALI & NUSA TENGGARA (3 cities) ==========
  { id: '43', name: 'Denpasar', latitude: -8.6705, longitude: 115.2126, province: 'Bali', island: 'Bali', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '44', name: 'Mataram', latitude: -8.5833, longitude: 116.1167, province: 'Nusa Tenggara Barat', island: 'Nusa Tenggara', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '45', name: 'Kupang', latitude: -10.1718, longitude: 123.6075, province: 'Nusa Tenggara Timur', island: 'Nusa Tenggara', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  
  // ========== MALUKU (2 cities) ==========
  { id: '46', name: 'Ambon', latitude: -3.6954, longitude: 128.1814, province: 'Maluku', island: 'Maluku', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '47', name: 'Ternate', latitude: 0.7833, longitude: 127.3667, province: 'Maluku Utara', island: 'Maluku', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  
  // ========== PAPUA (3 cities) ==========
  { id: '48', name: 'Jayapura', latitude: -2.5489, longitude: 140.7182, province: 'Papua', island: 'Papua', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '49', name: 'Sorong', latitude: -0.8667, longitude: 131.2500, province: 'Papua Barat', island: 'Papua', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '50', name: 'Manokwari', latitude: -0.8618, longitude: 134.0640, province: 'Papua Barat', island: 'Papua', isInternational: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  
  // ========== INTERNATIONAL (5 cities) ==========
  { id: '51', name: 'Singapore', latitude: 1.3521, longitude: 103.8198, province: 'Singapore', island: 'Singapore', isInternational: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '52', name: 'Kuala Lumpur', latitude: 3.1390, longitude: 101.6869, province: 'Wilayah Persekutuan', island: 'Malaysia', isInternational: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '53', name: 'Bangkok', latitude: 13.7563, longitude: 100.5018, province: 'Bangkok', island: 'Thailand', isInternational: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '54', name: 'Manila', latitude: 14.5995, longitude: 120.9842, province: 'Metro Manila', island: 'Philippines', isInternational: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '55', name: 'Ho Chi Minh City', latitude: 10.8231, longitude: 106.6297, province: 'Ho Chi Minh', island: 'Vietnam', isInternational: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
];

// Dummy Business Trips
export const DUMMY_TRIPS: BusinessTrip[] = [
  {
    id: '1',
    userId: '2',
    userName: 'John Doe',
    originCityId: '1',
    originCityName: 'Jakarta Pusat',
    destinationCityId: '15',
    destinationCityName: 'Surabaya',
    departureDate: '2026-06-01',
    returnDate: '2026-06-03',
    duration: 3,
    distance: 664,
    category: 'DIFFERENT_PROVINCE',
    dailyAllowance: 250000,
    totalAllowance: 750000,
    currency: 'IDR',
    purpose: 'Meeting dengan klien di Surabaya',
    status: 'APPROVED',
    approvedBy: 'Jane Smith',
    approvedAt: '2026-05-25T10:30:00Z',
    createdAt: '2026-05-24T08:00:00Z',
    updatedAt: '2026-05-25T10:30:00Z',
  },
  {
    id: '2',
    userId: '2',
    userName: 'John Doe',
    originCityId: '1',
    originCityName: 'Jakarta Pusat',
    destinationCityId: '22',
    destinationCityName: 'Medan',
    departureDate: '2026-06-10',
    returnDate: '2026-06-12',
    duration: 3,
    distance: 1428,
    category: 'DIFFERENT_ISLAND',
    dailyAllowance: 300000,
    totalAllowance: 900000,
    currency: 'IDR',
    purpose: 'Training karyawan cabang Medan',
    status: 'PENDING',
    createdAt: '2026-05-28T14:20:00Z',
    updatedAt: '2026-05-28T14:20:00Z',
  },
  {
    id: '3',
    userId: '2',
    userName: 'John Doe',
    originCityId: '1',
    originCityName: 'Jakarta Pusat',
    destinationCityId: '51',
    destinationCityName: 'Singapore',
    departureDate: '2026-07-01',
    returnDate: '2026-07-05',
    duration: 5,
    distance: 890,
    category: 'INTERNATIONAL',
    dailyAllowance: 50,
    totalAllowance: 250,
    currency: 'USD',
    purpose: 'Konferensi internasional',
    status: 'PENDING',
    createdAt: '2026-05-29T09:15:00Z',
    updatedAt: '2026-05-29T09:15:00Z',
  },
];

// Dummy Activities
export const DUMMY_ACTIVITIES: Activity[] = [
  {
    id: '1',
    type: 'TRIP_CREATED',
    description: 'Pengajuan perjalanan dinas ke Singapore',
    user: 'John Doe',
    timestamp: '2026-05-29T09:15:00Z',
  },
  {
    id: '2',
    type: 'TRIP_CREATED',
    description: 'Pengajuan perjalanan dinas ke Medan',
    user: 'John Doe',
    timestamp: '2026-05-28T14:20:00Z',
  },
  {
    id: '3',
    type: 'TRIP_APPROVED',
    description: 'Perjalanan dinas ke Surabaya disetujui',
    user: 'Jane Smith',
    timestamp: '2026-05-25T10:30:00Z',
  },
  {
    id: '4',
    type: 'TRIP_CREATED',
    description: 'Pengajuan perjalanan dinas ke Surabaya',
    user: 'John Doe',
    timestamp: '2026-05-24T08:00:00Z',
  },
];

// Dummy Credentials
export const DUMMY_CREDENTIALS = {
  admin: { username: 'admin', password: 'admin123', userId: '1' },
  pegawai: { username: 'pegawai', password: 'pegawai123', userId: '2' },
  sdm: { username: 'sdm', password: 'sdm123', userId: '3' },
};
