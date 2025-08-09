export interface AppConfig {
  baseUrl: string;
  siteName: string;
  siteDescription: string;
  weatherLocation: string;
  enableWeatherWidget: boolean;
  enableDateTimeWidget: boolean;
  enableThemeSelector: boolean;
  defaultCategory: string;
}

export const defaultConfig: AppConfig = {
  baseUrl: 'http://10.20.30.203',
  siteName: 'nxfs.no',
  siteDescription: 'Homeserver Dashboard',
  weatherLocation: 'Oslo, Norway',
  enableWeatherWidget: true,
  enableDateTimeWidget: true,
  enableThemeSelector: true,
  defaultCategory: 'all'
};

// Function to get container URL with base URL
export const getContainerUrl = (port: number, baseUrl: string = defaultConfig.baseUrl): string => {
  return `${baseUrl}:${port}`;
};

// Function to update config (could be expanded to load from environment variables or a config file)
export const updateConfig = (newConfig: Partial<AppConfig>) => {
  Object.assign(defaultConfig, newConfig);
};