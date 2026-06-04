// User Types
export type UserRole = 'ADMIN' | 'PEGAWAI' | 'SDM';

export interface User {
  id: string;
  username: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  createdAt: string;
}

// City Types
export interface City {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  province: string;
  island: string;
  isInternational: boolean;
  createdAt: string;
  updatedAt: string;
}

// Business Trip Types
export type TripStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type TripCategory = 'SAME_PROVINCE' | 'DIFFERENT_PROVINCE' | 'DIFFERENT_ISLAND' | 'INTERNATIONAL';

export interface BusinessTrip {
  id: string;
  userId: string;
  userName: string;
  originCityId: string;
  originCityName: string;
  destinationCityId: string;
  destinationCityName: string;
  departureDate: string;
  returnDate: string;
  duration: number;
  distance: number;
  category: TripCategory;
  dailyAllowance: number;
  totalAllowance: number;
  currency: 'IDR' | 'USD';
  purpose: string;
  status: TripStatus;
  notes?: string;
  approvedBy?: string;
  approvedAt?: string;
  rejectionReason?: string;
  createdAt: string;
  updatedAt: string;
}

// Form Types
export interface BusinessTripFormData {
  originCityId: string;
  destinationCityId: string;
  departureDate: string;
  returnDate: string;
  purpose: string;
}

export interface CityFormData {
  name: string;
  latitude: number;
  longitude: number;
  province: string;
  island: string;
  isInternational: boolean;
}

export interface LoginFormData {
  username: string;
  password: string;
  rememberMe: boolean;
}

// Statistics Types
export interface DashboardStats {
  totalTrips: number;
  pendingTrips: number;
  approvedTrips: number;
  rejectedTrips: number;
  totalCities: number;
  totalUsers: number;
}

// Activity Types
export interface Activity {
  id: string;
  type: 'TRIP_CREATED' | 'TRIP_APPROVED' | 'TRIP_REJECTED' | 'CITY_ADDED' | 'USER_ADDED';
  description: string;
  user: string;
  timestamp: string;
}

export type StatCard = {
  title: string;
  value: any;
  icon: any;
  color: string;
  trend: string;
  isImage?: boolean;
};
