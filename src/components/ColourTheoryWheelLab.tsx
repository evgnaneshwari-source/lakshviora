import React, {useMemo, useState} from 'react';
import {
  COLOUR_COMBINATIONS,
  CombinationId,
  WHEEL_HUES,
  ColourWheelHue,
} from '../data/fashionData';

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function createWedgePath(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  startDeg: number,
  endDeg: number,
) {
  const p1 = polarToCartesian(cx, cy, rOuter, startDeg);
  const p2 = polarToCartesian(cx, cy, rOuter, endDeg);
  const p3 = polarToCartesian(cx, cy, rInner, endDeg);
  const p4 = polarToCartesian(cx, cy, rInner, startDeg);

  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 0 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 0 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

function shadeHex(hex: string, factor: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);

  const adjust = (c: number) => {
    if (factor >= 0) {
      return Math.min(255, Math.round(c + (255 - c) * factor));
    }
    return Math.max(0, Math.round(c * (1 + factor)));
  };

  const toHex = (n: number) => n.toString(16).padStart(2, '0');
  return `#${toHex(adjust(r))}${toHex(adjust(g))}${toHex(adjust(b))}`.toUpperCase();
}

export const ColourTheoryWheelLab: React.FC = () => {
  const [selectedRuleId, setSelectedRuleId] =
    useState<CombinationId>('complementary');
  const [baseHueIndex, setBaseHueIndex] = useState<number>(0);

  const activeRule =
    COLOUR_COMBINATIONS.find((r) => r.id === selectedRuleId) ??
    COLOUR_COMBINATIONS[0];

  const relatedIndices = useMemo(() => {
    const mod = (n: number) => ((n % 12) + 12) % 12;
    switch (selectedRuleId) {
      case 'complementary':
        return [baseHueIndex, mod(baseHueIndex + 6)];
      case 'analogous':
        return [mod(baseHueIndex - 1), baseHueIndex, mod(baseHueIndex + 1)];
      case 'triadic':
        return [baseHueIndex, mod(baseHueIndex + 4), mod(baseHueIndex + 8)];
      case 'monochromatic':
        return [baseHueIndex];
      case 'split-complementary':
        return [baseHueIndex, mod(baseHueIndex + 5), mod(baseHueIndex + 7)];
      case 'warm-cool': {
        const baseTemp = WHEEL_HUES[baseHueIndex].temperature;
        return WHEEL_HUES.filter((h) => h.temperature === baseTemp).map(
          (h) => h.index,
        );
      }
      default:
        return [baseHueIndex];
    }
  }, [selectedRuleId, baseHueIndex]);

  const activeSwatches = useMemo(() => {
    if (selectedRuleId === 'monochromatic') {
      const base = WHEEL_HUES[baseHueIndex];
      return [
        {
          label: `${base.name} Tint (Ivory Silk)`,
          sublabel: 'Soft Light Tone',
          hex: shadeHex(base.hex, 0.72),
        },
        {
          label: `${base.textileName} (Base)`,
          sublabel: 'Mid Silk Value',
          hex: base.hex,
        },
        {
          label: `${base.name} Shade (Velvet)`,
          sublabel: 'Deep Evening Tone',
          hex: shadeHex(base.hex, -0.38),
        },
      ];
    }

    return relatedIndices.map((idx) => {
      const hue: ColourWheelHue = WHEEL_HUES[idx];
      return {
        label: hue.textileName,
        sublabel: `${hue.name} · ${hue.temperature === 'warm' ? 'Warm' : 'Cool'}`,
        hex: hue.hex,
      };
    });
  }, [selectedRuleId, baseHueIndex, relatedIndices]);

  const cx = 180;
  const cy = 180;

  return (
    <section id="colour-theory" className="border-b border-[#E3DAC9] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#702333] uppercase">
              01 · Six Colour Combinations
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1D1715] sm:text-4xl">
              Interactive Fashion Colour Wheel &amp; Textile Lab
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#5A4E49]">
            Select any of the six foundational colour combinations and click a hue on the wheel to explore how designers balance contrast, harmony, and emotion.
          </p>
        </div>

        {/* 6 Combination Tabs */}
        <div
          role="tablist"
          aria-label="Colour combination rules"
          className="mb-10 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
        >
          {COLOUR_COMBINATIONS.map((rule) => {
            const isSelected = rule.id === selectedRuleId;
            return (
              <button
                key={rule.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedRuleId(rule.id)}
                className={`rounded-lg border px-3.5 py-3 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#702333] bg-[#702333] text-[#FBF9F5]'
                    : 'border-[#DFD5C3] bg-[#F6F1E7] text-[#1D1715] hover:border-[#C5A15B]'
                }`}
              >
                <div
                  className={`font-mono text-[11px] tabular-nums ${
                    isSelected ? 'text-[#C5A15B]' : 'text-[#702333]'
                  }`}
                >
                  {rule.number}
                </div>
                <div className="mt-0.5 text-xs font-semibold leading-snug">
                  {rule.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Split Stage: Wheel Left + Concept Deck Right */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center rounded-xl border border-[#DFD5C3] bg-[#F6F1E7] p-6 sm:p-8">
          {/* SVG 12-Segment Colour Wheel */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <svg
              viewBox="0 0 360 360"
              className="w-full max-w-[330px]"
              role="img"
              aria-label="Interactive 12-hue fashion colour wheel"
            >
              {WHEEL_HUES.map((hue, idx) => {
                const startDeg = idx * 30 - 15;
                const endDeg = idx * 30 + 15;
                const isSelected = relatedIndices.includes(idx);
                const isBase = idx === baseHueIndex;
                const pathData = createWedgePath(
                  cx,
                  cy,
                  isSelected ? 64 : 70,
                  isSelected ? 158 : 148,
                  startDeg,
                  endDeg,
                );

                return (
                  <g
                    key={hue.name}
                    onClick={() => setBaseHueIndex(idx)}
                    className="cursor-pointer"
                  >
                    <path
                      d={pathData}
                      fill={hue.hex}
                      stroke={isBase ? '#1D1715' : '#FBF9F5'}
                      strokeWidth={isBase ? 3 : 1.5}
                      opacity={isSelected ? 1 : 0.42}
                    />
                  </g>
                );
              })}

              {/* Harmony Geometry Chord Lines */}
              {selectedRuleId !== 'warm-cool' && relatedIndices.length > 1 && (
                <polygon
                  points={relatedIndices
                    .map((idx) => {
                      const pt = polarToCartesian(cx, cy, 108, idx * 30);
                      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
                    })
                    .join(' ')}
                  fill="rgba(251, 249, 245, 0.16)"
                  stroke="#FBF9F5"
                  strokeWidth={2}
                  strokeLinejoin="round"
                  pointerEvents="none"
                />
              )}

              {relatedIndices.map((idx) => {
                const pt = polarToCartesian(cx, cy, 108, idx * 30);
                const isBase = idx === baseHueIndex;
                return (
                  <circle
                    key={`node-${idx}`}
                    cx={pt.x}
                    cy={pt.y}
                    r={isBase ? 7 : 5}
                    fill={isBase ? '#C5A15B' : '#FBF9F5'}
                    stroke="#1D1715"
                    strokeWidth={1.5}
                    pointerEvents="none"
                  />
                );
              })}

              {/* Center Hub */}
              <circle
                cx={cx}
                cy={cy}
                r={54}
                fill="#FBF9F5"
                stroke="#DFD5C3"
                strokeWidth={1.5}
              />
              <text
                x={cx}
                y={cy - 6}
                textAnchor="middle"
                className="fill-[#702333] font-mono text-[10px] uppercase tracking-widest"
              >
                Base Hue
              </text>
              <text
                x={cx}
                y={cy + 12}
                textAnchor="middle"
                className="fill-[#1D1715] font-serif text-base font-semibold"
              >
                {WHEEL_HUES[baseHueIndex].name}
              </text>
            </svg>

            <p className="mt-3 text-center text-xs text-[#5A4E49]">
              Click any segment on the wheel to rotate the base hue ({WHEEL_HUES[baseHueIndex].textileName}).
            </p>
          </div>

          {/* Concept & Swatch Breakdown */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#702333]">
                <span className="font-mono tabular-nums">Rule {activeRule.number}</span>
                <span aria-hidden="true">·</span>
                <span>{WHEEL_HUES[baseHueIndex].temperature === 'warm' ? 'Warm Base Selection' : 'Cool Base Selection'}</span>
              </div>
              <h3 className="mt-1 font-serif text-3xl font-semibold text-[#1D1715]">
                {activeRule.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#3A302C]">
                {activeRule.definition} <strong className="font-semibold text-[#1D1715]">{activeRule.fashionEffect}</strong>
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 border-y border-[#DFD5C3] py-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium tracking-wider text-[#6C5F58] uppercase">
                  Classic Example
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1D1715]">
                  {activeRule.promptExample}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium tracking-wider text-[#6C5F58] uppercase">
                  Indian Couture Application
                </p>
                <p className="mt-1 text-sm text-[#3A302C]">
                  {activeRule.indianCoutureNote}
                </p>
              </div>
            </div>

            {/* Live Computed Textile Swatches */}
            <div>
              <p className="mb-3 text-xs font-medium tracking-wider text-[#6C5F58] uppercase">
                Live Computed Textile Swatches
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {activeSwatches.slice(0, 6).map((swatch) => (
                  <div
                    key={`${swatch.label}-${swatch.hex}`}
                    className="overflow-hidden rounded-lg border border-[#DFD5C3] bg-[#FBF9F5]"
                  >
                    <div
                      className="h-14 w-full border-b border-[#EAE2D3]"
                      style={{backgroundColor: swatch.hex}}
                    />
                    <div className="p-2.5">
                      <p className="truncate text-xs font-semibold text-[#1D1715]">
                        {swatch.label}
                      </p>
                      <div className="mt-0.5 flex items-center justify-between text-[11px] text-[#6C5F58]">
                        <span className="truncate">{swatch.sublabel}</span>
                        <span className="font-mono tabular-nums">{swatch.hex}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
