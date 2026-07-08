import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-hair pt-2">
      <div className="h-2 flag-pattern bg-signal opacity-90" />
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <span className="f-head text-lg font-bold tracking-tight c-signal">
            ABNV.KC
          </span>
          <p className="f-mono text-[11px] c-steel mt-1">
            © 2026 RaceWithKC — Finish line, not the end.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-5 f-mono text-xs uppercase tracking-wider c-steel">
          <a
            href="mailto:kcabhinavsuja@gmail.com"
            className="hover:text-white transition-colors"
          >
            kcabhinavsuja@gmail.com
          </a>
          <span className="c-steel opacity-40">|</span>
          <a
            href="tel:+91 9645497685"
            className="hover:text-white transition-colors"
          >
            +91 96454 97685
          </a>
          <span className="c-steel opacity-40">|</span>
          <a
            href="https://www.instagram.com/itsabhinavkc?igsh=MTFubGQ5NGZ2a3Q5Nw=="
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            @itsabhinavkc
          </a>
        </div>
      </div>
    </footer>
  );
}
