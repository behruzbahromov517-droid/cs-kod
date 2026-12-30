import { Bookmark, Check, ChevronDown, Copy, Plus } from 'lucide-react';
import { useState } from 'react';
import { CsCommand, GameId } from '../types/commands';

interface CommandRowProps {
  item: CsCommand;
  categoryLabel: string;
  isFavorite: boolean;
  isInCfg: boolean;
  showGameLabel?: boolean;
  onToggleFavorite: (id: string) => void;
  onToggleCfg: (item: CsCommand) => void;
  onCopy: (text: string) => Promise<boolean>;
  onJumpCounterpart?: (game: GameId, query: string) => void;
}

function getAccessText(access: CsCommand['access']) {
  if (access === 'cheats') return { label: 'sv_cheats 1 kerak', color: 'text-[#e8a87c]' };
  if (access === 'admin') return { label: 'Server / Admin', color: 'text-[#d9bd6a]' };
  return { label: 'Oddiy o‘yin', color: 'text-[#7fd1a1]' };
}

export function CommandRow({
  item,
  categoryLabel,
  isFavorite,
  isInCfg,
  showGameLabel,
  onToggleFavorite,
  onToggleCfg,
  onCopy,
  onJumpCounterpart,
}: CommandRowProps) {
  const [expanded, setExpanded] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const access = getAccessText(item.access);
  const accentText = item.game === 'cs16' ? 'text-[#f0b429]' : 'text-[#6ea2fa]';
  const accentHoverBg =
    item.game === 'cs16' ? 'hover:bg-[#e5a00d]/10' : 'hover:bg-[#4f8df5]/10';
  const targetGame: GameId = item.game === 'cs16' ? 'cs2' : 'cs16';

  const handleCopyText = async (text: string, key: string) => {
    const ok = await onCopy(text);
    if (ok) {
      setCopiedId(key);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === key ? null : prev));
      }, 1600);
    }
  };

  return (
    <article className="border-b border-white/[0.07] transition-colors hover:bg-white/[0.02]">
      <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-5 px-4 py-4 sm:px-5">
        {/* Command + Uzbek meaning */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <button
              type="button"
              onClick={() => handleCopyText(item.command, 'main')}
              title="Koddan nusxa olish"
              className={`font-mono text-sm sm:text-[15px] font-medium ${accentText} ${accentHoverBg} rounded px-1.5 py-0.5 -ml-1.5 transition-colors text-left break-all sm:break-normal cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40`}
            >
              {item.command}
            </button>
            {copiedId === 'main' && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#7fd1a1]">
                <Check className="h-3.5 w-3.5" />
                Nusxalandi
              </span>
            )}
          </div>

          <h3 className="mt-1 text-sm sm:text-[15px] font-medium text-[#eef2f6]">
            {item.shortUz}
          </h3>

          {/* Zero-pill inline metadata */}
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#8f9cb0] tabular-nums">
            {showGameLabel && (
              <>
                <span className={item.game === 'cs16' ? 'text-[#e5b347]' : 'text-[#7aabfa]'}>
                  {item.game === 'cs16' ? 'CS 1.6' : 'CS2'}
                </span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span>{categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>Standart: {item.defaultValue}</span>
            <span aria-hidden="true">·</span>
            <span className={access.color}>{access.label}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => handleCopyText(item.command, 'btn')}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#dbe3ee] bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            {copiedId === 'btn' ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#7fd1a1]" />
                Olindi
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Nusxa
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onToggleCfg(item)}
            aria-pressed={isInCfg}
            title={isInCfg ? 'CFG ro‘yxatdan olib tashlash' : 'CFG ro‘yxatga qo‘shish'}
            className={`inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium border rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
              isInCfg
                ? item.game === 'cs16'
                  ? 'bg-[#e5a00d]/15 border-[#e5a00d]/40 text-[#f5c451]'
                  : 'bg-[#4f8df5]/15 border-[#4f8df5]/40 text-[#86b3fc]'
                : 'bg-transparent border-white/[0.08] text-[#a8b3c3] hover:text-[#eef2f6] hover:bg-white/[0.06]'
            }`}
          >
            {isInCfg ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
            CFG
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(item.id)}
            aria-label={isFavorite ? 'Saqlanganlardan o‘chirish' : 'Saqlab qo‘yish'}
            aria-pressed={isFavorite}
            className={`p-2 border rounded-md transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
              isFavorite
                ? 'border-[#e5a00d]/40 bg-[#e5a00d]/15 text-[#f5c451]'
                : 'border-white/[0.08] text-[#8f9cb0] hover:text-[#eef2f6] hover:bg-white/[0.06]'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-label={expanded ? 'Batafsil ma’lumotni yopish' : 'Batafsil ma’lumotni ko‘rish'}
            className="p-2 border border-white/[0.08] text-[#8f9cb0] hover:text-[#eef2f6] hover:bg-white/[0.06] rounded-md transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                expanded ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Expandable detailed Uzbek explanation & clickable value examples */}
      {expanded && (
        <div className="bg-[#0e131a] px-4 pb-5 pt-4 sm:px-5 border-t border-white/[0.05]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 space-y-2.5">
              <p className="text-sm leading-relaxed text-[#cfd7e3]">{item.descriptionUz}</p>
              <p className="text-xs sm:text-sm leading-relaxed text-[#94a3b8]">
                <span className="font-semibold text-[#dbe3ee]">Maslahat:</span> {item.usageTipUz}
              </p>
              {item.counterpart && onJumpCounterpart && (
                <div className="pt-1 text-xs text-[#94a3b8]">
                  {targetGame === 'cs2' ? 'CS2 dagi muqobili: ' : 'CS 1.6 dagi muqobili: '}
                  <button
                    type="button"
                    onClick={() => onJumpCounterpart(targetGame, item.counterpart!)}
                    className={`font-mono underline underline-offset-4 cursor-pointer focus-visible:outline-none ${
                      targetGame === 'cs2'
                        ? 'text-[#7aabfa] hover:text-[#a2c5ff]'
                        : 'text-[#f0b429] hover:text-[#f8cf6c]'
                    }`}
                  >
                    {item.counterpart}
                  </button>
                </div>
              )}
            </div>

            {item.examples.length > 0 && (
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold text-[#9aa6b8] mb-2">
                  Qiymat namunalari (bosib nusxalang)
                </p>
                <div className="divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">
                  {item.examples.map((ex, idx) => {
                    const key = `ex-${idx}`;
                    return (
                      <button
                        key={ex.value}
                        type="button"
                        onClick={() => handleCopyText(ex.value, key)}
                        className="flex w-full items-center justify-between gap-3 py-2 text-left hover:bg-white/[0.03] px-1.5 transition-colors cursor-pointer"
                      >
                        <span className="min-w-0">
                          <span className="block font-mono text-xs text-[#eef2f6] break-all">
                            {ex.value}
                          </span>
                          <span className="block text-xs text-[#8f9cb0] mt-0.5">{ex.meaning}</span>
                        </span>
                        <span className="text-xs shrink-0 text-[#7d8b9e]">
                          {copiedId === key ? (
                            <Check className="h-3.5 w-3.5 text-[#7fd1a1]" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
