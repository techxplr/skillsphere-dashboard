import { create } from 'zustand';

export interface Filters {
  salaryRange: [number, number];
  industry: string[];
  experience: string[];
  skills: string[];
  location: string[];
}

interface UIState {
  filters: Filters;
  setFilters: (newFilters: Partial<Filters>) => void;
  resetFilters: () => void;
}

const initialFilters: Filters = {
  salaryRange: [0, 5000000],
  industry: [],
  experience: [],
  skills: [],
  location: [],
};

export const useUIStore = create<UIState>((set) => ({
  filters: initialFilters,
  setFilters: (newFilters) => set(state => ({
    filters: { ...state.filters, ...newFilters }
  })),
  resetFilters: () => set({ filters: initialFilters }),
}));