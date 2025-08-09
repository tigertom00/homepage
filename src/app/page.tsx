'use client';

import DateTimeWidget from '@/components/DateTimeWidget';
import WeatherWidget from '@/components/WeatherWidget';
import ThemeSelector from '@/components/ThemeSelector';
import ContainerStatsWidget from '@/components/ContainerStatsWidget';
import FilterControlsWidget from '@/components/FilterControlsWidget';
import ContainerGrid from '@/components/ContainerGrid';
import ContainerManager from '@/components/ContainerManager';
import InfrastructureView from '@/components/InfrastructureView';
import DarkModeToggle from '@/components/DarkModeToggle';
import { FilterProvider } from '@/contexts/FilterContext';
import { Button } from '@/components/ui/button';
import { Settings, Home, Grid3X3, Package, Server } from 'lucide-react';
import { useState } from 'react';
import { useContainers } from '@/contexts/ContainerContext';
import { defaultConfig } from '@/lib/config';

export default function HomePage() {
  const [showSettings, setShowSettings] = useState(false);
  const [showContainerManager, setShowContainerManager] = useState(false);
  const [viewMode, setViewMode] = useState<'category' | 'infrastructure'>('category');
  const { getEnabledContainers } = useContainers();
  const enabledContainers = getEnabledContainers();

  return (
    <FilterProvider>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">🏠</div>
                <div>
                  <h1 className="text-2xl font-bold text-foreground">{defaultConfig.siteName}</h1>
                  <p className="text-sm text-muted-foreground">{defaultConfig.siteDescription}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <DarkModeToggle />
                <Button
                  variant={viewMode === 'infrastructure' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('infrastructure')}
                >
                  <Server className="w-4 h-4 mr-2" />
                  Infrastructure
                </Button>
                <Button
                  variant={viewMode === 'category' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('category')}
                >
                  <Grid3X3 className="w-4 h-4 mr-2" />
                  Categories
                </Button>
                <Button
                  variant={showContainerManager ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setShowContainerManager(!showContainerManager)}
                >
                  <Package className="w-4 h-4 mr-2" />
                  Manage
                </Button>
                <Button
                  variant={showSettings ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setShowSettings(!showSettings)}
                >
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-6">
          {/* Container Manager */}
          {showContainerManager && (
            <div className="bg-card border rounded-lg p-6 mb-8 shadow-sm">
              <ContainerManager onClose={() => setShowContainerManager(false)} />
            </div>
          )}

          {/* Widgets Section - New Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-8">
            {/* Left Column - DateTime & Weather */}
            <div className="lg:col-span-3 space-y-4">
              {defaultConfig.enableDateTimeWidget && (
                <DateTimeWidget />
              )}
              {defaultConfig.enableWeatherWidget && (
                <WeatherWidget />
              )}
            </div>

            {/* Middle Column - Horizontal Container Stats */}
            <div className="lg:col-span-6">
              <ContainerStatsWidget />
            </div>

            {/* Right Column - Filter Controls */}
            <div className="lg:col-span-3">
              <FilterControlsWidget />
            </div>
          </div>

          {/* Settings Panel */}
          {showSettings && (
            <div className="bg-card border rounded-lg p-6 mb-8 shadow-sm">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <Settings className="w-5 h-5 mr-2" />
                Dashboard Settings
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium mb-2">Container URLs</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    To change container URLs, edit the configuration in:
                  </p>
                  <code className="text-xs bg-muted px-2 py-1 rounded">
                    src/lib/config.ts
                  </code>
                  <p className="text-xs text-muted-foreground mt-2">
                    Change the <code className="bg-muted px-1 rounded">baseUrl</code> property to update all container URLs at once.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-medium mb-2">Theme Customization</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Use the theme selector below to change the primary color scheme.
                  </p>
                  <div className="mb-4">
                    <ThemeSelector />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Theme preferences are saved in your browser's local storage.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-medium mb-2">Widget Configuration</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Enable or disable widgets in the configuration file:
                  </p>
                  <code className="text-xs bg-muted px-2 py-1 rounded">
                    src/lib/config.ts
                  </code>
                  <p className="text-xs text-muted-foreground mt-2">
                    Toggle <code className="bg-muted px-1 rounded">enableWeatherWidget</code>, <code className="bg-muted px-1 rounded">enableDateTimeWidget</code>, and <code className="bg-muted px-1 rounded">enableThemeSelector</code>.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-medium mb-2">Current Configuration</h3>
                  <div className="text-xs text-muted-foreground space-y-1">
                    <div><strong>Base URL:</strong> {defaultConfig.baseUrl}</div>
                    <div><strong>Weather Location:</strong> {defaultConfig.weatherLocation}</div>
                    <div><strong>Weather Widget:</strong> {defaultConfig.enableWeatherWidget ? 'Enabled' : 'Disabled'}</div>
                    <div><strong>Date/Time Widget:</strong> {defaultConfig.enableDateTimeWidget ? 'Enabled' : 'Disabled'}</div>
                    <div><strong>Theme Selector:</strong> {defaultConfig.enableThemeSelector ? 'Enabled' : 'Disabled'}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Container Grid */}
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-foreground mb-2">
                {viewMode === 'category' ? 'Your Applications' : 'Infrastructure Overview'}
              </h2>
              <p className="text-muted-foreground">
                {viewMode === 'category' 
                  ? 'Click on any container to open it in a new tab' 
                  : 'Monitor your containers across all locations'
                }
              </p>
            </div>
            {viewMode === 'category' ? <ContainerGrid /> : <InfrastructureView />}
          </div>

          {/* Footer */}
          <footer className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
            <p>
              {defaultConfig.siteName} {defaultConfig.siteDescription} • {enabledContainers.length} of {enabledContainers.length} containers enabled
            </p>
            <p className="mt-1">
              Built with Next.js, TypeScript, and Tailwind CSS
            </p>
          </footer>
        </main>
      </div>
    </FilterProvider>
  );
}