# Container Dashboard - Docker Deployment

This is a self-hosted container dashboard built with Next.js, TypeScript, and Tailwind CSS. It monitors and manages multiple Docker containers across different locations.

## Quick Start

### Using Pre-built Image

```bash
docker run -d \
  --name container-dashboard \
  -p 3000:3000 \
  --restart unless-stopped \
  your-docker-hub-username/container-dashboard:latest
```

### Build from Source

```bash
# Clone the repository
git clone <repository-url>
cd container-dashboard

# Build the image
docker build -t container-dashboard .

# Run the container
docker run -d \
  --name container-dashboard \
  -p 3000:3000 \
  --restart unless-stopped \
  container-dashboard
```

## Configuration

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `NODE_ENV` | `production` | Environment mode |
| `PORT` | `3000` | Port to run the application on |
| `HOSTNAME` | `0.0.0.0` | Host to bind to |

### Volume Mounting

To persist the database data:

```bash
docker run -d \
  --name container-dashboard \
  -p 3000:3000 \
  -v /path/to/data:/app/db \
  --restart unless-stopped \
  your-docker-hub-username/container-dashboard:latest
```

## Docker Compose

Create a `docker-compose.yml` file:

```yaml
version: '3.8'

services:
  container-dashboard:
    image: your-docker-hub-username/container-dashboard:latest
    container_name: container-dashboard
    ports:
      - "3000:3000"
    restart: unless-stopped
    volumes:
      - ./data:/app/db
```

Then run:

```bash
docker-compose up -d
```

## Features

- **Container Monitoring**: Real-time status checking (online/offline/checking)
- **Multi-Location Support**: Monitor containers across NUC, Zero, RP2, RP5 locations
- **Category Management**: Organize containers by media, productivity, system, network, development
- **Filtering & Sorting**: Filter by category/location, sort by name/port/location
- **Multi-Link Support**: Local and public subdomain access
- **Multi-Port Display**: Primary and secondary port information
- **Web UI Detection**: Intelligent link display based on container capabilities
- **Status Check Types**: TCP, UDP, and no-check options

## Accessing the Application

Once deployed, access the dashboard at:
- Local: `http://localhost:3000`
- Remote: `http://your-server-ip:3000`

## Updating

To update to the latest version:

```bash
docker pull your-docker-hub-username/container-dashboard:latest
docker stop container-dashboard
docker rm container-dashboard
docker run -d \
  --name container-dashboard \
  -p 3000:3000 \
  --restart unless-stopped \
  your-docker-hub-username/container-dashboard:latest
```

Or with Docker Compose:

```bash
docker-compose pull
docker-compose up -d
```

## Health Check

The application includes a health check endpoint:

```bash
curl http://localhost:3000/api/health
```

## Troubleshooting

### View Logs

```bash
docker logs container-dashboard
```

### Check Container Status

```bash
docker ps | grep container-dashboard
```

### Restart Container

```bash
docker restart container-dashboard
```

## Security Recommendations

1. **Firewall**: Restrict access to port 3000 to trusted networks
2. **Reverse Proxy**: Use Nginx or Traefik for SSL termination
3. **Authentication**: Consider adding authentication if exposing to the internet
4. **Regular Updates**: Keep the image updated with security patches

## Support

For issues and questions:
1. Check the container logs
2. Review the troubleshooting section
3. Open an issue in the repository