
import React from 'react';
import { Home, Trophy } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  onHome: () => void;
  progress: number;
  totalLabs: number;
}

const Layout: React.FC<LayoutProps> = ({ children, onHome, progress, totalLabs }) => {
  return (
    <div className="min-h-screen flex flex-col max-w-4xl mx-auto p-4 md:p-8">
      <header className="flex items-center justify-between mb-8 bg-white p-4 rounded-2xl shadow-sm border-b-4 border-blue-200">
        <button 
          onClick={onHome}
          className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl transition-all active:scale-95 font-bold shadow-lg"
        >
          <Home size={24} />
          <span className="hidden sm:inline">Playground</span>
        </button>
        
        <div className="flex flex-col items-end gap-1 flex-1 px-4">
          <div className="flex items-center gap-2 text-blue-900 font-bold text-sm sm:text-base">
            <Trophy size={20} className="text-yellow-500" />
            Jay's Physics Journey: {progress} / {totalLabs}
          </div>
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden border-2 border-white shadow-inner">
            <div 
              className="h-full bg-green-400 transition-all duration-500 ease-out"
              style={{ width: `${(progress / totalLabs) * 100}%` }}
            />
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="mt-8 text-center text-blue-400 text-sm">
        Made with ❤️ for Jay • Physics is Fun!
      </footer>
    </div>
  );
};

export default Layout;
