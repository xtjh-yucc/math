const fs = require('fs');

const unit07 = require('./quiz_data/unit07.js');

let targetQ = null;
for (const lvl of unit07.levels) {
  for (const q of lvl.questions) {
    if (q.id === "07-p2-4" || (q.source && q.source.includes("104") && q.source.includes("2"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  // Helper to generate each sub-diagram
  const makeDiagram = (cx, cy, L_is_vert, L_val, M_is_vert, M_val, label, isCorrect = false) => {
    let grid = '';
    for (let i = -3; i <= 3; i++) {
      grid += `<line x1="${cx - 35}" y1="${cy + i * 10}" x2="${cx + 35}" y2="${cy + i * 10}" stroke="#cbd5e1" stroke-width="0.8"/>`;
      grid += `<line x1="${cx + i * 10}" y1="${cy - 35}" x2="${cx + i * 10}" y2="${cy + 35}" stroke="#cbd5e1" stroke-width="0.8"/>`;
    }

    // Axes
    const axes = `
      <line x1="${cx - 42}" y1="${cy}" x2="${cx + 42}" y2="${cy}" stroke="#0f172a" stroke-width="1.3"/>
      <polygon points="${cx + 45},${cy} ${cx + 39},${cy - 2.5} ${cx + 39},${cy + 2.5}" fill="#0f172a"/>
      <text x="${cx + 48}" y="${cy + 3.5}" font-size="9" font-weight="bold" font-style="italic" fill="#0f172a">x</text>

      <line x1="${cx}" y1="${cy + 42}" x2="${cx}" y2="${cy - 42}" stroke="#0f172a" stroke-width="1.3"/>
      <polygon points="${cx},${cy - 45} ${cx - 2.5},${cy - 39} ${cx + 2.5},${cy - 39}" fill="#0f172a"/>
      <text x="${cx}" y="${cy - 48}" font-size="9" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>

      <text x="${cx - 5}" y="${cy + 10}" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="end">O</text>
    `;

    // Line L
    let lineL = '';
    if (L_is_vert) {
      const lx = cx + L_val * 10;
      lineL = `
        <line x1="${lx}" y1="${cy - 38}" x2="${lx}" y2="${cy + 38}" stroke="#0f172a" stroke-width="1.6"/>
        <text x="${lx}" y="${cy - 40}" font-size="10" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">L</text>
      `;
    } else {
      const ly = cy - L_val * 10;
      lineL = `
        <line x1="${cx - 38}" y1="${ly}" x2="${cx + 38}" y2="${ly}" stroke="#0f172a" stroke-width="1.6"/>
        <text x="${cx + 43}" y="${ly + 3.5}" font-size="10" font-weight="bold" font-style="italic" fill="#0f172a">L</text>
      `;
    }

    // Line M
    let lineM = '';
    if (M_is_vert) {
      const mx = cx + M_val * 10;
      lineM = `
        <line x1="${mx}" y1="${cy - 38}" x2="${mx}" y2="${cy + 38}" stroke="#0f172a" stroke-width="1.6"/>
        <text x="${mx}" y="${cy - 40}" font-size="10" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">M</text>
      `;
    } else {
      const my = cy - M_val * 10;
      lineM = `
        <line x1="${cx - 38}" y1="${my}" x2="${cx + 38}" y2="${my}" stroke="#0f172a" stroke-width="1.6"/>
        <text x="${cx + 43}" y="${my + 3.5}" font-size="10" font-weight="bold" font-style="italic" fill="#0f172a">M</text>
      `;
    }

    return `
    <g>
      <!-- Background grid border -->
      <rect x="${cx - 35}" y="${cy - 35}" width="70" height="70" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
      ${grid}
      ${axes}
      ${lineL}
      ${lineM}
      <text x="${cx}" y="${cy + 58}" font-size="12" font-weight="bold" fill="${isCorrect ? '#16a34a' : '#0f172a'}" text-anchor="middle">${label}</text>
    </g>
    `;
  };

  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-2">【104 會考第 2 題 各選項圖形】</div>
  <svg viewBox="0 0 480 155" class="w-full max-w-xl mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- (A): L: x=3, M: y=2 -->
    ${makeDiagram(60, 75, true, 3, false, 2, '(A)')}

    <!-- (B): L: x=3, M: y=-2 (Correct) -->
    ${makeDiagram(180, 75, true, 3, false, -2, '(B) ★', true)}

    <!-- (C): L: y=3, M: x=2 -->
    ${makeDiagram(300, 75, false, 3, true, 2, '(C)')}

    <!-- (D): L: y=3, M: x=-2 -->
    ${makeDiagram(420, 75, false, 3, true, -2, '(D)')}
  </svg>
</div>
`;

  targetQ.options = [
    { text: "(B)", isCorrect: true },
    { text: "(C)", isCorrect: false },
    { text: "(D)", isCorrect: false },
    { text: "(A)", isCorrect: false }
  ];

  targetQ.explanation = `
1. **直線 \\(L: x = 3\\)**：<br>
   為垂直於 \\(x\\) 軸（平行於 \\(y\\) 軸）的鉛直線，位於 \\(y\\) 軸右方 3 單位處。<br>
2. **直線 \\(M: y = -2\\)**：<br>
   為垂直於 \\(y\\) 軸（平行於 \\(x\\) 軸）的水平線，位於 \\(x\\) 軸下方 2 單位處。<br>
綜合上述，\\(L\\) 為右方的鉛直線，\\(M\\) 為下方的水平線，對應選項為 **(B)**。<br>
故選 (C)（或「(B)」）。
`;
}

fs.writeFileSync('./quiz_data/unit07.js', 'module.exports = ' + JSON.stringify(unit07, null, 2) + ';');
console.log('Unit 07 question 07-p2-4 (104會考第2題) updated successfully!');
