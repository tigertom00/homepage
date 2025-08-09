'use client';

import { Container } from '@/lib/containers';
import { useContainers } from '@/contexts/ContainerContext';
import ContainerCard from './ContainerCard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { useContainerStatus } from '@/hooks/useContainerStatus';
import { 
  Server, 
  Monitor, 
  Cpu, 
  Home, 
  RefreshCw, 
  Wifi, 
  WifiOff, 
  Loader2,
  Activity,
  HardDrive
} from 'lucide-react';

interface LocationInfo {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  borderColor: string;
}

const locationInfo: Record<string, LocationInfo> = {
  nuc: {
    id: 'nuc',
    name: 'NUC',
    description: 'Main server hosting core services',
    icon: <Server className="w-5 h-5" />,
    color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    borderColor: 'border-blue-200 dark:border-blue-800'
  },
  zero: {
    id: 'zero',
    name: 'Zero (Desktop)',
    description: 'Desktop workstation with GPU acceleration',
    icon: <Monitor className="w-5 h-5" />,
    color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    borderColor: 'border-green-200 dark:border-green-800'
  },
  rp2: {
    id: 'rp2',
    name: 'Raspberry Pi 2',
    description: 'Network services and monitoring',
    icon: <Cpu className="w-5 h-5" />,
    color: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
    borderColor: 'border-orange-200 dark:border-orange-800'
  },
  rp5: {
    id: 'rp5',
    name: 'Raspberry Pi 5',
    description: 'Home automation and smart home',
    icon: <Home className="w-5 h-5" />,
    color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    borderColor: 'border-purple-200 dark:border-purple-800'
  },
  other: {
    id: 'other',
    name: 'Other Devices',
    description: 'Additional systems and services',
    icon: <HardDrive className="w-5 h-5" />,
    color: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
    borderColor: 'border-gray-200 dark:border-gray-800'
  }
};

export default function InfrastructureView() {
  const { getContainersByLocation, getEnabledContainers } = useContainers();
  const enabledContainers = getEnabledContainers();
  const { containerStatuses, refreshStatus } = useContainerStatus(enabledContainers);

  const locations = ['nuc', 'zero', 'rp2', 'rp5', 'other'] as const;
  
  const handleRefreshAll = () => {
    refreshStatus();
  };

  const getLocationStats = (location: string) => {
    const locationContainers = getContainersByLocation(location as Container['location']);
    const onlineCount = locationContainers.filter(container => 
      containerStatuses[container.id] === 'online'
    ).length;
    const totalCount = locationContainers.length;
    
    return { onlineCount, totalCount };
  };

  const getLocationStatusIcon = (location: string) => {
    const { onlineCount, totalCount } = getLocationStats(location);
    
    if (totalCount === 0) {
      return <WifiOff className="w-4 h-4 text-gray-400" />;
    }
    
    if (onlineCount === totalCount) {
      return <Wifi className="w-4 h-4 text-green-500" />;
    } else if (onlineCount > 0) {
      return <Activity className="w-4 h-4 text-yellow-500" />;
    } else {
      return <WifiOff className="w-4 h-4 text-red-500" />;
    }
  };

  const isLocationChecking = (location: string) => {
    const locationContainers = getContainersByLocation(location as Container['location']);
    return locationContainers.some(container => 
      containerStatuses[container.id] === 'checking'
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Infrastructure Overview
          </h2>
          <p className="text-muted-foreground">
            Monitor your containers across all locations
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefreshAll}
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh All Status
        </Button>
      </div>

      {/* Location Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {locations.map((location) => {
          const info = locationInfo[location];
          const locationContainers = getContainersByLocation(location as Container['location']);
          const { onlineCount, totalCount } = getLocationStats(location);
          const checking = isLocationChecking(location);

          return (
            <Card key={location} className={`border-2 ${info.borderColor}`}>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${info.color}`}>
                      {info.icon}
                    </div>
                    <div>
                      <CardTitle className="text-lg flex items-center space-x-2">
                        <span>{info.name}</span>
                        {checking ? (
                          <Loader2 className="w-4 h-4 text-yellow-500 animate-spin" />
                        ) : (
                          getLocationStatusIcon(location)
                        )}
                      </CardTitle>
                      <CardDescription>{info.description}</CardDescription>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">
                      {onlineCount}/{totalCount} Online
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {totalCount > 0 ? `${Math.round((onlineCount / totalCount) * 100)}%` : 'N/A'}
                    </div>
                  </div>
                </div>
                
                {/* Status Bar */}
                {totalCount > 0 && (
                  <div className="mt-3">
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(onlineCount / totalCount) * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </CardHeader>
              
              <CardContent className="pt-0">
                {locationContainers.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {locationContainers.map((container) => (
                      <ContainerCard
                        key={container.id}
                        container={container}
                        status={containerStatuses[container.id]}
                        onRefreshStatus={refreshStatus}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <div className="text-4xl mb-2">📦</div>
                    <p>No containers deployed on this location</p>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Summary Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Cpu className="w-5 h-5" />
            <span>Infrastructure Summary</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {locations.map((location) => {
              const info = locationInfo[location];
              const { onlineCount, totalCount } = getLocationStats(location);
              
              return (
                <div key={location} className="text-center">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${info.color} mb-2`}>
                    {info.icon}
                  </div>
                  <div className="text-sm font-medium">{info.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {onlineCount}/{totalCount} services
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className="mt-6 pt-4 border-t">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Total Services Across Infrastructure</span>
              <span className="font-medium">
                {enabledContainers.length} containers
              </span>
            </div>
            <div className="flex items-center justify-between text-sm mt-1">
              <span className="text-muted-foreground">Overall Health</span>
              <span className="font-medium">
                {Math.round((enabledContainers.filter(c => containerStatuses[c.id] === 'online').length / enabledContainers.length) * 100) || 0}%
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}