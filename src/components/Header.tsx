import React from 'react';
import {Play} from 'lucide-react';

interface HeaderProps {
  onWatchReel: () => void;
}

export const Header: React.FC<HeaderProps> = ({onWatchReel}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E3DAC9] bg-[#FBF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-[0.14em] text-[#1D1715] uppercase whitespace-nowrap shrink-0"
        >
          LAKSHVIORAVASTRE
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5A4E49]"
        >
          <a
            href="#colour-theory"
            className="hover:text-[#702333] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Colour Theory
          </a>
          <a
            href="#reel-studio"
            className="hover:text-[#702333] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Reel Studio
          </a>
          <a
            href="#royal-palette"
            className="hover:text-[#702333] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Royal Palette
          </a>
          <a
            href="#series"
            className="hover:text-[#702333] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Series
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onWatchReel}
            className="inline-flex items-center gap-2 rounded-md bg-[#702333] px-4 py-2 text-xs font-medium tracking-wide text-[#F1E7D5] hover:bg-[#5A1B28] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>Watch 20s Reel</span>
          </button>
        </div>
      </div>
    </header>
  );
};
