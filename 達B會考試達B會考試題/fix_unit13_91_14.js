const fs = require('fs');

const unit13 = require('./quiz_data/unit13.js');

let targetQ = null;
for (const lvl of unit13.levels) {
  for (const q of lvl.questions) {
    if (q.id === "13-p1-19" || (q.source && q.source.includes("91") && q.source.includes("II") && q.source.includes("14"))) {
      targetQ = q;
      break;
    }
  }
}

function dotGrid(centerX, centerY, size, spacing = 8.5) {
  let dots = '';
  const half = (size - 1) / 2;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const x = centerX + (c - half) * spacing;
      const y = centerY + (r - half) * spacing;
      dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.5" fill="#0f172a"/>\n`;
    }
  }
  return dots;
}

const svgCode = `
<div class="p-2 text-center">
  <svg viewBox="0 0 300 95" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- ==================== Figure 1 (1x1) ==================== -->
    <text x="35" y="16" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">第一次</text>
    <circle cx="35" cy="45" r="3" fill="#0f172a"/>
    <text x="35" y="82" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 一</text>

    <!-- Arrow 1 -->
    <line x1="55" y1="45" x2="70" y2="45" stroke="#0f172a" stroke-width="1.5"/>
    <polygon points="74,45 67,42 67,48" fill="#0f172a"/>

    <!-- ==================== Figure 2 (3x3) ==================== -->
    <text x="102" y="16" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">第二次</text>
    ${dotGrid(102, 45, 3, 9)}
    <text x="102" y="82" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 二</text>

    <!-- Arrow 2 -->
    <line x1="126" y1="45" x2="141" y2="45" stroke="#0f172a" stroke-width="1.5"/>
    <polygon points="145,45 138,42 138,48" fill="#0f172a"/>

    <!-- ==================== Figure 3 (5x5) ==================== -->
    <text x="185" y="16" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">第三次</text>
    ${dotGrid(185, 45, 5, 8.5)}
    <text x="185" y="82" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 三</text>

    <!-- Arrow 3 -->
    <line x1="220" y1="45" x2="235" y2="45" stroke="#0f172a" stroke-width="1.5"/>
    <polygon points="239,45 232,42 232,48" fill="#0f172a"/>

    <!-- Ellipsis -->
    <text x="256" y="49" font-size="16" font-weight="bold" fill="#0f172a" text-anchor="middle" letter-spacing="2">...</text>
  </svg>
</div>
`;

if (targetQ) {
  targetQ.diagramSvg = svgCode;
  targetQ.options = [
    { text: "19^2 - 17^2", isCorrect: true },
    { text: "21^2 - 19^2", isCorrect: false },
    { text: "10^2 - 9^2", isCorrect: false },
    { text: "11^2 - 9^2", isCorrect: false }
  ];

  targetQ.explanation = `
1. **分析各次正方形每邊棋子數與總棋子數**：<br>
   - 第一次（圖一）：每邊 1 顆，總顆數 \\(= 1^2 = 1\\) 顆。<br>
   - 第二次（圖二）：每邊 3 顆，總顆數 \\(= 3^2 = 9\\) 顆。<br>
   - 第三次（圖三）：每邊 5 顆，總顆數 \\(= 5^2 = 25\\) 顆。<br>
   每邊棋子數成等差數列：\\(1, 3, 5, 7, \\dots\\)，第 \\(n\\) 次每邊棋子數為：<br>
   \\[
   a_n = 1 + (n - 1) \\times 2 = 2n - 1\\text{ 顆}
   \\]
   第 \\(n\\) 次總棋子數為 \\((2n - 1)^2\\) 顆。<br>
2. **計算第九次與第十次的棋子數**：<br>
   - 第九次（\\(n = 9\\)）：每邊 \\(2(9) - 1 = 17\\) 顆，總棋子數為 \\(17^2\\) 顆。<br>
   - 第十次（\\(n = 10\\)）：每邊 \\(2(10) - 1 = 19\\) 顆，總棋子數為 \\(19^2\\) 顆。<br>
3. **求第十次比第九次多放的棋子數**：<br>
   \\[
   \\mathbf{19^2 - 17^2}
   \\]
故選 (C)（或選項 [C] 對應的「\\(19^2 - 17^2\\)」）。
`;
}

fs.writeFileSync('./quiz_data/unit13.js', 'module.exports = ' + JSON.stringify(unit13, null, 2) + ';');
console.log('Unit 13 question 13-p1-19 (91基測II第14題) updated successfully!');
