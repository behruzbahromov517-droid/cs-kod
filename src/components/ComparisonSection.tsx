import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { COMPARISON_ITEMS } from '../data/presetsAndComparisons';

interface ComparisonSectionProps {
  onCopy: (text: string) => Promise<boolean>;
}

export function ComparisonSection({ onCopy }: ComparisonSectionProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (text: string, key: string) => {
    const ok = await onCopy(text);
    if (ok) {
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1500);
    }
  };

  return (
    <section
      id="taqqoslash"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 border-t border-white/[0.08]"
    >
      <div className="max-w-2xl mb-8">
        <p className="text-xs font-medium text-[#9aa6b8] mb-2">Asosiy farqlar</p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#f3f6fa] text-balance">
          CS 1.6 va CS2 kodlarini taqqoslash
        </h2>
        <p className="mt-2.5 text-sm sm:text-base text-[#9aa6b8] leading-relaxed">
          CS 1.6 dan CS2 ga o‘tgan o‘yinchilar eng ko‘p adashadigan buyruqlar yonma-yon
          ko‘rsatilgan. Istalgan kodni bosib nusxa olishingiz mumkin.
        </p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-white/[0.09] bg-[#11161e]">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="border-b border-white/[0.09] bg-[#0e131a] text-xs font-semibold text-[#9aa6b8]">
              <th className="py-3.5 px-4 sm:px-5 w-[22%]">Vazifa</th>
              <th className="py-3.5 px-4 w-[24%] text-[#e8b443]">CS 1.6 (GoldSrc)</th>
              <th className="py-3.5 px-4 w-[26%] text-[#7aabfa]">CS2 (Source 2)</th>
              <th className="py-3.5 px-4 sm:px-5 w-[28%]">O‘zbekcha izoh</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06] text-sm">
            {COMPARISON_ITEMS.map((row) => {
              const k16 = `${row.id}-16`;
              const k2 = `${row.id}-2`;
              return (
                <tr key={row.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 px-4 sm:px-5 font-medium text-[#eef2f6]">
                    {row.topicUz}
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => handleCopy(row.cs16Code, k16)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-[13px] text-[#f0b429] hover:bg-[#e5a00d]/10 px-1.5 py-1 -ml-1.5 rounded transition-colors cursor-pointer"
                    >
                      <span>{row.cs16Code}</span>
                      {copiedKey === k16 ? (
                        <Check className="h-3.5 w-3.5 text-[#7fd1a1] shrink-0" />
                      ) : (
                        <Copy className="h-3 w-3 opacity-50 shrink-0" />
                      )}
                    </button>
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => handleCopy(row.cs2Code, k2)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-[13px] text-[#6ea2fa] hover:bg-[#4f8df5]/10 px-1.5 py-1 -ml-1.5 rounded transition-colors cursor-pointer text-left"
                    >
                      <span>{row.cs2Code}</span>
                      {copiedKey === k2 ? (
                        <Check className="h-3.5 w-3.5 text-[#7fd1a1] shrink-0" />
                      ) : (
                        <Copy className="h-3 w-3 opacity-50 shrink-0" />
                      )}
                    </button>
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-xs sm:text-sm text-[#9aa6b8] leading-relaxed">
                    {row.noteUz}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
