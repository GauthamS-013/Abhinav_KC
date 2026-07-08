import React from 'react';

/**
 * Section signage styled on the km-to-go boards used on mountain
 * climbs: distance remaining, upcoming gradient, and a label for
 * what's ahead. Used to open Journey, Achievements, and Goals.
 */
export default function KmMarker({ km, gradient, label }) {
  return (
    <div className="max-w-7xl mx-auto px-6 flex items-end gap-5 mb-14">
      <div className="road-line self-stretch rounded-full opacity-70" />
      <div>
        <div className="flex items-baseline gap-3">
          <span className="f-display text-5xl md:text-6xl leading-none c-chalk">{km}</span>
          <span className="f-mono text-xs c-steel uppercase tracking-widest">km to go</span>
        </div>
        <div className="flex items-center gap-3 mt-2">
          <span className="f-mono text-xs c-signal border border-signal px-2 py-0.5 rounded-sm">
            GRAD {gradient}
          </span>
          <span className="f-head text-sm uppercase tracking-[0.2em] c-steel">{label}</span>
        </div>
      </div>
    </div>
  );
}