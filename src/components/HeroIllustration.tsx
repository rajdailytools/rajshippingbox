import React from 'react';

/**
 * Rich layered 3D shipping & logistics scene inspired by the reference homepage hero:
 * globe with glowing orange pins, cargo ship with colorful containers, rising airplane,
 * orange port gantry cranes, container truck, and stacked parcel boxes.
 */
export const HeroIllustration: React.FC = () => {
  return (
    <div className="relative mx-auto w-full aspect-[680/390] max-h-[340px] overflow-hidden select-none">
      {/* Warm purple-to-sunset ambient sky glow */}
      <div
        className="pointer-events-none absolute -top-10 right-4 h-72 w-72 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(167,139,250,0.75) 0%, rgba(255,122,24,0.28) 60%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 680 390"
        preserveAspectRatio="xMidYMax meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-full w-full"
        role="img"
        aria-label="Global shipping illustration featuring a globe, cargo ship, airplane, container truck, port cranes, and parcels"
      >
        <defs>
          <radialGradient id="heroGlobeGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#C4B5FD" />
            <stop offset="48%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#3B0764" />
          </radialGradient>
          <linearGradient id="heroWater" x1="0" y1="275" x2="680" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="50%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
          <linearGradient id="heroRoad" x1="250" y1="315" x2="680" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6D28D9" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#3B0764" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="heroShipHull" x1="120" y1="255" x2="430" y2="355" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#312E81" />
            <stop offset="55%" stopColor="#1E1B4B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="heroCraneGrad" x1="480" y1="75" x2="650" y2="290" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF9E3D" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
          <linearGradient id="heroPlaneBody" x1="160" y1="90" x2="360" y2="35" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#EDE9FE" />
          </linearGradient>
        </defs>

        {/* Soft Cloud Puffs */}
        <ellipse cx="145" cy="92" rx="58" ry="18" fill="#FFFFFF" fillOpacity="0.72" />
        <ellipse cx="388" cy="70" rx="64" ry="16" fill="#FFFFFF" fillOpacity="0.58" />
        <ellipse cx="525" cy="110" rx="50" ry="14" fill="#FFFFFF" fillOpacity="0.45" />

        {/* Stylized Glowing Purple Globe */}
        <g transform="translate(310, 48)">
          <circle cx="130" cy="128" r="118" fill="url(#heroGlobeGrad)" opacity="0.94" />
          <ellipse cx="130" cy="128" rx="58" ry="118" stroke="#EDE9FE" strokeOpacity="0.3" strokeWidth="1.6" />
          <ellipse cx="130" cy="128" rx="95" ry="118" stroke="#EDE9FE" strokeOpacity="0.22" strokeWidth="1.3" />
          <path d="M12 128H248M28 84H232M28 172H232M52 46H208" stroke="#EDE9FE" strokeOpacity="0.26" strokeWidth="1.5" />
          {/* Trade Arc Lines */}
          <path d="M40 96C95 28 172 34 218 112" stroke="#FDE047" strokeWidth="2.4" strokeDasharray="5 5" strokeOpacity="0.9" />
          <path d="M72 152C118 92 178 96 226 146" stroke="#FF8A2B" strokeWidth="2.2" strokeDasharray="4 4" strokeOpacity="0.88" />
          {/* Glowing Location Pins */}
          <g transform="translate(55, 42)" className="rsb-float-slow">
            <path d="M18 0C8.06 0 0 8.06 0 18C0 30 18 46 18 46C18 46 36 30 36 18C36 8.06 27.94 0 18 0Z" fill="#FF7A18" stroke="#FFFFFF" strokeWidth="2.2" />
            <circle cx="18" cy="17" r="6.5" fill="#FEF08A" />
          </g>
          <g transform="translate(178, 52)" className="rsb-float-reverse">
            <path d="M14 0C6.27 0 0 6.27 0 14C0 23.5 14 36 14 36C14 36 28 23.5 28 14C28 6.27 21.73 0 14 0Z" fill="#FF7A18" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="14" cy="13.5" r="5" fill="#FEF08A" />
          </g>
        </g>

        {/* Orange Port Gantry Cranes (Right Background) */}
        <g opacity="0.95">
          {/* Crane 1 */}
          <path d="M518 292L532 146H556L568 292" stroke="url(#heroCraneGrad)" strokeWidth="7" strokeLinejoin="round" />
          <path d="M460 156L622 146" stroke="#FF7A18" strokeWidth="8" strokeLinecap="round" />
          <path d="M534 146L486 92L552 146" stroke="#EA580C" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M486 92L616 146" stroke="#FDBA74" strokeWidth="2.2" />
          {/* Crane 2 */}
          <path d="M585 304L606 112H634L650 304" stroke="url(#heroCraneGrad)" strokeWidth="9" strokeLinejoin="round" />
          <path d="M490 124L678 106" stroke="#FF7A18" strokeWidth="10" strokeLinecap="round" />
          <path d="M608 112L556 54L632 112" stroke="#EA580C" strokeWidth="5.5" strokeLinejoin="round" />
          <path d="M556 54L672 106" stroke="#FDE047" strokeWidth="2.4" />
          {/* Hanging Container */}
          <line x1="518" y1="126" x2="518" y2="178" stroke="#7C3AED" strokeWidth="2" />
          <rect x="498" y="178" width="40" height="22" rx="2" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.2" />
        </g>

        {/* Freight Airplane Rising (Upper Left-Center) */}
        <g className="rsb-float-slow" transform="translate(168, 24) rotate(-8)">
          {/* Wing Back */}
          <path d="M68 48L94 14L118 44Z" fill="#5B21B6" opacity="0.85" />
          {/* Fuselage */}
          <path d="M12 52C26 42 135 28 192 26C212 25 224 30 220 38C216 46 188 53 130 58C74 63 22 61 12 52Z" fill="url(#heroPlaneBody)" stroke="#C4B5FD" strokeWidth="1.5" />
          {/* Royal Purple Tail Fin */}
          <path d="M16 50L-4 14L26 24L40 48Z" fill="#5B21B6" />
          <path d="M2 20L24 27L34 45L18 47Z" fill="#FF7A18" />
          {/* Window Stripe */}
          <path d="M46 48C86 43 142 36 188 33" stroke="#5B21B6" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="7 5" />
          {/* Cockpit */}
          <path d="M188 31L210 31C212 34 210 37 204 38L188 37Z" fill="#3B0764" />
          {/* Foreground Wing */}
          <path d="M84 52L134 94L154 90L128 48Z" fill="#FF7A18" stroke="#FFFFFF" strokeWidth="1.5" />
          {/* Jet Engines */}
          <rect x="116" y="64" width="22" height="10" rx="5" fill="#4C1D95" />
        </g>

        {/* Sparkling Ocean Base */}
        <path d="M0 302C130 282 260 316 410 296C515 282 605 294 680 288V390H0V302Z" fill="url(#heroWater)" />
        <path d="M0 330C120 316 230 348 390 328C495 316 610 330 680 324V390H0V330Z" fill="#0369A1" fillOpacity="0.32" />
        {/* Foam Wake */}
        <path d="M62 332C120 342 185 372 285 368C355 365 405 344 432 332" stroke="#FFFFFF" strokeWidth="4.5" strokeOpacity="0.65" strokeLinecap="round" />

        {/* Hero Container Cargo Ship */}
        <g>
          {/* Container Stack Row 1 (Back) */}
          <rect x="172" y="198" width="46" height="24" rx="2" fill="#2563EB" stroke="#FFFFFF" strokeOpacity="0.45" />
          <rect x="220" y="198" width="46" height="24" rx="2" fill="#FF7A18" stroke="#FFFFFF" strokeOpacity="0.45" />
          <rect x="268" y="198" width="46" height="24" rx="2" fill="#10B981" stroke="#FFFFFF" strokeOpacity="0.45" />
          <rect x="316" y="198" width="46" height="24" rx="2" fill="#7C3AED" stroke="#FFFFFF" strokeOpacity="0.45" />
          {/* Container Stack Row 2 */}
          <rect x="162" y="220" width="46" height="24" rx="2" fill="#FDE047" stroke="#9A3412" strokeOpacity="0.35" />
          <rect x="210" y="220" width="46" height="24" rx="2" fill="#5B21B6" stroke="#FFFFFF" strokeOpacity="0.45" />
          <rect x="258" y="220" width="46" height="24" rx="2" fill="#EF4444" stroke="#FFFFFF" strokeOpacity="0.45" />
          <rect x="306" y="220" width="46" height="24" rx="2" fill="#0EA5E9" stroke="#FFFFFF" strokeOpacity="0.45" />
          {/* Container Stack Row 3 (Front) */}
          <rect x="150" y="242" width="48" height="26" rx="2" fill="#FF7A18" stroke="#FFFFFF" strokeOpacity="0.5" />
          <rect x="200" y="242" width="48" height="26" rx="2" fill="#0284C7" stroke="#FFFFFF" strokeOpacity="0.5" />
          <rect x="250" y="242" width="48" height="26" rx="2" fill="#F59E0B" stroke="#FFFFFF" strokeOpacity="0.5" />
          <rect x="300" y="242" width="48" height="26" rx="2" fill="#6D28D9" stroke="#FFFFFF" strokeOpacity="0.5" />
          <rect x="350" y="242" width="44" height="26" rx="2" fill="#10B981" stroke="#FFFFFF" strokeOpacity="0.5" />
          {/* Ship Bridge */}
          <rect x="128" y="176" width="44" height="74" rx="3" fill="#FFFFFF" stroke="#CBD5E1" />
          <rect x="135" y="186" width="30" height="10" rx="2" fill="#3B0764" />
          <rect x="135" y="204" width="30" height="6" rx="1" fill="#7C3AED" opacity="0.6" />
          <rect x="135" y="162" width="16" height="14" rx="2" fill="#FF7A18" />
          {/* Main Ship Hull */}
          <path d="M98 258L418 266L382 346L134 334L98 258Z" fill="url(#heroShipHull)" />
          {/* Red-Orange Waterline Stripe */}
          <path d="M126 318L392 329L382 346L134 334L126 318Z" fill="#EA580C" />
          {/* Brand Text on Ship Hull */}
          <text
            x="266"
            y="302"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="800"
            fontFamily="sans-serif"
            textAnchor="middle"
            opacity="0.96"
          >
            RajShipping
            <tspan fill="#FF8A2B">Box</tspan>
          </text>
          {/* Crisp Deck Highlight */}
          <path d="M98 258L418 266" stroke="#FDE047" strokeWidth="3.5" strokeLinecap="round" />
        </g>

        {/* Right Highway Deck & Semi Container Truck */}
        <path d="M362 390L438 300H680V390H362Z" fill="url(#heroRoad)" />
        <path d="M398 390L472 304" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="3" strokeDasharray="12 10" />

        {/* Semi Truck */}
        <g transform="translate(432, 232)">
          {/* Trailer */}
          <rect x="0" y="12" width="108" height="60" rx="4" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="2" />
          <rect x="0" y="12" width="108" height="14" rx="3" fill="#5B21B6" />
          <rect x="14" y="34" width="60" height="8" rx="4" fill="#FF7A18" />
          <rect x="14" y="47" width="40" height="6" rx="3" fill="#7C3AED" opacity="0.5" />
          {/* Cab */}
          <path d="M106 32H134L148 52V72H106V32Z" fill="#F8FAFC" stroke="#C4B5FD" strokeWidth="2" />
          <path d="M112 37H131L141 51H112V37Z" fill="#3B0764" />
          <rect x="141" y="59" width="7" height="5" rx="1" fill="#FDE047" />
          {/* Wheels */}
          <circle cx="24" cy="76" r="10.5" fill="#1E1B4B" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="84" cy="76" r="10.5" fill="#1E1B4B" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="128" cy="76" r="10.5" fill="#1E1B4B" stroke="#FFFFFF" strokeWidth="2.5" />
        </g>

        {/* Stacked Cardboard Parcel Boxes (Bottom Right Corner) */}
        <g className="rsb-float-reverse">
          {/* Box 1 */}
          <rect x="572" y="302" width="68" height="56" rx="4" fill="#F59E0B" stroke="#FEF08A" strokeWidth="1.5" />
          <rect x="600" y="302" width="12" height="56" fill="#FEF3C7" fillOpacity="0.65" />
          <rect x="582" y="316" width="14" height="10" rx="1" fill="#FFFFFF" />
          {/* Box 2 */}
          <rect x="626" y="318" width="48" height="44" rx="4" fill="#EA580C" stroke="#FDBA74" strokeWidth="1.5" />
          <rect x="645" y="318" width="10" height="44" fill="#FFEDD5" fillOpacity="0.6" />
          {/* Box 3 on top */}
          <rect x="598" y="268" width="48" height="38" rx="4" fill="#FDBA74" stroke="#FFFFFF" strokeWidth="1.4" />
          <rect x="617" y="268" width="9" height="38" fill="#5B21B6" fillOpacity="0.7" />
        </g>
      </svg>
    </div>
  );
};
