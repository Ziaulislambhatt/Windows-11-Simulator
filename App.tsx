import React, { useState } from 'react';
import { Taskbar } from './components/Taskbar';
import { StartMenu } from './components/StartMenu';
import { Window } from './components/Window';
import { APPS, WALLPAPER_URL, PINNED_APPS } from './constants';
import { AppID, WindowState } from './types';

const App: React.FC = () => {
  const [windows, setWindows] = useState<Record<string, WindowState>>({});
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [nextZIndex, setNextZIndex] = useState(10);

  const handleOpenApp = (id: AppID) => {
    // If already open, just focus it. If minimized, unminimize.
    if (windows[id]) {
      setWindows(prev => ({
        ...prev,
        [id]: { ...prev[id], isOpen: true, isMinimized: false, zIndex: nextZIndex }
      }));
      setNextZIndex(prev => prev + 1);
      setActiveWindowId(id);
      return;
    }

    // Open new window
    const config = APPS[id];
    // Random position offset for new windows
    const offset = Object.keys(windows).length * 30;
    
    setWindows(prev => ({
      ...prev,
      [id]: {
        id,
        title: config.title,
        isOpen: true,
        isMinimized: false,
        isMaximized: false,
        zIndex: nextZIndex,
        position: { 
            x: 100 + (offset % 200), 
            y: 50 + (offset % 200) 
        },
        size: config.defaultSize || { width: 800, height: 600 }
      }
    }));
    setNextZIndex(prev => prev + 1);
    setActiveWindowId(id);
  };

  const handleCloseWindow = (id: string) => {
    setWindows(prev => {
      const newWindows = { ...prev };
      delete newWindows[id];
      return newWindows;
    });
    if (activeWindowId === id) setActiveWindowId(null);
  };

  const handleMinimizeWindow = (id: string) => {
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], isMinimized: true }
    }));
    setActiveWindowId(null);
  };

  const handleMaximizeWindow = (id: string) => {
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], isMaximized: !prev[id].isMaximized, zIndex: nextZIndex }
    }));
    setNextZIndex(prev => prev + 1);
    setActiveWindowId(id);
  };

  const handleFocusWindow = (id: string) => {
    if (windows[id].zIndex === nextZIndex - 1) return; // Already on top
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], zIndex: nextZIndex, isMinimized: false }
    }));
    setNextZIndex(prev => prev + 1);
    setActiveWindowId(id);
  };

  const handleMoveWindow = (id: string, x: number, y: number) => {
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], position: { x, y } }
    }));
  };

  const handleTaskbarAppClick = (id: AppID) => {
    if (windows[id]) {
      if (windows[id].isMinimized) {
        // Restore
        handleFocusWindow(id);
      } else if (activeWindowId === id) {
        // Minimize if already active
        handleMinimizeWindow(id);
      } else {
        // Focus if open but background
        handleFocusWindow(id);
      }
    } else {
      handleOpenApp(id);
    }
  };

  return (
    <div 
      className="relative w-screen h-screen overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${WALLPAPER_URL})` }}
      onClick={() => setIsStartOpen(false)}
    >
      {/* Desktop Icons */}
      <div className="absolute top-0 left-0 p-4 grid grid-flow-col grid-rows-6 gap-4">
        {PINNED_APPS.slice(0, 4).map(appId => {
            const app = APPS[appId];
            return (
                <button 
                    key={appId}
                    onDoubleClick={() => handleOpenApp(appId)}
                    className="flex flex-col items-center gap-1 w-24 p-2 rounded hover:bg-white/20 hover:backdrop-blur-sm transition-colors group text-shadow"
                >
                    <div className="drop-shadow-lg scale-110">
                        {app.icon}
                    </div>
                    <span className="text-xs text-white text-shadow font-medium truncate w-full text-center px-1">
                        {app.title}
                    </span>
                </button>
            )
        })}
      </div>

      {/* Windows Layer */}
      {Object.values(windows).map((win: WindowState) => (
        <Window
          key={win.id}
          config={APPS[win.id]}
          state={win}
          onClose={handleCloseWindow}
          onMinimize={handleMinimizeWindow}
          onMaximize={handleMaximizeWindow}
          onFocus={handleFocusWindow}
          onMove={handleMoveWindow}
        />
      ))}

      {/* Start Menu Layer */}
      <StartMenu 
        isOpen={isStartOpen} 
        onClose={() => setIsStartOpen(false)}
        onAppClick={handleOpenApp}
      />

      {/* Taskbar */}
      <Taskbar
        openWindows={windows}
        onAppClick={handleTaskbarAppClick}
        onStartClick={() => setIsStartOpen(!isStartOpen)}
        isStartOpen={isStartOpen}
      />
    </div>
  );
};

export default App;