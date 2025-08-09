# Container Dashboard Deployment Guide

This guide will help you build and deploy the Container Dashboard to Docker Hub and run it on your home server.

## Prerequisites

1. [Docker](https://docs.docker.com/get-docker/) installed on your local machine
2. [Docker Hub account](https://hub.docker.com/signup)
3. Docker installed on your home server

## Step 1: Build the Docker Image

First, build the Docker image on your local machine:

```bash
# Build the image
docker build -t container-dashboard .

# Test the image locally (optional)
docker run -p 3000:3000 --name container-dashboard-test container-dashboard
```

## Step 2: Tag the Image for Docker Hub

Tag your image with your Docker Hub username:

```bash
# Replace YOUR_USERNAME with your Docker Hub username
docker tag container-dashboard YOUR_USERNAME/container-dashboard:latest
docker tag container-dashboard YOUR_USERNAME/container-dashboard:v1.0.0
```

## Step 3: Push to Docker Hub

Push the tagged images to Docker Hub:

```bash
# Login to Docker Hub (if not already logged in)
docker login

# Push the images
docker push YOUR_USERNAME/container-dashboard:latest
docker push YOUR_USERNAME/container-dashboard:v1.0.0
```

## Step 4: Deploy on Your Home Server

### Option A: Using Docker Run

```bash
# Pull the image from Docker Hub
docker pull YOUR_USERNAME/container-dashboard:latest

# Run the container
docker run -d \
  --name container-dashboard \
  -p 3000:3000 \
  --restart unless-stopped \
  YOUR_USERNAME/container-dashboard:latest
```

### Option B: Using Docker Compose

Create a `docker-compose.yml` file on your home server:

```yaml
version: '3.8'

services:
  container-dashboard:
    image: YOUR_USERNAME/container-dashboard:latest
    container_name: container-dashboard
    ports:
      - "3000:3000"
    restart: unless-stopped
    volumes:
      - ./data:/app/db  # Optional: Persist database data
```

Then run:

```bash
docker-compose up -d
```

## Step 5: Access the Application

Once deployed, access the application at:
- Local: `http://localhost:3000`
- Remote: `http://your-server-ip:3000`

## Environment Variables

You can customize the application behavior with these environment variables:

```bash
-e NODE_ENV=production
-e PORT=3000
-e HOSTNAME=0.0.0.0
```

## Volume Mounting (Optional)

If you want to persist the database data, mount a volume:

```bash
docker run -d \
  --name container-dashboard \
  -p 3000:3000 \
  -v /path/to/your/data:/app/db \
  --restart unless-stopped \
  YOUR_USERNAME/container-dashboard:latest
```

## Updating the Application

To update to a new version:

1. Build and push a new image with a new tag
2. On your home server:
   ```bash
   docker pull YOUR_USERNAME/container-dashboard:v1.0.1
   docker stop container-dashboard
   docker rm container-dashboard
   docker run -d --name container-dashboard -p 3000:3000 --restart unless-stopped YOUR_USERNAME/container-dashboard:v1.0.1
   ```

Or with Docker Compose:
```bash
docker-compose pull
docker-compose up -d
```

## Troubleshooting

### Common Issues

1. **Port already in use**: Make sure port 3000 is not being used by another application
2. **Permission issues**: Ensure Docker has proper permissions
3. **Image not found**: Double-check your Docker Hub username and image name

### Logs

Check container logs for debugging:

```bash
docker logs container-dashboard
```

### Health Check

The application includes a health check endpoint:
```bash
curl http://localhost:3000/api/health
```

## Security Considerations

1. **Firewall**: Ensure port 3000 is properly secured
2. **Reverse Proxy**: Consider using Nginx or Traefik as a reverse proxy
3. **SSL/TLS**: Add HTTPS encryption for production use
4. **Authentication**: Implement proper authentication if exposing to the internet

## Reverse Proxy Configuration (Optional)

### Nginx Example

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Traefik Example

Add these labels to your docker run command:

```bash
docker run -d \
  --name container-dashboard \
  -p 3000:3000 \
  -l "traefik.enable=true" \
  -l "traefik.http.routers.container-dashboard.rule=Host(\`your-domain.com\`)" \
  -l "traefik.http.routers.container-dashboard.entrypoints=websecure" \
  -l "traefik.http.routers.container-dashboard.tls.certresolver=myresolver" \
  --restart unless-stopped \
  YOUR_USERNAME/container-dashboard:latest
```