const fs = require('fs');

const unit13 = require('./quiz_data/unit13.js');

let targetQ = null;
for (const lvl of unit13.levels) {
  for (const q of lvl.questions) {
    if (q.id === "13-p3-5" || (q.source && q.source.includes("98") && q.source.includes("II") && q.source.includes("8"))) {
      targetQ = q;
      break;
    }
  }
}

const cx = 100;
const cy = 90;
const r = 62;

// Angles in degrees (counter-clockwise from horizontal right: 0, 24, 72, 144, 240)
const angA = 0;
const angB = -24;
const angC = -72;
const angD = -144;
const angE = -240; // or 120

function pt(angDeg) {
  const rad = angDeg * Math.PI / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad)
  };
}

const pA = pt(angA);
const pB = pt(angB);
const pC = pt(angC);
const pD = pt(angD);
const pE = pt(angE);

const svgCode = `
<div class="p-2 text-center">
  <svg viewBox="0 0 210 180" class="w-48 h-44 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Circle O -->
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#0f172a" stroke-width="1.5"/>

    <!-- Radii lines -->
    <line x1="${cx}" y1="${cy}" x2="${pA.x.toFixed(1)}" y2="${pA.y.toFixed(1)}" stroke="#0f172a" stroke-width="1.4"/>
    <line x1="${cx}" y1="${cy}" x2="${pB.x.toFixed(1)}" y2="${pB.y.toFixed(1)}" stroke="#0f172a" stroke-width="1.4"/>
    <line x1="${cx}" y1="${cy}" x2="${pC.x.toFixed(1)}" y2="${pC.y.toFixed(1)}" stroke="#0f172a" stroke-width="1.4"/>
    <line x1="${cx}" y1="${cy}" x2="${pD.x.toFixed(1)}" y2="${pD.y.toFixed(1)}" stroke="#0f172a" stroke-width="1.4"/>
    <line x1="${cx}" y1="${cy}" x2="${pE.x.toFixed(1)}" y2="${pE.y.toFixed(1)}" stroke="#0f172a" stroke-width="1.4"/>

    <!-- Center Point O -->
    <circle cx="${cx}" cy="${cy}" r="3" fill="#0f172a"/>
    <text x="${cx + 6}" y="${cy + 14}" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">O</text>

    <!-- Boundary Points A, B, C, D, E -->
    <circle cx="${pA.x.toFixed(1)}" cy="${pA.y.toFixed(1)}" r="3" fill="#0f172a"/>
    <text x="${pA.x + 8}" y="${pA.y + 4}" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">A</text>

    <circle cx="${pB.x.toFixed(1)}" cy="${pB.y.toFixed(1)}" r="3" fill="#0f172a"/>
    <text x="${pB.x + 8}" y="${pB.y + 2}" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">B</text>

    <circle cx="${pC.x.toFixed(1)}" cy="${pC.y.toFixed(1)}" r="3" fill="#0f172a"/>
    <text x="${pC.x}" y="${pC.y - 6}" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">C</text>

    <circle cx="${pD.x.toFixed(1)}" cy="${pD.y.toFixed(1)}" r="3" fill="#0f172a"/>
    <text x="${pD.x - 10}" y="${pD.y + 2}" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">D</text>

    <circle cx="${pE.x.toFixed(1)}" cy="${pE.y.toFixed(1)}" r="3" fill="#0f172a"/>
    <text x="${pE.x - 6}" y="${pE.y + 14}" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">E</text>
  </svg>
</div>
`;

if (targetQ) {
  targetQ.diagramSvg = svgCode;
  targetQ.options = [
    { text: "96°", isCorrect: true },
    { text: "108°", isCorrect: false },
    { text: "72°", isCorrect: false },
    { text: "84°", isCorrect: false }
  ];

  targetQ.explanation = `
1. **分析扇形面積與圓心角的關係**：<br>
   同圓中，扇形面積與其圓心角成正比。因此 5 個扇形面積成等差數列，代表其對應的圓心角也成等差數列：<br>
   設 5 個圓心角由小到大依序為：<br>
   \\[
   \\theta_1 = 24^\\circ,\\quad \\theta_2 = 24^\\circ + d,\\quad \\theta_3 = 24^\\circ + 2d,\\quad \\theta_4 = 24^\\circ + 3d,\\quad \\theta_5 = 24^\\circ + 4d
   \\]
2. **利用圓周角之和為 360° 求公差 \\(d\\)**：<br>
   \\[
   S_5 = 5 \\times \\theta_3 = 5 \\times (24^\\circ + 2d) = 360^\\circ
   \\]
   \\[
   24^\\circ + 2d = 72^\\circ \\implies 2d = 48^\\circ \\implies d = 24^\\circ
   \\]
3. **計算 \\(\\angle DOE\\)（即第 4 個圓心角 \\(\\theta_4\\)）**：<br>
   \\[
   \\angle DOE = \\theta_4 = 24^\\circ + 3d = 24^\\circ + 3(24^\\circ) = 24^\\circ + 72^\\circ = \\mathbf{96^\\circ}
   \\]
故選 (A)（或選項 [A] 對應的「96°」）。
`;
}

fs.writeFileSync('./quiz_data/unit13.js', 'module.exports = ' + JSON.stringify(unit13, null, 2) + ';');
console.log('Unit 13 question 13-p3-5 (98基測II第8題) updated successfully!');
