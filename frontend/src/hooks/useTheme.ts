/**
 * Custom Hook - useTheme
 * Frontend/src/hooks/useTheme.ts
 */

import { useState, useEffect, useCallback } from 'react';
import { ThemeType } from '../types/game';

export function useTheme() {
  const [theme, setTheme] = useState<ThemeType>(() => {
    const stored = localStorage.getItem('chess-theme');
    return (stored as ThemeType) || 'classic';
  });

  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('chess-dark-mode');
    return stored ? JSON.parse(stored) : false;
  });

  useEffect(() => {
    localStorage.setItem('chess-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('chess-dark-mode', JSON.stringify(isDark));
    
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleDarkMode = useCallback(() => {
    setIsDark(prev => !prev);
  }, []);

  const setCurrentTheme = useCallback((newTheme: ThemeType) => {
    setTheme(newTheme);
  }, []);

  const getThemeColors = useCallback(() => {
    const colorSchemes = {
      classic: {
        light: '#f0d9b5',
        dark: '#b58863',
        primary: '#1e3a8a'
      },
      neon: {
        light: '#0f172a',
        dark: '#1e293b',
        primary: '#00ff00'
      },
      minimalist: {
        light: '#ffffff',
        dark: '#e5e7eb',
        primary: '#374151'
      },
      contrast: {
        light: '#ffffff',
        dark: '#000000',
        primary: '#ffffff'
      }
    };

    return colorSchemes[theme] || colorSchemes.classic;
  }, [theme]);

  return {
    theme,
    isDark,
    toggleDarkMode,
    setCurrentTheme,
    getThemeColors
  };
}
