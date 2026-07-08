import React from 'react';
import KmMarker from '../components/KmMarker';

export default function Achievements() {
  const stats = [
    { label: 'Podium / Top-10 Rate', value: '100%', sub: '2019 – 2024' },
    { label: 'MG University Medals', value: '18', sub: 'Across disciplines' },
    { label: 'State Championship', value: 'Gold', sub: 'Kerala, 2020' },
  ];

  const history = [
    { year: '2025', title: 'All-India University Event — 2nd Overall', locale: 'Bikaner, Rajasthan' },
    { year: '2025', title: 'Khelo India University Games', locale: 'LPU Team' },
    { year: '2024', title: 'Road National Championships Finisher', locale: 'Puri, Odisha' },
    { year: '2023', title: 'All-India University Championship Grid', locale: 'Aurangabad, MH' },
    { year: '2022', title: 'National Games Selection', locale: 'Gujarat' },
    { year: '2021', title: 'Kerala State Championship — 3rd', locale: 'Trivandrum' },
    { year: '2020', title: 'Kerala State Champion', locale: 'State Level' },
  ];

  return (
    <div className="py-28">
      <KmMarker km="02" gradient="9%" label="Palmarès" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-hair mb-20 border border-hair">
          {stats.map((s) => (
            <div key={s.label} className="bg-surface p-8 text-center">
              <div className="f-display text-5xl c-signal mb-2">{s.value}</div>
              <div className="f-head text-sm font-semibold c-chalk uppercase tracking-tight mb-1">
                {s.label}
              </div>
              <div className="f-mono text-[11px] c-steel">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="max-w-4xl">
          <div className="road-line h-6 ml-[7px] mb-1 opacity-70" />
          {history.map((item) => (
            <div key={item.year + item.title} className="relative pl-10 pb-10 border-l border-hair last:border-transparent last:pb-0">
              <div className="absolute -left-[7px] top-0 w-3.5 h-3.5 rounded-full bg-[#0D0E10] border-2 border-signal" />
              <div className="f-mono text-xs c-signal mb-1">{item.year}</div>
              <h4 className="f-head text-base font-bold c-chalk uppercase tracking-tight">{item.title}</h4>
              <p className="f-mono text-xs c-steel mt-1">{item.locale}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}