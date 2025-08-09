# nxfs.no - Homeserver Dashboard

A modern, responsive dashboard for managing your homeserver Docker containers and applications.

## ✨ New Features

### 🌙 **Dark Mode Support**
- Full dark mode with system preference detection
- Toggle between Light, Dark, and System themes
- Smooth transitions and consistent styling

### 🟢🔴 **Container Status Monitoring**
- Real-time container status checking (online/offline)
- Visual status indicators with colored circles
- Automatic status refresh every 30 seconds
- Manual refresh options for individual containers or all containers

### ➕🗑️ **Easy Container Management**
- Add new containers through a user-friendly interface
- Remove containers with confirmation dialogs
- Enable/disable containers without deleting them
- Real-time container list updates

## Features

- **Container Management**: Display all your Docker containers with icons, descriptions, and direct links
- **Date & Time Widget**: Real-time clock with date display
- **Weather Widget**: Simulated weather information (can be connected to real weather API)
- **Theme Customization**: Change color themes with 8 different color options
- **Dark Mode**: Full dark mode support with system preference detection
- **Container Status**: Real-time online/offline status monitoring
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Categorization**: Containers organized by categories (Media, Productivity, System, Network, Development, Other)
- **Easy Configuration**: Simple configuration file to customize URLs and settings

## Configuration

### Container URLs

To change the base URL for all containers, edit `src/lib/config.ts`:

```typescript
export const defaultConfig: AppConfig = {
  baseUrl: 'http://nxfs.no', // Change this to your domain
  siteName: 'nxfs.no',
  siteDescription: 'Homeserver Dashboard',
  // ... other settings
};
```

### Individual Container Configuration

To modify individual container settings (ports, descriptions, icons), edit `src/lib/containers.ts`:

```typescript
{
  id: 'qbittorrent',
  name: 'qbittorrent',
  displayName: 'qBittorrent',
  description: 'BitTorrent client with web interface',
  icon: '📥',
  url: getContainerUrl(8080), // Uses baseUrl from config
  port: 8080,
  category: 'media',
  enabled: true
}
```

### Widget Configuration

Enable or disable widgets in `src/lib/config.ts`:

```typescript
export const defaultConfig: AppConfig = {
  // ... other settings
  enableWeatherWidget: true,
  enableDateTimeWidget: true,
  enableThemeSelector: true,
  weatherLocation: 'Oslo, Norway',
};
```

## Container Management

### Adding Containers

1. Click the **Manage** button in the header
2. Click **Add Container**
3. Fill in the container details:
   - **Container Name**: Internal identifier
   - **Display Name**: Name shown on the dashboard
   - **Description**: Brief description of the container
   - **Icon**: Emoji icon (1-2 characters)
   - **Port**: Container port number
   - **URL**: Full URL to access the container
   - **Category**: Choose from existing categories
4. Click **Add Container** to save

### Managing Containers

In the Container Manager interface, you can:

- **Enable/Disable**: Use the toggle button to show/hide containers
- **Remove**: Click the trash icon to permanently remove a container
- **View Details**: See all container information at a glance

### Container Status

The dashboard automatically checks container status:

- **🟢 Green**: Container is online and responding
- **🔴 Red**: Container is offline or not responding
- **🟡 Yellow**: Currently checking status
- **⚪ Gray**: Status unknown

Status checks occur every 30 seconds automatically. You can also manually refresh:
- **Individual containers**: Hover over a container card and click the refresh icon
- **All containers**: Click "Refresh All Status" above the container grid

## Container Categories

Containers are organized into the following categories:

- **Media**: Media servers, downloaders, and entertainment tools
- **Productivity**: Tools for work and collaboration
- **System**: System administration and monitoring tools
- **Network**: Networking and VPN related containers
- **Development**: Development tools and APIs
- **Other**: Miscellaneous containers

## Theme Options

### Color Themes
- Default (Dark)
- Blue
- Green
- Purple
- Orange
- Red
- Teal
- Pink

### Dark Mode
- **Light Mode**: Bright theme for daytime use
- **Dark Mode**: Dark theme for nighttime use
- **System Mode**: Automatically follows system preference

Themes are applied instantly and saved to browser local storage.

## Adding New Containers

To add a new container to the dashboard, you can either:

1. **Use the UI**: Click "Manage" → "Add Container" (recommended)
2. **Edit the file**: Manually add to `src/lib/containers.ts`:

```typescript
{
  id: 'new-container',
  name: 'new-container',
  displayName: 'New Container',
  description: 'Description of your new container',
  icon: '🆕',
  url: getContainerUrl(3000), // Replace with actual port
  port: 3000,
  category: 'system', // Choose appropriate category
  enabled: true
}
```

## Weather Widget

The weather widget currently displays simulated data. To connect to a real weather API:

1. Open `src/components/WeatherWidget.tsx`
2. Replace the simulated data with actual API calls to your preferred weather service
3. Update the `updateWeather` function to fetch real data

## Technologies Used

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Modern React component library
- **next-themes**: Theme management for dark mode
- **Lucide React**: Beautiful icons

## File Structure

```
src/
├── app/
│   ├── page.tsx          # Main homepage component
│   ├── layout.tsx        # Root layout with metadata and theme provider
│   └── globals.css       # Global styles
├── components/
│   ├── ui/               # shadcn/ui components
│   ├── ContainerCard.tsx  # Individual container card with status
│   ├── ContainerGrid.tsx # Grid of all containers
│   ├── ContainerManager.tsx # Container management interface
│   ├── DateTimeWidget.tsx # Date/time display widget
│   ├── WeatherWidget.tsx # Weather information widget
│   ├── ThemeSelector.tsx # Theme color picker
│   └── DarkModeToggle.tsx # Dark mode toggle
├── hooks/
│   ├── useContainerStatus.ts # Container status checking hook
│   ├── use-mobile.ts     # Mobile detection hook
│   └── use-toast.ts      # Toast notification hook
└── lib/
    ├── config.ts         # Main configuration file
    ├── containers.ts     # Container definitions and management
    └── utils.ts          # Utility functions
```

## Customization Tips

1. **Change Site Name/Description**: Edit `config.ts` to change the site name and description
2. **Add Custom Themes**: Modify the `themes` array in `ThemeSelector.tsx`
3. **Custom Icons**: Replace emoji icons with custom SVG icons or icon libraries
4. **Add New Widgets**: Create new widget components and add them to the main page
5. **Real Weather Data**: Integrate with weather APIs like OpenWeatherMap or WeatherAPI
6. **Status Check Timing**: Modify the interval in `useContainerStatus.ts` (currently 30 seconds)
7. **Custom Categories**: Add new categories in the Container type definition

## Deployment

The dashboard is ready for deployment and can be run on any server that supports Node.js. Make sure to:

1. Update the `baseUrl` in `config.ts` to match your domain
2. Set up proper reverse proxy configuration if needed
3. Configure SSL certificates for HTTPS
4. Set up environment variables for any sensitive data

## Troubleshooting

### Container Status Issues
- If containers show as offline but are running, check the URL configuration
- Make sure containers are accessible from the browser
- Some containers may require CORS configuration for status checks

### Dark Mode Issues
- Dark mode requires the `next-themes` package
- Make sure the `ThemeProvider` is properly configured in `layout.tsx`
- Clear browser cache if theme switching doesn't work

### Container Management
- Container changes are stored in memory and will reset on page refresh
- For persistent storage, consider integrating with a database or local storage

## License

This project is open source and available under the MIT License.