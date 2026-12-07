(() => {
  const visuals = [
    // 01. Mechanical Part Design
    `<svg class="acharya-cad-svg" viewBox="0 0 280 180" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="metalGrad1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#C7D0CC" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#84928B" stop-opacity="0.06"/>
        </linearGradient>
      </defs>
      <g class="cad-float">
        <path d="M52 62 H125 L145 48 H205 V132 H145 L125 118 H52 Z" fill="url(#metalGrad1)" stroke="#F4F7F5" stroke-width="1.6" stroke-linejoin="round"/>
        <ellipse cx="52" cy="90" rx="12" ry="28" fill="#080C0A" stroke="#C7D0CC" stroke-width="1.5"/>
        <ellipse cx="52" cy="90" rx="5" ry="12" stroke="#00E58B" stroke-width="1.5"/>
        <circle cx="172" cy="90" r="22" stroke="#00E58B" stroke-width="1.6" class="cad-spin-slow"/>
        <circle cx="172" cy="90" r="10" stroke="#F4F7F5" stroke-width="1.4"/>
        <line x1="28" y1="90" x2="245" y2="90" stroke="#00E58B" stroke-dasharray="5 3" stroke-width="1.2" class="cad-dash-animate"/>
        <line x1="145" y1="30" x2="205" y2="30" stroke="#84928B" stroke-width="1"/>
        <text x="175" y="24" text-anchor="middle" fill="#00E58B" font-family="IBM Plex Mono, monospace" font-size="10">Ø48.00 ±0.005</text>
      </g>
    </svg>`,

    // 02. 3D CAD Modelling
    `<svg class="acharya-cad-svg" viewBox="0 0 280 180" fill="none" aria-hidden="true">
      <g class="cad-float">
        <polygon points="140,28 215,66 215,126 140,164 65,126 65,66" fill="#C7D0CC" stroke="#F4F7F5" stroke-width="1.5" class="cad-wire-solid"/>
        <polyline points="65,66 140,104 215,66" stroke="#00E58B" stroke-width="1.6"/>
        <line x1="140" y1="104" x2="140" y2="164" stroke="#00E58B" stroke-width="1.6"/>
        <line x1="140" y1="28" x2="140" y2="104" stroke="#84928B" stroke-dasharray="4 3" stroke-width="1.2" class="cad-dash-animate"/>
        <path d="M36 148 L36 116 M36 148 L64 148 M36 148 L20 160" stroke="#00E58B" stroke-width="1.4" stroke-linecap="round"/>
        <text x="32" y="110" fill="#F4F7F5" font-family="IBM Plex Mono, monospace" font-size="9">Y</text>
        <text x="68" y="151" fill="#F4F7F5" font-family="IBM Plex Mono, monospace" font-size="9">X</text>
        <text x="12" y="166" fill="#00E58B" font-family="IBM Plex Mono, monospace" font-size="9">Z</text>
      </g>
    </svg>`,

    // 03. Sheet Metal Design
    `<svg class="acharya-cad-svg" viewBox="0 0 280 180" fill="none" aria-hidden="true">
      <g class="cad-float">
        <path d="M55 128 H175 V52 H225 V66 H190 V142 H55 Z" fill="#C7D0CC" fill-opacity="0.14" stroke="#F4F7F5" stroke-width="1.6" stroke-linejoin="round"/>
        <line x1="175" y1="52" x2="175" y2="142" stroke="#00E58B" stroke-dasharray="4 3" stroke-width="1.5" class="cad-dash-animate"/>
        <circle cx="88" cy="135" r="3" stroke="#00E58B" stroke-width="1.3"/>
        <circle cx="135" cy="135" r="3" stroke="#00E58B" stroke-width="1.3"/>
        <path d="M158 128 A17 17 0 0 1 175 111" stroke="#00E58B" stroke-width="1.3"/>
        <text x="148" y="106" fill="#00E58B" font-family="IBM Plex Mono, monospace" font-size="10">90° · K=0.44</text>
      </g>
    </svg>`,

    // 04. Product Design (Exploded Housing)
    `<svg class="acharya-cad-svg" viewBox="0 0 280 180" fill="none" aria-hidden="true">
      <g class="cad-explode-top">
        <rect x="75" y="34" width="130" height="32" rx="8" fill="#C7D0CC" fill-opacity="0.16" stroke="#F4F7F5" stroke-width="1.5"/>
      </g>
      <rect x="88" y="78" width="104" height="24" rx="4" fill="#00E58B" fill-opacity="0.14" stroke="#00E58B" stroke-width="1.5"/>
      <g class="cad-explode-bottom">
        <rect x="75" y="114" width="130" height="32" rx="8" fill="#C7D0CC" fill-opacity="0.16" stroke="#F4F7F5" stroke-width="1.5"/>
      </g>
      <line x1="95" y1="66" x2="95" y2="114" stroke="#84928B" stroke-dasharray="3 3" stroke-width="1.1"/>
      <line x1="185" y1="66" x2="185" y2="114" stroke="#84928B" stroke-dasharray="3 3" stroke-width="1.1"/>
    </svg>`,

    // 05. Assembly Design (Shaft + Bearings + Gear)
    `<svg class="acharya-cad-svg" viewBox="0 0 280 180" fill="none" aria-hidden="true">
      <line x1="32" y1="90" x2="248" y2="90" stroke="#00E58B" stroke-dasharray="5 3" stroke-width="1.2" class="cad-dash-animate"/>
      <rect x="52" y="76" width="176" height="28" rx="4" fill="#C7D0CC" fill-opacity="0.12" stroke="#F4F7F5" stroke-width="1.5"/>
      <circle cx="95" cy="90" r="24" fill="#080C0A" stroke="#00E58B" stroke-width="1.6" class="cad-spin-slow"/>
      <circle cx="185" cy="90" r="32" fill="#080C0A" stroke="#C7D0CC" stroke-width="1.6" class="cad-spin-slow"/>
      <circle cx="185" cy="90" r="14" stroke="#00E58B" stroke-width="1.5"/>
    </svg>`,

    // 06. 3D Printing / DFAM & Design Optimization
    `<svg class="acharya-cad-svg" viewBox="0 0 280 180" fill="none" aria-hidden="true">
      <path d="M68 140 L105 42 H175 L212 140 Z" fill="#C7D0CC" fill-opacity="0.1" stroke="#F4F7F5" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M96 140 L118 76 H162 L184 140" stroke="#84928B" stroke-width="1.2"/>
      <line x1="110" y1="108" x2="170" y2="108" stroke="#84928B" stroke-width="1.2"/>
      <line x1="74" y1="90" x2="206" y2="90" stroke="#00E58B" stroke-width="2" class="cad-layer-scan"/>
      <text x="140" y="28" text-anchor="middle" fill="#00E58B" font-family="IBM Plex Mono, monospace" font-size="10">DFAM LATTICE · 0.12 mm</text>
    </svg>`
  ];

  const graphics = document.querySelectorAll('#disciplines .acharya-card-graphic');
  graphics.forEach((el, idx) => {
    const svg = visuals[idx % visuals.length];
    if (svg) el.innerHTML = svg;
  });
})();
