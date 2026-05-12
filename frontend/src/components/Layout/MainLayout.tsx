/**
 * Componente MainLayout - Layout Principal
 * Frontend/src/components/Layout/MainLayout.tsx
 */

import React from 'react';
import { Moon, Sun, Settings } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { ThemeType } from '../../types/game';

interface MainLayoutProps {
  children: React.ReactNode;
  title?: string;
  showMenu?: boolean;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  title = 'Chess Board',
  showMenu = true
}) => {
  const { isDark, toggleDarkMode, theme, setCurrentTheme } = useTheme();

  const themes: { id: ThemeType; label: string }[] = [
    { id: 'classic', label: 'Clásico' },
    { id: 'neon', label: 'Neón' },
    { id: 'minimalist', label: 'Minimalista' },
    { id: 'contrast', label: 'Alto Contraste' }
  ];

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
        {/* Encabezado */}
        <header className={`${isDark ? 'bg-gray-800' : 'bg-white'} shadow`}>
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <div>
              <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                ♟️ {title}
              </h1>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Ajedrez Full-Stack con Arquitectura Hexagonal
              </p>
            </div>

            {showMenu && (
              <div className="flex gap-4 items-center">
                {/* Selector de Tema */}
                <div className="flex gap-2">
                  {themes.map(t => (
                    <button
                      key={t.id}
                      onClick={() => setCurrentTheme(t.id)}
                      className={`
                        px-3 py-1 rounded text-xs font-semibold transition
                        ${theme === t.id
                          ? 'bg-blue-500 text-white'
                          : isDark
                            ? 'bg-gray-700 text-gray-200 hover:bg-gray-600'
                            : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                        }
                      `}
                      title={t.label}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* Toggle Modo Oscuro */}
                <button
                  onClick={toggleDarkMode}
                  className={`
                    p-2 rounded transition
                    ${isDark
                      ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600'
                      : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                    }
                  `}
                  title="Toggle dark mode"
                >
                  {isDark ? <Sun size={20} /> : <Moon size={20} />}
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Contenido Principal */}
        <main className="max-w-7xl mx-auto px-4 py-8">
          {children}
        </main>

        {/* Pie de página */}
        <footer className={`${isDark ? 'bg-gray-800 text-gray-400' : 'bg-white text-gray-600'} border-t mt-12 py-8`}>
          <div className="max-w-7xl mx-auto px-4 text-center text-sm">
            <p>
              Aplicación de Ajedrez Full-Stack • Arquitectura Hexagonal • 
              <a href="#" className="text-blue-500 hover:underline ml-1">GitHub</a>
            </p>
            <p className="mt-2 text-xs">v1.0.0 • 2026</p>
          </div>
        </footer>
      </div>
    </div>
  );
};
