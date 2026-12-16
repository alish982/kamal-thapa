// Regenerates the original still-life artwork in public/images.
// Run: npm i -D playwright && node scripts/make-artwork.mjs
import { chromium } from "playwright";

const wrap = (w, h, bg, body) => `<html><body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs>
 <filter id="sh" x="-50%" y="-50%" width="220%" height="220%"><feDropShadow dx="38" dy="52" stdDeviation="34" flood-color="#1a0d04" flood-opacity=".36"/></filter>
 <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="7"/><feColorMatrix type="saturate" values="0"/></filter>
 <radialGradient id="light" cx="28%" cy="18%" r="95%"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></radialGradient>
</defs>
<rect width="${w}" height="${h}" fill="${bg}"/>${body}
<rect width="${w}" height="${h}" fill="url(#light)"/>
<rect width="${w}" height="${h}" filter="url(#grain)" opacity=".13" style="mix-blend-mode:multiply"/>
</svg></body></html>`;

const stitch = (d, c = "#F6F1E7", sw = 5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="18 16"/>`;
const coin = (x, y, r, fill, rim, glyph, ink) => `<g filter="url(#sh)"><circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/></g>
<circle cx="${x}" cy="${y}" r="${r - 22}" fill="none" stroke="${rim}" stroke-width="5"/><circle cx="${x}" cy="${y}" r="${r - 40}" fill="none" stroke="${rim}" stroke-width="2" stroke-dasharray="3 12"/>
<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="Georgia,serif" font-size="${r * 0.85}" fill="${ink}">${glyph}</text>`;

const rings = (cx, cy) => {
  let out = `<g filter="url(#sh)"><circle cx="${cx}" cy="${cy}" r="430" fill="#1d1a18"/></g>`;
  const band = (r0, r1, a, b) => Array.from({ length: 20 }, (_, i) => {
    const t0 = ((i * 18 - 9) * Math.PI) / 180, t1 = ((i * 18 + 9) * Math.PI) / 180;
    const p = (r, t) => `${cx + r * Math.sin(t)} ${cy - r * Math.cos(t)}`;
    return `<path d="M${p(r1, t0)} A${r1} ${r1} 0 0 1 ${p(r1, t1)} L${p(r0, t1)} A${r0} ${r0} 0 0 0 ${p(r0, t0)}Z" fill="${i % 2 ? a : b}" stroke="#8d8578" stroke-width="1.5"/>`;
  }).join("");
  out += band(60, 220, "#E9E1D1", "#26221f") + band(220, 255, "#D9601F", "#5d6b58") + band(255, 345, "#E9E1D1", "#26221f") + band(345, 380, "#D9601F", "#5d6b58");
  return out + `<circle cx="${cx}" cy="${cy}" r="60" fill="#5d6b58"/><circle cx="${cx}" cy="${cy}" r="26" fill="#D9601F"/>`;
};
const dart = `<g filter="url(#sh)" transform="translate(800 600) rotate(38)"><rect x="0" y="-4" width="150" height="8" fill="#cfc8bb"/><rect x="145" y="-17" width="230" height="34" rx="6" fill="#b08d57"/>
${Array.from({ length: 9 }, (_, i) => `<rect x="${170 + i * 20}" y="-17" width="5" height="34" fill="#6d5533"/>`).join("")}<rect x="375" y="-8" width="170" height="16" fill="#23201d"/><path d="M520 0 L590 -75 L690 -75 L650 0 L690 75 L590 75Z" fill="#D9601F"/></g>`;

const art = {
  payment: [1600, 1200, "#C9571C",
    stitch("M300 760 C 520 140, 1040 140, 1300 560") + coin(520, 700, 290, "#EFE7D6", "#a8957a", "¥", "#23201D") + coin(1100, 620, 240, "#2a2522", "#b08d57", "रू", "#E9D7B4")],
  darts: [1200, 1500, "#171412", rings(560, 690) + dart],
  worldtv: [1200, 1500, "#D8CCB6",
    `<g filter="url(#sh)"><rect x="150" y="260" width="900" height="620" fill="#23201D"/></g><rect x="178" y="288" width="844" height="564" fill="#39413f"/>
     <g filter="url(#sh)"><circle cx="640" cy="900" r="300" fill="#C9571C"/></g>
     <g fill="none" stroke="#F6F1E7" stroke-width="3"><circle cx="640" cy="900" r="270"/>${[60, 130, 205].map(r => `<ellipse cx="640" cy="900" rx="${r}" ry="270"/>`).join("")}${[-180, -90, 0, 90, 180].map(d => `<path d="M${640 - Math.sqrt(270 ** 2 - d ** 2)} ${900 + d}h${2 * Math.sqrt(270 ** 2 - d ** 2)}"/>`).join("")}</g>
     ${stitch("M200 310 H1000 V500", "#b08d57", 4)}<path d="M330 450 L450 520 L330 590Z" fill="#F6F1E7"/>`],
  telecom: [1600, 1200, "#56604F",
    `<g filter="url(#sh)" transform="rotate(-9 800 600)"><path d="M440 280 H1020 L1180 440 V920 H440Z" fill="#EFE7D6"/></g>
     <g transform="rotate(-9 800 600)">${stitch("M475 315 H1005 L1145 455 V885 H475Z", "#C9571C", 4)}
     <rect x="560" y="470" width="360" height="290" rx="42" fill="#c2a064"/><g fill="none" stroke="#6d5533" stroke-width="6"><path d="M560 565h120v100H560M920 565H800v100h120M680 470v95h120v-95M680 760v-95h120v95"/></g></g>`],
  craft: [1200, 1500, "#D8CCB6",
    `<g filter="url(#sh)" transform="rotate(-7 560 760)"><rect x="190" y="290" width="720" height="920" fill="#9a4a1e"/></g>
     <g transform="rotate(-7 560 760)">${stitch("M235 335 H865 V1165 H235Z", "#F6E7CF", 7)}</g>
     <g filter="url(#sh)"><path d="M800 930 L1080 1290" stroke="#23201D" stroke-width="74" stroke-linecap="round"/><circle cx="660" cy="750" r="235" fill="none" stroke="#b08d57" stroke-width="46"/></g>
     <circle cx="660" cy="750" r="212" fill="#fff" opacity=".13"/><path d="M520 660 A175 175 0 0 1 660 575" fill="none" stroke="#fff" stroke-width="12" opacity=".6" stroke-linecap="round"/>`],
  portrait: [1200, 1500, "#C9571C",
    `<g filter="url(#sh)"><path d="M250 1500 V620 A350 350 0 0 1 950 620 V1500Z" fill="#E9DFCB"/></g>
     <g fill="#3a3029"><circle cx="600" cy="710" r="175"/><path d="M250 1500 C250 1090 420 950 600 950 S950 1090 950 1500Z"/></g>
     ${stitch("M205 1500 V620 A395 395 0 0 1 995 620 V1500")}`],
};

const browser = await chromium.launch();
const page = await browser.newPage();
for (const [name, [w, h, bg, body]] of Object.entries(art)) {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(wrap(w, h, bg, body));
  await page.screenshot({ path: `public/images/${name}.jpg`, type: "jpeg", quality: 88 });
}
await browser.close();
