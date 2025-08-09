'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface FilterState {
  selectedCategory: string;
  selectedLocation: string;
  sortBy: 'name' | 'port' | 'location';
  sortOrder: 'asc' | 'desc';
}

interface FilterContextType {
  filterState: FilterState;
  setSelectedCategory: (category: string) => void;
  setSelectedLocation: (location: string) => void;
  setSortBy: (sort: 'name' | 'port' | 'location') => void;
  setSortOrder: (order: 'asc' | 'desc') => void;
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [filterState, setFilterState] = useState<FilterState>({
    selectedCategory: 'all',
    selectedLocation: 'all',
    sortBy: 'name',
    sortOrder: 'asc'
  });

  const setSelectedCategory = (category: string) => {
    setFilterState(prev => ({ ...prev, selectedCategory: category }));
  };

  const setSelectedLocation = (location: string) => {
    setFilterState(prev => ({ ...prev, selectedLocation: location }));
  };

  const setSortBy = (sort: 'name' | 'port' | 'location') => {
    setFilterState(prev => ({ ...prev, sortBy: sort }));
  };

  const setSortOrder = (order: 'asc' | 'desc') => {
    setFilterState(prev => ({ ...prev, sortOrder: order }));
  };

  return (
    <FilterContext.Provider value={{
      filterState,
      setSelectedCategory,
      setSelectedLocation,
      setSortBy,
      setSortOrder
    }}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilter() {
  const context = useContext(FilterContext);
  if (context === undefined) {
    throw new Error('useFilter must be used within a FilterProvider');
  }
  return context;
}