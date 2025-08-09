'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Container, containers as initialContainers } from '@/lib/containers';
import { getContainerUrl } from '@/lib/config';

interface ContainerContextType {
  containers: Container[];
  toggleContainerEnabled: (containerId: string) => void;
  addContainer: (container: Omit<Container, 'id'>) => void;
  removeContainer: (containerId: string) => void;
  resetContainers: () => void;
  refreshNucUrls: () => void;
  getContainersByCategory: (category: Container['category']) => Container[];
  getContainersByLocation: (location: Container['location']) => Container[];
  getEnabledContainers: () => Container[];
  getAllCategories: () => string[];
  getAllLocations: () => string[];
}

const ContainerContext = createContext<ContainerContextType | undefined>(undefined);

export const useContainers = () => {
  const context = useContext(ContainerContext);
  if (!context) {
    throw new Error('useContainers must be used within a ContainerProvider');
  }
  return context;
};

export const ContainerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [containers, setContainers] = useState<Container[]>(() => {
    // Load containers from localStorage on initial render
    if (typeof window !== 'undefined') {
      const savedContainers = localStorage.getItem('containers');
      if (savedContainers) {
        try {
          const parsed = JSON.parse(savedContainers);
          // Ensure we have all required fields and merge with initial containers
          return parsed.map((saved: any) => {
            const initial = initialContainers.find(init => init.id === saved.id);
            const container = {
              ...initial,
              ...saved,
              // Ensure required fields
              id: saved.id || initial?.id || `custom_${Date.now()}`,
              enabled: saved.enabled !== undefined ? saved.enabled : true,
              location: saved.location || initial?.location || 'nuc'
            };
            
            // Regenerate URL for NUC containers to use current base URL
            if (container.location === 'nuc' && initial && container.port) {
              container.url = getContainerUrl(container.port);
            }
            
            return container;
          });
        } catch (error) {
          console.error('Failed to parse saved containers:', error);
          return initialContainers;
        }
      }
    }
    return initialContainers;
  });

  // Save containers to localStorage whenever they change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('containers', JSON.stringify(containers));
    }
  }, [containers]);

  const toggleContainerEnabled = (containerId: string) => {
    setContainers(prevContainers =>
      prevContainers.map(container =>
        container.id === containerId
          ? { ...container, enabled: !container.enabled }
          : container
      )
    );
  };

  const addContainer = (container: Omit<Container, 'id'>) => {
    const newContainer: Container = {
      ...container,
      id: `custom_${Date.now()}`
    };
    setContainers(prevContainers => [...prevContainers, newContainer]);
  };

  const removeContainer = (containerId: string) => {
    setContainers(prevContainers =>
      prevContainers.filter(container => container.id !== containerId)
    );
  };

  const resetContainers = () => {
    if (confirm('Are you sure you want to reset all containers to default? This will remove all custom containers and settings.')) {
      setContainers(initialContainers);
      localStorage.removeItem('containers');
    }
  };

  const refreshNucUrls = () => {
    setContainers(prevContainers =>
      prevContainers.map(container => {
        if (container.location === 'nuc') {
          return {
            ...container,
            url: getContainerUrl(container.port)
          };
        }
        return container;
      })
    );
  };

  const getContainersByCategory = (category: Container['category']) => {
    return containers.filter(container => container.category === category && container.enabled);
  };

  const getContainersByLocation = (location: Container['location']) => {
    return containers.filter(container => container.location === location && container.enabled);
  };

  const getEnabledContainers = () => {
    return containers.filter(container => container.enabled);
  };

  const getAllCategories = () => {
    const categories = [...new Set(containers.map(container => container.category))];
    return categories;
  };

  const getAllLocations = () => {
    const locations = [...new Set(containers.map(container => container.location))];
    return locations;
  };

  const value: ContainerContextType = {
    containers,
    toggleContainerEnabled,
    addContainer,
    removeContainer,
    resetContainers,
    refreshNucUrls,
    getContainersByCategory,
    getContainersByLocation,
    getEnabledContainers,
    getAllCategories,
    getAllLocations
  };

  return (
    <ContainerContext.Provider value={value}>
      {children}
    </ContainerContext.Provider>
  );
};