const fs = require('fs');

const unit07 = require('./quiz_data/unit07.js');

let targetQ = null;
for (const lvl of unit07.levels) {
  for (const q of lvl.questions) {
    if (q.id === "07-p1-1" || (q.source && q.source.includes("93") && q.source.includes("II") && q.source.includes("8"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.questionText = "如圖，若坐標平面上 \\(P\\) 點的坐標為 \\((a, b)\\)，則 \\(a - b = ?\\)";

  // Generate 12x12 grid
  const ox = 95;
  const oy = 95;
  const step = 14;
  let gridLines = '';
  // Vertical grid lines from -6 to +6
  for (let i = -6; i <= 6; i++) {
    const x = ox + i * step;
    gridLines += `<line x1="${x}" y1="${oy - 6 * step}" x2="${x}" y2="${oy + 6 * step}" stroke="#e2e8f0" stroke-width="1"/>\n`;
  }
  // Horizontal grid lines from -6 to +6
  for (let j = -6; j <= 6; j++) {
    const y = oy + j * step;
    gridLines += `<line x1="${ox - 6 * step}" y1="${y}" x2="${ox + 6 * step}" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>\n`;
  }

  const px = ox + 5 * step;
  const py = oy + 3 * step;

  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 220 210" class="w-56 h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Grid Frame -->
    <rect x="${ox - 6 * step}" y="${oy - 6 * step}" width="${12 * step}" height="${12 * step}" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    ${gridLines}

    <!-- X-axis -->
    <line x1="${ox - 6 * step}" y1="${oy}" x2="${ox + 6 * step + 12}" y2="${oy}" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="${ox + 6 * step + 18},${oy} ${ox + 6 * step + 10},${oy - 4} ${ox + 6 * step + 10},${oy + 4}" fill="#0f172a"/>
    <text x="${ox + 6 * step + 22}" y="${oy + 4}" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">x</text>

    <!-- Y-axis -->
    <line x1="${ox}" y1="${oy + 6 * step}" x2="${ox}" y2="${oy - 6 * step - 12}" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="${ox},${oy - 6 * step - 18} ${ox - 4},${oy - 6 * step - 10} ${ox + 4},${oy - 6 * step - 10}" fill="#0f172a"/>
    <text x="${ox}" y="${oy - 6 * step - 22}" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>

    <!-- Ticks and 1 marks -->
    <!-- y = 1 tick -->
    <line x1="${ox - 4}" y1="${oy - step}" x2="${ox + 4}" y2="${oy - step}" stroke="#0f172a" stroke-width="1.6"/>
    <text x="${ox - 8}" y="${oy - step + 4}" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="end">1</text>

    <!-- x = 1 tick -->
    <line x1="${ox + step}" y1="${oy - 4}" x2="${ox + step}" y2="${oy + 4}" stroke="#0f172a" stroke-width="1.6"/>
    <text x="${ox + step}" y="${oy + 16}" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">1</text>

    <!-- Origin O -->
    <text x="${ox - 6}" y="${oy + 14}" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="end">O</text>

    <!-- Point P(a, b) at (5, -3) -->
    <circle cx="${px}" cy="${py}" r="3.5" fill="#0f172a"/>
    <text x="${px}" y="${py + 18}" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">P ( a , b )</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "8", isCorrect: true },
    { text: "-2", isCorrect: false },
    { text: "2", isCorrect: false },
    { text: "-8", isCorrect: false }
  ];

  targetQ.explanation = `
1. **由坐標平面方格網讀取 \\(P\\) 點坐標**：<br>
   從原點 \\(O(0, 0)\\) 出發：<br>
   - 沿 \\(x\\) 軸正向向右數 5 格 \\(\\implies x = 5\\)<br>
   - 沿 \\(y\\) 軸負向向下數 3 格 \\(\\implies y = -3\\)<br>
   因此 \\(P(a, b) = (5, -3)\\)，即 \\(a = 5,\\ b = -3\\)。<br>
2. **計算 \\(a - b\\)**：<br>
   \\[
   a - b = 5 - (-3) = 5 + 3 = \\mathbf{8}
   \\]
故選 (A)（或「8」）。
`;
}

fs.writeFileSync('./quiz_data/unit07.js', 'module.exports = ' + JSON.stringify(unit07, null, 2) + ';');
console.log('Unit 07 question 07-p1-1 (93基測II第8題) updated successfully!');
