import React from 'react';

export default function BrandMarquee() {
  const sponsors = [
    { name: 'Boatrider Sports', logo: 'https://boatridersports.in/logo.png' },
    { name: 'Crisfin', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3vMTQRBDgYQ3P0qqSIEiyCVtdQdrpOJmIQGfb73dWdA&s=10' },
    { name: 'Miche', logo: 'https://www.miche.it/images/storia/2018.png' },
    { name: 'Indo Electric Mart', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOTB6udpIUs25zF-YXafqV3oSuvsCS-o-1BG1wanIHniFsO52JRGWieEoB&s=10' },
    { name: 'Folka', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-XF5Xij5VBBoMFmsb0Oua_S0RTrch6sYmH4XP1QmHKr8JMKljpq4L6BIT&s=10' },
    { name: "Eat Ritar / Venky's", logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlM72DQX79-RXukt8aT60DYNyJSJtJfbOS3y7zWr61&s=10' },
    { name: 'LPU Institutional', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT60UoWbtg88QZk9SeXCoWdZLdgRvZyyEgwgMjanAEn5Z0rQF6olth4VXc&s=10' },
  ];
  const row = [...sponsors, ...sponsors];

  return (
    <div className="py-16 bg-surface border-y border-hair overflow-hidden">
      <p className="text-center f-mono text-sm uppercase tracking-[0.3em] c-route font-semibold mb-10">
        Backing the Climb — Brand Partners &amp; Institutional Support
      </p>
      <div className="ticker-track">
        {row.map((brand, i) => (
          <div key={brand.name + i} className="w-64 flex-shrink-0 flex items-center justify-center px-4">
            {/* light card gives transparent-background logos contrast against the dark page */}
            <div className="w-full h-24 bg-[#F3F1EA] rounded-lg flex items-center justify-center p-4 shadow-lg">
              <img
                src={brand.logo}
                alt={`${brand.name} logo`}
                title={brand.name}
                className="max-h-16 max-w-full object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentNode.innerHTML = `<span class="f-head text-base font-bold uppercase tracking-wide text-center" style="color:#17181C">${brand.name}</span>`;
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}