import React, {useState} from 'react';
import {Check, Copy} from 'lucide-react';
import {ROYAL_PALETTE, RoyalPaletteSwatch} from '../data/fashionData';

export const RoyalPaletteShowcase: React.FC = () => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [bodySwatch, setBodySwatch] = useState<RoyalPaletteSwatch>(ROYAL_PALETTE[0]);
  const [borderSwatch, setBorderSwatch] = useState<RoyalPaletteSwatch>(ROYAL_PALETTE[1]);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1800);
    } catch {
      setCopiedHex(null);
    }
  };

  return (
    <section id="royal-palette" className="border-b border-[#E3DAC9] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#702333] uppercase">
              03 · Brand Colour System
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1D1715] sm:text-4xl">
              The Royal Heritage Collection
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#5A4E49]">
            Inspired by Indian silk, royal textiles, traditional embroidery, and heritage craftsmanship. Click any swatch to copy its hex value.
          </p>
        </div>

        {/* 6 Heritage Brand Swatches */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ROYAL_PALETTE.map((swatch) => {
            const isCopied = copiedHex === swatch.hex;
            return (
              <button
                key={swatch.id}
                type="button"
                onClick={() => handleCopyHex(swatch.hex)}
                className="group overflow-hidden rounded-xl border border-[#DFD5C3] bg-[#FBF9F5] text-left transition-colors hover:border-[#C5A15B] cursor-pointer"
              >
                <div
                  className="flex h-32 w-full items-end justify-between p-4"
                  style={{backgroundColor: swatch.hex}}
                >
                  <span
                    className={`font-mono text-xs font-medium tabular-nums ${
                      swatch.lightText ? 'text-[#F1E7D5]' : 'text-[#1D1715]'
                    }`}
                  >
                    {swatch.hex}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium ${
                      swatch.lightText
                        ? 'bg-black/25 text-[#F1E7D5]'
                        : 'bg-black/10 text-[#1D1715]'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3 w-3" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy Hex</span>
                      </>
                    )}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl font-semibold text-[#1D1715]">
                      {swatch.name}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#702333]">
                    {swatch.textileOrigin}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4E433E]">
                    {swatch.emotion}. {swatch.pairingSuggestion}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Drape & Zari Pairing Studio */}
        <div className="mt-10 rounded-xl border border-[#DFD5C3] bg-[#F6F1E7] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.14em] text-[#702333] uppercase">
                Silk &amp; Zari Pairing Studio
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1D1715]">
                Test Heritage Textile Combinations
              </h3>
              <p className="mt-2 text-sm text-[#5A4E49]">
                Pair a primary saree or lehenga silk with a contrasting pallu or border hue to preview the royal visual balance.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#5A4E49] mb-1.5">
                    Primary Drape Silk: <strong className="text-[#1D1715]">{bodySwatch.name}</strong>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {ROYAL_PALETTE.map((item) => (
                      <button
                        key={`body-${item.id}`}
                        type="button"
                        onClick={() => setBodySwatch(item)}
                        aria-label={`Select ${item.name} as primary silk`}
                        className={`h-9 w-9 rounded-md border transition-transform cursor-pointer ${
                          bodySwatch.id === item.id
                            ? 'border-[#1D1715] scale-105 ring-2 ring-[#702333]'
                            : 'border-black/15 hover:scale-105'
                        }`}
                        style={{backgroundColor: item.hex}}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#5A4E49] mb-1.5">
                    Border &amp; Contrast Silk: <strong className="text-[#1D1715]">{borderSwatch.name}</strong>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {ROYAL_PALETTE.map((item) => (
                      <button
                        key={`border-${item.id}`}
                        type="button"
                        onClick={() => setBorderSwatch(item)}
                        aria-label={`Select ${item.name} as border silk`}
                        className={`h-9 w-9 rounded-md border transition-transform cursor-pointer ${
                          borderSwatch.id === item.id
                            ? 'border-[#1D1715] scale-105 ring-2 ring-[#702333]'
                            : 'border-black/15 hover:scale-105'
                        }`}
                        style={{backgroundColor: item.hex}}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-[#DFD5C3] bg-[#FBF9F5]">
                <div className="flex h-44 w-full">
                  <div
                    className="flex flex-[3] flex-col justify-between p-5 transition-colors duration-300"
                    style={{backgroundColor: bodySwatch.hex}}
                  >
                    <span
                      className={`text-xs font-medium uppercase tracking-wider ${
                        bodySwatch.lightText ? 'text-[#F1E7D5]/80' : 'text-[#1D1715]/80'
                      }`}
                    >
                      Body Weave (70%)
                    </span>
                    <div>
                      <p
                        className={`font-serif text-2xl font-semibold ${
                          bodySwatch.lightText ? 'text-[#F1E7D5]' : 'text-[#1D1715]'
                        }`}
                      >
                        {bodySwatch.name}
                      </p>
                      <p
                        className={`font-mono text-xs tabular-nums ${
                          bodySwatch.lightText ? 'text-[#F1E7D5]/85' : 'text-[#1D1715]/85'
                        }`}
                      >
                        {bodySwatch.hex} · {bodySwatch.textileOrigin}
                      </p>
                    </div>
                  </div>
                  <div
                    className="w-2.5 bg-[#C5A15B] border-x border-black/10"
                    title="Antique Gold Zari Piping"
                  />
                  <div
                    className="flex flex-[1.4] flex-col justify-between p-5 transition-colors duration-300"
                    style={{backgroundColor: borderSwatch.hex}}
                  >
                    <span
                      className={`text-xs font-medium uppercase tracking-wider ${
                        borderSwatch.lightText ? 'text-[#F1E7D5]/80' : 'text-[#1D1715]/80'
                      }`}
                    >
                      Pallu / Border
                    </span>
                    <div>
                      <p
                        className={`font-serif text-xl font-semibold ${
                          borderSwatch.lightText ? 'text-[#F1E7D5]' : 'text-[#1D1715]'
                        }`}
                      >
                        {borderSwatch.name}
                      </p>
                      <p
                        className={`font-mono text-xs tabular-nums ${
                          borderSwatch.lightText ? 'text-[#F1E7D5]/85' : 'text-[#1D1715]/85'
                        }`}
                      >
                        {borderSwatch.hex}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EAE2D3] px-5 py-3.5 text-xs text-[#4E433E]">
                  <span>
                    {bodySwatch.id === borderSwatch.id
                      ? 'Monochromatic luxury pairing — relies on weave texture and gold zari relief.'
                      : `${bodySwatch.name} body with ${borderSwatch.name} border anchored by Antique Gold zari piping.`}
                  </span>
                  <span className="font-mono text-[#702333] tabular-nums">
                    {bodySwatch.hex} + {borderSwatch.hex}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
