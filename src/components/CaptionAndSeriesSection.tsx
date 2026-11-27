import React, {useState} from 'react';
import {Check, Copy} from 'lucide-react';
import {
  FASHION_SERIES_EPISODES,
  SOCIAL_CAPTION,
  SOCIAL_HASHTAGS,
} from '../data/fashionData';

export const CaptionAndSeriesSection: React.FC = () => {
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [copiedTags, setCopiedTags] = useState(false);
  const [activeEpisodeIdx, setActiveEpisodeIdx] = useState(0);

  const selectedEpisode = FASHION_SERIES_EPISODES[activeEpisodeIdx];

  const copyText = async (text: string, which: 'caption' | 'tags') => {
    try {
      await navigator.clipboard.writeText(text);
      if (which === 'caption') {
        setCopiedCaption(true);
        window.setTimeout(() => setCopiedCaption(false), 2000);
      } else {
        setCopiedTags(true);
        window.setTimeout(() => setCopiedTags(false), 2000);
      }
    } catch {
      // Ignore clipboard permission errors in restricted contexts
    }
  };

  return (
    <>
      {/* Section 4: Caption for Instagram and YouTube */}
      <section className="border-b border-[#E3DAC9] bg-[#F6F1E7] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#702333] uppercase">
                04 · Social Publishing Kit
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1D1715] sm:text-4xl">
                Caption for Instagram &amp; YouTube Shorts
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#5A4E49]">
              Ready-to-publish editorial caption and curated fashion-education hashtags for LAKSHVIORAVASTRE.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-xl border border-[#DFD5C3] bg-[#FBF9F5] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE2D3] pb-4">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#1D1715]">
                    Post Caption
                  </h3>
                  <p className="text-xs text-[#5A4E49]">
                    Instagram Reels · YouTube Shorts Description
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    copyText(`${SOCIAL_CAPTION}\n\n${SOCIAL_HASHTAGS}`, 'caption')
                  }
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#702333] px-3.5 py-2 text-xs font-medium text-[#F1E7D5] hover:bg-[#5A1B28] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedCaption ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied Full Caption</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Full Caption</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-5 whitespace-pre-line font-sans text-sm leading-relaxed text-[#2A201D]">
                {SOCIAL_CAPTION}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-[#DFD5C3] bg-[#FBF9F5] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-[#EAE2D3] pb-4">
                  <h3 className="font-serif text-2xl font-semibold text-[#1D1715]">
                    Discoverability Tags
                  </h3>
                  <button
                    type="button"
                    onClick={() => copyText(SOCIAL_HASHTAGS, 'tags')}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#D8CCB8] bg-[#F6F1E7] px-3 py-1.5 text-xs font-medium text-[#1D1715] hover:bg-[#EDE4D4] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedTags ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#176B50]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Tags</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-5 font-mono text-xs leading-loose text-[#702333]">
                  {SOCIAL_HASHTAGS}
                </p>
              </div>

              <div className="mt-6 border-t border-[#EAE2D3] pt-4 text-xs text-[#5A4E49]">
                <span className="font-medium text-[#1D1715]">Creator handle:</span>{' '}
                itsmy.wedding · Brand: LAKSHVIORAVASTRE
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: The Art of Fashion Design Series */}
      <section id="series" className="py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#702333] uppercase">
                05 · Recurring Education Series
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1D1715] sm:text-4xl">
                The Art of Fashion Design
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#5A4E49]">
              A six-part educational curriculum establishing LAKSHVIORAVASTRE as both a luxury couture house and an authority in Indian textile education.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            {/* Episode Index */}
            <div className="lg:col-span-6 divide-y divide-[#E3DAC9] rounded-xl border border-[#DFD5C3] bg-[#FBF9F5]">
              {FASHION_SERIES_EPISODES.map((ep, idx) => {
                const isSelected = idx === activeEpisodeIdx;
                return (
                  <button
                    key={ep.number}
                    type="button"
                    onClick={() => setActiveEpisodeIdx(idx)}
                    className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors cursor-pointer ${
                      isSelected ? 'bg-[#F3ECE0]' : 'hover:bg-[#F7F3EA]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="font-mono text-xs font-medium text-[#702333] tabular-nums shrink-0">
                        {ep.number}
                      </span>
                      <div className="min-w-0">
                        <div className="font-serif text-xl font-semibold text-[#1D1715] truncate">
                          {ep.title}
                        </div>
                        <div className="text-xs text-[#6C5F58]">
                          {ep.statusLabel}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                        isSelected ? 'text-[#702333]' : 'text-[#8C7F78]'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'View'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Episode Brief Detail */}
            <div className="lg:col-span-6 rounded-xl border border-[#DFD5C3] bg-[#F6F1E7] p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-medium text-[#702333]">
                <span className="font-mono tabular-nums">
                  Episode {selectedEpisode.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedEpisode.statusLabel}</span>
              </div>

              <h3 className="mt-2 font-serif text-3xl font-semibold text-[#1D1715]">
                {selectedEpisode.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#3A302C]">
                {selectedEpisode.summary}
              </p>

              <div className="mt-6 border-t border-[#DFD5C3] pt-5">
                <p className="text-xs font-medium tracking-wider text-[#6C5F58] uppercase">
                  Opening Reel Voiceover Hook
                </p>
                <p className="mt-1.5 font-serif text-xl italic text-[#1D1715]">
                  &ldquo;{selectedEpisode.reelHook}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-[#DFD5C3] pt-5">
                <p className="text-xs font-medium tracking-wider text-[#6C5F58] uppercase">
                  Curriculum Pillars
                </p>
                <ul className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-[#1D1715]">
                  {selectedEpisode.keyTopics.map((topic, index) => (
                    <li key={topic} className="flex items-center gap-2">
                      {index > 0 && (
                        <span className="text-[#C5A15B]" aria-hidden="true">
                          ·
                        </span>
                      )}
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
