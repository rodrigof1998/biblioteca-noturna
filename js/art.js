// Ilustrações SVG em estilo neon, uma por capítulo.
(function () {
  const PINK = "#ff2e88", RED = "#ff3347", VIOLET = "#9b5cff", AMBER = "#ffb05c", INK = "#f3e9ee";
  let uid = 0;

  function rain(seed, n, color, op) {
    let s = seed, out = "";
    const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < n; i++) {
      const x = rnd() * 440 - 20, y = rnd() * 250, l = 10 + rnd() * 18;
      out += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x - l * 0.35).toFixed(1)}" y2="${(y + l).toFixed(1)}" stroke="${color}" stroke-opacity="${op}" stroke-width="1"/>`;
    }
    return out;
  }
  function stars(seed, n) {
    let s = seed, out = "";
    const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < n; i++) {
      out += `<circle cx="${(rnd() * 400).toFixed(1)}" cy="${(rnd() * 140).toFixed(1)}" r="${(rnd() * 1.1 + 0.3).toFixed(2)}" fill="${INK}" opacity="${(rnd() * 0.6 + 0.2).toFixed(2)}"/>`;
    }
    return out;
  }

  function wrap(body, bgTop, bgBot, id) {
    return `<svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">
<defs>
  <linearGradient id="bg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bgTop}"/><stop offset="1" stop-color="${bgBot}"/></linearGradient>
  <filter id="g${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="G${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
  <radialGradient id="v${id}" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.75"/></radialGradient>
</defs>
<rect width="400" height="250" fill="url(#bg${id})"/>
${body.replace(/GLOW/g, `url(#g${id})`).replace(/HALO/g, `url(#G${id})`)}
<rect width="400" height="250" fill="url(#v${id})"/>
</svg>`;
  }

  const scenes = {
    // 1 — porta da livraria à chuva, silhueta à porta
    door: () => `
${rain(7, 70, INK, 0.18)}
<circle cx="330" cy="48" r="22" fill="${PINK}" opacity="0.25" filter="HALO"/>
<path d="M342 30 a22 22 0 1 0 0 38 a17 17 0 1 1 0 -38z" fill="none" stroke="${PINK}" stroke-width="2" filter="GLOW"/>
<path d="M40 250 V90 L90 60 L140 90 V250 M140 250 V70 h120 V250 M260 250 V100 L300 80 L340 100 V250" fill="none" stroke="${INK}" stroke-opacity="0.25" stroke-width="1.2"/>
<rect x="165" y="125" width="70" height="125" fill="${AMBER}" opacity="0.18" filter="HALO"/>
<rect x="165" y="125" width="70" height="125" fill="none" stroke="${AMBER}" stroke-width="2" filter="GLOW"/>
<path d="M200 150 c-9 0 -12 8 -12 15 c0 6 3 10 5 12 l-10 6 c-6 4 -8 10 -8 20 v47 h50 v-47 c0 -10 -2 -16 -8 -20 l-10 -6 c2 -2 5 -6 5 -12 c0 -7 -3 -15 -12 -15z" fill="#07050a"/>
<g transform="rotate(-4 200 104)"><rect x="160" y="92" width="80" height="22" rx="3" fill="none" stroke="${PINK}" stroke-width="1.6" filter="GLOW"/>
<text x="200" y="108" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="13" letter-spacing="3" fill="${PINK}" filter="GLOW">LUA NOVA</text></g>
<line x1="0" y1="249" x2="400" y2="249" stroke="${AMBER}" stroke-opacity="0.4"/>`,

    // 2 — chave antiga e o gato de um olho
    key: () => `
${stars(3, 40)}
<circle cx="140" cy="120" r="60" fill="${AMBER}" opacity="0.12" filter="HALO"/>
<g fill="none" stroke="${AMBER}" stroke-width="2.4" filter="GLOW" stroke-linecap="round">
  <circle cx="110" cy="120" r="30"/><circle cx="110" cy="120" r="14"/>
  <path d="M96 106 l-10 -10 M124 106 l10 -10 M96 134 l-10 10 M124 134 l10 10"/>
  <path d="M140 120 H290 M250 120 v22 h10 v-14 h10 v18 h10 v-26"/>
</g>
<g transform="translate(318 150)">
  <path d="M0 60 c0 -22 6 -36 20 -42 l-6 -18 l14 10 h12 l14 -10 l-6 18 c14 6 20 20 20 42z" fill="#07050a" stroke="${INK}" stroke-opacity="0.5" stroke-width="1.4"/>
  <path d="M68 58 c18 -2 22 -18 10 -26" fill="none" stroke="${INK}" stroke-opacity="0.5" stroke-width="1.4"/>
  <circle cx="42" cy="30" r="3" fill="${PINK}" filter="GLOW"/>
  <path d="M22 28 l8 4 M22 32 l8 -4" stroke="${INK}" stroke-opacity="0.6" stroke-width="1.2"/>
</g>`,

    // 3 — máscara, vidro estilhaçado e champanhe
    mask: () => `
<g stroke="${INK}" stroke-opacity="0.25" stroke-width="1">
  <path d="M300 70 L400 20 M300 70 L400 90 M300 70 L360 0 M300 70 L400 160 M300 70 L250 0 M300 70 L230 140 M300 70 L330 180"/>
  <path d="M270 55 L320 40 L345 85 L310 110 L265 95z" fill="none"/>
</g>
<circle cx="170" cy="125" r="80" fill="${PINK}" opacity="0.10" filter="HALO"/>
<path d="M80 115 C100 80 150 85 170 110 C190 85 240 80 260 115 C245 150 205 160 170 135 C135 160 95 150 80 115z" fill="#0b070d" stroke="${PINK}" stroke-width="2.4" filter="GLOW"/>
<path d="M110 115 c10 -10 30 -10 38 4 c-12 10 -28 8 -38 -4z M192 119 c8 -14 28 -14 38 -4 c-10 12 -26 14 -38 4z" fill="#000" stroke="${PINK}" stroke-width="1.6"/>
<path d="M260 115 c20 -10 30 -30 26 -55 M262 112 c26 4 40 -8 48 -24" fill="none" stroke="${VIOLET}" stroke-width="1.6" filter="GLOW"/>
<g fill="none" stroke="${AMBER}" stroke-width="1.8" filter="GLOW"><path d="M62 160 l-14 40 h28 z M62 200 v30 M48 232 h28"/></g>
<circle cx="58" cy="180" r="1.6" fill="${AMBER}"/><circle cx="64" cy="172" r="1.2" fill="${AMBER}"/>`,

    // 4 — janela à chuva, vela, relâmpago
    window: () => `
${rain(19, 50, INK, 0.12)}
<path d="M120 250 V90 a80 80 0 0 1 160 0 V250" fill="#0a0a16" stroke="${VIOLET}" stroke-width="2.2" filter="GLOW"/>
<path d="M200 10 V250 M120 140 H280" stroke="${VIOLET}" stroke-opacity="0.6" stroke-width="1.4"/>
<path d="M240 30 l-16 40 h12 l-14 38" fill="none" stroke="${INK}" stroke-width="1.6" filter="GLOW" opacity="0.8"/>
${rain(41, 30, VIOLET, 0.35).replace(/<line/g, '<line clip-path="none"')}
<ellipse cx="200" cy="200" rx="40" ry="30" fill="${AMBER}" opacity="0.28" filter="HALO"/>
<rect x="192" y="200" width="16" height="40" rx="2" fill="#efe2cf" opacity="0.9"/>
<path d="M200 178 c7 8 7 16 0 22 c-7 -6 -7 -14 0 -22z" fill="${AMBER}" filter="GLOW"/>
<path d="M60 250 c0 -40 10 -60 30 -70 c-6 -10 -6 -26 6 -32 c12 -6 22 4 22 16 c0 8 -4 14 -8 16 c16 8 22 30 22 70z" fill="#050408"/>
<path d="M340 250 c0 -40 -10 -60 -30 -70 c6 -10 6 -26 -6 -32 c-12 -6 -22 4 -22 16 c0 8 4 14 8 16 c-16 8 -22 30 -22 70z" fill="#050408"/>`,

    // 5 — lua e corda de seda vermelha
    moon: () => `
${stars(11, 60)}
<circle cx="200" cy="110" r="70" fill="${PINK}" opacity="0.14" filter="HALO"/>
<circle cx="200" cy="110" r="62" fill="none" stroke="${INK}" stroke-opacity="0.18" stroke-width="1"/>
<path d="M222 52 a62 62 0 1 0 0 116 a48 48 0 1 1 0 -116z" fill="${INK}" opacity="0.92" filter="GLOW"/>
<path d="M0 210 C60 170 110 240 170 205 S260 160 300 200 S370 230 400 190" fill="none" stroke="${RED}" stroke-width="3" filter="GLOW"/>
<path d="M0 220 C60 180 110 250 170 215 S260 170 300 210 S370 240 400 200" fill="none" stroke="${RED}" stroke-opacity="0.5" stroke-width="1.4"/>
<text x="200" y="240" text-anchor="middle" font-family="'Cormorant Garamond', Georgia, serif" font-style="italic" font-size="18" letter-spacing="6" fill="${PINK}" filter="GLOW">lua</text>`,

    // 6 — venda de seda e velas
    silk: () => `
<g>${[60, 110, 300, 345].map((x, i) => `
  <ellipse cx="${x}" cy="${170 - i % 2 * 14}" rx="22" ry="22" fill="${AMBER}" opacity="0.22" filter="HALO"/>
  <rect x="${x - 6}" y="${176 - i % 2 * 14}" width="12" height="${60 + i % 2 * 14}" fill="#efe2cf" opacity="0.85"/>
  <path d="M${x} ${158 - i % 2 * 14} c5 6 5 12 0 17 c-5 -5 -5 -11 0 -17z" fill="${AMBER}" filter="GLOW"/>`).join("")}</g>
<path d="M30 95 C110 60 160 130 200 100 S300 60 370 100" fill="none" stroke="${PINK}" stroke-width="14" stroke-linecap="round" opacity="0.22" filter="HALO"/>
<path d="M30 95 C110 60 160 130 200 100 S300 60 370 100" fill="none" stroke="#1a0d14" stroke-width="12" stroke-linecap="round"/>
<path d="M30 95 C110 60 160 130 200 100 S300 60 370 100" fill="none" stroke="${PINK}" stroke-width="1.6" filter="GLOW"/>
<path d="M30 89 C110 54 160 124 200 94 S300 54 370 94" fill="none" stroke="${INK}" stroke-opacity="0.3" stroke-width="0.8"/>
<path d="M200 100 c-10 20 -30 40 -24 70 M204 102 c14 18 26 44 16 74" fill="none" stroke="${PINK}" stroke-width="1.6" filter="GLOW"/>
<path d="M150 210 c20 -8 30 8 50 0 s30 -8 50 0" fill="none" stroke="${RED}" stroke-width="2.4" filter="GLOW"/>`,

    // 7 — o fio vermelho em forma de coração, sobre o mar
    thread: () => `
${stars(23, 50)}
<g stroke="${INK}" stroke-opacity="0.18" fill="none">${[200, 214, 228, 242].map((y, i) => `<path d="M0 ${y} q25 -6 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" stroke-width="${1.2 - i * 0.2}"/>`).join("")}</g>
<circle cx="200" cy="105" r="70" fill="${RED}" opacity="0.12" filter="HALO"/>
<path d="M90 175 C120 175 140 160 150 140 C110 120 120 60 170 70 C190 74 200 92 200 100 C200 92 210 74 230 70 C280 60 290 120 250 140 C260 160 280 175 310 175" fill="none" stroke="${RED}" stroke-width="2.6" stroke-linecap="round" filter="GLOW"/>
<g fill="none" stroke="${INK}" stroke-width="1.8" filter="GLOW">
  <rect x="64" y="160" width="26" height="30" rx="12"/><path d="M70 160 v-12 a7 7 0 0 1 14 0 v12"/>
  <rect x="310" y="160" width="26" height="30" rx="12"/><path d="M316 160 v-12 a7 7 0 0 1 14 0 v12"/>
</g>
<path d="M68 172 h22 M310 172 h22" stroke="${RED}" stroke-width="3" filter="GLOW"/>`,

    // 8 — fotografias espalhadas e o fio partido
    letter: () => `
<g fill="#0e0b10" stroke="${INK}" stroke-opacity="0.55" stroke-width="1.4">
  <g transform="rotate(-12 110 100)"><rect x="60" y="55" width="100" height="80"/><rect x="68" y="63" width="84" height="56" fill="#17121a"/></g>
  <g transform="rotate(8 270 90)"><rect x="220" y="45" width="100" height="80"/><rect x="228" y="53" width="84" height="56" fill="#17121a"/></g>
  <g transform="rotate(-3 190 170)"><rect x="140" y="125" width="110" height="88"/><rect x="148" y="133" width="94" height="62" fill="#17121a"/></g>
</g>
<g fill="${INK}" opacity="0.35">
  <path d="M100 110 c0 -10 6 -14 10 -14 s10 4 10 14 l8 8 h-36z" transform="rotate(-12 110 100)"/>
  <path d="M260 100 c0 -10 6 -14 10 -14 s10 4 10 14 l8 8 h-36z" transform="rotate(8 270 90)"/>
  <path d="M185 182 c0 -10 6 -14 10 -14 s10 4 10 14 l8 8 h-36z" transform="rotate(-3 190 170)"/>
</g>
<circle cx="195" cy="168" r="18" fill="none" stroke="${RED}" stroke-width="2" filter="GLOW"/>
<path d="M20 220 C70 200 110 236 168 214" fill="none" stroke="${RED}" stroke-width="2.4" filter="GLOW"/>
<path d="M232 210 C290 230 330 196 380 214" fill="none" stroke="${RED}" stroke-width="2.4" filter="GLOW"/>
<path d="M168 214 l6 -4 M168 214 l5 4 M232 210 l-6 -4 M232 210 l-4 5" stroke="${RED}" stroke-width="1.4"/>
<text x="200" y="40" text-anchor="middle" font-family="'Space Mono', monospace" font-size="11" letter-spacing="4" fill="${PINK}" filter="GLOW">MARÇO</text>`,

    // 9 — armazém em chamas, guindastes
    fire: () => `
<rect x="0" y="0" width="400" height="250" fill="${RED}" opacity="0.06"/>
<g fill="none" stroke="${AMBER}" stroke-opacity="0.45" stroke-width="1.4">
  <path d="M20 250 V40 h50 M20 60 h70 l-20 30 M45 40 l25 20"/>
  <path d="M380 250 V60 h-40 M380 80 h-60 l14 24"/>
</g>
<path d="M60 250 V140 L130 100 L270 100 L340 140 V250z" fill="#09060a" stroke="${INK}" stroke-opacity="0.35" stroke-width="1.4"/>
<g fill="${AMBER}" opacity="0.3">${[100, 150, 200, 250, 300].map(x => `<rect x="${x - 8}" y="150" width="16" height="22"/>`).join("")}</g>
<ellipse cx="200" cy="220" rx="140" ry="50" fill="${RED}" opacity="0.35" filter="HALO"/>
<g filter="GLOW">
  <path d="M110 250 c-10 -30 10 -40 6 -70 c18 18 20 34 16 48 c8 -10 10 -24 6 -36 c22 20 26 46 18 58z" fill="${RED}"/>
  <path d="M180 250 c-14 -40 14 -60 8 -100 c26 26 28 50 22 70 c10 -14 14 -34 8 -50 c30 30 34 60 24 80z" fill="${AMBER}"/>
  <path d="M260 250 c-10 -30 10 -40 6 -64 c18 16 20 32 16 46 c8 -10 10 -22 6 -32 c20 18 24 40 16 50z" fill="${PINK}"/>
</g>
<g fill="${AMBER}">${[[150,120],[230,90],[280,130],[200,60],[120,150]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="1.6" opacity="0.8"/>`).join("")}</g>`,

    // 10 — livro aberto, rosas, ponte e lua nova
    book: () => `
${stars(31, 60)}
<path d="M30 140 Q200 30 370 140" fill="none" stroke="${INK}" stroke-opacity="0.25" stroke-width="1.6"/>
<path d="M30 140 H370 M60 140 V122 M100 140 V95 M140 140 V78 M180 140 V70 M220 140 V70 M260 140 V78 M300 140 V95 M340 140 V122" stroke="${INK}" stroke-opacity="0.18" stroke-width="1"/>
<circle cx="200" cy="40" r="14" fill="none" stroke="${INK}" stroke-opacity="0.5" stroke-width="1.2"/>
<ellipse cx="200" cy="200" rx="150" ry="40" fill="${PINK}" opacity="0.14" filter="HALO"/>
<g fill="#120c12" stroke="${PINK}" stroke-width="2" filter="GLOW">
  <path d="M200 225 C160 205 110 205 70 215 V160 C110 150 160 152 200 172z"/>
  <path d="M200 225 C240 205 290 205 330 215 V160 C290 150 240 152 200 172z"/>
</g>
<g stroke="${INK}" stroke-opacity="0.35" stroke-width="1">${[0,1,2,3].map(i => `<path d="M88 ${176 + i * 9} C120 ${170 + i * 9} 160 ${172 + i * 9} 188 ${184 + i * 9}"/><path d="M212 ${184 + i * 9} C240 ${172 + i * 9} 280 ${170 + i * 9} 312 ${176 + i * 9}"/>`).join("")}</g>
<g filter="GLOW">
  <circle cx="92" cy="150" r="12" fill="${RED}"/><path d="M86 150 a6 6 0 0 1 12 0 a4 4 0 0 1 -8 0" fill="none" stroke="#3a0010" stroke-width="1.4"/>
  <circle cx="312" cy="150" r="10" fill="${RED}"/><path d="M307 150 a5 5 0 0 1 10 0 a3 3 0 0 1 -6 0" fill="none" stroke="#3a0010" stroke-width="1.4"/>
</g>
<path d="M200 172 C210 150 240 140 260 120" fill="none" stroke="${RED}" stroke-width="2" filter="GLOW"/>
<circle cx="266" cy="114" r="8" fill="none" stroke="${AMBER}" stroke-width="2.4" filter="GLOW"/>
<circle cx="266" cy="106" r="3" fill="${RED}" filter="GLOW"/>`
  };

  // Prólogo — a lanterna, o livro de lendas e o fio de lã
  scenes.storm = () => `
${rain(53, 80, INK, 0.16)}
<path d="M300 0 l-18 46 h14 l-20 50" fill="none" stroke="${INK}" stroke-width="1.6" filter="GLOW" opacity="0.7"/>
<path d="M150 150 L360 60 L380 120 L170 175z" fill="${AMBER}" opacity="0.10" filter="HALO"/>
<path d="M150 150 L360 60 M170 175 L380 120" stroke="${AMBER}" stroke-opacity="0.25" stroke-width="1"/>
<g fill="none" stroke="${AMBER}" stroke-width="2" filter="GLOW" transform="rotate(-18 130 165)">
  <rect x="96" y="152" width="44" height="24" rx="4"/><path d="M140 150 l14 -6 v40 l-14 -6"/>
</g>
<g fill="#120c12" stroke="${PINK}" stroke-width="1.8" filter="GLOW">
  <path d="M200 228 C175 214 140 214 112 222 V188 C140 180 175 182 200 196z"/>
  <path d="M200 228 C225 214 260 214 288 222 V188 C260 180 225 182 200 196z"/>
</g>
<path d="M60 240 C90 200 120 250 160 214 S230 170 250 196" fill="none" stroke="${RED}" stroke-width="2.4" filter="GLOW"/>
<circle cx="250" cy="196" r="5" fill="none" stroke="${RED}" stroke-width="2" filter="GLOW"/>
<g fill="${AMBER}" opacity="0.8"><circle cx="62" cy="50" r="2"/><circle cx="74" cy="44" r="1.2"/></g>
<path d="M40 70 c10 -24 30 -24 40 0" fill="none" stroke="${INK}" stroke-opacity="0.3"/>`;

  // ---------- Ilustrações exclusivas de "Maré Negra" ----------
  const CYAN = "#48d1ff";

  // Capa & Prólogo — cais de Setúbal, contentores, objetiva da câmara e cartão SD
  scenes["mn-dock"] = () => `
${rain(61, 65, INK, 0.14)}
<g fill="none" stroke="${INK}" stroke-opacity="0.22" stroke-width="1.3">
  <path d="M25 220 V55 h65 M25 78 h85 l-26 32 M55 55 l30 23"/>
  <path d="M365 220 V70 h-50 M365 92 h-70 l20 26"/>
</g>
<g fill="#07070d" stroke="${CYAN}" stroke-opacity="0.35" stroke-width="1.2">
  <rect x="40" y="155" width="76" height="42"/><rect x="118" y="165" width="64" height="32"/>
  <rect x="278" y="160" width="80" height="37"/>
</g>
<g stroke="${CYAN}" stroke-opacity="0.22" fill="none">${[205, 218, 232, 244].map((y, i) => `<path d="M0 ${y} q30 -5 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke-width="${1.2 - i * 0.2}"/>`).join("")}</g>
<circle cx="200" cy="118" r="64" fill="${RED}" opacity="0.10" filter="HALO"/>
<circle cx="200" cy="118" r="54" fill="none" stroke="${PINK}" stroke-width="2" filter="GLOW"/>
<circle cx="200" cy="118" r="36" fill="none" stroke="${INK}" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="6 4"/>
<circle cx="200" cy="118" r="16" fill="none" stroke="${RED}" stroke-width="1.8" filter="GLOW"/>
<path d="M132 70 h14 v-14 M268 70 h-14 v-14 M132 166 h14 v14 M268 166 h-14 v14" fill="none" stroke="${INK}" stroke-opacity="0.6" stroke-width="1.4"/>
<circle cx="152" cy="76" r="3.5" fill="${RED}" filter="GLOW"/>
<text x="162" y="79" font-family="'Space Mono', monospace" font-size="9" letter-spacing="2" fill="${RED}" filter="GLOW">REC</text>
<g transform="translate(302 108) rotate(12)">
  <path d="M0 6 l6 -6 h22 v34 h-28 z" fill="#0b0812" stroke="${AMBER}" stroke-width="1.8" filter="GLOW"/>
  <line x1="6" y1="8" x2="6" y2="16" stroke="${AMBER}" stroke-width="1.4"/><line x1="11" y1="8" x2="11" y2="16" stroke="${AMBER}" stroke-width="1.4"/><line x1="16" y1="8" x2="16" y2="16" stroke="${AMBER}" stroke-width="1.4"/>
</g>`;

  // Cap. 1 — Lisboa à chuva, telemóvel e cartão SIM partido, faróis na rua
  scenes["mn-escape"] = () => `
${rain(17, 75, INK, 0.16)}
<g fill="none" stroke="${INK}" stroke-opacity="0.22" stroke-width="1.2">
  <path d="M20 250 V80 h70 V250 M90 250 V55 h85 V250 M225 250 V65 h75 V250 M300 250 V95 h80 V250"/>
  <rect x="110" y="75" width="16" height="24"/><rect x="140" y="75" width="16" height="24"/>
  <rect x="242" y="85" width="16" height="24"/><rect x="270" y="85" width="16" height="24"/>
</g>
<ellipse cx="160" cy="215" rx="34" ry="12" fill="${AMBER}" opacity="0.24" filter="HALO"/>
<ellipse cx="240" cy="215" rx="34" ry="12" fill="${AMBER}" opacity="0.24" filter="HALO"/>
<circle cx="160" cy="215" r="5" fill="${AMBER}" filter="GLOW"/>
<circle cx="240" cy="215" r="5" fill="${AMBER}" filter="GLOW"/>
<g transform="translate(172 62) rotate(-8)">
  <rect x="0" y="0" width="52" height="92" rx="8" fill="#0b0812" stroke="${PINK}" stroke-width="2" filter="GLOW"/>
  <path d="M10 18 L42 54 M38 22 L14 68" stroke="${RED}" stroke-width="1.6" filter="GLOW"/>
</g>
<g transform="translate(248 92) rotate(14)">
  <path d="M0 0 h18 l6 6 v14 h-24 z" fill="#0e0a14" stroke="${CYAN}" stroke-width="1.6" filter="GLOW"/>
  <path d="M8 -4 L16 26" stroke="${RED}" stroke-width="2.2" filter="GLOW"/>
</g>`;

  // Cap. 2 — estrada molhada para sul, luzes traseiras vermelhas na chuva
  scenes["mn-road"] = () => `
${rain(29, 80, INK, 0.16)}
${stars(7, 25)}
<path d="M185 110 L20 250 M215 110 L380 250" fill="none" stroke="${INK}" stroke-opacity="0.35" stroke-width="1.5"/>
<path d="M200 115 V132 M200 148 V172 M200 194 V228" stroke="${AMBER}" stroke-opacity="0.55" stroke-width="2" stroke-linecap="round"/>
<path d="M0 135 Q45 95 95 128 T185 115 M215 115 Q270 92 325 125 T400 130" fill="#050409" stroke="${INK}" stroke-opacity="0.2" stroke-width="1.2"/>
<ellipse cx="174" cy="148" rx="34" ry="12" fill="${RED}" opacity="0.26" filter="HALO"/>
<ellipse cx="226" cy="148" rx="34" ry="12" fill="${RED}" opacity="0.26" filter="HALO"/>
<path d="M160 152 h16 M224 152 h16" stroke="${RED}" stroke-width="4" stroke-linecap="round" filter="GLOW"/>
<path d="M158 152 c-28 24 -52 54 -76 98 M242 152 c28 24 52 54 76 98" fill="none" stroke="${RED}" stroke-opacity="0.38" stroke-width="2" filter="GLOW"/>
<path d="M168 140 l8 -14 h48 l8 14 z" fill="#07050a" stroke="${PINK}" stroke-opacity="0.5" stroke-width="1.4"/>`;

  // Cap. 3 — casa de pedra e vidro nas arribas, ondas e o cão Sombra
  scenes["mn-cliff"] = () => `
${stars(13, 45)}
<circle cx="82" cy="54" r="24" fill="${VIOLET}" opacity="0.18" filter="HALO"/>
<path d="M92 34 a24 24 0 1 0 0 40 a18 18 0 1 1 0 -40z" fill="${INK}" opacity="0.88" filter="GLOW"/>
<path d="M150 250 L185 170 L235 152 H400 V250z" fill="#07060b" stroke="${INK}" stroke-opacity="0.3" stroke-width="1.4"/>
<rect x="242" y="108" width="122" height="44" fill="#0a080f" stroke="${INK}" stroke-opacity="0.45" stroke-width="1.5"/>
<rect x="256" y="118" width="54" height="24" fill="${AMBER}" opacity="0.35" filter="HALO"/>
<rect x="256" y="118" width="54" height="24" fill="${AMBER}" fill-opacity="0.42" stroke="${AMBER}" stroke-width="1.8" filter="GLOW"/>
<rect x="322" y="118" width="28" height="24" fill="none" stroke="${PINK}" stroke-opacity="0.6" stroke-width="1.4"/>
<g stroke="${CYAN}" stroke-opacity="0.45" fill="none" filter="GLOW">
  <path d="M0 202 q28 -12 56 0 t56 0 t56 0" stroke-width="1.8"/>
  <path d="M0 222 q32 -10 64 0 t64 0 t40 -4" stroke-width="1.4" stroke-opacity="0.65"/>
  <path d="M0 240 q25 -8 50 0 t50 0 t50 0" stroke-width="1" stroke-opacity="0.4"/>
</g>
<g transform="translate(202 128)">
  <path d="M6 24 c0 -10 4 -16 10 -18 l-2 -8 l7 5 h6 l7 -5 l-2 8 c6 3 9 9 9 18z" fill="#050408" stroke="${INK}" stroke-opacity="0.55" stroke-width="1.2"/>
  <circle cx="24" cy="11" r="1.8" fill="${AMBER}" filter="GLOW"/>
</g>`;

  // Cap. 4 — guerra fria na cozinha: duas canecas de café e tensão elétrica
  scenes["mn-tension"] = () => `
${rain(43, 45, INK, 0.12)}
<line x1="30" y1="205" x2="370" y2="205" stroke="${INK}" stroke-opacity="0.35" stroke-width="1.6"/>
<ellipse cx="200" cy="112" rx="85" ry="50" fill="${PINK}" opacity="0.12" filter="HALO"/>
<path d="M122 205 c6 -34 18 -56 38 -66 c-8 -12 -6 -32 8 -40 c16 -8 30 6 30 22 c0 12 -6 20 -12 24 c14 10 20 26 22 60z" fill="#060409" stroke="${PINK}" stroke-opacity="0.55" stroke-width="1.5"/>
<path d="M278 205 c-6 -34 -18 -56 -38 -66 c8 -12 6 -32 -8 -40 c-16 -8 -30 6 -30 22 c0 12 6 20 12 24 c-14 10 -20 26 -22 60z" fill="#060409" stroke="${RED}" stroke-opacity="0.65" stroke-width="1.5"/>
<path d="M196 108 l8 -10 l-4 14 l8 -8" fill="none" stroke="${AMBER}" stroke-width="1.8" filter="GLOW"/>
<g fill="#0c0810" stroke="${AMBER}" stroke-width="1.8" filter="GLOW">
  <rect x="64" y="170" width="28" height="34" rx="3"/><path d="M92 178 h7 a6 6 0 0 1 0 14 h-7" fill="none"/>
  <rect x="308" y="170" width="28" height="34" rx="3"/><path d="M308 178 h-7 a6 6 0 0 0 0 14 h7" fill="none"/>
</g>
<g fill="none" stroke="${INK}" stroke-opacity="0.4" stroke-width="1.2">
  <path d="M74 164 c-4 -8 4 -14 0 -22 M82 164 c4 -8 -4 -14 0 -22"/>
  <path d="M318 164 c-4 -8 4 -14 0 -22 M326 164 c4 -8 -4 -14 0 -22"/>
</g>`;

  // Cap. 5 — tempestade sem luz: velas, brasas, vinho e renda negra
  scenes["mn-blackout"] = () => `
<path d="M325 0 l-16 44 h13 l-18 48" fill="none" stroke="${CYAN}" stroke-width="1.6" filter="GLOW" opacity="0.65"/>
<ellipse cx="200" cy="188" rx="120" ry="44" fill="${AMBER}" opacity="0.22" filter="HALO"/>
<g>${[[88, 170, 52], [116, 182, 40], [312, 174, 48]].map(([x, y, h]) => `
  <ellipse cx="${x}" cy="${y - 12}" rx="20" ry="18" fill="${AMBER}" opacity="0.24" filter="HALO"/>
  <rect x="${x - 7}" y="${y}" width="14" height="${h}" rx="2" fill="#f0dfc8" opacity="0.88"/>
  <path d="M${x} ${y - 20} c6 7 6 13 0 19 c-6 -6 -6 -12 0 -19z" fill="${AMBER}" filter="GLOW"/>`).join("")}</g>
<g fill="none" stroke="${PINK}" stroke-width="2" filter="GLOW">
  <path d="M168 128 c0 24 12 36 20 36 s20 -12 20 -36 z M188 164 v44 M172 208 h32"/>
  <path d="M172 146 c8 4 24 4 32 0" stroke="${RED}" stroke-width="2.4"/>
</g>
<path d="M140 232 C175 212 225 244 260 222 C285 206 320 228 355 214" fill="none" stroke="${RED}" stroke-width="2.4" filter="GLOW"/>
<path d="M140 238 C175 218 225 250 260 228 C285 212 320 234 355 220" fill="none" stroke="${PINK}" stroke-opacity="0.55" stroke-width="1.2"/>`;

  // Cap. 6 — maré cheia: vidro embaciado do duche, gotas e alerta no telefone satélite
  scenes["mn-shower"] = () => `
<rect x="65" y="18" width="270" height="214" rx="6" fill="#0d0a16" fill-opacity="0.7" stroke="${CYAN}" stroke-opacity="0.35" stroke-width="1.6"/>
<ellipse cx="190" cy="124" rx="90" ry="70" fill="${PINK}" opacity="0.14" filter="HALO"/>
<g stroke="${CYAN}" stroke-opacity="0.38" stroke-width="1.2" stroke-linecap="round">
  ${[[95,45,32],[120,70,48],[148,36,28],[230,52,44],[265,80,38],[292,42,30],[175,165,36],[245,155,42]].map(([x,y,l]) => `<line x1="${x}" y1="${y}" x2="${x}" y2="${y+l}"/><circle cx="${x}" cy="${y+l+3}" r="1.6" fill="${CYAN}"/>`).join("")}
</g>
<g fill="none" stroke="${PINK}" stroke-width="2.2" filter="GLOW" stroke-linecap="round">
  <path d="M155 152 c-10 -12 -14 -26 -10 -40 M166 146 v-44 M178 144 v-48 M190 148 v-42 M200 154 c6 -10 8 -20 6 -30"/>
  <path d="M155 152 c10 12 32 12 45 2"/>
</g>
<g transform="translate(274 148)">
  <rect x="0" y="18" width="32" height="54" rx="4" fill="#08060e" stroke="${INK}" stroke-opacity="0.6" stroke-width="1.4"/>
  <line x1="24" y1="18" x2="24" y2="-4" stroke="${INK}" stroke-opacity="0.7" stroke-width="2"/>
  <circle cx="16" cy="34" r="4" fill="${RED}" filter="GLOW"/>
  <path d="M16 4 a12 12 0 0 1 16 0 M12 -2 a18 18 0 0 1 24 0" fill="none" stroke="${RED}" stroke-width="1.4" filter="GLOW"/>
</g>`;

  // Cap. 7 — janela panorâmica virada ao mar e dois faróis no nevoeiro
  scenes["mn-glass"] = () => `
${stars(37, 40)}
${rain(51, 55, INK, 0.14)}
<rect x="34" y="24" width="332" height="178" fill="#070814" stroke="${VIOLET}" stroke-width="2" filter="GLOW"/>
<line x1="200" y1="24" x2="200" y2="202" stroke="${VIOLET}" stroke-opacity="0.45" stroke-width="1.4"/>
<g stroke="${CYAN}" stroke-opacity="0.3" fill="none">
  <path d="M36 164 q28 -8 56 0 t56 0 t56 0 t56 0 t56 0 t52 0"/>
  <path d="M36 182 q32 -6 64 0 t64 0 t64 0 t64 0 t72 0"/>
</g>
<circle cx="118" cy="116" r="48" fill="${PINK}" opacity="0.14" filter="HALO"/>
<path d="M88 202 c4 -30 14 -48 30 -56 c-6 -10 -4 -26 8 -32 c12 -6 22 4 22 18 c0 10 -4 16 -8 20 c12 8 18 22 20 50z" fill="#05040a" stroke="${PINK}" stroke-opacity="0.6" stroke-width="1.4"/>
<path d="M116 202 c4 -34 14 -54 32 -62 c-6 -12 -4 -28 10 -34 c14 -6 24 6 24 20 c0 10 -4 18 -10 22 c14 8 20 24 22 54z" fill="#06040c" stroke="${RED}" stroke-opacity="0.65" stroke-width="1.4"/>
<ellipse cx="290" cy="150" rx="22" ry="8" fill="${AMBER}" opacity="0.32" filter="HALO"/>
<ellipse cx="322" cy="150" rx="22" ry="8" fill="${AMBER}" opacity="0.32" filter="HALO"/>
<circle cx="290" cy="150" r="3" fill="${AMBER}" filter="GLOW"/>
<circle cx="322" cy="150" r="3" fill="${AMBER}" filter="GLOW"/>`;

  // Cap. 8 — cerco na falésia: clarão do flash da câmara e vidro partido
  scenes["mn-ambush"] = () => `
<circle cx="200" cy="118" r="88" fill="${INK}" opacity="0.24" filter="HALO"/>
<circle cx="200" cy="118" r="34" fill="${AMBER}" opacity="0.35" filter="HALO"/>
<g stroke="${INK}" stroke-width="2" filter="GLOW">
  <line x1="200" y1="22" x2="200" y2="214"/><line x1="104" y1="118" x2="296" y2="118"/>
  <line x1="132" y1="50" x2="268" y2="186"/><line x1="268" y1="50" x2="132" y2="186"/>
</g>
<g stroke="${CYAN}" stroke-opacity="0.5" stroke-width="1.2">
  <path d="M200 118 L40 20 M200 118 L360 30 M200 118 L30 190 M200 118 L370 205"/>
</g>
<circle cx="200" cy="118" r="10" fill="${INK}" filter="GLOW"/>
<g fill="${RED}" filter="GLOW">
  <path d="M74 182 c5 8 5 14 0 18 c-5 -4 -5 -10 0 -18z"/>
  <path d="M92 204 c4 6 4 11 0 14 c-4 -3 -4 -8 0 -14z"/>
  <path d="M326 176 c5 8 5 14 0 18 c-5 -4 -5 -10 0 -18z"/>
</g>`;

  // Cap. 9 — Setúbal de madrugada: armazém, sirenes azul e vermelho e envio das fotos
  scenes["mn-dawn"] = () => `
<ellipse cx="95" cy="175" rx="95" ry="50" fill="${CYAN}" opacity="0.22" filter="HALO"/>
<ellipse cx="305" cy="175" rx="95" ry="50" fill="${RED}" opacity="0.24" filter="HALO"/>
<path d="M40 250 V130 L120 96 H280 L360 130 V250z" fill="#08070d" stroke="${INK}" stroke-opacity="0.38" stroke-width="1.4"/>
<g fill="none" stroke="${INK}" stroke-opacity="0.25" stroke-width="1.2">
  <rect x="64" y="64" width="26" height="66"/><rect x="310" y="72" width="26" height="58"/>
</g>
<g transform="translate(178 122)">
  <rect x="0" y="0" width="44" height="74" rx="6" fill="#0c0a14" stroke="${CYAN}" stroke-width="1.8" filter="GLOW"/>
  <path d="M12 36 l8 8 l14 -16" fill="none" stroke="${CYAN}" stroke-width="2.2" filter="GLOW"/>
</g>
<g fill="none" stroke="${PINK}" stroke-width="1.8" filter="GLOW">
  <path d="M174 108 a34 34 0 0 1 52 0"/><path d="M158 92 a54 54 0 0 1 84 0"/><path d="M142 76 a74 74 0 0 1 116 0"/>
</g>`;

  // Cap. 10 — onde o mar começa: casa iluminada na arriba sob o céu estrelado e dois perfis juntos
  scenes["mn-horizon"] = () => `
${stars(71, 65)}
<circle cx="200" cy="64" r="36" fill="${PINK}" opacity="0.16" filter="HALO"/>
<circle cx="200" cy="64" r="22" fill="${INK}" opacity="0.9" filter="GLOW"/>
<path d="M0 218 L115 162 H285 L400 218 V250 H0z" fill="#07060b" stroke="${INK}" stroke-opacity="0.25" stroke-width="1.2"/>
<rect x="132" y="118" width="136" height="44" fill="#0b0812" stroke="${PINK}" stroke-opacity="0.55" stroke-width="1.5"/>
<rect x="150" y="126" width="100" height="28" fill="${AMBER}" opacity="0.34" filter="HALO"/>
<rect x="150" y="126" width="100" height="28" fill="${AMBER}" fill-opacity="0.38" stroke="${AMBER}" stroke-width="1.8" filter="GLOW"/>
<path d="M188 154 v-14 c0 -4 3 -7 6 -7 s6 3 6 7 v14 M200 154 v-16 c0 -4 3 -7 6 -7 s6 3 6 7 v16" fill="#09060c"/>
<g stroke="${CYAN}" stroke-opacity="0.4" fill="none" filter="GLOW">
  <path d="M0 226 q30 -8 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke-width="1.6"/>
  <path d="M0 242 q30 -6 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke-width="1.1"/>
</g>`;

  // ---------- Ilustrações exclusivas de "Fogo Frio" ----------
  const GOLD = "#ffcf6e";

  // Prólogo — trovoada seca no Alentejo, bala de metal na bandeja e linha de sutura
  scenes["ff-storm"] = () => `
${stars(19, 30)}
<path d="M310 0 l-22 52 h16 l-26 62" fill="none" stroke="${GOLD}" stroke-width="2" filter="GLOW" opacity="0.85"/>
<path d="M90 0 l-14 34 h10 l-16 42" fill="none" stroke="${INK}" stroke-width="1.3" filter="GLOW" opacity="0.5"/>
<path d="M0 215 Q80 185 160 205 T320 198 T400 212 V250 H0z" fill="#08060a" stroke="${INK}" stroke-opacity="0.22" stroke-width="1.2"/>
<ellipse cx="200" cy="158" rx="96" ry="26" fill="#0d0912" stroke="${INK}" stroke-opacity="0.5" stroke-width="1.6"/>
<ellipse cx="200" cy="158" rx="74" ry="18" fill="${RED}" opacity="0.14" filter="HALO"/>
<path d="M188 152 h18 c6 0 10 3 10 6 s-4 6 -10 6 h-18 z" fill="${AMBER}" stroke="${GOLD}" stroke-width="1.6" filter="GLOW"/>
<path d="M142 158 C160 144 176 172 192 158 M218 158 C236 144 252 170 272 154" fill="none" stroke="${RED}" stroke-width="2" filter="GLOW"/>
<g fill="${RED}" filter="GLOW">
  <circle cx="164" cy="166" r="2.6"/><circle cx="242" cy="164" r="2"/>
</g>`;

  // Capa & Cap. 1 — Herdade do Corvo no montado, sobreiros e a égua Bruma
  scenes["ff-herdade"] = () => `
${stars(47, 50)}
<circle cx="322" cy="58" r="28" fill="${AMBER}" opacity="0.2" filter="HALO"/>
<circle cx="322" cy="58" r="18" fill="${AMBER}" opacity="0.85" filter="GLOW"/>
<path d="M0 200 Q110 170 210 185 T400 178 V250 H0z" fill="#08060a" stroke="${INK}" stroke-opacity="0.22" stroke-width="1.2"/>
<path d="M150 182 V128 L230 112 L310 128 V182z" fill="#0c0910" stroke="${INK}" stroke-opacity="0.55" stroke-width="1.5"/>
<line x1="150" y1="176" x2="310" y2="176" stroke="${CYAN}" stroke-opacity="0.55" stroke-width="2"/>
<rect x="182" y="142" width="24" height="22" fill="${AMBER}" fill-opacity="0.45" stroke="${AMBER}" stroke-width="1.6" filter="GLOW"/>
<rect x="254" y="142" width="24" height="22" fill="${AMBER}" fill-opacity="0.45" stroke="${AMBER}" stroke-width="1.6" filter="GLOW"/>
<rect x="220" y="146" width="20" height="36" fill="#07050a" stroke="${PINK}" stroke-opacity="0.6" stroke-width="1.4"/>
<g fill="#060509" stroke="${INK}" stroke-opacity="0.35" stroke-width="1.3">
  <path d="M52 210 v-42 m0 0 c-24 -6 -28 -28 -6 -36 c14 -14 38 -6 36 14 c14 8 8 24 -12 24z"/>
  <path d="M356 204 v-34 m0 0 c-18 -4 -20 -22 -4 -28 c10 -10 28 -4 26 12 c10 6 6 18 -10 18z"/>
</g>
<g transform="translate(88 168)" fill="#07050a" stroke="${PINK}" stroke-opacity="0.7" stroke-width="1.5" filter="GLOW">
  <path d="M8 42 v-22 c0 -8 10 -12 22 -12 l12 -10 l6 4 l-4 10 c4 4 4 10 2 14 v16 h-6 v-14 h-24 v14 z"/>
</g>`;

  // Cap. 2 — sedã preto na praça da vila e cartão branco com número
  scenes["ff-car"] = () => `
<g fill="none" stroke="${INK}" stroke-opacity="0.22" stroke-width="1.2">
  <path d="M20 210 V110 h75 V210 M95 210 V95 L145 75 L195 95 V210 M295 210 V115 h85 V210"/>
  <rect x="137" y="112" width="16" height="28" rx="8"/>
</g>
<ellipse cx="145" cy="182" rx="90" ry="18" fill="${RED}" opacity="0.14" filter="HALO"/>
<path d="M62 182 l18 -26 h104 l26 26 z" fill="#09070d" stroke="${INK}" stroke-opacity="0.55" stroke-width="1.6"/>
<circle cx="96" cy="184" r="11" fill="#060409" stroke="${PINK}" stroke-width="1.6" filter="GLOW"/>
<circle cx="180" cy="184" r="11" fill="#060409" stroke="${PINK}" stroke-width="1.6" filter="GLOW"/>
<circle cx="206" cy="174" r="4" fill="${AMBER}" filter="GLOW"/>
<g transform="translate(232 68) rotate(8)">
  <rect x="0" y="0" width="118" height="68" rx="4" fill="#130e18" stroke="${PINK}" stroke-width="2" filter="GLOW"/>
  <line x1="18" y1="26" x2="98" y2="26" stroke="${INK}" stroke-opacity="0.65" stroke-width="1.6"/>
  <line x1="28" y1="42" x2="88" y2="42" stroke="${RED}" stroke-width="1.8" filter="GLOW"/>
</g>`;

  // Cap. 3 — portões altos de ferro da herdade sob o céu estrelado do Alentejo
  scenes["ff-gate"] = () => `
${stars(63, 75)}
<circle cx="200" cy="70" r="34" fill="${VIOLET}" opacity="0.16" filter="HALO"/>
<path d="M210 46 a24 24 0 1 0 0 46 a18 18 0 1 1 0 -46z" fill="${INK}" opacity="0.88" filter="GLOW"/>
<g fill="#08060c" stroke="${INK}" stroke-opacity="0.45" stroke-width="1.6">
  <rect x="58" y="88" width="24" height="162"/><rect x="318" y="88" width="24" height="162"/>
</g>
<g stroke="${PINK}" stroke-width="1.8" filter="GLOW" fill="none">
  <path d="M82 108 Q140 82 198 112 V250 M318 108 Q260 82 202 112 V250"/>
  ${[102,122,142,162,182,218,238,258,278,298].map(x => `<line x1="${x}" y1="106" x2="${x}" y2="250" stroke-opacity="0.6"/>`).join("")}
  <line x1="82" y1="168" x2="318" y2="168" stroke-opacity="0.8"/>
</g>
<circle cx="200" cy="168" r="7" fill="#09060d" stroke="${AMBER}" stroke-width="2" filter="GLOW"/>`;

  // Cap. 4 — alpendre quente à noite: candeeiro de parede, mesa e estrelas
  scenes["ff-porch"] = () => `
${stars(29, 65)}
<path d="M0 44 H400 M68 44 V250 M332 44 V250" stroke="${INK}" stroke-opacity="0.32" stroke-width="2"/>
<ellipse cx="200" cy="94" rx="84" ry="52" fill="${AMBER}" opacity="0.22" filter="HALO"/>
<path d="M186 78 h28 l6 26 h-40 z" fill="#17100b" stroke="${AMBER}" stroke-width="2" filter="GLOW"/>
<circle cx="200" cy="96" r="6" fill="${GOLD}" filter="GLOW"/>
<path d="M90 220 H310" stroke="${INK}" stroke-opacity="0.45" stroke-width="2"/>
<g fill="none" stroke="${PINK}" stroke-width="1.8" filter="GLOW">
  <path d="M150 220 v-28 c0 -6 4 -10 12 -10 s12 4 12 10 v28"/>
  <path d="M226 220 v-28 c0 -6 4 -10 12 -10 s12 4 12 10 v28"/>
</g>
<path d="M126 196 C158 176 242 176 274 196" fill="none" stroke="${RED}" stroke-opacity="0.55" stroke-width="1.4" stroke-dasharray="4 4"/>`;

  // Cap. 5 — tanque de pedra debaixo das oliveiras com água fresca e reflexos néon
  scenes["ff-tank"] = () => `
<g fill="#06070b" stroke="${INK}" stroke-opacity="0.26" stroke-width="1.3">
  <path d="M0 78 C55 24 135 28 172 68 C135 88 68 92 0 78z"/>
  <path d="M400 72 C345 20 265 26 228 66 C265 86 332 90 400 72z"/>
</g>
<rect x="46" y="128" width="308" height="96" rx="4" fill="#071019" stroke="${INK}" stroke-opacity="0.5" stroke-width="2"/>
<ellipse cx="200" cy="176" rx="124" ry="30" fill="${CYAN}" opacity="0.18" filter="HALO"/>
<g stroke="${CYAN}" stroke-width="1.6" fill="none" filter="GLOW">
  <path d="M62 158 q28 -7 56 0 t56 0 t56 0 t56 0 t52 0"/>
  <path d="M62 180 q32 -6 64 0 t64 0 t64 0 t64 0 t20 0" stroke-opacity="0.7"/>
  <path d="M74 202 q26 -5 52 0 t52 0 t52 0 t52 0 t40 0" stroke-opacity="0.45"/>
</g>
<path d="M354 114 h-36 v14" fill="none" stroke="${INK}" stroke-opacity="0.6" stroke-width="2.4"/>
<path d="M318 128 c0 16 -4 26 -2 38" fill="none" stroke="${CYAN}" stroke-width="2.2" filter="GLOW"/>
<circle cx="198" cy="172" r="24" fill="none" stroke="${PINK}" stroke-width="1.6" filter="GLOW" opacity="0.75"/>
<circle cx="198" cy="172" r="42" fill="none" stroke="${PINK}" stroke-opacity="0.35" stroke-width="1.2"/>`;

  // Cap. 6 — noite de verão no quarto: candeeiro quente, lençóis e renda negra
  scenes["ff-candle"] = () => `
${stars(33, 35)}
<rect x="40" y="24" width="96" height="122" fill="#07060f" stroke="${INK}" stroke-opacity="0.32" stroke-width="1.5"/>
<line x1="88" y1="24" x2="88" y2="146" stroke="${INK}" stroke-opacity="0.25" stroke-width="1.2"/>
<ellipse cx="298" cy="126" rx="68" ry="62" fill="${AMBER}" opacity="0.24" filter="HALO"/>
<path d="M276 116 h44 l8 34 h-60 z" fill="#1b110c" stroke="${AMBER}" stroke-width="2" filter="GLOW"/>
<line x1="298" y1="150" x2="298" y2="188" stroke="${AMBER}" stroke-width="2"/>
<line x1="280" y1="188" x2="316" y2="188" stroke="${AMBER}" stroke-width="2"/>
<path d="M24 218 C92 178 158 232 232 198 S338 176 382 212" fill="none" stroke="${PINK}" stroke-width="2.6" filter="GLOW"/>
<path d="M24 230 C92 190 158 244 232 210 S338 188 382 224" fill="none" stroke="${RED}" stroke-opacity="0.6" stroke-width="1.5"/>`;

  // Cap. 7 — chuva nas cavalariças: lanterna amarela, feno e telhado à chuva
  scenes["ff-stables"] = () => `
${rain(77, 80, INK, 0.16)}
<path d="M24 106 L200 32 L376 106" fill="none" stroke="${INK}" stroke-opacity="0.45" stroke-width="2"/>
<path d="M46 106 V250 M354 106 V250 M120 106 V250 M280 106 V250" stroke="${INK}" stroke-opacity="0.22" stroke-width="1.4"/>
<ellipse cx="200" cy="128" rx="76" ry="60" fill="${AMBER}" opacity="0.24" filter="HALO"/>
<g fill="none" stroke="${AMBER}" stroke-width="2" filter="GLOW">
  <line x1="200" y1="34" x2="200" y2="88"/>
  <rect x="184" y="88" width="32" height="44" rx="6"/>
  <path d="M200 102 c5 6 5 12 0 18 c-5 -6 -5 -12 0 -18z" fill="${GOLD}"/>
</g>
<path d="M94 250 C128 196 176 206 200 220 C224 206 272 196 306 250z" fill="#110b0c" stroke="${PINK}" stroke-width="1.8" filter="GLOW"/>`;

  // Cap. 8 — fogo no olival: árvores em silhueta, chamas e feixe branco dos faróis
  scenes["ff-fire"] = () => `
<ellipse cx="200" cy="210" rx="165" ry="62" fill="${RED}" opacity="0.34" filter="HALO"/>
<path d="M0 198 L250 112 L250 176 L0 236z" fill="${INK}" opacity="0.16" filter="HALO"/>
<g filter="GLOW">
  <path d="M62 250 c-12 -34 12 -52 6 -88 c22 22 24 44 18 62 c10 -12 12 -28 6 -44 c26 24 30 52 20 70z" fill="${RED}"/>
  <path d="M168 250 c-14 -42 14 -64 8 -108 c28 28 30 54 22 76 c12 -16 14 -36 8 -54 c32 32 36 66 26 86z" fill="${AMBER}"/>
  <path d="M286 250 c-12 -34 12 -48 6 -82 c22 20 24 42 18 58 c10 -12 12 -26 6 -40 c24 22 28 48 18 64z" fill="${PINK}"/>
</g>
<g fill="#080508" stroke="${INK}" stroke-opacity="0.35" stroke-width="1.4">
  <path d="M126 250 v-84 m0 0 c-26 -8 -30 -34 -6 -44 c18 -16 44 -8 42 18 c16 10 8 28 -14 28z"/>
  <path d="M332 250 v-74 m0 0 c-22 -6 -26 -28 -4 -36 c14 -14 36 -6 34 14 c14 8 8 22 -12 22z"/>
</g>`;

  // Cap. 9 — contas fechadas: caderno aberto, chave e amanhecer sobre o montado
  scenes["ff-dawn"] = () => `
<ellipse cx="200" cy="196" rx="160" ry="52" fill="${AMBER}" opacity="0.22" filter="HALO"/>
<path d="M0 205 Q100 178 200 192 T400 184 V250 H0z" fill="#09070b" stroke="${AMBER}" stroke-opacity="0.35" stroke-width="1.4"/>
<g fill="#100b13" stroke="${PINK}" stroke-width="2" filter="GLOW">
  <path d="M200 176 C168 160 128 160 96 168 V112 C128 104 168 106 200 122z"/>
  <path d="M200 176 C232 160 272 160 304 168 V112 C272 104 232 106 200 122z"/>
</g>
<g stroke="${INK}" stroke-opacity="0.35" stroke-width="1">
  ${[0,1,2,3].map(i => `<path d="M112 ${126+i*10} h68 M220 ${126+i*10} h68"/>`).join("")}
</g>
<g fill="none" stroke="${GOLD}" stroke-width="2.2" filter="GLOW">
  <circle cx="200" cy="68" r="14"/><path d="M200 82 v28 m0 -10 h10 m-10 8 h8"/>
</g>`;

  // Cap. 10 — primeira chuva de outono: janela quente da herdade com fumo da lareira e gotas
  scenes["ff-rain"] = () => `
${rain(89, 75, CYAN, 0.24)}
<path d="M0 212 Q120 186 240 198 T400 192 V250 H0z" fill="#07060a" stroke="${INK}" stroke-opacity="0.24" stroke-width="1.2"/>
<path d="M108 202 V124 L200 94 L292 124 V202z" fill="#0b0810" stroke="${PINK}" stroke-opacity="0.55" stroke-width="1.6"/>
<rect x="242" y="88" width="16" height="32" fill="#0b0810" stroke="${INK}" stroke-opacity="0.45" stroke-width="1.3"/>
<path d="M250 86 c-6 -14 8 -22 2 -36 c-4 -10 10 -18 6 -30" fill="none" stroke="${INK}" stroke-opacity="0.45" stroke-width="1.6"/>
<rect x="148" y="138" width="104" height="40" fill="${AMBER}" opacity="0.35" filter="HALO"/>
<rect x="148" y="138" width="104" height="40" fill="${AMBER}" fill-opacity="0.4" stroke="${AMBER}" stroke-width="2" filter="GLOW"/>
<path d="M188 178 v-18 c0 -5 4 -8 7 -8 s7 3 7 8 v18 M202 178 v-20 c0 -5 4 -8 7 -8 s7 3 7 8 v20" fill="#0a070d"/>`;

  // ---------- Ilustrações exclusivas de "Chave de Ferro" ----------

  // Prólogo — nevoeiro cerrado em Sintra, chave de ferro caída e gotas de sangue
  scenes["cf-fog"] = () => `
${rain(93, 60, INK, 0.14)}
<g fill="#06070c" stroke="${INK}" stroke-opacity="0.2" stroke-width="1.2">
  <path d="M20 250 L48 72 L76 250 M78 250 L108 98 L138 250 M265 250 L295 82 L325 250 M322 250 L356 64 L390 250"/>
</g>
<ellipse cx="200" cy="186" rx="180" ry="34" fill="${INK}" opacity="0.08" filter="HALO"/>
<ellipse cx="200" cy="148" rx="70" ry="38" fill="${VIOLET}" opacity="0.14" filter="HALO"/>
<g fill="none" stroke="${INK}" stroke-width="2.4" filter="GLOW" stroke-linecap="round" transform="rotate(-12 200 148)">
  <circle cx="136" cy="148" r="24"/><circle cx="136" cy="148" r="10"/>
  <path d="M160 148 H274 M236 148 v20 h10 v-12 h10 v16 h10 v-24"/>
</g>
<g fill="${RED}" filter="GLOW">
  <circle cx="242" cy="196" r="3.2"/><circle cx="258" cy="204" r="2.2"/><circle cx="230" cy="206" r="1.8"/>
</g>`;

  // Capa & Cap. 1 — Palacete das Camélias no nevoeiro da serra com camélias néon
  scenes["cf-palace"] = () => `
${stars(57, 45)}
<circle cx="92" cy="52" r="26" fill="${VIOLET}" opacity="0.18" filter="HALO"/>
<path d="M102 32 a22 22 0 1 0 0 38 a17 17 0 1 1 0 -38z" fill="${INK}" opacity="0.88" filter="GLOW"/>
<path d="M84 228 V116 L112 90 L140 116 V228 M140 228 V96 H260 V228 M260 228 V116 L288 90 L316 116 V228" fill="#09070f" stroke="${INK}" stroke-opacity="0.45" stroke-width="1.4"/>
<g fill="${AMBER}" fill-opacity="0.42" stroke="${AMBER}" stroke-width="1.4" filter="GLOW">
  <rect x="162" y="116" width="18" height="28" rx="9"/><rect x="191" y="116" width="18" height="28" rx="9"/><rect x="220" y="116" width="18" height="28" rx="9"/>
  <rect x="188" y="176" width="24" height="52" rx="12" fill="#0a070f" stroke="${PINK}"/>
</g>
<g filter="GLOW">
  <circle cx="72" cy="208" r="10" fill="${RED}"/><circle cx="96" cy="222" r="8" fill="${PINK}"/>
  <circle cx="328" cy="210" r="10" fill="${RED}"/><circle cx="304" cy="222" r="8" fill="${PINK}"/>
</g>
<ellipse cx="200" cy="236" rx="190" ry="20" fill="${VIOLET}" opacity="0.16" filter="HALO"/>`;

  // Cap. 2 — a décima segunda porta de ferro sob a escada e o gato preto Nero
  scenes["cf-door"] = () => `
<path d="M0 108 L260 18 V44 L0 134z" fill="#08060c" stroke="${INK}" stroke-opacity="0.3" stroke-width="1.4"/>
<path d="M134 250 V126 a66 66 0 0 1 132 0 V250z" fill="#0a0810" stroke="${VIOLET}" stroke-width="2.2" filter="GLOW"/>
<g stroke="${INK}" stroke-opacity="0.4" stroke-width="1.4">
  <line x1="134" y1="158" x2="266" y2="158"/><line x1="134" y1="204" x2="266" y2="204"/>
  <circle cx="242" cy="180" r="5" fill="none" stroke="${AMBER}" stroke-width="1.8" filter="GLOW"/>
  <path d="M242 185 v10" stroke="${AMBER}" stroke-width="1.8" filter="GLOW"/>
</g>
<g transform="translate(88 188)">
  <path d="M4 60 c0 -20 6 -34 18 -38 l-5 -16 l12 9 h10 l12 -9 l-5 16 c12 4 18 18 18 38z" fill="#050408" stroke="${INK}" stroke-opacity="0.5" stroke-width="1.3"/>
  <circle cx="24" cy="28" r="2.4" fill="${GOLD}" filter="GLOW"/><circle cx="40" cy="28" r="2.4" fill="${GOLD}" filter="GLOW"/>
</g>`;

  // Cap. 3 — planta arquitetónica de 1894 com a galeria oculta marcada a vermelho
  scenes["cf-blueprint"] = () => `
<rect x="34" y="26" width="332" height="198" rx="3" fill="#09101d" stroke="${CYAN}" stroke-opacity="0.55" stroke-width="1.8" filter="GLOW"/>
<g stroke="${CYAN}" stroke-opacity="0.22" stroke-width="0.8">
  ${[74,114,154,194,234,274,314].map(x => `<line x1="${x}" y1="26" x2="${x}" y2="224"/>`).join("")}
  ${[66,106,146,186].map(y => `<line x1="34" y1="${y}" x2="366" y2="${y}"/>`).join("")}
</g>
<g fill="none" stroke="${INK}" stroke-opacity="0.7" stroke-width="1.6">
  <rect x="76" y="58" width="144" height="118"/><line x1="148" y1="58" x2="148" y2="176"/><line x1="76" y1="116" x2="220" y2="116"/>
</g>
<path d="M220 132 H334 V162 H220 z" fill="${RED}" fill-opacity="0.16" stroke="${RED}" stroke-width="2.2" stroke-dasharray="6 4" filter="GLOW"/>
<text x="277" y="151" text-anchor="middle" font-family="'Space Mono', monospace" font-size="10" letter-spacing="2" fill="${RED}" filter="GLOW">1894</text>`;

  // Cap. 4 — lareira acesa na biblioteca, dois copos de vinho e o gato Nero
  scenes["cf-hearth"] = () => `
<rect x="86" y="70" width="228" height="180" fill="#09070d" stroke="${INK}" stroke-opacity="0.4" stroke-width="1.8"/>
<path d="M126 250 V142 a74 74 0 0 1 148 0 V250z" fill="#050408" stroke="${AMBER}" stroke-opacity="0.6" stroke-width="1.8"/>
<ellipse cx="200" cy="212" rx="68" ry="34" fill="${RED}" opacity="0.32" filter="HALO"/>
<g filter="GLOW">
  <path d="M172 246 c-8 -24 8 -36 4 -58 c14 14 16 28 12 40 c8 -10 10 -22 6 -32 c18 18 20 38 14 50z" fill="${AMBER}"/>
  <path d="M206 246 c-6 -18 6 -28 4 -44 c12 10 14 22 10 30 c12 10 14 24 8 34z" fill="${RED}"/>
</g>
<g fill="none" stroke="${PINK}" stroke-width="1.8" filter="GLOW">
  <path d="M52 178 c0 16 8 24 14 24 s14 -8 14 -24 z M66 202 v34 M54 236 h24"/>
  <path d="M320 178 c0 16 8 24 14 24 s14 -8 14 -24 z M334 202 v34 M322 236 h24"/>
</g>`;

  // Cap. 5 — estufa de vidro à chuva com camélias vermelhas e vapor
  scenes["cf-greenhouse"] = () => `
${rain(31, 65, CYAN, 0.22)}
<path d="M56 250 V118 a144 92 0 0 1 288 0 V250" fill="#080c14" stroke="${CYAN}" stroke-opacity="0.55" stroke-width="2" filter="GLOW"/>
<path d="M200 26 V250 M122 48 V250 M278 48 V250 M56 146 H344" stroke="${CYAN}" stroke-opacity="0.28" stroke-width="1.2"/>
<ellipse cx="200" cy="176" rx="92" ry="44" fill="${PINK}" opacity="0.16" filter="HALO"/>
<g filter="GLOW">
  <circle cx="128" cy="186" r="14" fill="${RED}"/><circle cx="152" cy="204" r="11" fill="${PINK}"/>
  <circle cx="272" cy="182" r="14" fill="${RED}"/><circle cx="248" cy="202" r="10" fill="${INK}" opacity="0.85"/>
</g>
<path d="M168 250 c4 -26 12 -42 26 -48 c-4 -8 -2 -20 6 -24 c8 -4 16 4 16 14 c0 6 -2 12 -6 14 c10 6 14 18 16 44z" fill="#06040a" stroke="${PINK}" stroke-opacity="0.55" stroke-width="1.3"/>`;

  // Cap. 6 — meia-noite na biblioteca e no quarto: candeeiro quente e lençóis
  scenes["cf-bed"] = () => `
${stars(41, 45)}
<ellipse cx="200" cy="146" rx="116" ry="56" fill="${PINK}" opacity="0.14" filter="HALO"/>
<g stroke="${AMBER}" stroke-width="1.8" filter="GLOW" fill="none">
  <ellipse cx="104" cy="134" rx="26" ry="22" fill="${AMBER}" opacity="0.16" filter="HALO"/>
  <rect x="96" y="138" width="16" height="46" rx="2" fill="#efe2cf" stroke="none" opacity="0.88"/>
  <path d="M104 116 c6 7 6 13 0 19 c-6 -6 -6 -12 0 -19z" fill="${AMBER}" stroke="none"/>
  <rect x="288" y="144" width="16" height="40" rx="2" fill="#efe2cf" stroke="none" opacity="0.88"/>
  <path d="M296 122 c6 7 6 13 0 19 c-6 -6 -6 -12 0 -19z" fill="${AMBER}" stroke="none"/>
</g>
<path d="M20 210 C90 170 155 228 220 194 S330 168 385 206" fill="none" stroke="${PINK}" stroke-width="2.6" filter="GLOW"/>
<path d="M20 224 C90 184 155 242 220 208 S330 182 385 220" fill="none" stroke="${RED}" stroke-opacity="0.65" stroke-width="1.6"/>`;

  // Cap. 7 — atrás do ferro: caixas de arte na cave e carta de Lyon
  scenes["cf-cellar"] = () => `
<path d="M40 250 V110 a160 88 0 0 1 320 0 V250" fill="#08070e" stroke="${INK}" stroke-opacity="0.3" stroke-width="1.6"/>
<g fill="#0d0a12" stroke="${AMBER}" stroke-opacity="0.55" stroke-width="1.5">
  <rect x="64" y="142" width="92" height="78"/><line x1="64" y1="142" x2="156" y2="220"/><line x1="156" y1="142" x2="64" y2="220"/>
  <rect x="248" y="152" width="84" height="68"/><line x1="248" y1="152" x2="332" y2="220"/>
</g>
<g transform="translate(154 96) rotate(-6)">
  <rect x="0" y="0" width="96" height="64" rx="3" fill="#150f19" stroke="${PINK}" stroke-width="2" filter="GLOW"/>
  <path d="M0 0 L48 36 L96 0" fill="none" stroke="${PINK}" stroke-width="1.6" filter="GLOW"/>
  <circle cx="48" cy="36" r="6" fill="${RED}" filter="GLOW"/>
</g>`;

  // Cap. 8 — visita de inverno: faróis no temporal e duas sombras frente a frente
  scenes["cf-key"] = () => `
${rain(67, 85, INK, 0.18)}
<ellipse cx="120" cy="192" rx="46" ry="18" fill="${AMBER}" opacity="0.28" filter="HALO"/>
<ellipse cx="280" cy="192" rx="46" ry="18" fill="${AMBER}" opacity="0.28" filter="HALO"/>
<circle cx="120" cy="192" r="6" fill="${AMBER}" filter="GLOW"/>
<circle cx="280" cy="192" r="6" fill="${AMBER}" filter="GLOW"/>
<path d="M168 92 h64 v84 h-64 z" fill="#07050b" stroke="${RED}" stroke-width="2" filter="GLOW"/>
<path d="M196 122 v24 M204 122 v24" stroke="${RED}" stroke-width="2.2" filter="GLOW"/>
<path d="M120 192 L176 134 M280 192 L224 134" stroke="${AMBER}" stroke-opacity="0.24" stroke-width="1.4"/>`;

  // Cap. 9 — labirinto de pedra: arco da galeria subterrânea e sirenes azuis lá fora
  scenes["cf-tunnel"] = () => `
<ellipse cx="200" cy="126" rx="110" ry="70" fill="${CYAN}" opacity="0.16" filter="HALO"/>
<g fill="none" stroke="${INK}" stroke-opacity="0.45" stroke-width="1.8">
  <path d="M40 250 V120 a160 110 0 0 1 320 0 V250"/>
  <path d="M88 250 V132 a112 78 0 0 1 224 0 V250" stroke-opacity="0.35"/>
  <path d="M136 250 V146 a64 46 0 0 1 128 0 V250" stroke="${CYAN}" stroke-opacity="0.65" filter="GLOW"/>
</g>
<ellipse cx="152" cy="156" rx="34" ry="22" fill="${CYAN}" opacity="0.25" filter="HALO"/>
<ellipse cx="248" cy="156" rx="34" ry="22" fill="${RED}" opacity="0.25" filter="HALO"/>
<circle cx="200" cy="176" r="14" fill="none" stroke="${GOLD}" stroke-width="2.2" filter="GLOW"/>
<path d="M200 190 v28 m0 -10 h10 m-10 8 h8" stroke="${GOLD}" stroke-width="2.2" filter="GLOW"/>`;

  // Cap. 10 — portadas abertas ao sol frio de inverno na serra de Sintra
  scenes["cf-sunlight"] = () => `
<circle cx="200" cy="86" r="56" fill="${GOLD}" opacity="0.24" filter="HALO"/>
<circle cx="200" cy="86" r="24" fill="${GOLD}" opacity="0.9" filter="GLOW"/>
<path d="M104 34 H296 V222 H104 z" fill="none" stroke="${AMBER}" stroke-width="2.2" filter="GLOW"/>
<path d="M104 34 L54 54 V206 L104 222 M296 34 L346 54 V206 L296 222" fill="#0d0912" stroke="${PINK}" stroke-opacity="0.6" stroke-width="1.6"/>
<path d="M104 176 Q152 146 200 162 T296 154 V222 H104z" fill="#09070d" stroke="${INK}" stroke-opacity="0.3" stroke-width="1.2"/>
<path d="M182 222 v-26 c0 -6 4 -10 9 -10 s9 4 9 10 v26 M200 222 v-30 c0 -6 4 -10 9 -10 s9 4 9 10 v30" fill="#060409" stroke="${PINK}" stroke-opacity="0.55" stroke-width="1.2"/>`;

  // ---------- Ilustrações exclusivas de "Vinho e Cinza" ----------

  // Prólogo — incêndio nos armazéns junto ao Douro e cinzas a subir na noite
  scenes["vc-ash"] = () => `
<ellipse cx="200" cy="176" rx="160" ry="56" fill="${RED}" opacity="0.32" filter="HALO"/>
<path d="M48 186 V112 L120 82 H280 L352 112 V186z" fill="#0a0608" stroke="${INK}" stroke-opacity="0.35" stroke-width="1.4"/>
<g filter="GLOW">
  <path d="M116 186 c-12 -32 12 -46 6 -78 c20 20 22 40 16 56 c8 -12 10 -26 6 -38 c22 22 26 44 18 60z" fill="${RED}"/>
  <path d="M214 186 c-14 -38 14 -56 8 -92 c24 24 26 46 20 66 c10 -14 12 -30 8 -44 c26 26 30 54 20 70z" fill="${AMBER}"/>
</g>
<g stroke="${RED}" stroke-opacity="0.45" fill="none">
  ${[198,212,226,240].map((y,i) => `<path d="M0 ${y} q30 -5 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke-width="${1.5 - i*0.25}"/>`).join("")}
</g>
<g fill="${GOLD}" filter="GLOW">${[[96,62],[148,44],[202,32],[268,54],[318,74],[174,72]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="1.8" opacity="0.85"/>`).join("")}</g>`;

  // Capa & Cap. 1 — socalcos do Alto Douro, rio negro e Quinta da Escarpa
  scenes["vc-douro"] = () => `
${stars(61, 45)}
<circle cx="316" cy="54" r="24" fill="${PINK}" opacity="0.18" filter="HALO"/>
<path d="M326 34 a22 22 0 1 0 0 38 a17 17 0 1 1 0 -38z" fill="${INK}" opacity="0.9" filter="GLOW"/>
<g fill="none" stroke="${PINK}" stroke-opacity="0.42" stroke-width="1.4">
  <path d="M0 112 Q95 104 180 144"/><path d="M0 132 Q100 124 190 162"/>
  <path d="M0 154 Q105 148 195 182"/><path d="M400 118 Q305 110 220 148"/>
  <path d="M400 140 Q300 134 212 170"/><path d="M400 164 Q295 158 208 190"/>
</g>
<path d="M48 108 V78 L88 64 L128 78 V108z" fill="#0b0810" stroke="${INK}" stroke-opacity="0.55" stroke-width="1.4"/>
<rect x="66" y="84" width="14" height="14" fill="${AMBER}" filter="GLOW"/><rect x="96" y="84" width="14" height="14" fill="${AMBER}" filter="GLOW"/>
<path d="M182 146 C198 168 158 194 146 250 H258 C240 198 214 170 218 146z" fill="#070a14" stroke="${CYAN}" stroke-opacity="0.5" stroke-width="1.6" filter="GLOW"/>`;

  // Cap. 2 — casamento sem flores: contrato assinado e aliança dourada
  scenes["vc-ring"] = () => `
<g transform="translate(110 42) rotate(-5)">
  <rect x="0" y="0" width="166" height="172" rx="4" fill="#100b14" stroke="${INK}" stroke-opacity="0.48" stroke-width="1.5"/>
  <g stroke="${INK}" stroke-opacity="0.3" stroke-width="1.2">
    <line x1="22" y1="34" x2="142" y2="34"/><line x1="22" y1="54" x2="130" y2="54"/>
    <line x1="22" y1="74" x2="140" y2="74"/><line x1="22" y1="94" x2="112" y2="94"/>
  </g>
  <path d="M24 142 q18 -14 34 0 t34 -4 t32 2" fill="none" stroke="${PINK}" stroke-width="1.8" filter="GLOW"/>
</g>
<circle cx="248" cy="148" r="44" fill="${GOLD}" opacity="0.16" filter="HALO"/>
<circle cx="248" cy="148" r="28" fill="none" stroke="${GOLD}" stroke-width="4" filter="GLOW"/>
<circle cx="248" cy="148" r="22" fill="none" stroke="${AMBER}" stroke-opacity="0.6" stroke-width="1.2"/>`;

  // Cap. 3 — primeira noite à mesa de pedra: dois copos de vinho tinto e chuva lá fora
  scenes["vc-table"] = () => `
${rain(23, 55, INK, 0.14)}
<rect x="108" y="20" width="184" height="136" fill="#080814" stroke="${VIOLET}" stroke-opacity="0.55" stroke-width="1.8" filter="GLOW"/>
<line x1="200" y1="20" x2="200" y2="156" stroke="${VIOLET}" stroke-opacity="0.35" stroke-width="1.2"/>
<line x1="36" y1="224" x2="364" y2="224" stroke="${INK}" stroke-opacity="0.45" stroke-width="2"/>
<ellipse cx="200" cy="186" rx="108" ry="34" fill="${RED}" opacity="0.14" filter="HALO"/>
<g fill="none" stroke="${PINK}" stroke-width="2" filter="GLOW">
  <path d="M116 144 c0 24 12 36 22 36 s22 -12 22 -36 z M138 180 v42 M122 222 h32"/>
  <path d="M240 144 c0 24 12 36 22 36 s22 -12 22 -36 z M262 180 v42 M246 222 h32"/>
</g>
<path d="M120 164 c10 4 26 4 36 0 M244 164 c10 4 26 4 36 0" stroke="${RED}" stroke-width="2.6" filter="GLOW"/>`;

  // Cap. 4 — chuva nas vinhas e casa de pedra dos guardas nos socalcos
  scenes["vc-vines"] = () => `
${rain(47, 85, CYAN, 0.22)}
<g fill="none" stroke="${INK}" stroke-opacity="0.28" stroke-width="1.3">
  <path d="M0 176 Q120 158 260 182 T400 174"/><path d="M0 202 Q130 184 265 208 T400 198"/>
  <path d="M0 228 Q140 212 275 234 T400 226"/>
</g>
<path d="M138 186 V118 L200 84 L262 118 V186z" fill="#0a080f" stroke="${PINK}" stroke-opacity="0.65" stroke-width="1.8" filter="GLOW"/>
<rect x="184" y="132" width="32" height="54" fill="${AMBER}" fill-opacity="0.24" stroke="${AMBER}" stroke-width="1.8" filter="GLOW"/>
<ellipse cx="200" cy="156" rx="40" ry="30" fill="${AMBER}" opacity="0.2" filter="HALO"/>`;

  // Cap. 5 — cave das barricas de carvalho sob luz quente
  scenes["vc-cellar"] = () => `
<path d="M32 250 V106 a168 92 0 0 1 336 0 V250" fill="#08060c" stroke="${INK}" stroke-opacity="0.32" stroke-width="1.6"/>
<ellipse cx="200" cy="152" rx="112" ry="52" fill="${RED}" opacity="0.2" filter="HALO"/>
<g fill="#120a0d" stroke="${AMBER}" stroke-width="1.8" filter="GLOW">
  <ellipse cx="114" cy="172" rx="44" ry="50"/><ellipse cx="114" cy="172" rx="28" ry="32" fill="none" stroke-opacity="0.5"/>
  <ellipse cx="286" cy="172" rx="44" ry="50"/><ellipse cx="286" cy="172" rx="28" ry="32" fill="none" stroke-opacity="0.5"/>
</g>
<path d="M200 108 c14 22 14 40 0 54 c-14 -14 -14 -32 0 -54z" fill="${RED}" filter="GLOW"/>
<path d="M150 226 C178 210 222 210 250 226" fill="none" stroke="${PINK}" stroke-width="2" filter="GLOW"/>`;

  // Cap. 6 — a cama do inimigo: janela alta virada à curva do Douro e lençóis
  scenes["vc-bed"] = () => `
${stars(73, 45)}
<path d="M116 178 V74 a84 56 0 0 1 168 0 V178z" fill="#070914" stroke="${VIOLET}" stroke-width="2" filter="GLOW"/>
<path d="M118 144 Q168 128 200 144 T282 140" fill="none" stroke="${CYAN}" stroke-opacity="0.45" stroke-width="1.6"/>
<ellipse cx="200" cy="202" rx="132" ry="36" fill="${PINK}" opacity="0.18" filter="HALO"/>
<path d="M20 210 C86 176 154 228 222 196 S332 174 384 208" fill="none" stroke="${PINK}" stroke-width="2.6" filter="GLOW"/>
<path d="M20 224 C86 190 154 242 222 210 S332 188 384 222" fill="none" stroke="${RED}" stroke-opacity="0.65" stroke-width="1.5"/>`;

  // Cap. 7 — guia de carga rasgada de 2011 e silhueta do cais no nevoeiro
  scenes["vc-pier"] = () => `
<g transform="translate(76 48) rotate(-6)">
  <path d="M0 0 H108 L96 42 L112 88 L98 136 H0 Z" fill="#120d16" stroke="${INK}" stroke-opacity="0.6" stroke-width="1.6"/>
  <line x1="18" y1="32" x2="84" y2="32" stroke="${INK}" stroke-opacity="0.35" stroke-width="1.4"/>
  <line x1="18" y1="54" x2="78" y2="54" stroke="${INK}" stroke-opacity="0.35" stroke-width="1.4"/>
  <text x="20" y="106" font-family="'Space Mono', monospace" font-size="13" letter-spacing="2" fill="${RED}" filter="GLOW">2011</text>
</g>
<g transform="translate(204 54) rotate(5)">
  <path d="M12 0 H116 V136 H2 L16 88 L0 42 Z" fill="#120d16" stroke="${PINK}" stroke-width="1.8" filter="GLOW"/>
  <line x1="28" y1="36" x2="96" y2="36" stroke="${INK}" stroke-opacity="0.35" stroke-width="1.4"/>
  <text x="30" y="104" font-family="'Space Mono', monospace" font-size="12" letter-spacing="2" fill="${AMBER}" filter="GLOW">G.V.</text>
</g>
<g stroke="${CYAN}" stroke-opacity="0.3" fill="none">
  <path d="M0 218 q30 -6 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0"/>
</g>`;

  // Cap. 8 — barco escuro no cais privado sob o nevoeiro e chuva
  scenes["vc-storm"] = () => `
${rain(83, 75, INK, 0.16)}
<path d="M0 166 H142 V182 H0z" fill="#0b0910" stroke="${INK}" stroke-opacity="0.4" stroke-width="1.4"/>
<path d="M158 176 L192 146 H318 L342 176 Q250 192 158 176z" fill="#07060b" stroke="${PINK}" stroke-width="2" filter="GLOW"/>
<circle cx="176" cy="166" r="4" fill="${AMBER}" filter="GLOW"/>
<ellipse cx="176" cy="166" rx="26" ry="14" fill="${AMBER}" opacity="0.22" filter="HALO"/>
<g stroke="${CYAN}" stroke-opacity="0.4" fill="none" filter="GLOW">
  <path d="M0 202 q30 -6 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke-width="1.5"/>
  <path d="M0 222 q28 -5 56 0 t56 0 t56 0 t56 0 t56 0 t56 0 t64 0" stroke-width="1.1"/>
</g>`;

  // Cap. 9 — o rio negro na Foz do Tua: adega velha, jato de água e sirenes sobre o rio
  scenes["vc-river"] = () => `
<ellipse cx="96" cy="164" rx="88" ry="44" fill="${CYAN}" opacity="0.24" filter="HALO"/>
<ellipse cx="304" cy="164" rx="88" ry="44" fill="${RED}" opacity="0.24" filter="HALO"/>
<path d="M88 184 V102 L200 72 L312 102 V184z" fill="#09070d" stroke="${INK}" stroke-opacity="0.4" stroke-width="1.5"/>
<path d="M148 164 Q200 112 268 156" fill="none" stroke="${CYAN}" stroke-width="3" filter="GLOW"/>
<path d="M154 170 Q204 126 262 162" fill="none" stroke="${INK}" stroke-opacity="0.6" stroke-width="1.2"/>
<g stroke="${CYAN}" stroke-opacity="0.42" fill="none">
  ${[198,214,230].map((y,i) => `<path d="M0 ${y} q30 -6 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke-width="${1.5 - i*0.3}"/>`).join("")}
</g>`;

  // Cap. 10 — o vinho novo: contrato a arder na lareira e duas taças lado a lado
  scenes["vc-hearth"] = () => `
<ellipse cx="200" cy="186" rx="124" ry="52" fill="${AMBER}" opacity="0.26" filter="HALO"/>
<path d="M116 250 V120 a84 72 0 0 1 168 0 V250z" fill="#070509" stroke="${AMBER}" stroke-opacity="0.6" stroke-width="1.8"/>
<g filter="GLOW">
  <path d="M174 246 c-10 -28 10 -42 6 -72 c18 18 20 36 14 52 c8 -12 12 -26 6 -40 c22 22 26 44 18 60z" fill="${AMBER}"/>
  <path d="M210 246 c-8 -22 8 -32 4 -52 c14 14 16 28 12 38 c14 12 16 28 10 38z" fill="${RED}"/>
</g>
<g transform="translate(178 148) rotate(-14)">
  <rect x="0" y="0" width="44" height="32" fill="#1b1114" stroke="${GOLD}" stroke-width="1.6" filter="GLOW"/>
</g>
<g fill="${GOLD}" filter="GLOW">${[[188,108],[212,92],[198,74],[224,116]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="1.8"/>`).join("")}</g>
<g fill="none" stroke="${PINK}" stroke-width="1.8" filter="GLOW">
  <path d="M48 168 c0 18 10 26 16 26 s16 -8 16 -26 z M64 194 v38 M50 232 h28"/>
  <path d="M320 168 c0 18 10 26 16 26 s16 -8 16 -26 z M336 194 v38 M322 232 h28"/>
</g>`;

  const palettes = {
    storm: ["#100a16", "#040306"],
    door: ["#120a14", "#050307"], key: ["#140d08", "#050305"], mask: ["#160813", "#040305"],
    window: ["#0b0a1c", "#030308"], moon: ["#13081a", "#040206"], silk: ["#170910", "#050204"],
    thread: ["#14060c", "#030206"], letter: ["#0f0a10", "#040305"], fire: ["#1b0807", "#060203"],
    book: ["#120818", "#040206"],
    "mn-dock": ["#08101c", "#03050a"],
    "mn-escape": ["#110918", "#040307"],
    "mn-road": ["#12080e", "#040205"],
    "mn-cliff": ["#090e1c", "#030408"],
    "mn-tension": ["#170812", "#050206"],
    "mn-blackout": ["#180a0b", "#050203"],
    "mn-shower": ["#0a111c", "#040308"],
    "mn-glass": ["#0c0a1b", "#030308"],
    "mn-ambush": ["#16080c", "#040204"],
    "mn-dawn": ["#0b0d1b", "#040308"],
    "mn-horizon": ["#0b0d1e", "#030308"],
    "ff-storm": ["#140b0e", "#050305"],
    "ff-herdade": ["#170e0a", "#050304"],
    "ff-car": ["#130a12", "#040305"],
    "ff-gate": ["#100918", "#040206"],
    "ff-porch": ["#160d09", "#050304"],
    "ff-tank": ["#08121a", "#030508"],
    "ff-candle": ["#180b0f", "#050204"],
    "ff-stables": ["#160c0a", "#050304"],
    "ff-fire": ["#1d0806", "#060202"],
    "ff-dawn": ["#190f0a", "#050305"],
    "ff-rain": ["#0a0e19", "#030407"],
    "cf-fog": ["#0c0a16", "#030307"],
    "cf-palace": ["#110a1a", "#040307"],
    "cf-door": ["#100918", "#040206"],
    "cf-blueprint": ["#081120", "#03050a"],
    "cf-hearth": ["#190c0b", "#050203"],
    "cf-greenhouse": ["#09131a", "#030508"],
    "cf-bed": ["#170912", "#050205"],
    "cf-cellar": ["#110a14", "#040206"],
    "cf-key": ["#15090e", "#040205"],
    "cf-tunnel": ["#0a0f1c", "#030408"],
    "cf-sunlight": ["#1a120b", "#050304"],
    "vc-ash": ["#1c0808", "#060203"],
    "vc-douro": ["#120917", "#040308"],
    "vc-ring": ["#160d12", "#050205"],
    "vc-table": ["#140812", "#040206"],
    "vc-vines": ["#0a101a", "#030408"],
    "vc-cellar": ["#18080e", "#050204"],
    "vc-bed": ["#160814", "#040206"],
    "vc-pier": ["#110b16", "#040307"],
    "vc-storm": ["#090e1a", "#030408"],
    "vc-river": ["#0b0e1c", "#040308"],
    "vc-hearth": ["#1a0b09", "#050203"]
  };

  window.renderArt = function (key) {
    // Uma imagem (ex.: "historias/x/imagens/capa.jpg") em vez de um desenho
    if (key && /[\/.]/.test(key)) {
      const src = String(key).replace(/"/g, "&quot;");
      return `<img class="art-img" src="${src}" alt="" loading="lazy">`;
    }
    const id = "a" + (++uid);
    const p = palettes[key] || ["#111", "#000"];
    return wrap((scenes[key] || (() => ""))(), p[0], p[1], id);
  };
})();
