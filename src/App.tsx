/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { CfgDrawer } from './components/CfgDrawer';
import { CommandDirectory } from './components/CommandDirectory';
import { ComparisonSection } from './components/ComparisonSection';
import { GameHeroCards } from './components/GameHeroCards';
import { GuideAndBindSection } from './components/GuideAndBindSection';
import { Header } from './components/Header';
import { CS16_COMMANDS } from './data/cs16Commands';
import { CS2_COMMANDS } from './data/cs2Commands';
import { CommandPreset, CsCommand, GameId } from './types/commands';

const FAVORITES_KEY = 'cs-kodlar-favorites-v1';
const CFG_KEY = 'cs-kodlar-cfg-v1';

interface CfgState {
  cs16: string[];
  cs2: string[];
}

function readFavorites(): string[] {
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function readCfg(): CfgState {
  try {
    const raw = window.localStorage.getItem(CFG_KEY);
    if (!raw) return { cs16: [], cs2: [] };
    const parsed = JSON.parse(raw);
    return {
      cs16: Array.isArray(parsed?.cs16)
        ? parsed.cs16.filter((x: unknown) => typeof x === 'string')
        : [],
      cs2: Array.isArray(parsed?.cs2)
        ? parsed.cs2.filter((x: unknown) => typeof x === 'string')
        : [],
    };
  } catch {
    return { cs16: [], cs2: [] };
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<GameId | 'saved'>('cs16');
  const [searchQuery, setSearchQuery] = useState('');
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => readFavorites());
  const [cfgCommands, setCfgCommands] = useState<CfgState>(() => readCfg());
  const [cfgOpen, setCfgOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CFG_KEY, JSON.stringify(cfgCommands));
    } catch {
      // Ignore storage quota errors
    }
  }, [cfgCommands]);

  const handleCopy = useCallback(async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      textarea.remove();
      return copied;
    } catch {
      return false;
    }
  }, []);

  const handleToggleFavorite = useCallback((id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const handleToggleCfgCommand = useCallback((item: CsCommand) => {
    setCfgCommands((prev) => {
      const current = prev[item.game];
      const next = current.includes(item.command)
        ? current.filter((c) => c !== item.command)
        : [...current, item.command];
      return { ...prev, [item.game]: next };
    });
  }, []);

  const handleAddPresetToCfg = useCallback((preset: CommandPreset) => {
    setCfgCommands((prev) => {
      const merged = Array.from(new Set([...prev[preset.game], ...preset.commands]));
      return { ...prev, [preset.game]: merged };
    });
  }, []);

  const handleRemoveCfgCommand = useCallback((game: GameId, command: string) => {
    setCfgCommands((prev) => ({
      ...prev,
      [game]: prev[game].filter((c) => c !== command),
    }));
  }, []);

  const handleClearCfgGame = useCallback((game: GameId) => {
    setCfgCommands((prev) => ({ ...prev, [game]: [] }));
  }, []);

  const handleSelectGame = useCallback((game: GameId) => {
    setActiveTab(game);
  }, []);

  const handleJumpCounterpart = useCallback((game: GameId, query: string) => {
    setActiveTab(game);
    const token = query.split(' ')[0].replace(';', '');
    setSearchQuery(token);
    document.getElementById('kodlar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const totalCfgCount = cfgCommands.cs16.length + cfgCommands.cs2.length;

  return (
    <div className="min-h-screen bg-[#0c1015] text-[#eef2f6] flex flex-col">
      <Header
        cfgCount={totalCfgCount}
        onSelectGame={handleSelectGame}
        onOpenCfg={() => setCfgOpen(true)}
      />

      <main className="flex-1">
        <GameHeroCards
          cs16Count={CS16_COMMANDS.length}
          cs2Count={CS2_COMMANDS.length}
          activeGame={activeTab}
          onSelectGame={handleSelectGame}
        />

        <CommandDirectory
          activeTab={activeTab}
          searchQuery={searchQuery}
          favoriteIds={favoriteIds}
          cfgCommands={cfgCommands}
          onTabChange={setActiveTab}
          onSearchChange={setSearchQuery}
          onToggleFavorite={handleToggleFavorite}
          onToggleCfgCommand={handleToggleCfgCommand}
          onAddPresetToCfg={handleAddPresetToCfg}
          onCopy={handleCopy}
          onJumpCounterpart={handleJumpCounterpart}
        />

        <ComparisonSection onCopy={handleCopy} />

        <GuideAndBindSection onCopy={handleCopy} />
      </main>

      <footer className="border-t border-white/[0.08] py-8">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-4 sm:px-6 text-xs text-[#8492a6]">
          <p>CS Kodlar — Counter-Strike 1.6 va CS2 konsol buyruqlari o‘zbekcha ma’lumotnomasi</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => {
                setActiveTab('cs16');
                document.getElementById('kodlar')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-[#eef2f6] transition-colors cursor-pointer"
            >
              CS 1.6
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('cs2');
                document.getElementById('kodlar')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-[#eef2f6] transition-colors cursor-pointer"
            >
              CS2
            </button>
            <a href="#taqqoslash" className="hover:text-[#eef2f6] transition-colors">
              Taqqoslash
            </a>
            <button
              type="button"
              onClick={() => setCfgOpen(true)}
              className="hover:text-[#eef2f6] transition-colors cursor-pointer"
            >
              CFG ro‘yxat
            </button>
          </div>
        </div>
      </footer>

      <CfgDrawer
        open={cfgOpen}
        cfgCommands={cfgCommands}
        onClose={() => setCfgOpen(false)}
        onRemoveCommand={handleRemoveCfgCommand}
        onClearGame={handleClearCfgGame}
        onCopy={handleCopy}
      />
    </div>
  );
}
