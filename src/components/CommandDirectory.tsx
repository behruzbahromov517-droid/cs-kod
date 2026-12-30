import { Check, Copy, Plus, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CS16_CATEGORIES, CS16_COMMANDS } from '../data/cs16Commands';
import { CS2_CATEGORIES, CS2_COMMANDS } from '../data/cs2Commands';
import { COMMAND_PRESETS } from '../data/presetsAndComparisons';
import { AccessLevel, CommandPreset, CsCommand, GameId } from '../types/commands';
import { CommandRow } from './CommandRow';

interface CommandDirectoryProps {
  activeTab: GameId | 'saved';
  searchQuery: string;
  favoriteIds: string[];
  cfgCommands: { cs16: string[]; cs2: string[] };
  onTabChange: (tab: GameId | 'saved') => void;
  onSearchChange: (q: string) => void;
  onToggleFavorite: (id: string) => void;
  onToggleCfgCommand: (item: CsCommand) => void;
  onAddPresetToCfg: (preset: CommandPreset) => void;
  onCopy: (text: string) => Promise<boolean>;
  onJumpCounterpart: (game: GameId, query: string) => void;
}

const ACCESS_FILTERS: { id: 'all' | AccessLevel; label: string }[] = [
  { id: 'all', label: 'Barcha turlar' },
  { id: 'normal', label: 'Oddiy o‘yin' },
  { id: 'admin', label: 'Server / Admin' },
  { id: 'cheats', label: 'sv_cheats 1' },
];

export function CommandDirectory({
  activeTab,
  searchQuery,
  favoriteIds,
  cfgCommands,
  onTabChange,
  onSearchChange,
  onToggleFavorite,
  onToggleCfgCommand,
  onAddPresetToCfg,
  onCopy,
  onJumpCounterpart,
}: CommandDirectoryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [accessFilter, setAccessFilter] = useState<'all' | AccessLevel>('all');
  const [copiedPresetId, setCopiedPresetId] = useState<string | null>(null);
  const [addedPresetId, setAddedPresetId] = useState<string | null>(null);

  const categories = activeTab === 'cs16' ? CS16_CATEGORIES : CS2_CATEGORIES;

  const categoryMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const c of [...CS16_CATEGORIES, ...CS2_CATEGORIES]) {
      map.set(c.id, c.label);
    }
    return map;
  }, []);

  const allCommands = useMemo(() => [...CS16_COMMANDS, ...CS2_COMMANDS], []);

  const sourceList = useMemo(() => {
    if (activeTab === 'cs16') return CS16_COMMANDS;
    if (activeTab === 'cs2') return CS2_COMMANDS;
    return allCommands.filter((item) => favoriteIds.includes(item.id));
  }, [activeTab, allCommands, favoriteIds]);

  const filteredCommands = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sourceList.filter((item) => {
      if (activeTab !== 'saved' && selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (accessFilter !== 'all' && item.access !== accessFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.command.toLowerCase().includes(q) ||
        item.shortUz.toLowerCase().includes(q) ||
        item.descriptionUz.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q)) ||
        item.examples.some(
          (e) => e.value.toLowerCase().includes(q) || e.meaning.toLowerCase().includes(q),
        )
      );
    });
  }, [sourceList, activeTab, selectedCategory, accessFilter, searchQuery]);

  const activePresets = useMemo(() => {
    if (activeTab === 'saved') return [];
    return COMMAND_PRESETS.filter((p) => p.game === activeTab);
  }, [activeTab]);

  const handleSwitchTab = (tab: GameId | 'saved') => {
    onTabChange(tab);
    setSelectedCategory('all');
    setAccessFilter('all');
  };

  const handleCopyPreset = async (preset: CommandPreset) => {
    const ok = await onCopy(preset.commands.join('\n'));
    if (ok) {
      setCopiedPresetId(preset.id);
      window.setTimeout(() => {
        setCopiedPresetId((prev) => (prev === preset.id ? null : prev));
      }, 1800);
    }
  };

  const handleAddPreset = (preset: CommandPreset) => {
    onAddPresetToCfg(preset);
    setAddedPresetId(preset.id);
    window.setTimeout(() => {
      setAddedPresetId((prev) => (prev === preset.id ? null : prev));
    }, 1800);
  };

  const isCs2 = activeTab === 'cs2';

  return (
    <section
      id="kodlar"
      className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-20 scroll-mt-20"
    >
      {/* Separated game switcher + search bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
        <div
          role="tablist"
          aria-label="O‘yin bo‘limini tanlang"
          className="inline-flex items-center p-1 bg-[#131922] border border-white/[0.08] rounded-lg self-start max-w-full overflow-x-auto scrollbar-none"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'cs16'}
            onClick={() => handleSwitchTab('cs16')}
            className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
              activeTab === 'cs16'
                ? 'bg-[#e5a00d] text-[#0c1015]'
                : 'text-[#a8b3c3] hover:text-[#eef2f6]'
            }`}
          >
            CS 1.6 ({CS16_COMMANDS.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'cs2'}
            onClick={() => handleSwitchTab('cs2')}
            className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
              activeTab === 'cs2'
                ? 'bg-[#4f8df5] text-[#08111e]'
                : 'text-[#a8b3c3] hover:text-[#eef2f6]'
            }`}
          >
            CS2 ({CS2_COMMANDS.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'saved'}
            onClick={() => handleSwitchTab('saved')}
            className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
              activeTab === 'saved'
                ? 'bg-[#2a3444] text-[#f3f6fa]'
                : 'text-[#a8b3c3] hover:text-[#eef2f6]'
            }`}
          >
            Saqlanganlar ({favoriteIds.length})
          </button>
        </div>

        {/* Live Search */}
        <div className="relative w-full md:w-80 lg:w-96">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7d8b9e]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Qidirish: uchish, pul, bot, fps, sv_gravity..."
            className={`w-full rounded-md border border-white/[0.1] bg-[#11161e] py-2.5 pl-10 pr-9 text-sm text-[#eef2f6] placeholder:text-[#6f7d91] focus:outline-none focus:ring-2 transition-colors ${
              isCs2 ? 'focus:ring-[#4f8df5]/70' : 'focus:ring-[#e5a00d]/70'
            }`}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Qidiruvni tozalash"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#8f9cb0] hover:text-[#eef2f6] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Section title & presets */}
      {activeTab !== 'saved' && (
        <div className="pt-6 pb-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#f3f6fa]">
                {activeTab === 'cs16'
                  ? 'CS 1.6 konsol kodlari bo‘limi'
                  : 'Counter-Strike 2 konsol kodlari bo‘limi'}
              </h2>
              <p className="mt-1 text-sm text-[#94a3b8]">
                {activeTab === 'cs16'
                  ? 'GoldSrc dvigatelida ishlaydigan barcha asosiy buyruqlar va tayyor to‘plamlar.'
                  : 'Source 2 dvigatelida ishlaydigan mashq, FPS, nishon, bot va qurol buyruqlari.'}
              </p>
            </div>
            <p className="text-xs text-[#8f9cb0] tabular-nums shrink-0">
              Ko‘rsatilmoqda: {filteredCommands.length} ta kod
            </p>
          </div>

          {/* Tayyor to'plamlar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {activePresets.map((preset) => (
              <div
                key={preset.id}
                className="flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#11161e] p-4"
              >
                <div>
                  <div className="text-xs text-[#8f9cb0] mb-1 tabular-nums">
                    Tayyor to‘plam · {preset.commands.length} ta kod
                  </div>
                  <h3 className="text-sm font-semibold text-[#eef2f6]">{preset.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#94a3b8]">{preset.summary}</p>
                </div>
                <div className="mt-4 flex items-center gap-2 pt-3 border-t border-white/[0.06]">
                  <button
                    type="button"
                    onClick={() => handleCopyPreset(preset)}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      isCs2
                        ? 'bg-[#4f8df5]/15 text-[#8cb8ff] hover:bg-[#4f8df5]/25'
                        : 'bg-[#e5a00d]/15 text-[#f5c451] hover:bg-[#e5a00d]/25'
                    }`}
                  >
                    {copiedPresetId === preset.id ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Nusxalandi
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Barchasini olish
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAddPreset(preset)}
                    title="CFG ro‘yxatga qo‘shish"
                    className="inline-flex items-center justify-center gap-1 py-1.5 px-2.5 text-xs font-medium text-[#cbd5e1] bg-white/[0.05] hover:bg-white/[0.1] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {addedPresetId === preset.id ? (
                      <Check className="h-3.5 w-3.5 text-[#7fd1a1]" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                    CFG
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filter toolbar: categories + access level */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 py-4">
        {activeTab !== 'saved' ? (
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1 lg:pb-0">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    active
                      ? isCs2
                        ? 'bg-[#4f8df5]/15 border-[#4f8df5]/45 text-[#9bc2ff]'
                        : 'bg-[#e5a00d]/15 border-[#e5a00d]/45 text-[#f7ca62]'
                      : 'bg-transparent border-white/[0.07] text-[#9aa6b8] hover:text-[#eef2f6] hover:bg-white/[0.04]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="text-sm text-[#9aa6b8] tabular-nums">
            Saqlangan kodlar: {filteredCommands.length} ta (CS 1.6 va CS2 aralash)
          </p>
        )}

        {/* Access filter */}
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none shrink-0">
          {ACCESS_FILTERS.map((f) => {
            const active = accessFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setAccessFilter(f.id)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white/[0.12] text-[#f3f6fa]'
                    : 'text-[#8492a6] hover:text-[#dbe3ee] hover:bg-white/[0.04]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Command list surface (single elevation) */}
      <div className="rounded-lg border border-white/[0.09] bg-[#11161e] overflow-hidden">
        {filteredCommands.length > 0 ? (
          filteredCommands.map((item) => (
            <CommandRow
              key={item.id}
              item={item}
              categoryLabel={categoryMap.get(item.category) ?? item.category}
              isFavorite={favoriteIds.includes(item.id)}
              isInCfg={cfgCommands[item.game].includes(item.command)}
              showGameLabel={activeTab === 'saved'}
              onToggleFavorite={onToggleFavorite}
              onToggleCfg={onToggleCfgCommand}
              onCopy={onCopy}
              onJumpCounterpart={onJumpCounterpart}
            />
          ))
        ) : (
          <div className="px-6 py-14 text-center">
            <h3 className="text-base font-semibold text-[#eef2f6]">
              {activeTab === 'saved' && favoriteIds.length === 0
                ? 'Hozircha saqlangan kodlar yo‘q'
                : 'Hech qanday kod topilmadi'}
            </h3>
            <p className="mt-1.5 text-sm text-[#8f9cb0] max-w-md mx-auto">
              {activeTab === 'saved' && favoriteIds.length === 0
                ? 'O‘zingizga kerakli CS 1.6 yoki CS2 buyruqlaridagi xatcho‘p belgisini bosib shu yerga jamlab qo‘ying.'
                : 'Qidiruv so‘zini yoki filtrlarni o‘zgartirib ko‘ring.'}
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              {activeTab === 'saved' && favoriteIds.length === 0 ? (
                <>
                  <button
                    type="button"
                    onClick={() => handleSwitchTab('cs16')}
                    className="px-4 py-2 text-xs font-semibold text-[#0c1015] bg-[#e5a00d] hover:bg-[#f0b024] rounded-md transition-colors cursor-pointer"
                  >
                    CS 1.6 kodlarini ko‘rish
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchTab('cs2')}
                    className="px-4 py-2 text-xs font-semibold text-[#eef2f6] bg-white/[0.08] hover:bg-white/[0.14] rounded-md transition-colors cursor-pointer"
                  >
                    CS2 kodlarini ko‘rish
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('');
                    setSelectedCategory('all');
                    setAccessFilter('all');
                  }}
                  className="px-4 py-2 text-xs font-semibold text-[#eef2f6] bg-white/[0.08] hover:bg-white/[0.14] rounded-md transition-colors cursor-pointer"
                >
                  Filtrlarni tozalash
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
