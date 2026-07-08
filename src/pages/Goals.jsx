import React from 'react';
import KmMarker from '../components/KmMarker';

export default function Goals() {
  const goalsList = [
    // { target: 'ITT 40KM Pace', detail: 'Target time threshold set at 49 minutes flat.' },
    { target: 'National Title Win', detail: 'Compete for the Indian Road National Championship.' },
    { target: 'National Trials Berth', detail: 'Gain selection into the Indian National Team trials.' },
    { target: 'Asian Championships', detail: 'Represent India at the Asian Road Cycling Championships.' },
    { target: 'European Stage Racing', detail: 'Transition to UCI stage races for top-tier international exposure.' },
  ];

  return (
    <div className="py-28">
      <KmMarker km="01" gradient="12%" label="Summit Push" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <h2 className="f-head text-3xl md:text-4xl font-bold uppercase c-chalk mb-6">Track Ahead '26</h2>
          <p className="c-steel font-light leading-relaxed">
            The summit: racing at the UCI professional level, representing India at the Asian
            Championships and the Olympics, and performing at the highest level in stage races, time
            trials, and elite road races across the world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-hair border border-hair">
          {goalsList.map((goal) => (
            <div key={goal.target} className="bg-surface p-7 flex gap-4">
              <span className="c-route text-lg leading-none mt-0.5">▲</span>
              <div>
                <h4 className="f-head text-base font-bold c-chalk uppercase tracking-tight mb-2">
                  {goal.target}
                </h4>
                <p className="f-mono text-xs c-steel leading-relaxed">{goal.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}