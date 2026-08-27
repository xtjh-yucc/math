const fs = require('fs');

const unit13 = require('./quiz_data/unit13.js');

let targetQ = null;
for (const lvl of unit13.levels) {
  for (const q of lvl.questions) {
    if (q.id === "13-p1-18" || (q.source && q.source.includes("97") && q.source.includes("I") && q.source.includes("12"))) {
      targetQ = q;
      break;
    }
  }
}

function hex(cx, cy, isBlack = false, s = 13.5) {
  const h = (Math.sqrt(3) / 2) * s;
  const p1 = `${(cx - s / 2).toFixed(1)},${(cy - h).toFixed(1)}`;
  const p2 = `${(cx + s / 2).toFixed(1)},${(cy - h).toFixed(1)}`;
  const p3 = `${(cx + s).toFixed(1)},${cy.toFixed(1)}`;
  const p4 = `${(cx + s / 2).toFixed(1)},${(cy + h).toFixed(1)}`;
  const p5 = `${(cx - s / 2).toFixed(1)},${(cy + h).toFixed(1)}`;
  const p6 = `${(cx - s).toFixed(1)},${cy.toFixed(1)}`;
  const fill = isBlack ? "#0f172a" : "#ffffff";
  const stroke = "#0f172a";
  return `<polygon points="${p1} ${p2} ${p3} ${p4} ${p5} ${p6}" fill="${fill}" stroke="${stroke}" stroke-width="1.3"/>\n`;
}

function generateChain() {
  const s = 13.5;
  const h = (Math.sqrt(3) / 2) * s; // ~11.69
  const stepX = 1.5 * s; // 20.25
  const stepY = h;
  const blackCount = 6;
  const startX = 35;
  const centerY = 45;

  let svg = '';

  // Leftmost white hexagon
  svg += hex(startX - 2 * stepX, centerY, false, s);

  // Black hexagons and shared surrounding white hexagons
  for (let i = 0; i < blackCount; i++) {
    const bx = startX + i * (2 * stepX);
    
    // White: Top-Left & Bottom-Left (if first one, draw them; otherwise already drawn as previous's Top-Right & Bottom-Right)
    if (i === 0) {
      svg += hex(bx - stepX, centerY - stepY, false, s);
      svg += hex(bx - stepX, centerY + stepY, false, s);
    }

    // White: Top
    svg += hex(bx, centerY - 2 * stepY, false, s);
    // White: Bottom
    svg += hex(bx, centerY + 2 * stepY, false, s);

    // White: Top-Right & Bottom-Right
    svg += hex(bx + stepX, centerY - stepY, false, s);
    svg += hex(bx + stepX, centerY + stepY, false, s);

    // Black hexagon
    svg += hex(bx, centerY, true, s);
  }

  // Rightmost white hexagon
  const lastBx = startX + (blackCount - 1) * (2 * stepX);
  svg += hex(lastBx + 2 * stepX, centerY, false, s);

  return svg;
}

const svgCode = `
<div class="p-2 text-center">
  <svg viewBox="0 0 320 90" class="w-full max-w-md mx-auto" xmlns="http://www.w3.org/2000/svg">
    ${generateChain()}
  </svg>
</div>
`;

if (targetQ) {
  targetQ.diagramSvg = svgCode;
  targetQ.options = [
    { text: "140", isCorrect: false },
    { text: "212", isCorrect: false },
    { text: "142", isCorrect: true },
    { text: "210", isCorrect: false }
  ];

  targetQ.explanation = `
1. **分析黑色與白色六邊形的等差關係**：<br>
   - 1 個黑色六邊形周圍有 **6 個** 白色六邊形（\\(a_1 = 6\\)）。<br>
   - 每向右增加 1 個黑色六邊形，會與前一個共用 2 個白色六邊形，因此只需額外增加 **4 個** 白色六邊形（公差 \\(d = 4\\)）。<br>
2. **列出等差數列通項公式**：<br>
   設 \\(n\\) 為黑色六邊形的個數，則白色六邊形個數 \\(a_n\\) 為：<br>
   \\[
   a_n = a_1 + (n - 1) \\times d = 6 + (n - 1) \\times 4 = 4n + 2
   \\]
3. **計算 35 個黑色六邊形時的白色六邊形數量**：<br>
   \\[
   a_{35} = 4(35) + 2 = 140 + 2 = \\mathbf{142}\\text{ 個}
   \\]
故選 (B)（或選項 [C] 對應的「142」）。
`;
}

fs.writeFileSync('./quiz_data/unit13.js', 'module.exports = ' + JSON.stringify(unit13, null, 2) + ';');
console.log('Unit 13 question 13-p1-18 (97基測I第12題) updated successfully!');
