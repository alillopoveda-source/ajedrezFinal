import React from 'react';

export const MoveHistory = () => {
  // Mock data
  const moves = [
    { white: 'e4', black: 'e5' },
    { white: 'Nf3', black: 'Nc6' },
    { white: 'Bc4', black: 'Bc5' },
  ];

  return (
    <div className="overflow-y-auto max-h-[300px] text-sm">
      <table className="w-full text-left">
        <thead className="text-gray-500 sticky top-0 bg-white dark:bg-gray-800">
          <tr>
            <th className="py-2 w-12">#</th>
            <th>Blancas</th>
            <th>Negras</th>
          </tr>
        </thead>
        <tbody>
          {moves.map((move, i) => (
            <tr key={i} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <td className="py-2 text-gray-400">{i + 1}.</td>
              <td className="font-medium">{move.white}</td>
              <td className="font-medium">{move.black}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
