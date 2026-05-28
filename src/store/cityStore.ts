import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { City, CityFormData } from '../types';
import { DUMMY_CITIES } from '../constants/dummy-data';

interface CityState {
  cities: City[];
  addCity: (data: CityFormData) => void;
  updateCity: (id: string, data: CityFormData) => void;
  deleteCity: (id: string) => void;
  getCityById: (id: string) => City | undefined;
}

export const useCityStore = create<CityState>()(
  persist(
    (set, get) => ({
      cities: DUMMY_CITIES,
      
      addCity: (data: CityFormData) => {
        const newCity: City = {
          id: Date.now().toString(),
          ...data,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        
        set((state) => ({
          cities: [...state.cities, newCity],
        }));
      },
      
      updateCity: (id: string, data: CityFormData) => {
        set((state) => ({
          cities: state.cities.map((city) =>
            city.id === id
              ? { ...city, ...data, updatedAt: new Date().toISOString() }
              : city
          ),
        }));
      },
      
      deleteCity: (id: string) => {
        set((state) => ({
          cities: state.cities.filter((city) => city.id !== id),
        }));
      },
      
      getCityById: (id: string) => {
        return get().cities.find((city) => city.id === id);
      },
    }),
    {
      name: 'city-storage',
    }
  )
);
