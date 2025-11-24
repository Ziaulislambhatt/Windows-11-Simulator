import React, { useState, useEffect } from 'react';
import { Wifi, Volume2, Battery } from 'lucide-react';
import { APPS, PINNED_APPS } from '../constants';
import { AppID, WindowState } from '../types';

interface TaskbarProps {
  openWindows: Record<string, WindowState>;
  onAppClick: (id: AppID) => void;
  onStartClick: () => void;
  isStartOpen: boolean;
}

export const Taskbar: React.FC<TaskbarProps> = ({ 
  openWindows, 
  onAppClick, 
  onStartClick,
  isStartOpen 
}) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Combine pinned apps with any open apps not in pinned list
  const displayApps = Array.from(new Set([...PINNED_APPS, ...Object.keys(openWindows) as AppID[]]));

  return (
    <div className="absolute bottom-0 left-0 w-full h-12 glass border-t-0 flex items-center justify-between px-4 z-[9999]">
      <div className="flex-1"></div> {/* Spacer Left */}
      
      {/* Center Icons */}
      <div className="flex items-center gap-1 h-full">
        {/* Start Button */}
        <button 
          onClick={onStartClick}
          className={`p-2 rounded hover:bg-white/40 transition-all duration-200 active:scale-95 flex items-center justify-center ${isStartOpen ? 'bg-white/40' : ''}`}
        >
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Windows_11_logo.svg/1024px-Windows_11_logo.svg.png" 
            alt="Start" 
            className="w-6 h-6 object-contain"
          />
        </button>

        {/* App Icons */}
        {displayApps.map(appId => {
          const isOpen = openWindows[appId]?.isOpen;
          const isMinimized = openWindows[appId]?.isMinimized;
          const config = APPS[appId];

          return (
            <button
              key={appId}
              onClick={() => onAppClick(appId)}
              className={`relative p-2 rounded hover:bg-white/40 transition-all duration-200 group active:scale-95 ${isOpen && !isMinimized ? 'bg-white/30' : ''}`}
            >
              <div className="transition-transform duration-200 group-hover:-translate-y-1">
                {config.icon}
              </div>
              
              {/* Active Indicator */}
              {isOpen && (
                <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1 rounded-full transition-all duration-300 ${isMinimized ? 'bg-slate-400 w-1.5' : 'bg-blue-500 w-4'}`} />
              )}
            </button>
          );
        })}
      </div>

      <div className="flex-1 flex justify-end">
        {/* System Tray */}
        <div className="flex items-center gap-2 hover:bg-white/40 p-1.5 rounded-lg transition-colors cursor-default">
          <div className="flex gap-2">
            <Wifi size={16} className="text-slate-800" />
            <Volume2 size={16} className="text-slate-800" />
            <Battery size={16} className="text-slate-800" />
          </div>
        </div>

        {/* Clock */}
        <div className="flex flex-col items-end justify-center px-3 hover:bg-white/40 rounded-lg ml-2 transition-colors cursor-default">
          <span className="text-xs text-slate-800 font-medium">
            {time.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
          </span>
          <span className="text-[10px] text-slate-800">
            {time.toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
};
