'use client';

import { useState, useEffect, useRef } from 'react';
import { Container } from '@/lib/containers';

export const useContainerStatus = (containers: Container[]) => {
  const [containerStatuses, setContainerStatuses] = useState<Record<string, 'online' | 'offline' | 'checking'>>(() => {
    // Initialize with default status for all containers to prevent hydration mismatch
    const initialStatuses: Record<string, 'online' | 'offline' | 'checking'> = {};
    containers.forEach(container => {
      initialStatuses[container.id] = 'checking';
    });
    return initialStatuses;
  });
  const containersRef = useRef(containers);
  
  // Update the ref when containers change
  useEffect(() => {
    containersRef.current = containers;
  }, [containers]);

  const checkContainerStatus = async (container: Container) => {
    // Skip status check if checkType is 'none'
    if (container.checkType === 'none') {
      setContainerStatuses(prev => ({ ...prev, [container.id]: 'online' }));
      return;
    }

    try {
      setContainerStatuses(prev => ({ ...prev, [container.id]: 'checking' }));
      
      // For UDP containers, we can only check if the host is reachable
      if (container.checkType === 'udp') {
        try {
          // Extract host from URL for UDP check
          const url = new URL(container.url);
          const host = url.hostname;
          
          // Try to ping the host using Image loading as a simple reachability test
          await new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = resolve;
            img.onerror = reject;
            img.src = `http://${host}/favicon.ico?` + Date.now();
            setTimeout(() => reject(new Error('Host timeout')), 3000);
          });
          setContainerStatuses(prev => ({ ...prev, [container.id]: 'online' }));
          return;
        } catch (error) {
          setContainerStatuses(prev => ({ ...prev, [container.id]: 'offline' }));
          return;
        }
      }
      
      // For TCP containers (default behavior)
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);
        
        const response = await fetch(container.url, {
          method: 'HEAD',
          signal: controller.signal,
          mode: 'cors'
        });
        clearTimeout(timeoutId);
        
        if (response.ok || response.status === 0) {
          setContainerStatuses(prev => ({ ...prev, [container.id]: 'online' }));
          return;
        }
      } catch (corsError) {
        // If CORS fails, try no-cors mode
        console.log(`CORS failed for ${container.url}, trying no-cors mode`);
      }
      
      // Fallback to no-cors mode (won't give status but can tell if reachable)
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);
        
        const response = await fetch(container.url, {
          method: 'HEAD',
          signal: controller.signal,
          mode: 'no-cors'
        });
        clearTimeout(timeoutId);
        
        // With no-cors, we can't read the status but if we get here, the host is reachable
        setContainerStatuses(prev => ({ ...prev, [container.id]: 'online' }));
        return;
      } catch (noCorsError) {
        // If no-cors also fails, try a simple ping using Image loading
        try {
          await new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = resolve;
            img.onerror = reject;
            img.src = container.url + '/favicon.ico?' + Date.now();
            setTimeout(() => reject(new Error('Image timeout')), 3000);
          });
          setContainerStatuses(prev => ({ ...prev, [container.id]: 'online' }));
          return;
        } catch (imgError) {
          // All methods failed
          setContainerStatuses(prev => ({ ...prev, [container.id]: 'offline' }));
        }
      }
    } catch (error) {
      console.log(`Status check failed for ${container.url}:`, error);
      setContainerStatuses(prev => ({ ...prev, [container.id]: 'offline' }));
    }
  };

  const checkAllContainersStatus = () => {
    containersRef.current.forEach(container => {
      if (container.enabled) {
        checkContainerStatus(container);
      }
    });
  };

  useEffect(() => {
    checkAllContainersStatus();
    
    // Check status every 30 seconds
    const interval = setInterval(checkAllContainersStatus, 30000);
    
    return () => clearInterval(interval);
  }, []); // Empty dependency array prevents infinite loop

  const refreshStatus = (containerId?: string) => {
    if (containerId) {
      const container = containersRef.current.find(c => c.id === containerId);
      if (container) {
        checkContainerStatus(container);
      }
    } else {
      checkAllContainersStatus();
    }
  };

  return {
    containerStatuses,
    refreshStatus
  };
};