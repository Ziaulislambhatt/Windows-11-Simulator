import React, { ReactNode } from 'react';

export enum AppID {
  EXPLORER = 'explorer',
  EDGE = 'edge',
  NOTEPAD = 'notepad',
  CALCULATOR = 'calculator',
  COPILOT = 'copilot',
  SETTINGS = 'settings',
  TERMINAL = 'terminal'
}

export interface WindowState {
  id: AppID;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
}

export interface AppConfig {
  id: AppID;
  title: string;
  icon: ReactNode;
  component: React.FC;
  defaultSize?: { width: number; height: number };
  allowMaximize?: boolean;
}