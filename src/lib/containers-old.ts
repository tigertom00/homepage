import { getContainerUrl, defaultConfig } from './config';

export interface Container {
  id: string;
  name: string;
  displayName: string;
  description: string;
  icon: string;
  url: string;
  port: number;
  category: 'media' | 'productivity' | 'system' | 'network' | 'development' | 'other';
  enabled: boolean;
  status?: 'online' | 'offline' | 'checking';
  location: 'nuc' | 'zero' | 'rp2' | 'rp5';
  host?: string;
}

export const containers: Container[] = [
  // NUC Containers
  {
    id: 'qbittorrent',
    name: 'qbittorrent',
    displayName: 'qBittorrent',
    description: 'BitTorrent client with web interface',
    icon: '📥',
    url: getContainerUrl(8080),
    port: 8080,
    category: 'media',
    enabled: true,
    location: 'nuc'
  },
  {
    id: 'wyoming_tts',
    name: 'wyoming_tts',
    displayName: 'Wyoming TTS',
    description: 'Text-to-speech service for voice assistants',
    icon: '🎤',
    url: getContainerUrl(10300),
    port: 10300,
    category: 'system',
    enabled: true
  },
  {
    id: 'prowlarr',
    name: 'prowlarr',
    displayName: 'Prowlarr',
    description: 'Indexer manager/proxy for Prowlarr',
    icon: '🔍',
    url: getContainerUrl(9696),
    port: 9696,
    category: 'media',
    enabled: true
  },
  {
    id: 'gluetun',
    name: 'gluetun',
    displayName: 'Gluetun',
    description: 'VPN client in a thin Docker container',
    icon: '🛡️',
    url: getContainerUrl(8090),
    port: 8090,
    category: 'network',
    enabled: true
  },
  {
    id: 'wireguard',
    name: 'wireguard',
    displayName: 'WireGuard',
    description: 'Fast, modern, secure VPN tunnel',
    icon: '🔐',
    url: getContainerUrl(51820),
    port: 51820,
    category: 'network',
    enabled: true
  },
  {
    id: 'sillytavern',
    name: 'Sillytavern',
    displayName: 'SillyTavern',
    description: 'AI frontend interface for roleplaying',
    icon: '🎭',
    url: getContainerUrl(3010),
    port: 3010,
    category: 'development',
    enabled: true
  },
  {
    id: 'open-webui',
    name: 'open-webui',
    displayName: 'Open WebUI',
    description: 'Web interface for AI chat models',
    icon: '🤖',
    url: getContainerUrl(3003),
    port: 3003,
    category: 'development',
    enabled: true
  },
  {
    id: 'n8n',
    name: 'n8n',
    displayName: 'n8n',
    description: 'Workflow automation tool',
    icon: '⚙️',
    url: getContainerUrl(5678),
    port: 5678,
    category: 'productivity',
    enabled: true
  },
  {
    id: 'sonarr',
    name: 'sonarr',
    displayName: 'Sonarr',
    description: 'TV show management and download automation',
    icon: '📺',
    url: getContainerUrl(8989),
    port: 8989,
    category: 'media',
    enabled: true
  },
  {
    id: 'radarr',
    name: 'radarr',
    displayName: 'Radarr',
    description: 'Movie collection manager and downloader',
    icon: '🎬',
    url: getContainerUrl(7878),
    port: 7878,
    category: 'media',
    enabled: true
  },
  {
    id: 'filebrowser',
    name: 'filebrowser',
    displayName: 'File Browser',
    description: 'Web-based file manager',
    icon: '📁',
    url: getContainerUrl(7999),
    port: 7999,
    category: 'system',
    enabled: true
  },
  {
    id: 'uptime-kuma',
    name: 'uptime-kuma',
    displayName: 'Uptime Kuma',
    description: 'Self-hosted monitoring tool',
    icon: '📊',
    url: getContainerUrl(3001),
    port: 3001,
    category: 'system',
    enabled: true
  },
  {
    id: 'bazarr',
    name: 'bazarr',
    displayName: 'Bazarr',
    description: 'Subtitle management for Sonarr and Radarr',
    icon: '🎬',
    url: getContainerUrl(6767),
    port: 6767,
    category: 'media',
    enabled: true
  },
  {
    id: 'jellyseerr',
    name: 'jellyseerr',
    displayName: 'Jellyseerr',
    description: 'Media request management for Jellyfin',
    icon: '📋',
    url: getContainerUrl(5055),
    port: 5055,
    category: 'media',
    enabled: true
  },
  {
    id: 'jellyfin',
    name: 'jellyfin',
    displayName: 'Jellyfin',
    description: 'Media server and organizer',
    icon: '🎥',
    url: getContainerUrl(8096),
    port: 8096,
    category: 'media',
    enabled: true
  },
  {
    id: 'flaresolverr',
    name: 'flaresolverr',
    displayName: 'FlareSolverr',
    description: 'Proxy to bypass Cloudflare protection',
    icon: '🔥',
    url: getContainerUrl(8191),
    port: 8191,
    category: 'system',
    enabled: true
  },
  {
    id: 'homepage',
    name: 'homepage',
    displayName: 'Homepage',
    description: 'Application dashboard',
    icon: '🏠',
    url: getContainerUrl(3000),
    port: 3000,
    category: 'system',
    enabled: true
  },
  {
    id: 'nginx-proxy-manager',
    name: 'nginx-proxy-manager',
    displayName: 'Nginx Proxy Manager',
    description: 'Manage Nginx proxy hosts',
    icon: '🌐',
    url: getContainerUrl(81),
    port: 81,
    category: 'network',
    enabled: true
  },
  {
    id: 'vaultwarden',
    name: 'vaultwarden',
    displayName: 'Vaultwarden',
    description: 'Bitwarden server implementation',
    icon: '🔑',
    url: getContainerUrl(8012),
    port: 8012,
    category: 'system',
    enabled: true
  },
  {
    id: 'restapi_nginx',
    name: 'restapi_nginx',
    displayName: 'REST API Nginx',
    description: 'Nginx reverse proxy for REST API',
    icon: '🔄',
    url: getContainerUrl(8080),
    port: 8080,
    category: 'network',
    enabled: true
  },
  {
    id: 'restapi_django',
    name: 'restapi_django',
    displayName: 'REST API Django',
    description: 'Django REST API backend',
    icon: '🐍',
    url: getContainerUrl(8000),
    port: 8000,
    category: 'development',
    enabled: true
  },
  {
    id: 'gotify',
    name: 'gotify',
    displayName: 'Gotify',
    description: 'Self-hosted notification server',
    icon: '📱',
    url: getContainerUrl(5555),
    port: 5555,
    category: 'system',
    enabled: true
  },
  {
    id: 'phpmyadmin',
    name: 'phpmyadmin',
    displayName: 'phpMyAdmin',
    description: 'Web interface for MySQL/MariaDB',
    icon: '🗄️',
    url: getContainerUrl(8888),
    port: 8888,
    category: 'development',
    enabled: true
  },
  {
    id: 'mariadb',
    name: 'mariadb',
    displayName: 'MariaDB',
    description: 'MySQL compatible database server',
    icon: '🐬',
    url: getContainerUrl(3306),
    port: 3306,
    category: 'system',
    enabled: true
  },
  {
    id: 'nextcloud',
    name: 'nextcloud',
    displayName: 'Nextcloud',
    description: 'Self-hosted file sharing and collaboration',
    icon: '☁️',
    url: getContainerUrl(444),
    port: 444,
    category: 'productivity',
    enabled: true
  },
  {
    id: 'nginx-webserver',
    name: 'nginx-webserver',
    displayName: 'Nginx Webserver',
    description: 'Web server and reverse proxy',
    icon: '🌍',
    url: getContainerUrl(82),
    port: 82,
    category: 'network',
    enabled: true
  },
  {
    id: 'portainer',
    name: 'portainer',
    displayName: 'Portainer',
    description: 'Docker container management UI',
    icon: '🐳',
    url: getContainerUrl(9443),
    port: 9443,
    category: 'system',
    enabled: true
  },
  {
    id: 'duplicati',
    name: 'duplicati',
    displayName: 'Duplicati',
    description: 'Backup solution with cloud support',
    icon: '💾',
    url: getContainerUrl(8200),
    port: 8200,
    category: 'system',
    enabled: true
  },
  {
    id: 'photoprism',
    name: 'photoprism',
    displayName: 'PhotoPrism',
    description: 'Photo management powered by Go',
    icon: '📸',
    url: getContainerUrl(2342),
    port: 2342,
    category: 'media',
    enabled: true
  },
  {
    id: 'heimdall',
    name: 'heimdall',
    displayName: 'Heimdall',
    description: 'Application dashboard and organizer',
    icon: '📋',
    url: getContainerUrl(83),
    port: 83,
    category: 'system',
    enabled: true
  }
];

export const getContainersByCategory = (category: Container['category']) => {
  return containers.filter(container => container.category === category && container.enabled);
};

export const getAllCategories = () => {
  const categories = [...new Set(containers.map(container => container.category))];
  return categories;
};

export const getEnabledContainers = () => {
  return containers.filter(container => container.enabled);
};

export const toggleContainerEnabled = (containerId: string) => {
  const container = containers.find(c => c.id === containerId);
  if (container) {
    container.enabled = !container.enabled;
  }
};

export const addContainer = (container: Omit<Container, 'id'>) => {
  const newContainer: Container = {
    ...container,
    id: `custom_${Date.now()}`
  };
  containers.push(newContainer);
};

export const removeContainer = (containerId: string) => {
  const index = containers.findIndex(c => c.id === containerId);
  if (index > -1) {
    containers.splice(index, 1);
  }
};