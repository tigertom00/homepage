'use client';

import { useState, useEffect } from 'react';
import { Container } from '@/lib/containers';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, RefreshCw, Wifi, WifiOff, Loader2, Globe } from 'lucide-react';

interface ContainerCardProps {
  container: Container;
  status?: 'online' | 'offline' | 'checking';
  onRefreshStatus?: (containerId: string) => void;
}

export default function ContainerCard({ container, status, onRefreshStatus }: ContainerCardProps) {
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleContainerClick = () => {
    if (typeof window !== 'undefined') {
      window.open(container.url, '_blank');
    }
  };

  const handleSubdomainClick = () => {
    if (typeof window !== 'undefined' && container.subdomain) {
      window.open(`https://${container.subdomain}`, '_blank');
    }
  };

  const handleRefreshClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onRefreshStatus) {
      onRefreshStatus(container.id);
    }
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      media: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      productivity: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      system: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
      network: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      development: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      other: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
    };
    return colors[category as keyof typeof colors] || colors.other;
  };

  const getLocationColor = (location: string) => {
    const colors = {
      nuc: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      zero: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      rp2: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      rp5: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      other: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
    };
    return colors[location as keyof typeof colors] || colors.other;
  };

  const getLocationDisplayName = (location: string) => {
    const names = {
      nuc: 'NUC',
      zero: 'Zero',
      rp2: 'RP2',
      rp5: 'RP5',
      other: 'Other'
    };
    return names[location as keyof typeof names] || location;
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'online':
        return <Wifi className="w-4 h-4 text-green-500" />;
      case 'offline':
        return <WifiOff className="w-4 h-4 text-red-500" />;
      case 'checking':
        return <Loader2 className="w-4 h-4 text-yellow-500 animate-spin" />;
      default:
        return <WifiOff className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'online':
        return 'bg-green-500';
      case 'offline':
        return 'bg-red-500';
      case 'checking':
        return 'bg-yellow-500';
      default:
        return 'bg-gray-400';
    }
  };

  // Safely get secondary ports count
  const secondaryPortsCount = container.secondaryPorts ? container.secondaryPorts.length : 0;
  const hasSecondaryPorts = secondaryPortsCount > 0;
  const hasWebUI = container.hasWebUI !== false; // true if undefined or true
  const hasSubdomain = !!container.subdomain;

  // During server rendering, show a simplified version to avoid hydration issues
  if (!isClient) {
    return (
      <Card className="h-full hover:shadow-lg transition-shadow duration-200 cursor-pointer group">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="text-3xl">{container.icon}</div>
              <div className={`w-3 h-3 rounded-full ${getStatusColor()}`} />
            </div>
            <div className="flex items-center space-x-2">
              <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(container.category)}`}>
                {container.category}
              </span>
              <span className={`text-xs px-2 py-1 rounded-full ${getLocationColor(container.location)}`}>
                {getLocationDisplayName(container.location)}
              </span>
            </div>
          </div>
          <CardTitle className="text-lg group-hover:text-primary transition-colors flex items-center justify-between">
            {container.displayName}
            {getStatusIcon()}
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <CardDescription className="text-sm mb-4 line-clamp-2">
            {container.description}
          </CardDescription>
          
          <div className="space-y-2">
            {/* Port info */}
            <div className="text-xs text-muted-foreground">
              Port: {container.port}
              {hasSecondaryPorts && (
                <span className="ml-1">
                  (+{secondaryPortsCount})
                </span>
              )}
              {!hasWebUI && (
                <span className="ml-2 text-orange-600">No Web UI</span>
              )}
            </div>
            
            {/* Secondary ports info */}
            {hasSecondaryPorts && (
              <div className="text-xs text-muted-foreground">
                Additional ports: {container.secondaryPorts?.join(', ')}
              </div>
            )}
            
            {/* Subdomain info */}
            {hasSubdomain && (
              <div className="text-xs text-muted-foreground flex items-center">
                <Globe className="w-3 h-3 mr-1" />
                {container.subdomain}
                {!hasWebUI && (
                  <span className="ml-2 text-orange-600">No Web UI</span>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full hover:shadow-lg transition-shadow duration-200 cursor-pointer group">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="text-3xl">{container.icon}</div>
            <div className={`w-3 h-3 rounded-full ${getStatusColor()}`} />
          </div>
          <div className="flex items-center space-x-2">
            <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(container.category)}`}>
              {container.category}
            </span>
            <span className={`text-xs px-2 py-1 rounded-full ${getLocationColor(container.location)}`}>
              {getLocationDisplayName(container.location)}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRefreshClick}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <RefreshCw className="w-3 h-3" />
            </Button>
          </div>
        </div>
        <CardTitle className="text-lg group-hover:text-primary transition-colors flex items-center justify-between">
          {container.displayName}
          {getStatusIcon()}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <CardDescription className="text-sm mb-4 line-clamp-2">
          {container.description}
        </CardDescription>
        
        {/* Links Section */}
        <div className="space-y-2">
          {/* Main Link - Only show if hasWebUI is true or undefined */}
          {hasWebUI && (
            <div className="flex items-center justify-between">
              <div className="text-xs text-muted-foreground">
                Port: {container.port}
                {hasSecondaryPorts && (
                  <span className="ml-1">
                    (+{secondaryPortsCount})
                  </span>
                )}
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleContainerClick}
                className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors text-xs"
                disabled={status === 'offline'}
              >
                <ExternalLink className="w-3 h-3 mr-1" />
                Local
              </Button>
            </div>
          )}
          
          {/* Port info for containers without Web UI */}
          {!hasWebUI && (
            <div className="text-xs text-muted-foreground">
              Port: {container.port}
              {hasSecondaryPorts && (
                <span className="ml-1">
                  (+{secondaryPortsCount})
                </span>
              )}
              <span className="ml-2 text-orange-600">No Web UI</span>
            </div>
          )}
          
          {/* Secondary Ports (if available) */}
          {hasSecondaryPorts && (
            <div className="text-xs text-muted-foreground">
              Additional ports: {container.secondaryPorts?.join(', ')}
            </div>
          )}
          
          {/* Subdomain Link (if available) - Only show if hasWebUI is true or undefined */}
          {hasSubdomain && hasWebUI && (
            <div className="flex items-center justify-between">
              <div className="text-xs text-muted-foreground flex items-center">
                <Globe className="w-3 h-3 mr-1" />
                {container.subdomain}
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleSubdomainClick}
                className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors text-xs"
                disabled={status === 'offline'}
              >
                <ExternalLink className="w-3 h-3 mr-1" />
                Public
              </Button>
            </div>
          )}
          
          {/* Subdomain info for containers without Web UI */}
          {hasSubdomain && !hasWebUI && (
            <div className="text-xs text-muted-foreground flex items-center">
              <Globe className="w-3 h-3 mr-1" />
              {container.subdomain}
              <span className="ml-2 text-orange-600">No Web UI</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}