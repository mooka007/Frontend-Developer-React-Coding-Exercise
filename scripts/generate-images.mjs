// Generates the placeholder product illustrations in public/images.
// The real product photography lives in Figma; swap these files for the
// exported assets (same file names) and nothing else needs to change.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images');
mkdirSync(outDir, { recursive: true });

const PALETTES = {
  white: { body: '#FAFAFB', shade: '#E4E5EA', stroke: '#CFD1D8' },
  grey: { body: '#9A9CA3', shade: '#7D7F86', stroke: '#6E7077' },
  black: { body: '#2A2B30', shade: '#18191C', stroke: '#111214' },
};

const svg = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">${body}</svg>\n`;

const lens = (cx, cy, r) => `
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="#0E0F12"/>
  <circle cx="${cx}" cy="${cy}" r="${r * 0.62}" fill="#24262C"/>
  <circle cx="${cx}" cy="${cy}" r="${r * 0.34}" fill="#3A3F52"/>
  <circle cx="${cx - r * 0.22}" cy="${cy - r * 0.25}" r="${r * 0.12}" fill="#9BA6D6" opacity=".8"/>`;

const shadow = (cx, cy, rx) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="6" fill="#000" opacity=".08"/>`;

const drawings = {
  'cam-v4': (p) => svg(`
    ${shadow(100, 172, 52)}
    <path d="M62 168 L100 150 L138 168 L100 174 Z" fill="${p.shade}" stroke="${p.stroke}"/>
    <rect x="93" y="128" width="14" height="30" rx="4" fill="${p.shade}" stroke="${p.stroke}"/>
    <rect x="52" y="40" width="96" height="96" rx="26" fill="${p.body}" stroke="${p.stroke}" stroke-width="2"/>
    ${lens(100, 86, 30)}
    <circle cx="100" cy="124" r="3" fill="#4C6BFF"/>`),

  'cam-pan-v3': (p) => svg(`
    ${shadow(100, 178, 46)}
    <rect x="62" y="108" width="76" height="66" rx="12" fill="${p.body}" stroke="${p.stroke}" stroke-width="2"/>
    <rect x="62" y="140" width="76" height="4" fill="${p.shade}"/>
    <rect x="58" y="34" width="84" height="74" rx="14" fill="${p.body}" stroke="${p.stroke}" stroke-width="2"/>
    <rect x="66" y="42" width="58" height="58" rx="10" fill="#1B1C20"/>
    ${lens(95, 71, 18)}
    <path d="M36 142 C 60 160, 140 160, 164 142" stroke="#1B1C20" stroke-width="2"/>
    <path d="M160 138 l6 4 -7 3" stroke="#1B1C20" stroke-width="2"/>
    <path d="M46 40 C 34 56, 34 84, 46 100" stroke="#1B1C20" stroke-width="2"/>`),

  'floodlight-v2': (p) => svg(`
    ${shadow(104, 176, 44)}
    <rect x="30" y="34" width="58" height="50" rx="12" transform="rotate(-14 59 59)" fill="${p.body}" stroke="${p.stroke}" stroke-width="2"/>
    <rect x="112" y="34" width="58" height="50" rx="12" transform="rotate(14 141 59)" fill="${p.body}" stroke="${p.stroke}" stroke-width="2"/>
    <path d="M70 84 C 80 108, 120 108, 130 84" stroke="${p.stroke}" stroke-width="10" stroke-linecap="round"/>
    <path d="M70 84 C 80 108, 120 108, 130 84" stroke="${p.body}" stroke-width="6" stroke-linecap="round"/>
    <rect x="76" y="104" width="54" height="64" rx="12" fill="${p.body}" stroke="${p.stroke}" stroke-width="2"/>
    <rect x="86" y="114" width="34" height="34" rx="6" fill="#1B1C20"/>
    ${lens(103, 131, 11)}`),

  doorbell: () => svg(`
    ${shadow(100, 182, 58)}
    <path d="M38 70 C 60 60, 84 60, 100 70" stroke="#2BC4A4" stroke-width="2" opacity=".7"/>
    <path d="M40 150 C 60 160, 84 160, 100 150" stroke="#2BC4A4" stroke-width="2" opacity=".7"/>
    <rect x="108" y="76" width="56" height="96" rx="8" fill="#232428"/>
    <rect x="66" y="20" width="56" height="158" rx="10" fill="#1E1F23"/>
    ${lens(94, 46, 10)}
    <circle cx="94" cy="136" r="20" fill="#14151A" stroke="#4C2BD6" stroke-width="5"/>
    ${lens(94, 136, 6)}`),

  'battery-cam-pro': (p) => svg(`
    ${shadow(100, 178, 44)}
    <path d="M128 70 C 158 70, 166 96, 158 118 C 152 134, 136 136, 126 128" fill="${p.shade}" stroke="${p.stroke}" stroke-width="2"/>
    <rect x="56" y="38" width="80" height="136" rx="18" transform="rotate(-10 96 106)" fill="${p.body}" stroke="${p.stroke}" stroke-width="2"/>
    <path d="M62 92 L130 80 L144 166 Q 145 174 137 176 L84 184 Q 76 185 74 177 Z" fill="#1E1F23"/>
    <rect x="66" y="58" width="56" height="10" rx="5" transform="rotate(-10 94 63)" fill="#F4F1E6"/>
    ${lens(104, 134, 10)}`),

  'motion-sensor': () => svg(`
    ${shadow(100, 172, 44)}
    <rect x="56" y="36" width="88" height="130" rx="18" fill="#FAFAFB" stroke="#D4D6DC" stroke-width="2"/>
    <rect x="64" y="44" width="72" height="114" rx="14" fill="#F1F2F5"/>`),

  'entry-sensor': () => svg(`
    ${shadow(100, 170, 56)}
    <rect x="44" y="52" width="58" height="112" rx="12" fill="#FAFAFB" stroke="#D4D6DC" stroke-width="2"/>
    <rect x="112" y="76" width="44" height="88" rx="10" fill="#FAFAFB" stroke="#D4D6DC" stroke-width="2"/>
    <circle cx="73" cy="70" r="3" fill="#4C6BFF"/>`),

  'sense-hub': () => svg(`
    ${shadow(100, 160, 78)}
    <rect x="132" y="26" width="5" height="82" rx="2.5" fill="#BEC1C9"/>
    <path d="M26 126 L100 98 L174 126 L100 154 Z" fill="#F4F5F7" stroke="#CDD0D7" stroke-width="2"/>
    <path d="M26 126 L26 136 L100 164 L174 136 L174 126 L100 154 Z" fill="#DCDEE4" stroke="#CDD0D7" stroke-width="2"/>
    <path d="M56 126 L100 110 L144 126 L100 142 Z" fill="#6E7180"/>`),

  'microsd-256': () => svg(`
    ${shadow(100, 170, 40)}
    <path d="M62 30 H126 L144 48 V164 Q144 170 138 170 H62 Q56 170 56 164 V36 Q56 30 62 30 Z" fill="#141517"/>
    <text x="100" y="66" font-family="Arial, sans-serif" font-weight="700" font-size="16" fill="#fff" text-anchor="middle">WYZE</text>
    <text x="78" y="108" font-family="Arial, sans-serif" font-weight="700" font-size="18" fill="#fff" text-anchor="middle">256</text>
    <rect x="98" y="94" width="34" height="16" rx="2" fill="#fff"/>
    <text x="115" y="106" font-family="Arial, sans-serif" font-weight="700" font-size="11" fill="#141517" text-anchor="middle">SDXC</text>`),

  'solar-panel': () => svg(`
    ${shadow(100, 176, 50)}
    <rect x="94" y="120" width="12" height="50" rx="3" fill="#C9CCD3"/>
    <rect x="40" y="38" width="120" height="90" rx="8" fill="#1E2A4A" stroke="#C9CCD3" stroke-width="4"/>
    <path d="M80 40 V126 M120 40 V126 M42 68 H158 M42 98 H158" stroke="#3B4C7A" stroke-width="2"/>`),
};

const variants = {
  'cam-v4': ['white', 'grey', 'black'],
  'cam-pan-v3': ['white', 'black'],
  'floodlight-v2': ['white', 'black'],
  'battery-cam-pro': ['white', 'black'],
};

let count = 0;
for (const [name, draw] of Object.entries(drawings)) {
  const colors = variants[name];
  if (colors) {
    for (const c of colors) {
      writeFileSync(join(outDir, `${name}-${c}.svg`), draw(PALETTES[c]));
      count++;
    }
  } else {
    writeFileSync(join(outDir, `${name}.svg`), draw(PALETTES.white));
    count++;
  }
}
console.log(`Wrote ${count} images to ${outDir}`);
