"use client";

import { Menu } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
      <div className="flex items-center justify-between px-4 h-14">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
        <div className="flex-1" />
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 hidden sm:block">
            Space: play/pause | Arrow keys: step | R: reset
          </span>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
