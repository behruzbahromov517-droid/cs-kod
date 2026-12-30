import { Check, Copy, Download, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GameId } from '../types/commands';

interface CfgDrawerProps {
  open: boolean;
  cfgCommands: { cs16: string[]; cs2: string[] };
  onClose: () => void;
  onRemoveCommand: (game: GameId, command: string) => void;
  onClearGame: (game: GameId) => void;
  onCopy: (text: string) => Promise<boolean>;
}

export function CfgDrawer({
  open,
  cfgCommands,
  onClose,
  onRemoveCommand,
  onClearGame,
  onCopy,
}: CfgDrawerProps) {
  const [activeGame, setActiveGame] = useState<GameId>('cs16');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const list = cfgCommands[activeGame];
  const fileName = activeGame === 'cs16' ? 'userconfig.cfg' : 'autoexec.cfg';
  const fileContent =
    activeGame === 'cs16'
      ? `// CS 1.6 userconfig.cfg (CS Kodlar orqali yaratilgan)\n${list.join('\n')}\n`
      : `// Counter-Strike 2 autoexec.cfg (CS Kodlar orqali yaratilgan)\n${list.join('\n')}\nhost_writeconfig\n`;

  const handleCopyAll = async () => {
    if (list.length === 0) return;
    const ok = await onCopy(list.join('\n'));
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  };

  const handleDownload = () => {
    if (list.length === 0) return;
    const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="CFG ro‘yxat"
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/[0.1] bg-[#0e131a]"
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#f3f6fa]">CFG ro‘yxat</h2>
            <p className="text-xs text-[#8f9cb0]">
              Tanlangan kodlar avtomatik saqlanadi
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Yopish"
            className="p-2 text-[#9aa6b8] hover:text-[#eef2f6] rounded-md hover:bg-white/[0.06] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Game switch inside drawer */}
        <div className="flex items-center gap-2 border-b border-white/[0.08] px-5 py-3">
          <button
            type="button"
            onClick={() => setActiveGame('cs16')}
            className={`flex-1 py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer tabular-nums ${
              activeGame === 'cs16'
                ? 'bg-[#e5a00d] text-[#0c1015]'
                : 'bg-white/[0.04] text-[#a8b3c3] hover:text-[#eef2f6]'
            }`}
          >
            CS 1.6 ({cfgCommands.cs16.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveGame('cs2')}
            className={`flex-1 py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer tabular-nums ${
              activeGame === 'cs2'
                ? 'bg-[#4f8df5] text-[#08111e]'
                : 'bg-white/[0.04] text-[#a8b3c3] hover:text-[#eef2f6]'
            }`}
          >
            CS2 ({cfgCommands.cs2.length})
          </button>
        </div>

        {/* Commands list */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {list.length > 0 ? (
            <div className="divide-y divide-white/[0.07] border border-white/[0.08] rounded-lg bg-[#121821]">
              {list.map((cmd) => (
                <div
                  key={cmd}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5"
                >
                  <code
                    className={`font-mono text-xs break-all ${
                      activeGame === 'cs16' ? 'text-[#f0b429]' : 'text-[#7aabfa]'
                    }`}
                  >
                    {cmd}
                  </code>
                  <button
                    type="button"
                    onClick={() => onRemoveCommand(activeGame, cmd)}
                    aria-label={`${cmd} kodini o‘chirish`}
                    className="p-1.5 text-[#7d8b9e] hover:text-[#f87171] rounded transition-colors shrink-0 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <p className="text-sm font-semibold text-[#eef2f6]">
                {activeGame === 'cs16' ? 'CS 1.6' : 'CS2'} ro‘yxati bo‘sh
              </p>
              <p className="mt-1.5 text-xs text-[#8f9cb0] max-w-xs leading-relaxed">
                Kod yonidagi <span className="font-mono text-[#dbe3ee]">+ CFG</span> tugmasini
                bosib {fileName} faylingizni yig‘ishingiz mumkin.
              </p>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="border-t border-white/[0.08] p-5 space-y-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyAll}
              disabled={list.length === 0}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 text-xs font-semibold text-[#eef2f6] bg-white/[0.08] hover:bg-white/[0.14] disabled:opacity-40 disabled:cursor-not-allowed rounded-md transition-colors cursor-pointer"
            >
              {copied ? <Check className="h-4 w-4 text-[#7fd1a1]" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Nusxalandi' : 'Barchasini nusxalash'}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              disabled={list.length === 0}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed rounded-md transition-colors cursor-pointer ${
                activeGame === 'cs16'
                  ? 'bg-[#e5a00d] hover:bg-[#f0b024] text-[#0c1015]'
                  : 'bg-[#4f8df5] hover:bg-[#669ef7] text-[#08111e]'
              }`}
            >
              <Download className="h-4 w-4" />
              {fileName} yuklab olish
            </button>
          </div>
          {list.length > 0 && (
            <button
              type="button"
              onClick={() => onClearGame(activeGame)}
              className="w-full py-2 text-xs font-medium text-[#94a3b8] hover:text-[#f87171] transition-colors cursor-pointer"
            >
              {activeGame === 'cs16' ? 'CS 1.6' : 'CS2'} ro‘yxatini tozalash
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
