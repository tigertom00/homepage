'use client';

import { Container } from '@/lib/containers';
import { useContainers } from '@/contexts/ContainerContext';
import { useFilter } from '@/contexts/FilterContext';
import ContainerCard from './ContainerCard';
import { Button } from '@/components/ui/button';
import { useContainerStatus } from '@/hooks/useContainerStatus';
import { RefreshCw } from 'lucide-react';

export default function ContainerGrid() {
  const { 
    getEnabledContainers,
  } = useContainers();
  
  const { filterState } = useFilter();
  const enabledContainers = getEnabledContainers();
  
  const { containerStatuses, refreshStatus } = useContainerStatus(enabledContainers);

  const filteredContainers = enabledContainers.filter(container => {
    const categoryMatch = filterState.selectedCategory === 'all' || container.category === filterState.selectedCategory;
    const locationMatch = filterState.selectedLocation === 'all' || container.location === filterState.selectedLocation;
    return categoryMatch && locationMatch;
  });

  const sortedContainers = [...filteredContainers].sort((a, b) => {
    let comparison = 0;
    
    switch (filterState.sortBy) {
      case 'name':
        comparison = a.displayName.localeCompare(b.displayName);
        break;
      case 'port':
        comparison = a.port - b.port;
        break;
      case 'location':
        comparison = a.location.localeCompare(b.location);
        break;
    }
    
    return filterState.sortOrder === 'asc' ? comparison : -comparison;
  });

  const handleRefreshAll = () => {
    refreshStatus();
  };

  return (
    <div className="space-y-6">
      {/* Refresh Button */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-muted-foreground">
          Showing {sortedContainers.length} of {enabledContainers.length} containers
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefreshAll}
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh All
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {sortedContainers.map((container) => (
          <ContainerCard 
            key={container.id} 
            container={container}
            status={containerStatuses[container.id]}
            onRefreshStatus={refreshStatus}
          />
        ))}
      </div>

      {sortedContainers.length === 0 && (
        <div className="text-center py-8">
          <div className="text-muted-foreground">No containers found matching the current filters.</div>
        </div>
      )}
    </div>
  );
}