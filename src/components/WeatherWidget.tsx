'use client';

import { useState, useEffect } from 'react';
import { defaultConfig } from '@/lib/config';

interface WeatherData {
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  location: string;
  icon: string;
}

const weatherConditions = [
  { condition: 'Sunny', icon: '☀️' },
  { condition: 'Partly Cloudy', icon: '⛅' },
  { condition: 'Cloudy', icon: '☁️' },
  { condition: 'Rainy', icon: '🌧️' },
  { condition: 'Stormy', icon: '⛈️' },
  { condition: 'Snowy', icon: '❄️' },
  { condition: 'Foggy', icon: '🌫️' }
];

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData>({
    temperature: 20,
    condition: 'Sunny',
    humidity: 65,
    windSpeed: 12,
    location: defaultConfig.weatherLocation,
    icon: '☀️'
  });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Mark that we're on the client side
    setIsClient(true);
    
    // Simulate weather data updates
    // In a real implementation, this would fetch from a weather API
    const updateWeather = () => {
      const randomCondition = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
      const randomTemp = Math.floor(Math.random() * 25) + 5; // 5-30°C
      const randomHumidity = Math.floor(Math.random() * 40) + 40; // 40-80%
      const randomWind = Math.floor(Math.random() * 20) + 5; // 5-25 km/h
      
      setWeather({
        temperature: randomTemp,
        condition: randomCondition.condition,
        humidity: randomHumidity,
        windSpeed: randomWind,
        location: defaultConfig.weatherLocation,
        icon: randomCondition.icon
      });
    };

    updateWeather();
    const interval = setInterval(updateWeather, 300000); // Update every 5 minutes

    return () => clearInterval(interval);
  }, []);

  // During server rendering, show consistent default values
  if (!isClient) {
    return (
      <div className="bg-card border rounded-lg p-4 shadow-sm">
        <div className="text-center">
          <div className="text-4xl mb-2">☀️</div>
          <div className="text-2xl font-bold text-primary mb-1">20°C</div>
          <div className="text-sm text-muted-foreground mb-2">Sunny</div>
          <div className="text-xs text-muted-foreground">
            <div>{defaultConfig.weatherLocation}</div>
            <div className="mt-1">💧 65% humidity</div>
            <div>💨 12 km/h wind</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border rounded-lg p-4 shadow-sm">
      <div className="text-center">
        <div className="text-4xl mb-2">{weather.icon}</div>
        <div className="text-2xl font-bold text-primary mb-1">{weather.temperature}°C</div>
        <div className="text-sm text-muted-foreground mb-2">{weather.condition}</div>
        <div className="text-xs text-muted-foreground">
          <div>{weather.location}</div>
          <div className="mt-1">💧 {weather.humidity}% humidity</div>
          <div>💨 {weather.windSpeed} km/h wind</div>
        </div>
      </div>
    </div>
  );
}