'use client';

import { useContainers } from '@/contexts/ContainerContext';
import { useFilter } from '@/contexts/FilterContext';
import { Button } from '@/components/ui/button';
import { Filter } from 'lucide-react';

export default function FilterControlsWidget() {
  const { 
    getAllCategories, 
    getContainersByCategory, 
    getContainersByLocation,
    getEnabledContainers,
    getAllLocations 
  } = useContainers();
  
  const { 
    filterState, 
    setSelectedCategory, 
    setSelectedLocation, 
    setSortBy, 
    setSortOrder 
  } = useFilter();
  
  const categories = getAllCategories();
  const locations = getAllLocations();
  const enabledContainers = getEnabledContainers();

  const getCategoryCount = (category: string) => {
    if (category === 'all') return enabledContainers.length;
    return getContainersByCategory(category as any).length;
  };

  const getLocationCount = (location: string) => {
    if (location === 'all') return enabledContainers.length;
    return getContainersByLocation(location as any).length;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold flex items-center">
          <Filter className="w-5 h-5 mr-2" />
          Filter & Sort
        </h3>
        <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
          {enabledContainers.length} containers
        </div>
      </div>

      {/* Category Filters */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-muted-foreground">Categories</h4>
        <div className="flex flex-wrap gap-1">
          <Button
            variant={filterState.selectedCategory === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory('all')}
            className="h-7 px-2 text-xs"
          >
            All ({getCategoryCount('all')})
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              variant={filterState.selectedCategory === category ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="h-7 px-2 text-xs capitalize"
            >
              {category} ({getCategoryCount(category)})
            </Button>
          ))}
        </div>
      </div>

      {/* Location Filters */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-muted-foreground">Locations</h4>
        <div className="flex flex-wrap gap-1">
          <Button
            variant={filterState.selectedLocation === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedLocation('all')}
            className="h-7 px-2 text-xs"
          >
            All ({getLocationCount('all')})
          </Button>
          {locations.map((location) => (
            <Button
              key={location}
              variant={filterState.selectedLocation === location ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedLocation(location)}
              className="h-7 px-2 text-xs"
            >
              {location === 'nuc' ? 'NUC' : 
               location === 'zero' ? 'Zero' :
               location === 'rp2' ? 'RP2' :
               location === 'rp5' ? 'RP5' :
               location === 'other' ? 'Other' : location}
              ({getLocationCount(location)})
            </Button>
          ))}
        </div>
      </div>

      {/* Sorting Controls */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-muted-foreground">Sort By</h4>
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-1">
            <Button
              variant={filterState.sortBy === 'name' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSortBy('name')}
              className="h-7 px-2 text-xs"
            >
              Name
            </Button>
            <Button
              variant={filterState.sortBy === 'port' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSortBy('port')}
              className="h-7 px-2 text-xs"
            >
              Port
            </Button>
            <Button
              variant={filterState.sortBy === 'location' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSortBy('location')}
              className="h-7 px-2 text-xs"
            >
              Location
            </Button>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSortOrder(filterState.sortOrder === 'asc' ? 'desc' : 'asc')}
            className="h-7 w-7 p-0"
          >
            {filterState.sortOrder === 'asc' ? '↑' : '↓'}
          </Button>
        </div>
      </div>
    </div>
  );
}