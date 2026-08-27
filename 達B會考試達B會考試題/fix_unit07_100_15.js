const fs = require('fs');

const unit07 = require('./quiz_data/unit07.js');

let targetQ = null;
for (const lvl of unit07.levels) {
  for (const q of lvl.questions) {
    if (q.id === "07-p2-2" || (q.source && q.source.includes("100") && q.source.includes("II") && q.source.includes("15"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  // Grid 12x12 (x=-6..6, y=-6..6, step=15, origin=(110, 110))
  let gridLines = '';
  for (let i = -6; i <= 6; i++) {
    const p = 110 + i * 15;
    gridLines += `<line x1="20" y1="${p}" x2="200" y2="${p}" stroke="#cbd5e1" stroke-width="0.9"/>\n`;
    gridLines += `<line x1="${p}" y1="20" x2="${p}" y2="200" stroke="#cbd5e1" stroke-width="0.9"/>\n`;
  }

  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 235 235" class="w-52 h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Grid Frame & Lines -->
    <rect x="20" y="20" width="180" height="180" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
    ${gridLines}

    <!-- X-axis -->
    <line x1="12" y1="110" x2="208" y2="110" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="214,110 206,106 206,114" fill="#0f172a"/>
    <text x="217" y="114" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">x</text>

    <!-- Y-axis -->
    <line x1="110" y1="208" x2="110" y2="12" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="110,7 106,15 114,15" fill="#0f172a"/>
    <text x="110" y="5" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>

    <!-- Scale ticks & labels (1, 1) -->
    <line x1="125" y1="107" x2="125" y2="113" stroke="#0f172a" stroke-width="1.4"/>
    <text x="125" y="126" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">1</text>

    <line x1="107" y1="95" x2="113" y2="95" stroke="#0f172a" stroke-width="1.4"/>
    <text x="103" y="99" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="end">1</text>

    <!-- Line L1 (passes (-5, 0) and (0, 3)) -->
    <line x1="20" y1="119" x2="185" y2="20" stroke="#0f172a" stroke-width="1.8"/>
    <text x="16" y="116" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="end">L<tspan font-size="10" dy="3">1</tspan></text>

    <!-- Line L2 (passes (-3, 0) and (0, 5)) -->
    <line x1="20" y1="185" x2="120" y2="20" stroke="#0f172a" stroke-width="1.8"/>
    <text x="16" y="190" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="end">L<tspan font-size="10" dy="3">2</tspan></text>

    <!-- Line L3 (passes (0, -3) and (5, 0)) -->
    <line x1="35" y1="200" x2="200" y2="101" stroke="#0f172a" stroke-width="1.8"/>
    <text x="35" y="216" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">L<tspan font-size="10" dy="3">3</tspan></text>

    <!-- Line L4 (passes (0, -5) and (3, 0)) -->
    <line x1="101" y1="200" x2="200" y2="35" stroke="#0f172a" stroke-width="1.8"/>
    <text x="95" y="216" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">L<tspan font-size="10" dy="3">4</tspan></text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "\\(L_1\\)", isCorrect: true },
    { text: "\\(L_2\\)", isCorrect: false },
    { text: "\\(L_4\\)", isCorrect: false },
    { text: "\\(L_3\\)", isCorrect: false }
  ];

  targetQ.explanation = `
求直線方程式 \\(3x - 5y + 15 = 0\\) 的截距：<br>
1. **\\(x\\) 軸交點**：令 \\(y = 0 \\implies 3x + 15 = 0 \\implies x = -5\\)，交點為 \\((-5, 0)\\)。<br>
2. **\\(y\\) 軸交點**：令 \\(x = 0 \\implies -5y + 15 = 0 \\implies y = 3\\)，交點為 \\((0, 3)\\)。<br>
觀察圖中四條直線：<br>
- **\\(L_1\\)**：交 \\(x\\) 軸於 \\((-5, 0)\\)、交 \\(y\\) 軸於 \\((0, 3)\\)，完全符合。<br>
- \\(L_2\\)：交 \\(x\\) 軸於 \\((-3, 0)\\)、交 \\(y\\) 軸於 \\((0, 5)\\)。<br>
- \\(L_3\\)：交 \\(x\\) 軸於 \\((5, 0)\\)、交 \\(y\\) 軸於 \\((0, -3)\\)。<br>
- \\(L_4\\)：交 \\(x\\) 軸於 \\((3, 0)\\)、交 \\(y\\) 軸於 \\((0, -5)\\)。<br>
故選 (D)（或「\\(L_1\\)」）。
`;
}

fs.writeFileSync('./quiz_data/unit07.js', 'module.exports = ' + JSON.stringify(unit07, null, 2) + ';');
console.log('Unit 07 question 07-p2-2 (100基測II第15題) updated successfully!');
