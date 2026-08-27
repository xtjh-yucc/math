const fs = require('fs');

const unit07 = require('./quiz_data/unit07.js');

let targetQ = null;
for (const lvl of unit07.levels) {
  for (const q of lvl.questions) {
    if (q.id === "07-p2-10" || (q.source && q.source.includes("108") && q.source.includes("7"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  // Grid lines: 8x8 squares, step 18, origin at (92, 92)
  // x goes from 20 to 164 (step 18: 20, 38, 56, 74, 92, 110, 128, 146, 164)
  // y goes from 20 to 164
  let gridLines = '';
  for (let i = 0; i <= 8; i++) {
    const p = 20 + i * 18;
    gridLines += `<line x1="20" y1="${p}" x2="164" y2="${p}" stroke="#cbd5e1" stroke-width="1.2"/>\n`;
    gridLines += `<line x1="${p}" y1="20" x2="${p}" y2="164" stroke="#cbd5e1" stroke-width="1.2"/>\n`;
  }

  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 190 215" class="w-44 h-48 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Grid Lines -->
    ${gridLines}

    <!-- X-axis -->
    <line x1="12" y1="92" x2="173" y2="92" stroke="#0f172a" stroke-width="2"/>
    <polygon points="178,92 170,88 170,96" fill="#0f172a"/>
    <text x="180" y="96" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">x</text>

    <!-- Y-axis -->
    <line x1="92" y1="172" x2="92" y2="17" stroke="#0f172a" stroke-width="2"/>
    <polygon points="92,12 88,20 96,20" fill="#0f172a"/>
    <text x="92" y="8" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>

    <!-- Scale ticks & markers (1, 1) -->
    <line x1="110" y1="89" x2="110" y2="95" stroke="#0f172a" stroke-width="1.5"/>
    <text x="110" y="108" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">1</text>
    
    <line x1="89" y1="74" x2="95" y2="74" stroke="#0f172a" stroke-width="1.5"/>
    <text x="85" y="78" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="end">1</text>

    <!-- Origin O -->
    <text x="84" y="106" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="end">O</text>

    <!-- Points A, B, C, D -->
    <!-- Point A(-3, 0) -->
    <circle cx="38" cy="92" r="3.5" fill="#0f172a"/>
    <text x="44" y="86" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">A</text>

    <!-- Point B(0, -3) -->
    <circle cx="92" cy="146" r="3.5" fill="#0f172a"/>
    <text x="98" y="142" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">B</text>

    <!-- Point C(4, 0) -->
    <circle cx="164" cy="92" r="3.5" fill="#0f172a"/>
    <text x="160" y="86" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="end">C</text>

    <!-- Point D(0, 4) -->
    <circle cx="92" cy="20" r="3.5" fill="#0f172a"/>
    <text x="98" y="32" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">D</text>

    <!-- Figure label -->
    <text x="92" y="200" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 四 )</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "D", isCorrect: true },
    { text: "C", isCorrect: false },
    { text: "A", isCorrect: false },
    { text: "B", isCorrect: false }
  ];

  targetQ.explanation = `
1. **判斷直線 \\(L\\) 的方程式**：<br>
   直線 \\(L\\) 通過點 \\((-3, 4)\\) 且與 \\(y\\) 軸垂直，為一條水平線，其方程式為 \\(y = 4\\)。<br>
2. **判斷各點坐標**：<br>
   由圖(四)之方格坐標可知：<br>
   - \\(A(-3, 0)\\)<br>
   - \\(B(0, -3)\\)<br>
   - \\(C(4, 0)\\)<br>
   - \\(D(0, 4)\\)<br>
   其中只有 \\(D(0, 4)\\) 的 \\(y\\) 坐標為 4，滿足直線 \\(L: y = 4\\)。<br>
故選 (C)（或「D」）。
`;
}

fs.writeFileSync('./quiz_data/unit07.js', 'module.exports = ' + JSON.stringify(unit07, null, 2) + ';');
console.log('Unit 07 question 07-p2-10 (108會考第7題) updated successfully!');
