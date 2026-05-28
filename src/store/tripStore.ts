import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { BusinessTrip, BusinessTripFormData, Activity } from '../types';
import { DUMMY_TRIPS, DUMMY_ACTIVITIES } from '../constants/dummy-data';
import { useCityStore } from './cityStore';
import { useAuthStore } from './authStore';
import { calculateDistance } from '../utils/distance';
import { calculateAllowance } from '../utils/allowance';
import { calculateDuration } from '../utils/date';

interface TripState {
  trips: BusinessTrip[];
  activities: Activity[];
  addTrip: (data: BusinessTripFormData) => void;
  approveTrip: (id: string, notes?: string) => void;
  rejectTrip: (id: string, reason: string) => void;
  getTripById: (id: string) => BusinessTrip | undefined;
  getTripsByUserId: (userId: string) => BusinessTrip[];
  getPendingTrips: () => BusinessTrip[];
}

export const useTripStore = create<TripState>()(
  persist(
    (set, get) => ({
      trips: DUMMY_TRIPS,
      activities: DUMMY_ACTIVITIES,
      
      addTrip: (data: BusinessTripFormData) => {
        const { getCityById } = useCityStore.getState();
        const { user } = useAuthStore.getState();
        
        if (!user) return;
        
        const originCity = getCityById(data.originCityId);
        const destinationCity = getCityById(data.destinationCityId);
        
        if (!originCity || !destinationCity) return;
        
        // Calculate distance
        const distance = calculateDistance(
          originCity.latitude,
          originCity.longitude,
          destinationCity.latitude,
          destinationCity.longitude
        );
        
        // Calculate duration
        const duration = calculateDuration(data.departureDate, data.returnDate);
        
        // Calculate allowance
        const { category, dailyAllowance, totalAllowance, currency } = calculateAllowance(
          distance,
          duration,
          originCity,
          destinationCity
        );
        
        const newTrip: BusinessTrip = {
          id: Date.now().toString(),
          userId: user.id,
          userName: user.name,
          originCityId: originCity.id,
          originCityName: originCity.name,
          destinationCityId: destinationCity.id,
          destinationCityName: destinationCity.name,
          departureDate: data.departureDate,
          returnDate: data.returnDate,
          duration,
          distance,
          category,
          dailyAllowance,
          totalAllowance,
          currency,
          purpose: data.purpose,
          status: 'PENDING',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        
        const newActivity: Activity = {
          id: Date.now().toString(),
          type: 'TRIP_CREATED',
          description: `Pengajuan perjalanan dinas ke ${destinationCity.name}`,
          user: user.name,
          timestamp: new Date().toISOString(),
        };
        
        set((state) => ({
          trips: [newTrip, ...state.trips],
          activities: [newActivity, ...state.activities],
        }));
      },
      
      approveTrip: (id: string, notes?: string) => {
        const { user } = useAuthStore.getState();
        if (!user) return;
        
        set((state) => {
          const trip = state.trips.find((t) => t.id === id);
          if (!trip) return state;
          
          const newActivity: Activity = {
            id: Date.now().toString(),
            type: 'TRIP_APPROVED',
            description: `Perjalanan dinas ke ${trip.destinationCityName} disetujui`,
            user: user.name,
            timestamp: new Date().toISOString(),
          };
          
          return {
            trips: state.trips.map((trip) =>
              trip.id === id
                ? {
                    ...trip,
                    status: 'APPROVED' as const,
                    approvedBy: user.name,
                    approvedAt: new Date().toISOString(),
                    notes,
                    updatedAt: new Date().toISOString(),
                  }
                : trip
            ),
            activities: [newActivity, ...state.activities],
          };
        });
      },
      
      rejectTrip: (id: string, reason: string) => {
        const { user } = useAuthStore.getState();
        if (!user) return;
        
        set((state) => {
          const trip = state.trips.find((t) => t.id === id);
          if (!trip) return state;
          
          const newActivity: Activity = {
            id: Date.now().toString(),
            type: 'TRIP_REJECTED',
            description: `Perjalanan dinas ke ${trip.destinationCityName} ditolak`,
            user: user.name,
            timestamp: new Date().toISOString(),
          };
          
          return {
            trips: state.trips.map((trip) =>
              trip.id === id
                ? {
                    ...trip,
                    status: 'REJECTED' as const,
                    rejectionReason: reason,
                    updatedAt: new Date().toISOString(),
                  }
                : trip
            ),
            activities: [newActivity, ...state.activities],
          };
        });
      },
      
      getTripById: (id: string) => {
        return get().trips.find((trip) => trip.id === id);
      },
      
      getTripsByUserId: (userId: string) => {
        return get().trips.filter((trip) => trip.userId === userId);
      },
      
      getPendingTrips: () => {
        return get().trips.filter((trip) => trip.status === 'PENDING');
      },
    }),
    {
      name: 'trip-storage',
    }
  )
);
