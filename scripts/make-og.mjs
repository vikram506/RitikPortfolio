import sharp from 'sharp';

const metrics = [
  ['1.5M', 'RECORDS'],
  ['&lt;2s', 'FROM 60–120s'],
  ['93%', 'LATENCY REDUCTION'],
  ['~80%', 'MERGED WITHOUT REWORK'],
  ['7', 'AI AGENTS'],
];

const metricMarkup = metrics
  .map(([value, label], index) => {
    const x = 70 + index * 132;
    return `
      <text x="${x}" y="534" font-family="Segoe UI, Arial, sans-serif" font-size="27" font-weight="700" fill="${index === 1 || index === 2 ? '#62f2d0' : '#f4f1e9'}" letter-spacing="-1">${value}</text>
      <text x="${x}" y="552" font-family="Consolas, 'Courier New', monospace" font-size="8.5" fill="#7f8b9b" letter-spacing="1">${label}</text>
    `;
  })
  .join('');

const nodePositions = [
  [950, 176, 'JAVA'],
  [1074, 246, 'SPRING'],
  [1090, 368, 'KAFKA'],
  [966, 438, 'DATA'],
  [842, 384, 'REST'],
  [812, 262, 'CLOUD'],
];

const nodes = nodePositions
  .map(([x, y, label], index) => {
    const fill = index % 2 === 0 ? '#5a97ff' : '#62f2d0';
    return `
      <line x1="950" y1="300" x2="${x}" y2="${y}" stroke="${fill}" stroke-opacity="0.24" stroke-width="1"/>
      <rect x="${x - 28}" y="${y - 16}" width="56" height="32" rx="9" fill="#0a121c" stroke="${fill}" stroke-opacity="0.72" stroke-width="1.2"/>
      <circle cx="${x}" cy="${y - 24}" r="2.6" fill="${fill}"/>
      <text x="${x}" y="${y + 4}" text-anchor="middle" font-family="Consolas, 'Courier New', monospace" font-size="8" font-weight="700" fill="#dbe6f5" letter-spacing="0.8">${label}</text>
    `;
  })
  .join('');

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#7fb0ff" stroke-opacity="0.055" stroke-width="1"/>
    </pattern>
    <radialGradient id="glowBlue" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#4d8dff" stop-opacity="0.42"/>
      <stop offset="48%" stop-color="#4d8dff" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#4d8dff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowCyan" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#62f2d0" stop-opacity="0.32"/>
      <stop offset="55%" stop-color="#62f2d0" stop-opacity="0.07"/>
      <stop offset="100%" stop-color="#62f2d0" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#080c12"/>
      <stop offset="55%" stop-color="#06090d"/>
      <stop offset="100%" stop-color="#05070a"/>
    </linearGradient>
    <linearGradient id="lineFade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#4d8dff" stop-opacity="0.7"/>
      <stop offset="100%" stop-color="#62f2d0" stop-opacity="0.1"/>
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <circle cx="955" cy="300" r="330" fill="url(#glowBlue)"/>
  <circle cx="70" cy="610" r="260" fill="url(#glowCyan)"/>
  <rect x="26" y="26" width="1148" height="578" rx="26" fill="none" stroke="#97b2d6" stroke-opacity="0.17"/>

  <!-- Top bar -->
  <rect x="70" y="58" width="40" height="40" rx="11" fill="#0c1725" stroke="#4d8dff" stroke-opacity="0.55"/>
  <text x="90" y="84" text-anchor="middle" font-family="Consolas, 'Courier New', monospace" font-size="14" font-weight="700" fill="#f4f1e9">RB</text>
  <circle cx="106" cy="62" r="3.4" fill="#62f2d0"/>
  <text x="126" y="76" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#f4f1e9" letter-spacing="0.4">RITIK BOHRA</text>
  <text x="126" y="92" font-family="Consolas, 'Courier New', monospace" font-size="8.5" fill="#7f8b9b" letter-spacing="1.8">THE ENGINEERING LAB / PORTFOLIO</text>
  <text x="1130" y="76" text-anchor="end" font-family="Consolas, 'Courier New', monospace" font-size="9" fill="#7f8b9b" letter-spacing="1.6">BACKEND SYSTEMS / 2026</text>
  <line x1="70" y1="120" x2="1130" y2="120" stroke="#97b2d6" stroke-opacity="0.16"/>

  <!-- Headline -->
  <text x="70" y="164" font-family="Consolas, 'Courier New', monospace" font-size="10" fill="#7fb0ff" letter-spacing="2.2">BACKEND DEVELOPER · SOFTWARE ENGINEER SPECIALIST</text>
  <text x="66" y="252" font-family="Segoe UI, Arial, sans-serif" font-size="72" font-weight="800" fill="#f4f1e9" letter-spacing="-3.4">ENGINEERING</text>
  <text x="66" y="322" font-family="Segoe UI, Arial, sans-serif" font-size="72" font-weight="800" fill="#f4f1e9" letter-spacing="-3.4">SYSTEMS THAT</text>
  <text x="66" y="392" font-family="Segoe UI, Arial, sans-serif" font-size="72" font-weight="800" fill="#7fb0ff" letter-spacing="-3.4">PERFORM.</text>
  <text x="70" y="436" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="600" fill="#b6c0cd" letter-spacing="-0.5">Building software that <tspan fill="#62f2d0">scales.</tspan></text>

  <!-- Metrics -->
  <line x1="70" y1="474" x2="726" y2="474" stroke="#97b2d6" stroke-opacity="0.18"/>
  ${metricMarkup}

  <!-- Bottom strip -->
  <text x="70" y="584" font-family="Consolas, 'Courier New', monospace" font-size="8.5" fill="#667385" letter-spacing="1.5">PUNE, INDIA · JAVA 17 · SPRING BOOT · APACHE KAFKA · ORACLE SQL · REACT · AWS</text>

  <!-- System illustration -->
  <circle cx="950" cy="300" r="172" fill="none" stroke="#7fb0ff" stroke-opacity="0.16" stroke-dasharray="3 8"/>
  <ellipse cx="950" cy="300" rx="188" ry="94" transform="rotate(-28 950 300)" fill="none" stroke="#7fb0ff" stroke-opacity="0.26" stroke-width="1.2"/>
  <ellipse cx="950" cy="300" rx="160" ry="118" transform="rotate(34 950 300)" fill="none" stroke="#62f2d0" stroke-opacity="0.24" stroke-width="1.2" stroke-dasharray="5 7"/>
  <ellipse cx="950" cy="300" rx="118" ry="148" transform="rotate(-64 950 300)" fill="none" stroke="#7fb0ff" stroke-opacity="0.18" stroke-width="1.2"/>

  ${nodes}

  <!-- Core -->
  <circle cx="950" cy="300" r="72" fill="url(#glowCyan)"/>
  <polygon points="950,254 990,277 990,323 950,346 910,323 910,277" fill="#0b1726" stroke="#7fb0ff" stroke-opacity="0.8" stroke-width="1.5"/>
  <polygon points="950,272 975,286 975,314 950,328 925,314 925,286" fill="#101f34" stroke="#62f2d0" stroke-opacity="0.55"/>
  <circle cx="950" cy="300" r="7" fill="#62f2d0"/>
  <circle cx="950" cy="300" r="15" fill="none" stroke="#62f2d0" stroke-opacity="0.35"/>
  <text x="950" y="368" text-anchor="middle" font-family="Consolas, 'Courier New', monospace" font-size="8" fill="#7f8b9b" letter-spacing="1.6">ILLUSTRATIVE SYSTEM MAP</text>

  <!-- Corner accents -->
  <path d="M70 586 H150" stroke="url(#lineFade)" stroke-width="2"/>
  <text x="1130" y="584" text-anchor="end" font-family="Consolas, 'Courier New', monospace" font-size="8.5" fill="#7f8b9b" letter-spacing="1.4">FIG. 01 / NOT TO SCALE</text>
</svg>
`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile('public/og-cover.png');
console.log('Created public/og-cover.png');
