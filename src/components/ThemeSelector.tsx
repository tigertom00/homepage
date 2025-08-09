'use client';

import { useState, useEffect } from 'react';

const themes = [
  { name: 'Default', primary: 'hsl(222.2 84% 4.9%)', secondary: 'hsl(210 40% 98%)' },
  { name: 'Blue', primary: 'hsl(221.2 83.2% 53.3%)', secondary: 'hsl(210 40% 98%)' },
  { name: 'Green', primary: 'hsl(142.1 76.2% 36.3%)', secondary: 'hsl(210 40% 98%)' },
  { name: 'Purple', primary: 'hsl(262.1 83.3% 57.8%)', secondary: 'hsl(210 40% 98%)' },
  { name: 'Orange', primary: 'hsl(24.6 95% 53.1%)', secondary: 'hsl(210 40% 98%)' },
  { name: 'Red', primary: 'hsl(346.8 77.2% 49.8%)', secondary: 'hsl(210 40% 98%)' },
  { name: 'Teal', primary: 'hsl(181.5 77.2% 49.8%)', secondary: 'hsl(210 40% 98%)' },
  { name: 'Pink', primary: 'hsl(326.8 77.2% 49.8%)', secondary: 'hsl(210 40% 98%)' }
];

export default function ThemeSelector() {
  const [currentTheme, setCurrentTheme] = useState('Default');

  useEffect(() => {
    const savedTheme = localStorage.getItem('selected-theme') || 'Default';
    setCurrentTheme(savedTheme);
    applyTheme(savedTheme);
  }, []);

  const applyTheme = (themeName: string) => {
    const theme = themes.find(t => t.name === themeName);
    if (theme) {
      document.documentElement.style.setProperty('--primary', theme.primary);
      document.documentElement.style.setProperty('--secondary', theme.secondary);
      localStorage.setItem('selected-theme', themeName);
    }
  };

  const handleThemeChange = (themeName: string) => {
    setCurrentTheme(themeName);
    applyTheme(themeName);
  };

  return (
    <div className="bg-card border rounded-lg p-4 shadow-sm">
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-foreground">Theme Color</h3>
        <div className="grid grid-cols-4 gap-2">
          {themes.map((theme) => (
            <button
              key={theme.name}
              onClick={() => handleThemeChange(theme.name)}
              className={`w-8 h-8 rounded-full border-2 transition-all hover:scale-110 ${
                currentTheme === theme.name ? 'border-primary scale-110' : 'border-muted'
              }`}
              style={{ backgroundColor: theme.primary }}
              title={theme.name}
            />
          ))}
        </div>
        <div className="text-xs text-muted-foreground text-center">
          Current: {currentTheme}
        </div>
      </div>
    </div>
  );
}