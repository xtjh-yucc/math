const fs = require('fs');

const unit07 = require('./quiz_data/unit07.js');

let targetQ = null;
for (const lvl of unit07.levels) {
  for (const q of lvl.questions) {
    if (q.id === "07-p2-3" || (q.source && q.source.includes("96") && q.source.includes("12"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 240 225" class="w-48 h-48 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- X-axis -->
    <line x1="15" y1="110" x2="210" y2="110" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="215,110 207,106 207,114" fill="#0f172a"/>
    <text x="218" y="114" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">x</text>

    <!-- Y-axis -->
    <line x1="110" y1="210" x2="110" y2="15" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="110,10 106,18 114,18" fill="#0f172a"/>
    <text x="110" y="6" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>

    <!-- Origin O -->
    <text x="98" y="125" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="end">O</text>

    <!-- Horizontal line L3 (y > 0) -->
    <line x1="30" y1="60" x2="190" y2="60" stroke="#0f172a" stroke-width="1.8"/>
    <text x="195" y="64" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">L<tspan font-size="10" dy="3">3</tspan></text>
    <!-- Right angle symbol at (110, 60) -->
    <polyline points="110,70 120,70 120,60" fill="none" stroke="#0f172a" stroke-width="1.2"/>

    <!-- Horizontal line L1 (y < 0) -->
    <line x1="30" y1="160" x2="190" y2="160" stroke="#0f172a" stroke-width="1.8"/>
    <text x="195" y="164" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">L<tspan font-size="10" dy="3">1</tspan></text>
    <!-- Right angle symbol at (110, 160) -->
    <polyline points="110,150 120,150 120,160" fill="none" stroke="#0f172a" stroke-width="1.2"/>

    <!-- Vertical line L4 (x < 0) -->
    <line x1="50" y1="45" x2="50" y2="180" stroke="#0f172a" stroke-width="1.8"/>
    <text x="50" y="200" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">L<tspan font-size="10" dy="3">4</tspan></text>
    <!-- Right angle symbol at (50, 110) -->
    <polyline points="50,100 60,100 60,110" fill="none" stroke="#0f172a" stroke-width="1.2"/>

    <!-- Vertical line L2 (x > 0) -->
    <line x1="170" y1="45" x2="170" y2="180" stroke="#0f172a" stroke-width="1.8"/>
    <text x="170" y="200" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">L<tspan font-size="10" dy="3">2</tspan></text>
    <!-- Right angle symbol at (170, 110) -->
    <polyline points="170,100 180,100 180,110" fill="none" stroke="#0f172a" stroke-width="1.2"/>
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
1. **方程式分析**：<br>
   方程式 \\(y + 4 = 0 \\implies y = -4\\)。<br>
2. **圖形特徵**：<br>
   - \\(y = -4\\) 的圖形為一條垂直於 \\(y\\) 軸（平行於 \\(x\\) 軸）的水平直線。<br>
   - 因為常數 \\(-4 < 0\\)，該直線位於 \\(x\\) 軸的下方。<br>
3. **對照各直線**：<br>
   - \\(L_3\\)：垂直於 \\(y\\) 軸但位於 \\(x\\) 軸上方（\\(y > 0\\)）。<br>
   - **\\(L_1\\)**：垂直於 \\(y\\) 軸且位於 \\(x\\) 軸下方（\\(y < 0\\)），完全符合 \\(y = -4\\)。<br>
   - \\(L_2, L_4\\)：為垂直於 \\(x\\) 軸的鉛直線（\\(x = c\\)）。<br>
故選 (C)（或「\\(L_1\\)」）。
`;
}

fs.writeFileSync('./quiz_data/unit07.js', 'module.exports = ' + JSON.stringify(unit07, null, 2) + ';');
console.log('Unit 07 question 07-p2-3 (96基測第12題) updated successfully!');
