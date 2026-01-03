
import React from 'react';

interface MascotProps {
  message: string;
}

const Mascot: React.FC<MascotProps> = ({ message }) => {
  return (
    <div className="flex items-start gap-4 bg-white p-4 rounded-2xl shadow-md border-l-8 border-yellow-400 mb-6 bounce-in">
      <div className="w-16 h-16 flex-shrink-0 bg-yellow-100 rounded-full flex items-center justify-center text-3xl border-2 border-yellow-200">
        🤖
      </div>
      <div className="flex-1">
        <p className="text-blue-900 font-medium leading-tight">
          {message}
        </p>
      </div>
    </div>
  );
};

export default Mascot;
