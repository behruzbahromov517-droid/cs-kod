import { GameId } from '../types/commands';

interface HeaderProps {
  cfgCount: number;
  onSelectGame: (game: GameId) => void;
  onOpenCfg: () => void;
}

export function Header({ cfgCount, onSelectGame, onOpenCfg }: HeaderProps) {
  const handleNavGame = (game: GameId) => {
    onSelectGame(game);
    document.getElementById('kodlar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0c1015]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-bold tracking-tight text-[#f3f6fa] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a00d] rounded"
        >
          CS Kodlar
        </a>

        {/* Zone 2: 4 clean single-line text links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#9aa6b8]">
          <button
            type="button"
            onClick={() => handleNavGame('cs16')}
            className="hover:text-[#f3f6fa] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a00d] rounded"
          >
            CS 1.6
          </button>
          <button
            type="button"
            onClick={() => handleNavGame('cs2')}
            className="hover:text-[#f3f6fa] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f8df5] rounded"
          >
            CS2
          </button>
          <a
            href="#taqqoslash"
            className="hover:text-[#f3f6fa] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a00d] rounded"
          >
            Taqqoslash
          </a>
          <a
            href="#qollanma"
            className="hover:text-[#f3f6fa] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a00d] rounded"
          >
            Qo‘llanma
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <button
          type="button"
          onClick={onOpenCfg}
          className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#0c1015] bg-[#e5a00d] hover:bg-[#f0b024] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1015] focus-visible:ring-[#e5a00d] tabular-nums"
        >
          {cfgCount > 0 ? `CFG ro‘yxat (${cfgCount})` : 'CFG ro‘yxat'}
        </button>
      </div>
    </header>
  );
}
