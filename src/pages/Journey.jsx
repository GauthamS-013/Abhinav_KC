import React from 'react';
import KmMarker from '../components/KmMarker';
import profileImg from '../assets/profile.jpg';

export default function Journey() {
  return (
    <div className="py-28">
      <KmMarker km="03" gradient="6%" label="Origins" />
      
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section stays on top */}
        <div className="space-y-6 mb-8">
          <h2 className="f-head text-3xl md:text-4xl font-bold uppercase c-chalk">The Profile</h2>
          <div className="h-px w-16 bg-signal" />
        </div>

        {/* Grid starts here: Now the top of the image and the story box align perfectly */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Image & Details */}
          <div className="lg:col-span-5 space-y-6">
            <div
              className="w-full aspect-[3/4] max-h-[480px] bg-cover bg-top border border-hair"
              style={{ backgroundImage: `url(${profileImg})` }}
              role="img"
              aria-label="Rider portrait"
            />

            <dl className="divide-y divide-[#2A2C31] f-mono text-sm">
              {[
                ['Current teams', 'Himachal Pradesh & LPU'],
                ['Studies', 'B.Sc. Health & Physical Ed. (2024–27)'],
                ['Hometown', 'Calicut, Kerala, India'],
                ['Specialties', 'Road Race, ITT, Criterium Racing'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-3">
                  <dt className="c-steel">{k}</dt>
                  <dd className="c-chalk text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Story */}
          <div className="lg:col-span-7 bg-surface border border-hair p-8 md:p-12">
            <h3 className="f-head text-xl font-bold uppercase c-chalk mb-6 tracking-tight">The Story</h3>
            <div className="space-y-6 c-steel font-light leading-relaxed text-sm md:text-base">
              <p>
                I started in 2017 on a <span className="c-chalk font-medium">₹4,000 cycle</span>. Six years
                later, I found myself racing six national-level road events in a single day — riding on
                borrowed carbon, dodging crashes, and still finishing strong inside the bunch.
              </p>
              <p>
                Raised without an athletic pedigree or conventional funding, I worked cool-bar shifts,
                newspaper rounds, and manual labor jobs to self-finance my first performance road bike.
              </p>
              <p>
                Mentored initially by grassroots coaches and later by elite Olympic programs, I converted
                raw grit into data-driven performance — podiums from the brutal climbs of Ooty to
                university national titles proving adaptability across every terrain.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}