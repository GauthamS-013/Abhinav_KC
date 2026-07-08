import React from "react";
import BrandMarquee from "../components/BrandMarquee";

function Hero() {
  return (
    <div className="relative min-h-screen flex items-center pt-24 md:pt-32 overflow-hidden">
      {/* converging road lines */}
      <div className="absolute inset-0 flex justify-center opacity-40 pointer-events-none">
        <div className="road-line h-full" />
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 20%, rgba(232,67,47,0.12), transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid md:grid-cols-12 gap-12 md:gap-10 items-end pb-12">
        <div className="md:col-span-8 rise">
          <div className="f-mono text-xs c-route uppercase tracking-[0.3em] mb-4 md:mb-6">
            Start List — Bib 01 — Road / All-Rounder
          </div>

          {/* Refined Typography Layout */}
          <h1
            className="f-display text-[16vw] md:text-[9vw] leading-[0.9] tracking-tight uppercase c-chalk"
            style={{ textShadow: "0 0 60px rgba(232,67,47,0.2)" }}
          >
            Abhinav
            <span className="block c-signal mt-1 md:mt-2">K C</span>
          </h1>

          <div className="h-1 w-20 bg-signal mt-6 mb-6" />

          <p className="f-head italic text-lg md:text-xl c-steel max-w-xl leading-relaxed">
            Every race is a step toward the highest level of the
            sport—representing India at the national level today, with the goal
            of competing in the UCI professional peloton.
          </p>

          <div className="flex flex-wrap gap-4 mt-8 md:mt-10">
            <a
              href="#goals"
              className="px-7 py-4 bg-signal text-[#0D0E10] font-semibold f-mono text-xs uppercase tracking-widest hover:brightness-110 transition"
            >
              2026 Roadmap →
            </a>
            <a
              href="#journey"
              className="px-7 py-4 border border-hair c-chalk font-semibold f-mono text-xs uppercase tracking-widest hover:border-signal transition"
            >
              The Full Story
            </a>
          </div>
        </div>

        {/* start-list style stat card */}
        <div
          className="w-full md:col-span-4 bg-surface border border-hair p-6 rise"
          style={{ animationDelay: ".15s" }}
        >
          <div className="f-mono text-[11px] c-steel uppercase tracking-widest mb-4 pb-4 border-b border-hair">
            Rider Card
          </div>
          <dl className="space-y-3 f-mono text-sm">
            {[
              ["Discipline", "Road · ITT"],
              ["Nation", "IND"],
              ["Base", "Calicut, Kerala"],
              ["Teams", "Himachal Pradesh / LPU"],
              ["Status", "Active"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4">
                <dt className="c-steel">{k}</dt>
                <dd className="c-chalk text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div>
      <Hero />
      <BrandMarquee />
    </div>
  );
}
