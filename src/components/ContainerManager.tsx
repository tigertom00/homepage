'use client';

import { useState } from 'react';
import { Container, getAllCategories } from '@/lib/containers';
import { useContainers } from '@/contexts/ContainerContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2, ToggleLeft, ToggleRight, Settings } from 'lucide-react';

interface ContainerManagerProps {
  onClose: () => void;
}

export default function ContainerManager({ onClose }: ContainerManagerProps) {
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newContainer, setNewContainer] = useState({
    name: '',
    displayName: '',
    description: '',
    icon: '📦',
    port: '',
    secondaryPorts: '',
    category: 'system' as Container['category'],
    url: '',
    location: 'nuc' as Container['location'],
    subdomain: '',
    hasWebUI: true,
    checkType: 'tcp' as 'tcp' | 'udp' | 'none'
  });

  const { 
    containers, 
    toggleContainerEnabled, 
    removeContainer, 
    addContainer,
    resetContainers,
    refreshNucUrls,
    getAllCategories 
  } = useContainers();

  const categories = getAllCategories();

  const handleAddContainer = () => {
    if (newContainer.name && newContainer.port && newContainer.url) {
      // Parse secondary ports if provided
      const secondaryPortsArray = newContainer.secondaryPorts 
        ? newContainer.secondaryPorts.split(',').map(p => parseInt(p.trim())).filter(p => !isNaN(p))
        : undefined;
      
      addContainer({
        name: newContainer.name,
        displayName: newContainer.displayName || newContainer.name,
        description: newContainer.description || 'Custom container',
        icon: newContainer.icon,
        url: newContainer.url,
        port: parseInt(newContainer.port),
        secondaryPorts: secondaryPortsArray,
        category: newContainer.category,
        location: newContainer.location,
        subdomain: newContainer.subdomain || undefined,
        hasWebUI: newContainer.hasWebUI,
        checkType: newContainer.checkType,
        enabled: true
      });
      
      setNewContainer({
        name: '',
        displayName: '',
        description: '',
        icon: '📦',
        port: '',
        secondaryPorts: '',
        category: 'system',
        url: '',
        location: 'nuc',
        subdomain: '',
        hasWebUI: true,
        checkType: 'tcp'
      });
      setShowAddDialog(false);
    }
  };

  const handleRemoveContainer = (containerId: string) => {
    if (confirm('Are you sure you want to remove this container?')) {
      removeContainer(containerId);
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Container Management</h2>
          <p className="text-sm text-muted-foreground">Add, remove, or enable/disable containers</p>
        </div>
        <div className="flex items-center space-x-2">
          <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Container
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Add New Container</DialogTitle>
                <DialogDescription>
                  Add a new container to your dashboard
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Container Name</Label>
                  <Input
                    id="name"
                    value={newContainer.name}
                    onChange={(e) => setNewContainer({ ...newContainer, name: e.target.value })}
                    placeholder="my-container"
                  />
                </div>
                <div>
                  <Label htmlFor="displayName">Display Name (Optional)</Label>
                  <Input
                    id="displayName"
                    value={newContainer.displayName}
                    onChange={(e) => setNewContainer({ ...newContainer, displayName: e.target.value })}
                    placeholder="My Container"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    value={newContainer.description}
                    onChange={(e) => setNewContainer({ ...newContainer, description: e.target.value })}
                    placeholder="Container description"
                  />
                </div>
                <div>
                  <Label htmlFor="icon">Icon</Label>
                  <Input
                    id="icon"
                    value={newContainer.icon}
                    onChange={(e) => setNewContainer({ ...newContainer, icon: e.target.value })}
                    placeholder="📦"
                    maxLength={2}
                  />
                </div>
                <div>
                  <Label htmlFor="port">Primary Port</Label>
                  <Input
                    id="port"
                    type="number"
                    value={newContainer.port}
                    onChange={(e) => setNewContainer({ ...newContainer, port: e.target.value })}
                    placeholder="8080"
                  />
                </div>
                <div>
                  <Label htmlFor="secondaryPorts">Secondary Ports (Optional)</Label>
                  <Input
                    id="secondaryPorts"
                    value={newContainer.secondaryPorts}
                    onChange={(e) => setNewContainer({ ...newContainer, secondaryPorts: e.target.value })}
                    placeholder="8081, 8082, 8083"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Comma-separated port numbers</p>
                </div>
                <div>
                  <Label htmlFor="url">URL</Label>
                  <Input
                    id="url"
                    value={newContainer.url}
                    onChange={(e) => setNewContainer({ ...newContainer, url: e.target.value })}
                    placeholder="http://localhost:8080"
                  />
                </div>
                <div>
                  <Label htmlFor="subdomain">Subdomain (Optional)</Label>
                  <Input
                    id="subdomain"
                    value={newContainer.subdomain}
                    onChange={(e) => setNewContainer({ ...newContainer, subdomain: e.target.value })}
                    placeholder="myapp.nxfs.no"
                  />
                </div>
                <div>
                  <Label htmlFor="hasWebUI">Has Web UI?</Label>
                  <Select value={newContainer.hasWebUI.toString()} onValueChange={(value) => setNewContainer({ ...newContainer, hasWebUI: value === 'true' })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="true">Yes</SelectItem>
                      <SelectItem value="false">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="checkType">Status Check Type</Label>
                  <Select value={newContainer.checkType} onValueChange={(value) => setNewContainer({ ...newContainer, checkType: value as 'tcp' | 'udp' | 'none' })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tcp">TCP (Web Service)</SelectItem>
                      <SelectItem value="udp">UDP (Network Service)</SelectItem>
                      <SelectItem value="none">No Status Check</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground mt-1">Choose how to check if this container is online</p>
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select value={newContainer.category} onValueChange={(value) => setNewContainer({ ...newContainer, category: value as Container['category'] })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category.charAt(0).toUpperCase() + category.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Select value={newContainer.location} onValueChange={(value) => setNewContainer({ ...newContainer, location: value as Container['location'] })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nuc">NUC</SelectItem>
                      <SelectItem value="zero">Zero</SelectItem>
                      <SelectItem value="rp2">RP2</SelectItem>
                      <SelectItem value="rp5">RP5</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddContainer}>
                    Add Container
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          <Button
            variant="outline"
            size="sm"
            onClick={refreshNucUrls}
            className="text-blue-500 hover:text-blue-700"
          >
            Refresh NUC URLs
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={resetContainers}
            className="text-red-500 hover:text-red-700"
          >
            Reset All
          </Button>
          <Button variant="outline" onClick={onClose}>
            Done
          </Button>
        </div>
      </div>

      <div className="grid gap-4">
        {containers.map((container) => (
          <Card key={container.id}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{container.icon}</div>
                  <div>
                    <CardTitle className="text-lg">{container.displayName}</CardTitle>
                    <CardDescription>{container.description}</CardDescription>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={getCategoryColor(container.category)}>
                    {container.category}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleContainerEnabled(container.id)}
                  >
                    {container.enabled ? (
                      <ToggleRight className="w-5 h-5 text-green-500" />
                    ) : (
                      <ToggleLeft className="w-5 h-5 text-gray-400" />
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveContainer(container.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                <div>
                  <span className="font-medium">Primary Port:</span> {container.port}
                </div>
                <div>
                  <span className="font-medium">Location:</span> {container.location}
                </div>
                {container.secondaryPorts && container.secondaryPorts.length > 0 && (
                  <div className="md:col-span-2">
                    <span className="font-medium">Secondary Ports:</span> {container.secondaryPorts.join(', ')}
                  </div>
                )}
                <div className="md:col-span-2">
                  <span className="font-medium">URL:</span> {container.url}
                </div>
                {container.subdomain && (
                  <div className="md:col-span-2">
                    <span className="font-medium">Subdomain:</span> {container.subdomain}
                  </div>
                )}
                <div>
                  <span className="font-medium">Web UI:</span> {container.hasWebUI === false ? 'No' : 'Yes'}
                </div>
                <div>
                  <span className="font-medium">Check Type:</span> {container.checkType || 'tcp'}
                </div>
                <div>
                  <span className="font-medium">Status:</span> {container.enabled ? 'Enabled' : 'Disabled'}
                </div>
                <div>
                  <span className="font-medium">Category:</span> {container.category}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}