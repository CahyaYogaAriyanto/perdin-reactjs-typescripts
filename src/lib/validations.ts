import { z } from 'zod';

// Login validation schema
export const loginSchema = z.object({
  username: z.string().min(1, 'Username wajib diisi'),
  password: z.string().min(1, 'Password wajib diisi'),
  rememberMe: z.boolean().optional(),
});

// City validation schema
export const citySchema = z.object({
  name: z.string().min(1, 'Nama kota wajib diisi'),
  latitude: z.coerce.number().min(-90, 'Latitude minimal -90').max(90, 'Latitude maksimal 90'),
  longitude: z.coerce.number().min(-180, 'Longitude minimal -180').max(180, 'Longitude maksimal 180'),
  province: z.string().min(1, 'Provinsi wajib diisi'),
  island: z.string().min(1, 'Pulau wajib diisi'),
  isInternational: z.boolean(),
});

// Business trip validation schema
export const businessTripSchema = z.object({
  originCityId: z.string().min(1, 'Kota asal wajib dipilih'),
  destinationCityId: z.string().min(1, 'Kota tujuan wajib dipilih'),
  departureDate: z.string().min(1, 'Tanggal berangkat wajib diisi'),
  returnDate: z.string().min(1, 'Tanggal pulang wajib diisi'),
  purpose: z.string().min(1, 'Tujuan perjalanan wajib diisi'),
}).refine((data) => {
  return data.originCityId !== data.destinationCityId;
}, {
  message: 'Kota asal dan tujuan tidak boleh sama',
  path: ['destinationCityId'],
}).refine((data) => {
  const departure = new Date(data.departureDate);
  const returnDate = new Date(data.returnDate);
  return returnDate >= departure;
}, {
  message: 'Tanggal pulang tidak boleh lebih awal dari tanggal berangkat',
  path: ['returnDate'],
}).refine((data) => {
  const departure = new Date(data.departureDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return departure >= today;
}, {
  message: 'Tanggal berangkat tidak boleh di masa lalu',
  path: ['departureDate'],
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type CityFormData = z.infer<typeof citySchema>;
export type BusinessTripFormData = z.infer<typeof businessTripSchema>;