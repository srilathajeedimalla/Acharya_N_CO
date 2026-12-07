/* Acharya N Co — code-generated CAD visuals (no external image assets) */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const svg = (content, label) => `
    <svg class="cad-svg" viewBox="0 0 640 420" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f2f5f4"/><stop offset=".38" stop-color="#9ca8a4"/>
          <stop offset=".7" stop-color="#4d5955"/><stop offset="1" stop-color="#d9e0dd"/>
        </linearGradient>
        <linearGradient id="edge" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#c8d2ce"/><stop offset="1" stop-color="#34413c"/>
        </linearGradient>
        <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="#9ba9a2" stroke-opacity=".13" stroke-width="1"/>
        </pattern>
        <filter id="glow"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect width="640" height="420" fill="url(#grid)"/>
      <g fill="none" stroke="#00e58b" stroke-opacity=".48" stroke-width="1.4">
        <path d="M60 350H580M320 36V384" stroke-dasharray="5 8"/>
        <circle cx="320" cy="210" r="148" stroke-dasharray="3 9"/>
      </g>
      ${content}
      <g fill="#a8b7b0" font-family="monospace" font-size="11" letter-spacing="2">
        <text x="28" y="34">ANC / CAD SYSTEM</text><text x="486" y="390">ISO VIEW · 01</text>
      </g>
    </svg>`;

  const drawings = {
    mechanical: svg(`
      <g class="cad-object" transform="translate(320 210)">
        <ellipse rx="148" ry="50" cy="62" fill="#27332e" stroke="#9eaaa5" stroke-width="2"/>
        <path d="M-148 0V62Q0 112 148 62V0" fill="url(#metal)" stroke="#dce4e0" stroke-width="2"/>
        <ellipse rx="148" ry="50" fill="url(#metal)" stroke="#e0e7e4" stroke-width="2"/>
        <ellipse rx="86" ry="29" fill="#25312c" stroke="#00e58b" stroke-width="2"/>
        <ellipse rx="43" ry="15" fill="url(#edge)" stroke="#dce4e0" stroke-width="2"/>
        <path d="M-43 0V-100Q0-118 43-100V0" fill="url(#metal)" stroke="#e0e7e4" stroke-width="2"/>
        <ellipse cy="-100" rx="43" ry="15" fill="#68756f" stroke="#dce4e0" stroke-width="2"/>
        ${[-112,-56,0,56,112].map(x=>`<circle cx="${x}" cy="0" r="8" fill="#17221d" stroke="#00e58b"/>`).join('')}
      </g>
      <path d="M120 112H210M120 112V150M430 100H520M520 100V145" stroke="#00e58b" fill="none"/>
      <g fill="#d1dad6" font-family="monospace" font-size="12"><text x="70" y="100">Ø 86.00</text><text x="480" y="88">M12 × 1.5</text></g>`, 'Rotating precision machined component with dimension marks'),
    cad: svg(`
      <g class="cad-object" transform="translate(320 210)">
        <path d="M-112 -58L0 -122 112 -58 112 70 0 132 -112 70Z" fill="url(#metal)" stroke="#e1e8e4" stroke-width="2"/>
        <path d="M-112 -58L0 6 112 -58M0 6V132M-112 70L0 6 112 70" fill="none" stroke="#00e58b" stroke-width="2"/>
        <path d="M-62 -86L0 -50 62 -86 62 -8 0 28 -62 -8Z" fill="#34413b" stroke="#c5d0cb" stroke-width="2"/>
        <path d="M-62 -86L0 -50 62 -86M0 -50V28" fill="none" stroke="#00e58b" stroke-width="1.5"/>
        <g fill="none" stroke="#00e58b" stroke-dasharray="4 5"><path d="M-160 0L-112 -58M112 -58L160 -90M0 132V172"/></g>
      </g>
      <g fill="#d1dad6" font-family="monospace" font-size="12"><text x="70" y="340">X / Y / Z</text><text x="450" y="92">FEATURE TREE</text></g>`, 'Isometric parametric CAD solid and wireframe'),
    sheet: svg(`
      <g class="cad-object" transform="translate(320 220)">
        <path d="M-160 45L-55 -15 55 45 160 -15 160 72 55 132 -55 72 -160 132Z" fill="url(#metal)" stroke="#dce4e0" stroke-width="2"/>
        <path d="M-160 45L-55 105 55 45 160 105M-55 -15V72M55 45V132" fill="none" stroke="#00e58b" stroke-width="2" stroke-dasharray="7 5"/>
        <path d="M-160 45V-60L-55 -120V-15M55 45V-60L160 -120V-15" fill="url(#edge)" stroke="#dce4e0" stroke-width="2"/>
        <path d="M-160 -60L-55 0 55 -60 160 0" fill="none" stroke="#00e58b" stroke-width="1.5"/>
      </g>
      <path d="M135 75H205M435 75H505" stroke="#00e58b" fill="none"/>
      <g fill="#d1dad6" font-family="monospace" font-size="12"><text x="80" y="64">BEND 90°</text><text x="490" y="64">K 0.44</text></g>`, 'Folded sheet metal enclosure with bend lines'),
    product: svg(`
      <g class="cad-object">
        <g transform="translate(320 95)"><path d="M-68 -28L0 -66 68 -28 0 10Z" fill="url(#metal)" stroke="#dce4e0"/><path d="M-68 -28V28L0 66V10Z" fill="#56645d" stroke="#dce4e0"/><path d="M68 -28V28L0 66V10Z" fill="#8e9b95" stroke="#dce4e0"/></g>
        <g transform="translate(320 210)"><rect x="-112" y="-34" width="224" height="68" rx="12" fill="url(#metal)" stroke="#e5ece8" stroke-width="2"/><path d="M-112 0H112" stroke="#00e58b" stroke-width="2"/><circle cx="-70" cy="0" r="13" fill="#26332d" stroke="#00e58b"/><circle cx="70" cy="0" r="13" fill="#26332d" stroke="#00e58b"/></g>
        <g transform="translate(320 322)"><path d="M-68 -28L0 -66 68 -28 0 10Z" fill="url(#metal)" stroke="#dce4e0"/><path d="M-68 -28V28L0 66V10Z" fill="#56645d" stroke="#dce4e0"/><path d="M68 -28V28L0 66V10Z" fill="#8e9b95" stroke="#dce4e0"/></g>
        <g stroke="#00e58b" stroke-dasharray="4 5"><path d="M320 28V48M320 160V178M320 260V278M320 388V400"/></g>
      </g>`, 'Exploded product assembly with separated engineered components'),
    assembly: svg(`
      <g class="cad-object" transform="translate(320 210)">
        <g fill="url(#metal)" stroke="#e1e8e4" stroke-width="2">
          <rect x="-145" y="-34" width="290" height="68" rx="12"/>
          <circle cx="-110" cy="0" r="43"/><circle cx="110" cy="0" r="43"/>
          <rect x="-42" y="-72" width="84" height="144" rx="10"/>
        </g>
        <g fill="#24312b" stroke="#00e58b" stroke-width="2">
          <circle cx="-110" cy="0" r="19"/><circle cx="110" cy="0" r="19"/>
          <circle cx="0" cy="-48" r="10"/><circle cx="0" cy="48" r="10"/>
        </g>
        <path d="M-190 -95H-130M130 -95H190M0 -145V-90" stroke="#00e58b" stroke-dasharray="5 5" fill="none"/>
      </g>
      <g fill="#d1dad6" font-family="monospace" font-size="12"><text x="55" y="94">ALIGNMENT</text><text x="468" y="94">BOM / 06</text></g>`, 'Mechanical assembly with aligned connected components'),
    dfam: svg(`
      <g class="cad-object" transform="translate(320 210)">
        ${Array.from({length:9},(_,i)=>`<path d="M-${118-i*2} ${-82+i*20}L0 ${-145+i*20}L${118-i*2} ${-82+i*20}L${118-i*2} ${-60+i*20}L0 ${-123+i*20}L-${118-i*2} ${-60+i*20}Z" fill="none" stroke="${i%2?'#aebbb5':'#00e58b'}" stroke-width="2" opacity="${.35+i*.07}"/>`).join('')}
        <path d="M-118 78L0 145 118 78M-78 100L0 55 78 100M-38 122L0 100 38 122" fill="none" stroke="#dce4e0" stroke-width="2"/>
      </g>
      <g fill="#d1dad6" font-family="monospace" font-size="12"><text x="72" y="90">LAYER 09</text><text x="470" y="90">INFILL 35%</text></g>`, 'Layer-built additive manufactured lattice structure')
  };

  function addHeroVisual() {
    const hero = document.querySelector('main > section');
    const grid = hero?.querySelector('.grid-layout');
    if (!grid || grid.querySelector('.acharya-hero-visual')) return;
    const visual = document.createElement('div');
    visual.className = 'acharya-hero-visual';
    visual.innerHTML = `<div class="hero-visual-top"><span>ENGINEERING / 3D</span><span>ANC—001</span></div>${svg(drawings.assembly.match(/<svg[\s\S]*<\/svg>/)?.[0] || drawings.cad, 'Precision mechanical CAD assembly')}`;
    // Reuse the generated CAD drawing directly, without loading any bitmap image.
    visual.querySelector('.cad-svg')?.remove();
    visual.insertAdjacentHTML('beforeend', drawings.assembly);
    visual.insertAdjacentHTML('beforeend', '<div class="hero-visual-bottom"><span>PARAMETRIC ASSEMBLY</span><span class="live-dot">LIVE MODEL</span></div>');
    grid.appendChild(visual);
  }

  function addDisciplineVisuals() {
    const cards = [...document.querySelectorAll('#disciplines .acharya-discipline-item')];
    const keys = ['mechanical','cad','sheet','product','assembly','dfam'];
    cards.forEach((card, index) => {
      const oldVisual = card.querySelector('.acharya-card-graphic');
      if (!oldVisual) return;
      const visual = document.createElement('div');
      visual.className = `acharya-code-visual visual-${keys[index] || 'cad'}`;
      visual.innerHTML = drawings[keys[index]] || drawings.cad;
      oldVisual.replaceWith(visual);
      card.querySelector('article')?.classList.add('acharya-discipline-card');
    });
  }

  function addFooterSocial() {
    const footerBottom = document.querySelector('#footer-links-band > .col-span-full.mt-8');
    if (!footerBottom || footerBottom.querySelector('.acharya-social-links')) return;
    const social = document.createElement('div');
    social.className = 'acharya-social-links';
    social.setAttribute('aria-label','Social media');
    social.innerHTML = `<span>FOLLOW THE STUDIO</span>
      <a href="https://www.instagram.com/aplabs.design?jplx=dTRiMTNiNWN0M2ln" target="_blank" rel="noopener noreferrer" aria-label="Acharya N Co on Instagram">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r="1" class="social-fill"/></svg>
        Instagram
      </a>`;
    footerBottom.appendChild(social);
  }

  function updateDisciplineCount() {
    const count = document.querySelector('[data-counter]');
    if (count) {
      count.dataset.target = '6';
      count.textContent = '6';
    }
  }

  function init() {
    addHeroVisual();
    addDisciplineVisuals();
    addFooterSocial();
    updateDisciplineCount();
    if (!reduceMotion && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('cad-in-view');
            observer.unobserve(entry.target);
          }
        });
      }, {threshold: .12});
      document.querySelectorAll('.acharya-code-visual,.acharya-hero-visual').forEach(el => observer.observe(el));
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
