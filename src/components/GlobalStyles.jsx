import React from 'react';

/* ---------------------------------------------------------------
   DESIGN SYSTEM — "Ascent"
   Grounded in the vernacular of road racing: km-to-go signage on
   mountain climbs, start-list bib cards, and Garmin/Strava data
   readouts. The page's spine is a climb — each section is a km
   marker counting down, with gradient steepening as the stakes
   rise toward the final "summit" (2026 goals).

   Palette
     asphalt   #0D0E10  base background
     surface   #17181C  raised panels
     hairline  #2A2C31  dividers / rules
     chalk     #F3F1EA  primary text (road-paint white)
     steel     #838C99  secondary text / data labels
     signal    #E8432F  primary accent (brake-light red)
     route     #E3B23C  secondary accent (road-line yellow)

   Type
     display   Anton            — bib numbers, km markers, huge stats
     head      Space Grotesk    — section titles
     body      Inter            — running text
     mono      JetBrains Mono   — data: times, splits, stat labels

   Import once at the root of App.jsx: <GlobalStyles />
------------------------------------------------------------------ */

export default function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Anton&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Inter:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');

      .ascent { background:#0D0E10; color:#F3F1EA; font-family:'Inter',sans-serif; }
      .f-display { font-family:'Anton',sans-serif; }
      .f-head { font-family:'Space Grotesk',sans-serif; }
      .f-mono { font-family:'JetBrains Mono',monospace; }
      .c-signal { color:#E8432F; }
      .c-route { color:#E3B23C; }
      .c-steel { color:#838C99; }
      .c-chalk { color:#F3F1EA; }
      .bg-surface { background:#17181C; }
      .bg-signal { background:#E8432F; }
      .border-hair { border-color:#2A2C31; }
      .border-signal { border-color:#E8432F; }

      .road-line {
        background-image: repeating-linear-gradient(
          to bottom, #E3B23C 0 14px, transparent 14px 28px
        );
        width: 3px;
      }

      @keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      .ticker-track { display:flex; width:max-content; animation: ticker 32s linear infinite; }
      .ticker-track:hover { animation-play-state: paused; }

      @keyframes rise { from { opacity:0; transform: translateY(18px); } to { opacity:1; transform:none; } }
      .rise { animation: rise .7s cubic-bezier(.2,.8,.2,1) both; }

      .flag-pattern {
        background-image:
          linear-gradient(45deg, #17181C 25%, transparent 25%),
          linear-gradient(-45deg, #17181C 25%, transparent 25%),
          linear-gradient(45deg, transparent 75%, #17181C 75%),
          linear-gradient(-45deg, transparent 75%, #17181C 75%);
        background-size: 16px 16px;
        background-position: 0 0, 0 8px, 8px -8px, -8px 0px;
      }

      ::selection { background:#E8432F; color:#0D0E10; }
      a:focus-visible, button:focus-visible { outline: 2px solid #E3B23C; outline-offset: 3px; }
    `}</style>
  );
}