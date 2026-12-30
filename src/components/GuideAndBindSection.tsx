import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { GameId } from '../types/commands';

interface GuideAndBindSectionProps {
  onCopy: (text: string) => Promise<boolean>;
}

const KEY_OPTIONS = ['mwheeldown', 'mwheelup', 'v', 'n', 'f', 'h', 'p', 'c', 'x', 'z', 'alt'];

const BIND_ACTIONS: Record<GameId, { label: string; command: string }[]> = {
  cs16: [
    { label: 'Sakrash (Bhop)', command: '+jump' },
    { label: 'Uchish (sv_gravity 100)', command: 'sv_gravity 100' },
    { label: 'Oddiy gravitatsiya (800)', command: 'sv_gravity 800' },
    { label: 'Devor ichidan uchish (noclip)', command: 'noclip' },
    { label: '$16,000 pul (impulse 101)', command: 'impulse 101' },
    { label: 'O‘ng / chap qo‘l (chap)', command: 'cl_righthand 0' },
    { label: 'Raundni restart qilish', command: 'sv_restart 1' },
    { label: 'Chatga salom yozish', command: 'say Salom!' },
  ],
  cs2: [
    { label: 'Devor ichidan uchish (noclip)', command: 'noclip' },
    { label: 'Sakrash (Bhop)', command: '+jump' },
    { label: 'Oxirgi granatani qayta otish', command: 'sv_rethrow_last_grenade' },
    { label: 'Chap/O‘ng qo‘lni almashtirish', command: 'switchhands' },
    { label: 'Ovozni o‘chirish / yoqish', command: 'voice_modenable_toggle' },
    { label: 'Botni shu yerga qo‘yish', command: 'bot_place' },
    { label: 'Uchish (sv_gravity 100)', command: 'sv_gravity 100' },
    { label: 'O‘yinni restart qilish', command: 'mp_restartgame 1' },
  ],
};

export function GuideAndBindSection({ onCopy }: GuideAndBindSectionProps) {
  const [bindGame, setBindGame] = useState<GameId>('cs16');
  const [bindKey, setBindKey] = useState<string>('n');
  const [actionIdx, setActionIdx] = useState<number>(1);
  const [copiedBind, setCopiedBind] = useState(false);

  const actions = BIND_ACTIONS[bindGame];
  const safeIdx = actionIdx < actions.length ? actionIdx : 0;
  const generatedBind = `bind "${bindKey}" "${actions[safeIdx].command}"`;

  const handleCopyBind = async () => {
    const ok = await onCopy(generatedBind);
    if (ok) {
      setCopiedBind(true);
      window.setTimeout(() => setCopiedBind(false), 1600);
    }
  };

  return (
    <section
      id="qollanma"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 border-t border-white/[0.08]"
    >
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-medium text-[#9aa6b8] mb-2">Boshlang‘ich qo‘llanma</p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#f3f6fa] text-balance">
          Konsolni qanday ochish va tugmaga kod bog‘lash
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-12 border-b border-white/[0.08]">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#f0b429] mb-3">
            01. CS 1.6 da konsol va CFG
          </h3>
          <ol className="space-y-2.5 text-sm leading-relaxed text-[#b6c1d1] list-decimal list-inside">
            <li>
              O‘yin ichida <span className="font-mono text-[#eef2f6]">~</span> (Esc ostidagi{' '}
              <span className="font-mono text-[#eef2f6]">ё</span>) tugmasini bosing.
            </li>
            <li>
              Kod ishlamasa, <span className="font-mono text-[#eef2f6]">sv_gravity 100</span> kabi
              server buyruqlarini o‘zingiz yaratgan xaritada (New Game) yoki admin huquqli serverda
              kiriting.
            </li>
            <li>
              Kodlar har safar yo‘qolib ketmasligi uchun yuklab olingan{' '}
              <span className="font-mono text-[#eef2f6]">userconfig.cfg</span> faylini{' '}
              <span className="font-mono text-[#dbe3ee]">cstrike/</span> papkasiga tashlang.
            </li>
          </ol>
        </div>

        <div>
          <h3 className="font-display text-2xl font-bold text-[#6ea2fa] mb-3">
            02. CS2 da konsol va autoexec
          </h3>
          <ol className="space-y-2.5 text-sm leading-relaxed text-[#b6c1d1] list-decimal list-inside">
            <li>
              Sozlamalarga kiring: <span className="text-[#eef2f6]">Settings → Game → Enable Developer Console (~) → Yes</span>.
            </li>
            <li>
              Mashq kodlari (masalan, <span className="font-mono text-[#eef2f6]">noclip</span> yoki{' '}
              <span className="font-mono text-[#eef2f6]">sv_infinite_ammo 1</span>) uchun avval{' '}
              <span className="font-mono text-[#eef2f6]">sv_cheats 1</span> yozing.
            </li>
            <li>
              <span className="font-mono text-[#eef2f6]">autoexec.cfg</span> faylini{' '}
              <span className="font-mono text-[#dbe3ee]">game/csgo/cfg/</span> papkasiga saqlab,
              konsolda <span className="font-mono text-[#eef2f6]">exec autoexec</span> yozing.
            </li>
          </ol>
        </div>
      </div>

      {/* Interactive Bind Builder */}
      <div className="pt-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#f3f6fa]">
              Tezkor tugma bog‘lash (Bind) yaratuvchi
            </h3>
            <p className="mt-1 text-sm text-[#94a3b8]">
              O‘yin, tugma va kodni tanlang — konsolga tayyor buyruq hosil bo‘ladi.
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-white/[0.09] bg-[#11161e] p-5 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="block">
              <span className="block text-xs font-medium text-[#9aa6b8] mb-1.5">O‘yin</span>
              <select
                value={bindGame}
                onChange={(e) => {
                  setBindGame(e.target.value as GameId);
                  setActionIdx(0);
                }}
                className="w-full rounded-md border border-white/[0.12] bg-[#0c1015] px-3 py-2.5 text-sm text-[#eef2f6] focus:outline-none focus:ring-2 focus:ring-[#e5a00d]/60"
              >
                <option value="cs16">CS 1.6</option>
                <option value="cs2">CS2</option>
              </select>
            </label>

            <label className="block">
              <span className="block text-xs font-medium text-[#9aa6b8] mb-1.5">Tugma</span>
              <select
                value={bindKey}
                onChange={(e) => setBindKey(e.target.value)}
                className="w-full rounded-md border border-white/[0.12] bg-[#0c1015] px-3 py-2.5 font-mono text-sm text-[#eef2f6] focus:outline-none focus:ring-2 focus:ring-[#e5a00d]/60"
              >
                {KEY_OPTIONS.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="block text-xs font-medium text-[#9aa6b8] mb-1.5">Buyruq</span>
              <select
                value={safeIdx}
                onChange={(e) => setActionIdx(Number(e.target.value))}
                className="w-full rounded-md border border-white/[0.12] bg-[#0c1015] px-3 py-2.5 text-sm text-[#eef2f6] focus:outline-none focus:ring-2 focus:ring-[#e5a00d]/60"
              >
                {actions.map((act, i) => (
                  <option key={act.command} value={i}>
                    {act.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border border-white/[0.08] bg-[#0c1015] px-4 py-3">
            <code
              className={`font-mono text-sm break-all ${
                bindGame === 'cs16' ? 'text-[#f0b429]' : 'text-[#6ea2fa]'
              }`}
            >
              {generatedBind}
            </code>
            <button
              type="button"
              onClick={handleCopyBind}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0c1015] bg-[#e5a00d] hover:bg-[#f0b024] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedBind ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Nusxalandi
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Binddan nusxa olish
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
