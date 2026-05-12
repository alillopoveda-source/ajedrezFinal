/**
 * Componente GameTimer - Reloj de Cronómetro
 * Frontend/src/components/GameInfo/GameTimer.tsx
 */

import React, { useState, useEffect } from 'react';

interface GameTimerProps {
  whiteTime: number; // segundos
  blackTime: number; // segundos
  currentTurn: 'white' | 'black';
}

export const GameTimer: React.FC<GameTimerProps> = ({
  whiteTime,
  blackTime,
  currentTurn
}) => {
  const [displayWhiteTime, setDisplayWhiteTime] = useState(whiteTime);
  const [displayBlackTime, setDisplayBlackTime] = useState(blackTime);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (currentTurn === 'white' && displayWhiteTime > 0) {
      interval = setInterval(() => {
        setDisplayWhiteTime(prev => Math.max(0, prev - 1));
      }, 1000);
    } else if (currentTurn === 'black' && displayBlackTime > 0) {
      interval = setInterval(() => {
        setDisplayBlackTime(prev => Math.max(0, prev - 1));
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [currentTurn, displayWhiteTime, displayBlackTime]);

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const isLowTime = (time: number): boolean => time < 60;
  const isTimeOut = (time: number): boolean => time === 0;

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-bold mb-4 text-gray-800">Cronómetro</h3>

      <div className="space-y-3">
        {/* Tiempo Blanco */}
        <div
          className={`
            p-3 rounded font-mono text-xl font-bold text-center
            ${currentTurn === 'white' ? 'bg-blue-100 ring-2 ring-blue-400' : 'bg-gray-100'}
            ${isTimeOut(displayWhiteTime) ? 'text-red-600' : 'text-gray-800'}
            ${isLowTime(displayWhiteTime) && !isTimeOut(displayWhiteTime) ? 'text-orange-600' : ''}
          `}
        >
          ⚪ {formatTime(displayWhiteTime)}
        </div>

        {/* Tiempo Negro */}
        <div
          className={`
            p-3 rounded font-mono text-xl font-bold text-center
            ${currentTurn === 'black' ? 'bg-gray-300 ring-2 ring-gray-600' : 'bg-gray-100'}
            ${isTimeOut(displayBlackTime) ? 'text-red-600' : 'text-gray-800'}
            ${isLowTime(displayBlackTime) && !isTimeOut(displayBlackTime) ? 'text-orange-600' : ''}
          `}
        >
          ⚫ {formatTime(displayBlackTime)}
        </div>
      </div>
    </div>
  );
};
