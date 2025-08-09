'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useContainers } from '@/contexts/ContainerContext';
import { useContainerStatus } from '@/hooks/useContainerStatus';
import { Server, Monitor, Cpu, Home, HardDrive, Activity } from 'lucide-react';

export default function ContainerStatsWidget() {
  const { getContainersByLocation, getEnabledContainers } = useContainers();
  const enabledContainers = getEnabledContainers();
  const { containerStatuses } = useContainerStatus(enabledContainers);

  const locations = ['nuc', 'zero', 'rp2', 'rp5', 'other'] as const;

  const getLocationStats = (location: string) => {
    const locationContainers = getContainersByLocation(location as any);
    const onlineCount = locationContainers.filter(container => 
      containerStatuses[container.id] === 'online'
    ).length;
    const totalCount = locationContainers.length;
    
    return { onlineCount, totalCount };
  };

  const getLocationIcon = (location: string) => {
    switch (location) {
      case 'nuc':
        return <Server className="w-5 h-5" />;
      case 'zero':
        return <Monitor className="w-5 h-5" />;
      case 'rp2':
      case 'rp5':
        return <Cpu className="w-5 h-5" />;
      case 'other':
        return <HardDrive className="w-5 h-5" />;
      default:
        return <Home className="w-5 h-5" />;
    }
  };

  const getLocationName = (location: string) => {
    switch (location) {
      case 'nuc':
        return 'NUC';
      case 'zero':
        return 'Zero';
      case 'rp2':
        return 'RP2';
      case 'rp5':
        return 'RP5';
      case 'other':
        return 'Other';
      default:
        return location;
    }
  };

  const getLocationColor = (location: string) => {
    switch (location) {
      case 'nuc':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'zero':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'rp2':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'rp5':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'other':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const totalContainers = enabledContainers.length;
  const totalOnline = enabledContainers.filter(c => containerStatuses[c.id] === 'online').length;
  const overallHealth = totalContainers > 0 ? Math.round((totalOnline / totalContainers) * 100) : 0;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center space-x-2 text-base">
          <Activity className="w-4 h-4" />
          <span>Container Statistics</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Overall Stats - Horizontal */}
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-2 bg-muted/50 rounded-lg">
            <div className="text-lg font-bold text-primary">{totalContainers}</div>
            <div className="text-xs text-muted-foreground">Total</div>
          </div>
          <div className="text-center p-2 bg-muted/50 rounded-lg">
            <div className="text-lg font-bold text-green-600">{totalOnline}</div>
            <div className="text-xs text-muted-foreground">Online</div>
          </div>
          <div className="text-center p-2 bg-muted/50 rounded-lg">
            <div className="text-lg font-bold text-blue-600">{overallHealth}%</div>
            <div className="text-xs text-muted-foreground">Health</div>
          </div>
        </div>

        {/* Overall Health Bar */}
        <div className="space-y-1">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
            <div 
              className="bg-green-500 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${overallHealth}%` }}
            />
          </div>
        </div>

        {/* Location Stats - Horizontal Scroll */}
        <div className="space-y-2">
          <h4 className="text-xs font-medium text-muted-foreground">By Location</h4>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {locations.map((location) => {
              const { onlineCount, totalCount } = getLocationStats(location);
              const health = totalCount > 0 ? Math.round((onlineCount / totalCount) * 100) : 0;
              
              if (totalCount === 0) return null;

              return (
                <div key={location} className="flex-shrink-0 flex items-center space-x-2 p-2 bg-card border rounded-lg min-w-fit">
                  <div className={`p-1 rounded ${getLocationColor(location)}`}>
                    {getLocationIcon(location)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium truncate">{getLocationName(location)}</div>
                    <div className="flex items-center space-x-1">
                      <span className="text-xs text-muted-foreground">
                        {onlineCount}/{totalCount}
                      </span>
                      <span className="text-xs font-medium">{health}%</span>
                    </div>
                  </div>
                  <div className="w-8 bg-gray-200 dark:bg-gray-700 rounded-full h-1">
                    <div 
                      className={`h-1 rounded-full ${
                        health === 100 ? 'bg-green-500' : 
                        health >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${health}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}