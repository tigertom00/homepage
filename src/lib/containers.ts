import { getContainerUrl, defaultConfig } from './config';

export interface Container {
  id: string;
  name: string;
  displayName: string;
  description: string;
  icon: string;
  url: string;
  port: number;
  secondaryPorts?: number[];
  category:
    | 'media'
    | 'productivity'
    | 'system'
    | 'network'
    | 'development'
    | 'other';
  enabled: boolean;
  status?: 'online' | 'offline' | 'checking';
  location: 'nuc' | 'zero' | 'rp2' | 'rp5' | 'other';
  host?: string;
  subdomain?: string;
  hasWebUI?: boolean;
  checkType?: 'tcp' | 'udp' | 'none';
}

export const containers: Container[] = [
  // NUC Containers
  {
    id: 'qbittorrent',
    name: 'qbittorrent',
    displayName: 'qBittorrent',
    description: 'BitTorrent client with web interface',
    icon: '📥',
    url: getContainerUrl(8090),
    port: 8090,
    category: 'media',
    enabled: true,
    location: 'nuc',
    subdomain: 'qbittorrent.nxfs.no',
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
    enabled: true,
    location: 'nuc',
    hasWebUI: false,
    checkType: 'none',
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
    enabled: true,
    location: 'nuc',
  },
  {
    id: 'gluetun',
    name: 'gluetun',
    displayName: 'Gluetun',
    description: 'VPN client in a thin Docker container',
    icon: '🛡️',
    url: getContainerUrl(8090),
    port: 8388,
    category: 'network',
    enabled: true,
    location: 'nuc',
    hasWebUI: false,
    checkType: 'none',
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
    enabled: true,
    location: 'nuc',
    hasWebUI: false,
    checkType: 'none',
  },
  {
    id: 'sillytavern',
    name: 'sillytavern',
    displayName: 'SillyTavern',
    description: 'AI frontend interface for roleplaying',
    icon: '🎭',
    url: 'http://10.20.30.203:3010/',
    port: 3010,
    category: 'development',
    enabled: true,
    location: 'nuc',
    checkType: 'none',
    subdomain: 'tavern.nxfs.no',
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
    enabled: true,
    location: 'nuc',
    subdomain: 'ai.nxfs.no',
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
    enabled: true,
    location: 'nuc',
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
    enabled: true,
    location: 'nuc',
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
    enabled: true,
    location: 'nuc',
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
    enabled: true,
    location: 'nuc',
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
    enabled: true,
    location: 'nuc',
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
    enabled: true,
    location: 'nuc',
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
    enabled: true,
    location: 'nuc',
    subdomain: 'dl.nxfs.no',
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
    enabled: true,
    location: 'nuc',
    subdomain: 'tv.nxfs.no',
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
    enabled: true,
    location: 'nuc',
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
    enabled: true,
    location: 'nuc',
    subdomain: 'homepage.nxfs.no',
  },
  {
    id: 'nginx-proxy-manager',
    name: 'nginx-proxy-manager',
    displayName: 'Nginx Proxy Manager',
    description: 'Manage Nginx proxy hosts',
    icon: '🌐',
    url: getContainerUrl(81),
    port: 81,
    secondaryPorts: [80, 443],
    category: 'network',
    enabled: true,
    location: 'nuc',
    subdomain: 'nginx.nxfs.no',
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
    enabled: true,
    location: 'nuc',
    subdomain: 'vaultwarden.nxfs.no',
  },
  {
    id: 'restapi_nginx',
    name: 'restapi_nginx',
    displayName: 'REST API Nginx',
    description: 'Nginx reverse proxy for REST API',
    icon: '🔄',
    url: 'http://10.20.30.203:8080/admin/',
    port: 8080,
    category: 'network',
    enabled: true,
    location: 'nuc',
  },
  {
    id: 'restapi_django',
    name: 'restapi_django',
    displayName: 'REST API Django',
    description: 'Django REST API backend',
    icon: '🐍',
    url: 'http://10.20.30.203:8080/schema/swagger-ui/',
    port: 8080,
    category: 'development',
    enabled: true,
    location: 'nuc',
    subdomain: 'api.nxfs.no',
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
    enabled: true,
    location: 'nuc',
    subdomain: 'notify.nxfs.no',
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
    enabled: true,
    location: 'nuc',
    subdomain: 'php.nxfs.no',
  },
  {
    id: 'mariadb',
    name: 'mariadb',
    displayName: 'MariaDB',
    description: 'MySQL compatible database server',
    icon: '🐬',
    url: getContainerUrl(3306),
    port: 3306,
    secondaryPorts: [33060],
    category: 'system',
    enabled: true,
    location: 'nuc',
    hasWebUI: false,
    checkType: 'none',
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
    enabled: true,
    location: 'nuc',
    subdomain: 'cloud.nxfs.no',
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
    enabled: true,
    location: 'nuc',
    subdomain: 'www.nxfs.no',
  },
  {
    id: 'portainer',
    name: 'portainer',
    displayName: 'Portainer',
    description: 'Docker container management UI',
    icon: '🐳',
    url: 'https://10.20.30.203:9443',
    port: 9443,
    secondaryPorts: [8000],
    category: 'system',
    enabled: true,
    location: 'nuc',
    checkType: 'none',
    subdomain: 'portainer.nxfs.no',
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
    enabled: true,
    location: 'nuc',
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
    enabled: true,
    location: 'nuc',
    subdomain: 'photo.nxfs.no',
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
    enabled: true,
    location: 'nuc',
    subdomain: 'home.nxfs.no',
  },

  // Zero Containers
  {
    id: 'ollama',
    name: 'ollama',
    displayName: 'Ollama',
    description: 'Local AI model runner',
    icon: '🧠',
    url: 'http://10.20.30.202:11434',
    port: 11434,
    category: 'development',
    enabled: true,
    location: 'zero',
    host: '10.20.30.202',
    subdomain: 'ollama.nxfs.no',
  },
  {
    id: 'kokoro',
    name: 'kokoro',
    displayName: 'Kokoro FastAPI GPU',
    description: 'FastAPI service for GPU-accelerated AI processing',
    icon: '⚡',
    url: 'http://10.20.30.202:8880/web',
    port: 8880,
    category: 'development',
    enabled: true,
    location: 'zero',
    host: '10.20.30.202',
  },

  // RP2 Containers
  {
    id: 'pihole',
    name: 'pihole',
    displayName: 'Pi-hole',
    description: 'Network-wide ad blocking',
    icon: '🛡️',
    url: 'http://10.20.30.200/admin',
    port: 80,
    category: 'network',
    enabled: true,
    location: 'rp2',
    host: '10.20.30.200',
    hasWebUI: true,
    checkType: 'tcp',
  },
  {
    id: 'rpi-monitor',
    name: 'rpi-monitor',
    displayName: 'RPI Monitor',
    description: 'Raspberry Pi system monitoring',
    icon: '📊',
    url: 'http://10.20.30.200:8888',
    port: 8888,
    category: 'system',
    enabled: true,
    location: 'rp2',
    host: '10.20.30.200',
    checkType: 'none',
  },

  // RP5 Containers
  {
    id: 'home-assistant',
    name: 'home-assistant',
    displayName: 'Home Assistant',
    description: 'Home automation platform',
    icon: '🏠',
    url: 'http://10.20.30.201:8123/',
    port: 8123,
    secondaryPorts: [80, 4357],
    category: 'system',
    enabled: true,
    location: 'rp5',
    host: '10.20.30.201',
    subdomain: 'ha.nxfs.no',
  },

  // Other Devices Containers
  //   {
  //     id: 'monitoring-agent',
  //     name: 'monitoring-agent',
  //     displayName: 'Monitoring Agent',
  //     description: 'System monitoring and metrics collection',
  //     icon: '📈',
  //     url: 'http://other-device:9090',
  //     port: 9090,
  //     category: 'system',
  //     enabled: true,
  //     location: 'other',
  //     host: 'other-device',
  //   },
  //   {
  //     id: 'backup-service',
  //     name: 'backup-service',
  //     displayName: 'Backup Service',
  //     description: 'Automated backup and restore service',
  //     icon: '💽',
  //     url: 'http://other-device:8081',
  //     port: 8081,
  //     category: 'system',
  //     enabled: true,
  //     location: 'other',
  //     host: 'other-device',
  //   },
  //   {
  //     id: 'test-environment',
  //     name: 'test-environment',
  //     displayName: 'Test Environment',
  //     description: 'Development and testing sandbox',
  //     icon: '🧪',
  //     url: 'http://other-device:3000',
  //     port: 3000,
  //     category: 'development',
  //     enabled: true,
  //     location: 'other',
  //     host: 'other-device',
  //   },
];

export const getContainersByCategory = (category: Container['category']) => {
  return containers.filter(
    (container) => container.category === category && container.enabled
  );
};

export const getContainersByLocation = (location: Container['location']) => {
  return containers.filter(
    (container) => container.location === location && container.enabled
  );
};

export const getAllCategories = () => {
  const categories = [
    ...new Set(containers.map((container) => container.category)),
  ];
  return categories;
};

export const getAllLocations = () => {
  const locations = [
    ...new Set(containers.map((container) => container.location)),
  ];
  return locations;
};

export const getEnabledContainers = () => {
  return containers.filter((container) => container.enabled);
};

export const toggleContainerEnabled = (containerId: string) => {
  const container = containers.find((c) => c.id === containerId);
  if (container) {
    container.enabled = !container.enabled;
  }
};

export const addContainer = (container: Omit<Container, 'id'>) => {
  const newContainer: Container = {
    ...container,
    id: `custom_${Date.now()}`,
  };
  containers.push(newContainer);
};

export const removeContainer = (containerId: string) => {
  const index = containers.findIndex((c) => c.id === containerId);
  if (index > -1) {
    containers.splice(index, 1);
  }
};
