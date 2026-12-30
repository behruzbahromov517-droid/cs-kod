import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { GameId } from '../types/commands';

interface GameHeroCardsProps {
  cs16Count: number;
  cs2Count: number;
  activeGame: GameId | 'saved';
  onSelectGame: (game: GameId) => void;
}

const CS16_IMAGE = '/src/assets/images/cs16_dust_banner_1798622413840.jpg';
const CS2_IMAGE = '/src/assets/images/cs2_modern_banner_1798622411574.jpg';

export function GameHeroCards({
  cs16Count,
  cs2Count,
  activeGame,
  onSelectGame,
}: GameHeroCardsProps) {
  const [cs16ImgError, setCs16ImgError] = useState(false);
  const [cs2ImgError, setCs2ImgError] = useState(false);

  const handleOpen = (game: GameId) => {
    onSelectGame(game);
    document.getElementById('kodlar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16">
      <div className="max-w-3xl">
        <p className="text-xs sm:text-sm font-medium text-[#9aa6b8] mb-3">
          Counter-Strike ma’lumotnomasi · O‘zbek tilida
        </p>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.02] tracking-tight text-[#f3f6fa] text-balance">
          CS 1.6 va CS2 konsol kodlari — alohida bo‘limlarda
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#a8b3c3]">
          Ikkala o‘yin buyruqlari bir-biriga aralashmasligi uchun bo‘laklab joylashtirilgan.
          Kerakli bo‘limni tanlang, o‘zbekcha ma’nosini o‘qing va bitta bosishda konsolga
          nusxalab oling.
        </p>
      </div>

      {/* Separated dual-game cards */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        {/* CS 1.6 Card */}
        <button
          type="button"
          onClick={() => handleOpen('cs16')}
          className={`group relative flex flex-col justify-end min-h-[250px] sm:min-h-[280px] overflow-hidden rounded-lg border text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a00d] ${
            activeGame === 'cs16'
              ? 'border-[#e5a00d]/70'
              : 'border-white/[0.1] hover:border-[#e5a00d]/50'
          }`}
        >
          {!cs16ImgError ? (
            <img
              src={CS16_IMAGE}
              alt="Counter-Strike 1.6 uslubidagi qumli ko‘cha va yog‘och qutilar"
              referrerPolicy="no-referrer"
              onError={() => setCs16ImgError(true)}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#2b2113] via-[#17130d] to-[#0c1015]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#090c10]/95 via-[#090c10]/55 to-[#090c10]/15" />

          <div className="relative z-10 p-6 sm:p-7">
            <div className="flex items-center gap-2 text-xs text-[#e3c485] mb-2 tabular-nums">
              <span>GoldSrc</span>
              <span aria-hidden="true">·</span>
              <span>{cs16Count} ta kod</span>
              <span aria-hidden="true">·</span>
              <span>userconfig.cfg</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#f5f7fa] leading-none">
              Counter-Strike 1.6
            </h2>
            <p className="mt-2.5 text-sm text-[#cbd5e1] max-w-md leading-relaxed">
              Uchish (sv_gravity 100), $16,000 pul, ZBot, FPS 101, rate sozlamalari va klassik
              nishon kodlari.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#f5b62b] whitespace-nowrap">
              CS 1.6 kodlarini ochish
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </div>
        </button>

        {/* CS2 Card */}
        <button
          type="button"
          onClick={() => handleOpen('cs2')}
          className={`group relative flex flex-col justify-end min-h-[250px] sm:min-h-[280px] overflow-hidden rounded-lg border text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f8df5] ${
            activeGame === 'cs2'
              ? 'border-[#4f8df5]/70'
              : 'border-white/[0.1] hover:border-[#4f8df5]/50'
          }`}
        >
          {!cs2ImgError ? (
            <img
              src={CS2_IMAGE}
              alt="Counter-Strike 2 uslubidagi zamonaviy beton va po‘lat maydon"
              referrerPolicy="no-referrer"
              onError={() => setCs2ImgError(true)}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#122036] via-[#0e1624] to-[#0c1015]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#090c10]/95 via-[#090c10]/55 to-[#090c10]/15" />

          <div className="relative z-10 p-6 sm:p-7">
            <div className="flex items-center gap-2 text-xs text-[#9ec0fa] mb-2 tabular-nums">
              <span>Source 2</span>
              <span aria-hidden="true">·</span>
              <span>{cs2Count} ta kod</span>
              <span aria-hidden="true">·</span>
              <span>autoexec.cfg</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#f5f7fa] leading-none">
              Counter-Strike 2
            </h2>
            <p className="mt-2.5 text-sm text-[#cbd5e1] max-w-md leading-relaxed">
              Granata tushish kamerasi, noclip, yangi FPS telemetriya, switchhands, radar va
              pichoq kodlari.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#6da2fa] whitespace-nowrap">
              CS2 kodlarini ochish
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </div>
        </button>
      </div>
    </section>
  );
}
