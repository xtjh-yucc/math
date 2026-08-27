const fs = require('fs');

const unit07 = require('./quiz_data/unit07.js');

const qIndex = unit07.levels[0].questions.findIndex(q => q.id === "07-exam-7");

if (qIndex !== -1) {
  // Grid lines
  let gridLines = '';
  // 8 vertical dashed lines (4 left, 4 right of Y-axis at x=105, step=18)
  for (let i = -4; i <= 4; i++) {
    if (i === 0) continue;
    const x = 105 + i * 18;
    gridLines += `<line x1="${x}" y1="30" x2="${x}" y2="210" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,3"/>\n`;
  }
  // 8 horizontal dashed lines (4 above, 4 below X-axis at y=120, step=18)
  for (let i = -4; i <= 4; i++) {
    if (i === 0) continue;
    const y = 120 + i * 18;
    gridLines += `<line x1="20" y1="${y}" x2="190" y2="${y}" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,3"/>\n`;
  }

  unit07.levels[0].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 220 250" class="w-48 h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Dashed Grid Lines -->
    ${gridLines}

    <!-- X-axis -->
    <line x1="15" y1="120" x2="193" y2="120" stroke="#0f172a" stroke-width="2.2"/>
    <polygon points="198,120 190,116 190,124" fill="#0f172a"/>
    <text x="205" y="124" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">x</text>

    <!-- Y-axis -->
    <line x1="105" y1="215" x2="105" y2="27" stroke="#0f172a" stroke-width="2.2"/>
    <polygon points="105,22 101,30 109,30" fill="#0f172a"/>
    <text x="105" y="16" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>

    <!-- Origin O -->
    <text x="97" y="135" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="end">O</text>

    <!-- Figure label -->
    <text x="105" y="240" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 三 )</text>
  </svg>
</div>
`;

  unit07.levels[0].questions[qIndex].options = [
    { text: "(4, 1)", isCorrect: true },
    { text: "(-4, 1)", isCorrect: false },
    { text: "(4, 3)", isCorrect: false },
    { text: "(-4, 3)", isCorrect: false }
  ];

  unit07.levels[0].questions[qIndex].explanation = `
設出發點為 \\(A(-1, 2)\\)：<br>
1. **向下移動**：\\(y\\) 坐標減少，移動後的 \\(y\\) 坐標必滿足 \\(y < 2\\)。<br>
2. **向右移動**：\\(x\\) 坐標增加，移動後的 \\(x\\) 坐標必滿足 \\(x > -1\\)。<br>
因此到達點的坐標 \\((x, y)\\) 必須同時滿足 \\(x > -1\\) 且 \\(y < 2\\)。<br>
檢查各選項：<br>
- **(4, 1)**：\\(x = 4 > -1\\) 且 \\(y = 1 < 2\\)（向右移動 5 單位、向下移動 1 單位），**符合**。<br>
- (-4, 1)：\\(x = -4 < -1\\)（向左移動，不合）。<br>
- (4, 3)：\\(y = 3 > 2\\)（向上移動，不合）。<br>
- (-4, 3)：\\(x < -1\\) 且 \\(y > 2\\)（向左且向上，不合）。<br>
故選 (A)（或「(4, 1)」）。
`;
}

fs.writeFileSync('./quiz_data/unit07.js', 'module.exports = ' + JSON.stringify(unit07, null, 2) + ';');
console.log('Unit 07 question 07-exam-7 (114會考第六題) updated successfully!');
