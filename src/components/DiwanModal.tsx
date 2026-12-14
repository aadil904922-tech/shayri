import { useState } from 'react';
import { ghazalAudio } from '../audio/ghazalAudio';
import { ALL_SHER_IDS, POETS, SHAYARI_ANTHOLOGY } from '../game/poetryData';
import type { PoetId } from '../game/types';

interface DiwanModalProps {
  collectedSherIds: string[];
  onClose: () => void;
}

const FILTER_TABS: Array<{ id: 'all' | PoetId; label: string }> = [
  { id: 'all', label: 'All Poets' },
  { id: 'ghalib', label: 'Mirza Ghalib' },
  { id: 'faraz', label: 'Ahmad Faraz' },
  { id: 'parveen', label: 'Parveen Shakir' },
  { id: 'jaun', label: 'Jaun Elia' },
];

export function DiwanModal({ collectedSherIds, onClose }: DiwanModalProps) {
  const [filter, setFilter] = useState<'all' | PoetId>('all');

  const filteredIds = ALL_SHER_IDS.filter((id) => {
    const sher = SHAYARI_ANTHOLOGY[id];
    return filter === 'all' || sher.poet === filter;
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="diwan-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#07080d]/85 p-4"
    >
      <div className="flex max-h-[86vh] w-full max-w-3xl flex-col rounded-lg border border-[#d8a657]/35 bg-[#121521] shadow-[0_24px_64px_rgba(0,0,0,0.85)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#f4ead5]/12 px-6 py-4">
          <div>
            <p dir="rtl" lang="ur" className="font-urdu text-lg text-[#e7bf78]">
              دیوانِ عشق
            </p>
            <h2 id="diwan-modal-title" className="font-display text-2xl font-semibold text-[#faf1de]">
              Diwan-e-Ishq · Collected Shayari
            </h2>
            <p className="text-xs text-[#cfc2a5] tabular-nums">
              {collectedSherIds.length} of {ALL_SHER_IDS.length} couplets inscribed in your diary
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Diwan"
            className="min-h-[40px] cursor-pointer rounded-md border border-[#f4ead5]/20 bg-[#1a1f30] px-4 py-2 text-xs font-medium text-[#f4ead5] transition-colors hover:border-[#d8a657] hover:bg-[#242a40] whitespace-nowrap shrink-0"
          >
            Close
          </button>
        </div>

        {/* Interactive Poet Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-[#f4ead5]/10 px-6 py-3">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`min-h-[36px] cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                filter === tab.id
                  ? 'bg-[#d8a657] text-[#111218]'
                  : 'bg-[#1a1e2e] text-[#d9ccb0] hover:bg-[#252b40] hover:text-[#faf1de]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Scrollable Shayari Pages */}
        <div className="flex-1 space-y-3 overflow-y-auto px-6 py-4">
          {filteredIds.map((id) => {
            const sher = SHAYARI_ANTHOLOGY[id];
            const poet = POETS[sher.poet];
            const unlocked = collectedSherIds.includes(id);

            return (
              <article
                key={id}
                className={`rounded-md border px-5 py-4 ${
                  unlocked
                    ? 'border-[#d8a657]/25 bg-[#171b2a]'
                    : 'border-[#f4ead5]/8 bg-[#121520] opacity-70'
                }`}
              >
                <div className="flex items-center justify-between gap-3 text-xs text-[#cfc0a2]">
                  <span>
                    {poet.name} · {poet.motif}
                  </span>
                  {unlocked ? (
                    <button
                      type="button"
                      onClick={() => ghazalAudio.playRecitePhrase(sher.mood)}
                      className="cursor-pointer text-xs font-medium text-[#e7bf78] underline-offset-4 hover:underline"
                    >
                      Play Raag Chime
                    </button>
                  ) : (
                    <span className="text-[#968c78]">Unheard Verse</span>
                  )}
                </div>

                {unlocked ? (
                  <div className="mt-2">
                    <p dir="rtl" lang="ur" className="font-urdu text-right text-lg text-[#f5d58e]">
                      {sher.urduLine1}
                      <br />
                      {sher.urduLine2}
                    </p>
                    <p className="font-display mt-2 text-base italic text-[#faf1de]">
                      “{sher.hinglishLine1}
                      <br />
                      {sher.hinglishLine2}”
                    </p>
                    <p className="mt-1.5 text-xs text-[#cfc2a7]">{sher.translation}</p>
                  </div>
                ) : (
                  <p className="font-display mt-2 text-sm italic text-[#968c78]">
                    Explore deeper choices and catch poetic whispers across the chapters to unlock this couplet.
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
