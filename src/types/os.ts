export type AppId =
  | 'profile'
  | 'about'
  | 'skills'
  | 'projects'
  | 'education'
  | 'contact'
  | 'terminal';

export interface WindowState {
  id: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
}
