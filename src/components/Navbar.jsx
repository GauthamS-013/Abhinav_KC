import React, { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Journey', href: '#journey' },
    { name: 'Palmarès', href: '#achievements' },
    { name: 'Goals', href: '#goals' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-[#0D0E10]/90 backdrop-blur-md border-b border-hair">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-3 group">
          <span className="f-display w-10 h-10 rounded-full border-2 border-signal flex items-center justify-center text-sm c-signal group-hover:bg-signal group-hover:text-[#0D0E10] transition-colors">
            01
          </span>
          <span className="f-head text-xl font-bold tracking-tight c-chalk">
            ABNV<span className="c-signal">.</span>KC
          </span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link, i) => (
            <a
              key={link.name}
              href={link.href}
              className="f-mono text-xs uppercase tracking-widest c-steel hover:text-white transition-colors"
            >
              <span className="c-signal">0{i + 1}</span>&nbsp;{link.name}
            </a>
          ))}
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          className="md:hidden c-chalk"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-surface border-t border-hair px-6 py-5 flex flex-col gap-4">
          {navLinks.map((link, i) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="f-mono text-sm uppercase tracking-widest c-steel hover:text-white"
            >
              <span className="c-signal">0{i + 1}</span>&nbsp;{link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}