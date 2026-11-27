/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {ArrowDown, Play} from 'lucide-react';
import {Header} from './components/Header';
import {ColourTheoryWheelLab} from './components/ColourTheoryWheelLab';
import {ReelPlayerStudio} from './components/ReelPlayerStudio';
import {RoyalPaletteShowcase} from './components/RoyalPaletteShowcase';
import {CaptionAndSeriesSection} from './components/CaptionAndSeriesSection';
import {ROYAL_PALETTE} from './data/fashionData';

export default function App() {
  const [playTrigger, setPlayTrigger] = useState(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const handleWatchReel = () => {
    const reelEl = document.getElementById('reel-studio');
    if (reelEl) {
      reelEl.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
    setPlayTrigger((prev) => prev + 1);
  };

  return (
    <div id="top" className="min-h-screen bg-[#FBF9F5] text-[#1D1715]">
      <Header onWatchReel={handleWatchReel} />

      <main>
        {/* Hero Exhibition Section */}
        <section className="border-b border-[#E3DAC9] py-14 lg:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
              {/* Editorial Narrative */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] text-[#702333] uppercase">
                    LAKSHVIORAVASTRE · The Art of Indian Elegance
                  </p>

                  <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#1D1715] sm:text-5xl lg:text-[3.5rem]">
                    Colour Theory in Fashion Design
                  </h1>

                  <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4E433E] sm:text-lg">
                    Colour is the silent architecture of couture. It guides how designers select handloom silks, compose emotional contrast, and transform heritage weaves into living royal storytelling.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleWatchReel}
                      className="inline-flex items-center gap-2 rounded-md bg-[#702333] px-5 py-3 text-sm font-medium text-[#F1E7D5] hover:bg-[#5A1B28] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                      <span>Play 20s Heritage Reel</span>
                    </button>

                    <a
                      href="#colour-theory"
                      className="inline-flex items-center gap-2 rounded-md border border-[#D8CCB8] bg-[#F6F1E7] px-5 py-3 text-sm font-medium text-[#1D1715] hover:bg-[#EDE4D4] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Explore 6 Colour Rules</span>
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Heritage Palette Strip */}
                <div className="mt-10 border-t border-[#E3DAC9] pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-medium tracking-wider text-[#6C5F58] uppercase">
                      Royal Heritage Collection Swatches
                    </span>
                    <span className="font-mono text-xs text-[#702333] tabular-nums">
                      Episode 01 · Series Premiere
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-6 gap-2">
                    {ROYAL_PALETTE.map((swatch) => (
                      <a
                        key={swatch.id}
                        href="#royal-palette"
                        title={`${swatch.name} (${swatch.hex})`}
                        className="group block"
                      >
                        <div
                          className="h-7 w-full rounded-sm border border-black/10 transition-transform group-hover:-translate-y-0.5"
                          style={{backgroundColor: swatch.hex}}
                        />
                        <span className="mt-1 block truncate font-mono text-[10px] text-[#5A4E49] tabular-nums">
                          {swatch.hex}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Hero Focal Editorial Plate */}
              <div className="lg:col-span-5 flex flex-col">
                <figure className="flex h-full flex-col overflow-hidden rounded-xl border border-[#DFD5C3] bg-[#F6F1E7] p-3">
                  <div className="relative flex-1 min-h-[340px] lg:min-h-[440px] overflow-hidden rounded-lg bg-[#2A201D]">
                    {!heroImgFailed ? (
                      <img
                        src="/src/assets/images/reel_scene_1_silk_swatches_1795801585901.jpg"
                        alt="Indian Banarasi and Kanjeevaram silk swatches with gold zari borders arranged on warm stone"
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImgFailed(true)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#702333] via-[#4A1A25] to-[#1D1715] p-8 text-center">
                        <p className="font-serif text-2xl text-[#F1E7D5]">
                          Royal Indian Silk Swatch Archive
                        </p>
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </div>
                  <figcaption className="mt-3 px-1 font-serif text-xs italic text-[#5A4E49]">
                    Fig. 1 — Handloom silk swatch study in Royal Maroon, Emerald, Peacock Blue, Rani Pink, and Ivory zari weaves.
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* 4-Column Curriculum Summary Strip */}
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#E3DAC9] pt-8 md:grid-cols-4">
              <div>
                <div className="font-serif text-3xl font-semibold text-[#1D1715] tabular-nums">
                  06
                </div>
                <div className="mt-1 text-xs font-medium text-[#5A4E49]">
                  Essential Colour Rules
                </div>
              </div>
              <div>
                <div className="font-serif text-3xl font-semibold text-[#1D1715] tabular-nums">
                  20s
                </div>
                <div className="mt-1 text-xs font-medium text-[#5A4E49]">
                  Vertical Reel Storyboard
                </div>
              </div>
              <div>
                <div className="font-serif text-3xl font-semibold text-[#1D1715] tabular-nums">
                  06
                </div>
                <div className="mt-1 text-xs font-medium text-[#5A4E49]">
                  Royal Heritage Brand Hues
                </div>
              </div>
              <div>
                <div className="font-serif text-3xl font-semibold text-[#1D1715] tabular-nums">
                  6-Part
                </div>
                <div className="mt-1 text-xs font-medium text-[#5A4E49]">
                  Fashion Education Series
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Sections */}
        <ColourTheoryWheelLab />
        <ReelPlayerStudio externalPlayTrigger={playTrigger} />
        <RoyalPaletteShowcase />
        <CaptionAndSeriesSection />
      </main>

      <footer className="border-t border-[#E3DAC9] bg-[#F6F1E7] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-lg font-semibold tracking-[0.12em] text-[#1D1715] uppercase">
              LAKSHVIORAVASTRE
            </p>
            <p className="mt-1 text-xs text-[#5A4E49]">
              The Art of Indian Elegance · The Art of Fashion Design
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#5A4E49]">
            <a href="#colour-theory" className="hover:text-[#702333] transition-colors">
              Colour Theory
            </a>
            <span aria-hidden="true">·</span>
            <a href="#reel-studio" className="hover:text-[#702333] transition-colors">
              20s Reel
            </a>
            <span aria-hidden="true">·</span>
            <a href="#royal-palette" className="hover:text-[#702333] transition-colors">
              Royal Palette
            </a>
            <span aria-hidden="true">·</span>
            <span>itsmy.wedding</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
