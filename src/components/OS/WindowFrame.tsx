import { ReactNode, useRef } from 'react';
import { motion } from 'framer-motion';
import { Minus, Square, Copy, X } from 'lucide-react';
import { WindowState } from '../../types/os';

interface WindowFrameProps {
  win: WindowState;
  isActive: boolean;
  isMobile: boolean;
  prefersReducedMotion: boolean;
  icon: ReactNode;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  onMove: (x: number, y: number) => void;
  children: ReactNode;
}

export function WindowFrame({
  win,
  isActive,
  isMobile,
  prefersReducedMotion,
  icon,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  children,
}: WindowFrameProps) {
  const dragState = useRef<{
    dragging: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({
    dragging: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  if (!win.isOpen || win.isMinimized) {
    return null;
  }

  const handlePointerDownTitle = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || win.isMaximized) return;
    if ((e.target as HTMLElement).closest('button')) return;
    onFocus();
    dragState.current = {
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: win.position.x,
      origY: win.position.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMoveTitle = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.dragging) return;
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    const maxX = Math.max(0, window.innerWidth - 220);
    const maxY = Math.max(0, window.innerHeight - 140);
    const nextX = Math.min(Math.max(-80, dragState.current.origX + dx), maxX);
    const nextY = Math.min(Math.max(40, dragState.current.origY + dy), maxY);
    onMove(nextX, nextY);
  };

  const handlePointerUpTitle = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.dragging) return;
    dragState.current.dragging = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
  };

  const desktopStyle = win.isMaximized
    ? {
        left: 12,
        top: 48,
        width: 'calc(100vw - 24px)',
        height: 'calc(100vh - 122px)',
      }
    : {
        left: `max(12px, min(${win.position.x}px, calc(100vw - min(${win.size.width}px, calc(100vw - 24px)) - 12px)))`,
        top: `max(48px, min(${win.position.y}px, calc(100vh - min(${win.size.height}px, calc(100vh - 124px)) - 76px)))`,
        width: `min(${win.size.width}px, calc(100vw - 24px))`,
        height: `min(${win.size.height}px, calc(100vh - 124px))`,
      };

  const mobileStyle = {
    left: 8,
    top: 48,
    width: 'calc(100vw - 16px)',
    height: 'calc(100vh - 124px)',
  };

  return (
    <motion.section
      role="dialog"
      aria-label={win.title}
      onMouseDown={onFocus}
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      style={{
        ...(isMobile ? mobileStyle : desktopStyle),
        zIndex: win.zIndex,
      }}
      className={`fixed flex flex-col overflow-hidden rounded-2xl os-glass border transition-shadow ${
        isActive
          ? 'border-cyan-400/45 shadow-[0_20px_70px_rgba(0,0,0,0.75),0_0_28px_rgba(56,189,248,0.14)]'
          : 'border-white/12 shadow-[0_14px_45px_rgba(0,0,0,0.65)]'
      }`}
    >
      {/* Window Title Bar */}
      <div
        onPointerDown={handlePointerDownTitle}
        onPointerMove={handlePointerMoveTitle}
        onPointerUp={handlePointerUpTitle}
        onDoubleClick={() => {
          if (!isMobile) onToggleMaximize();
        }}
        className={`flex h-11 shrink-0 select-none items-center justify-between border-b border-white/10 bg-slate-900/75 px-3.5 ${
          !isMobile && !win.isMaximized ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
      >
        <div className="flex items-center gap-2.5 overflow-hidden">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-cyan-500/15 text-cyan-300">
            {icon}
          </span>
          <span className="truncate font-mono text-xs font-medium tracking-wide text-slate-100">
            {win.title}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onMinimize}
            aria-label={`Minimize ${win.title}`}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          {!isMobile && (
            <button
              type="button"
              onClick={onToggleMaximize}
              aria-label={
                win.isMaximized ? `Restore ${win.title}` : `Maximize ${win.title}`
              }
              className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              {win.isMaximized ? (
                <Copy className="h-3 w-3" />
              ) : (
                <Square className="h-3 w-3" />
              )}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${win.title}`}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-500/25 hover:text-rose-300"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div className="os-scroll flex-1 overflow-y-auto p-4 sm:p-6">{children}</div>
    </motion.section>
  );
}
