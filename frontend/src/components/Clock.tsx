import React from 'react';

interface ClockProps {
  player: string;
  time: number;
  isActive: boolean;
}

export const Clock: React.FC<ClockProps> = ({ player, time, isActive }) => {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    <div className={`flex items-center gap-4 ${isActive ? 'opacity-100' : 'opacity-60'}`}>
      <div className="font-semibold text-lg">{player}</div>
      <div className={`font-mono text-2xl px-4 py-2 rounded shadow-inner ${isActive ? 'bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-200' : 'bg-gray-200 dark:bg-gray-700'}`}>
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </div>
    </div>
  );
};
