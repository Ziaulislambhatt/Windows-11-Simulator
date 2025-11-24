import React, { useState, useEffect, useRef } from 'react';
import { X, Minus, Square, Copy } from 'lucide-react';
import { WindowState, AppConfig } from '../types';

interface WindowProps {
  config: AppConfig;
  state: WindowState;
  onClose: (id: string) => void;
  onMinimize: (id: string) => void;
  onMaximize: (id: string) => void;
  onFocus: (id: string) => void;
  onMove: (id: string, x: number, y: number) => void;
}

export const Window: React.FC<WindowProps> = ({
  config,
  state,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  onMove,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  
  // Handle dragging
  const handleMouseDown = (e: React.MouseEvent) => {
    if (state.isMaximized) return;
    
    setIsDragging(true);
    dragOffset.current = {
      x: e.clientX - state.position.x,
      y: e.clientY - state.position.y
    };
    onFocus(config.id);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        onMove(config.id, e.clientX - dragOffset.current.x, e.clientY - dragOffset.current.y);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, config.id, onMove]);

  if (!state.isOpen) return null;

  const isActive = true; // Simplified for visual style
  
  // Transitions and styles
  const baseStyle = "absolute flex flex-col bg-white rounded-lg shadow-2xl border border-slate-200 overflow-hidden transition-all duration-200 ease-out";
  
  const positionStyle = state.isMaximized
    ? { top: 0, left: 0, width: '100%', height: 'calc(100% - 48px)', borderRadius: 0 }
    : {
        top: state.position.y,
        left: state.position.x,
        width: state.size.width,
        height: state.size.height,
        opacity: state.isMinimized ? 0 : 1,
        transform: state.isMinimized ? 'scale(0.9) translateY(20px)' : 'scale(1) translateY(0)',
        pointerEvents: state.isMinimized ? 'none' : 'auto',
      };

  return (
    <div
      className={baseStyle}
      style={{
        ...positionStyle,
        zIndex: state.zIndex,
        display: state.isMinimized ? 'none' : 'flex'
      } as React.CSSProperties}
      onMouseDown={() => onFocus(config.id)}
    >
      {/* Title Bar */}
      <div 
        className="h-10 bg-slate-50 border-b border-slate-100 flex items-center justify-between select-none"
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center px-4 gap-3 overflow-hidden">
           <div className="scale-75">{config.icon}</div>
           <span className="text-xs font-medium text-slate-700 truncate">{config.title}</span>
        </div>

        <div className="flex h-full items-center">
          <button 
            onClick={(e) => { e.stopPropagation(); onMinimize(config.id); }}
            className="h-full px-4 hover:bg-slate-200 text-slate-500 transition-colors flex items-center justify-center"
          >
            <Minus size={14} />
          </button>
          
          {config.allowMaximize !== false && (
            <button 
              onClick={(e) => { e.stopPropagation(); onMaximize(config.id); }}
              className="h-full px-4 hover:bg-slate-200 text-slate-500 transition-colors flex items-center justify-center"
            >
              {state.isMaximized ? <Copy size={12} /> : <Square size={12} />}
            </button>
          )}
          
          <button 
            onClick={(e) => { e.stopPropagation(); onClose(config.id); }}
            className="h-full px-4 hover:bg-red-500 hover:text-white text-slate-500 transition-colors flex items-center justify-center rounded-tr-lg"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden relative bg-white">
        {/* Render the specific App Component */}
        <div className={`w-full h-full ${isDragging ? 'pointer-events-none' : ''}`}>
          <config.component />
        </div>
      </div>
    </div>
  );
};
