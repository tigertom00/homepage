'use client';

import { useState, useEffect } from 'react';

export default function DateTimeWidget() {
  const [dateTime, setDateTime] = useState({
    date: '',
    time: '',
    day: ''
  });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Mark that we're on the client side
    setIsClient(true);
    
    const updateDateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      };
      const timeOptions: Intl.DateTimeFormatOptions = { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: false 
      };
      
      setDateTime({
        date: now.toLocaleDateString('en-US', options),
        time: now.toLocaleTimeString('en-US', timeOptions),
        day: now.toLocaleDateString('en-US', { weekday: 'long' })
      });
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  // During server rendering and initial client render, show a loading state or empty content
  if (!isClient) {
    return (
      <div className="bg-card border rounded-lg p-4 shadow-sm">
        <div className="text-center">
          <div className="text-2xl font-bold text-primary mb-1">--:--:--</div>
          <div className="text-sm text-muted-foreground">Loading...</div>
          <div className="text-xs text-muted-foreground mt-1">Loading date...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border rounded-lg p-4 shadow-sm">
      <div className="text-center">
        <div className="text-2xl font-bold text-primary mb-1">{dateTime.time}</div>
        <div className="text-sm text-muted-foreground">{dateTime.day}</div>
        <div className="text-xs text-muted-foreground mt-1">{dateTime.date}</div>
      </div>
    </div>
  );
}