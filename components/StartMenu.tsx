import React from 'react';
import { Search, Power, User } from 'lucide-react';
import { APPS, PINNED_APPS } from '../constants';
import { AppID } from '../types';

interface StartMenuProps {
  isOpen: boolean;
  onAppClick: (id: AppID) => void;
  onClose: () => void;
}

export const StartMenu: React.FC<StartMenuProps> = ({ isOpen, onAppClick, onClose }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed bottom-14 left-1/2 -translate-x-1/2 w-[640px] h-[700px] glass rounded-xl shadow-2xl flex flex-col overflow-hidden z-[100] transition-all duration-300 animate-slide-up"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Search Bar */}
      <div className="p-8 pb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input 
            type="text" 
            placeholder="Search for apps, settings, and documents" 
            className="w-full bg-slate-50/80 border border-slate-200 rounded-full py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
        </div>
      </div>

      {/* Pinned Apps Section */}
      <div className="flex-1 px-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm font-semibold text-slate-700">Pinned</span>
          <button className="px-2 py-1 text-xs bg-white/50 rounded hover:bg-white transition-colors border border-slate-100 shadow-sm">
            All apps &gt;
          </button>
        </div>
        
        <div className="grid grid-cols-6 gap-4">
          {PINNED_APPS.map((appId) => {
            const app = APPS[appId];
            return (
              <button
                key={appId}
                onClick={() => {
                  onAppClick(appId);
                  onClose();
                }}
                className="flex flex-col items-center gap-2 p-3 rounded hover:bg-white/40 transition-colors group"
              >
                <div className="p-2 bg-white rounded-xl shadow-sm group-hover:scale-105 transition-transform duration-200">
                  {app.icon}
                </div>
                <span className="text-xs text-slate-700 font-medium truncate w-full text-center">
                  {app.title}
                </span>
              </button>
            );
          })}
        </div>
        
        <div className="mt-8 mb-4 text-sm font-semibold text-slate-700">Recommended</div>
        <div className="flex flex-col gap-1">
             <div className="flex items-center gap-3 p-2 hover:bg-white/40 rounded cursor-pointer">
                <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center text-blue-600 font-bold text-xs">W</div>
                <div className="flex flex-col">
                    <span className="text-xs font-medium text-slate-800">Project Proposal.docx</span>
                    <span className="text-[10px] text-slate-500">Yesterday at 4:20 PM</span>
                </div>
             </div>
             <div className="flex items-center gap-3 p-2 hover:bg-white/40 rounded cursor-pointer">
                <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center text-green-600 font-bold text-xs">X</div>
                <div className="flex flex-col">
                    <span className="text-xs font-medium text-slate-800">Q3 Budget.xlsx</span>
                    <span className="text-[10px] text-slate-500">Just now</span>
                </div>
             </div>
        </div>
      </div>

      {/* Footer / User Profile */}
      <div className="h-16 bg-slate-50/50 border-t border-slate-200/50 flex items-center justify-between px-8 backdrop-blur-sm">
        <div className="flex items-center gap-3 hover:bg-white/50 p-2 rounded-lg cursor-pointer transition-colors">
          <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white">
            <User size={16} />
          </div>
          <span className="text-xs font-medium text-slate-700">User</span>
        </div>
        
        <button className="p-2 hover:bg-white/50 rounded-lg text-slate-600 transition-colors">
          <Power size={18} />
        </button>
      </div>
    </div>
  );
};
