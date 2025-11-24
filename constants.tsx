import React from 'react';
import { AppID, AppConfig } from './types';
import { 
  Monitor, 
  Globe, 
  FileText, 
  Calculator, 
  Bot, 
  Settings, 
  Terminal,
  FolderOpen
} from 'lucide-react';

import { Notepad } from './components/apps/Notepad';
import { EdgeBrowser } from './components/apps/Browser';
import { CalculatorApp } from './components/apps/Calculator';
import { Copilot } from './components/apps/Copilot';

// Placeholder components for apps not yet fully implemented
const PlaceholderApp: React.FC<{ title: string }> = ({ title }) => (
  <div className="flex items-center justify-center h-full flex-col text-slate-500 bg-slate-50">
    <div className="text-4xl mb-4">🚧</div>
    <div className="text-lg font-semibold">{title} Coming Soon</div>
  </div>
);

const SettingsApp: React.FC = () => <PlaceholderApp title="Settings" />;
const ExplorerApp: React.FC = () => <PlaceholderApp title="File Explorer" />;
const TerminalApp: React.FC = () => <PlaceholderApp title="Terminal" />;

export const WALLPAPER_URL = "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=2070&auto=format&fit=crop";

export const APPS: Record<AppID, AppConfig> = {
  [AppID.EXPLORER]: {
    id: AppID.EXPLORER,
    title: 'File Explorer',
    icon: <FolderOpen className="text-yellow-500" size={24} />,
    component: ExplorerApp,
    defaultSize: { width: 800, height: 600 }
  },
  [AppID.EDGE]: {
    id: AppID.EDGE,
    title: 'Microsoft Edge',
    icon: <Globe className="text-blue-500" size={24} />,
    component: EdgeBrowser,
    defaultSize: { width: 1000, height: 700 }
  },
  [AppID.NOTEPAD]: {
    id: AppID.NOTEPAD,
    title: 'Notepad',
    icon: <FileText className="text-blue-300" size={24} />,
    component: Notepad,
    defaultSize: { width: 600, height: 400 }
  },
  [AppID.CALCULATOR]: {
    id: AppID.CALCULATOR,
    title: 'Calculator',
    icon: <Calculator className="text-orange-500" size={24} />,
    component: CalculatorApp,
    defaultSize: { width: 320, height: 480 },
    allowMaximize: false
  },
  [AppID.COPILOT]: {
    id: AppID.COPILOT,
    title: 'Copilot',
    icon: <Bot className="text-indigo-500" size={24} />,
    component: Copilot,
    defaultSize: { width: 400, height: 700 }
  },
  [AppID.SETTINGS]: {
    id: AppID.SETTINGS,
    title: 'Settings',
    icon: <Settings className="text-slate-600" size={24} />,
    component: SettingsApp,
    defaultSize: { width: 900, height: 600 }
  },
  [AppID.TERMINAL]: {
    id: AppID.TERMINAL,
    title: 'Terminal',
    icon: <Terminal className="text-slate-800" size={24} />,
    component: TerminalApp,
    defaultSize: { width: 700, height: 450 }
  }
};

export const PINNED_APPS = [
  AppID.EDGE,
  AppID.EXPLORER,
  AppID.NOTEPAD,
  AppID.CALCULATOR,
  AppID.SETTINGS,
  AppID.COPILOT
];
