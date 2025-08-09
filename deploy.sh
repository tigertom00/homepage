#!/bin/bash

# Container Dashboard Deployment Script
# This script builds and deploys the application to Docker Hub

set -e

# Configuration - Replace with your Docker Hub username
DOCKER_USERNAME="tigertom"
IMAGE_NAME="container-dashboard"
VERSION="v1.0.0"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    print_error "Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if user is logged in to Docker Hub
print_status "Checking Docker Hub login..."
if ! docker info | grep -q "Username"; then
    print_warning "You are not logged in to Docker Hub. Please login:"
    docker login
fi

# Build the Docker image
print_status "Building Docker image..."
docker build -t ${IMAGE_NAME} .

# Tag the image
print_status "Tagging image..."
docker tag ${IMAGE_NAME} ${DOCKER_USERNAME}/${IMAGE_NAME}:latest
docker tag ${IMAGE_NAME} ${DOCKER_USERNAME}/${IMAGE_NAME}:${VERSION}

# Push to Docker Hub
print_status "Pushing image to Docker Hub..."
docker push ${DOCKER_USERNAME}/${IMAGE_NAME}:latest
docker push ${DOCKER_USERNAME}/${IMAGE_NAME}:${VERSION}

print_status "Deployment completed successfully!"
print_status "Image available at: ${DOCKER_USERNAME}/${IMAGE_NAME}:latest"
print_status ""
print_status "To run on your home server:"
print_status "docker run -d --name container-dashboard -p 3000:3000 --restart unless-stopped ${DOCKER_USERNAME}/${IMAGE_NAME}:latest"