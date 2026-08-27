const fs = require('fs');

const unit07 = require('./quiz_data/unit07.js');

let targetQ = null;
for (const lvl of unit07.levels) {
  for (const q of lvl.questions) {
    if (q.id === "07-p1-9" || (q.source && q.source.includes("106") && q.source.includes("13"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 230 175" class="w-56 h-48 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- X-axis -->
    <line x1="20" y1="130" x2="190" y2="130" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="196,130 188,126 188,134" fill="#0f172a"/>
    <text x="202" y="134" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">x</text>

    <!-- Y-axis -->
    <line x1="50" y1="160" x2="50" y2="25" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="50,18 46,27 54,27" fill="#0f172a"/>
    <text x="50" y="12" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>

    <!-- Original Rectangle ABCD (shaded) -->
    <polygon points="50,130 130,130 130,90 50,90" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Dashed rotated state 1 (rotated ~35 deg clockwise around B(130,130)) -->
    <g transform="rotate(35, 130, 130)">
      <polygon points="50,130 130,130 130,90 50,90" fill="none" stroke="#334155" stroke-width="1.3" stroke-dasharray="3,3"/>
    </g>

    <!-- Dashed rotated state 2 (rotated ~65 deg clockwise around B(130,130)) -->
    <g transform="rotate(65, 130, 130)">
      <polygon points="50,130 130,130 130,90 50,90" fill="none" stroke="#334155" stroke-width="1.3" stroke-dasharray="3,3"/>
    </g>

    <!-- Clockwise curved arrow -->
    <path d="M 68,36 Q 95,20 120,24" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <polygon points="126,26 116,21 119,29" fill="#0f172a"/>

    <!-- Point Labels -->
    <!-- Point A(0,0) -->
    <text x="40" y="146" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>

    <!-- Point B(2,0) -->
    <circle cx="130" cy="130" r="2.5" fill="#0f172a"/>
    <text x="130" y="146" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">B</text>

    <!-- Point C(2,1) -->
    <text x="140" y="94" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">C</text>

    <!-- Point D(0,1) -->
    <text x="40" y="94" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">D</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "(3, 2)", isCorrect: true },
    { text: "(2, 3)", isCorrect: false },
    { text: "(2, 2)", isCorrect: false },
    { text: "(3, 3)", isCorrect: false }
  ];

  targetQ.explanation = `
1. **分析長方形 \\(ABCD\\) 的邊長與旋轉角度**：<br>
   - \\(\\overline{AB} = 2\\)，\\(\\overline{BC} = 1\\)，\\(\\overline{CD} = 2\\)，\\(\\overline{DA} = 1\\)。<br>
   - 旋轉中心為 \\(B(2, 0)\\)。<br>
   - 旋轉前，線段 \\(\\overline{BC}\\) 垂直於 \\(x\\) 軸向上（坐標從 \\(B(2, 0)\\) 到 \\(C(2, 1)\\)）。<br>
   - 旋轉後，\\(C\\) 點落在 \\((3, 0)\\)，即線段 \\(\\overline{BC'}\\) 躺平在 \\(x\\) 軸正向（長度為 \\(3 - 2 = 1\\)）。<br>
   - 這表示整個長方形繞著 \\(B\\) 點**順時針旋轉了 \\(90^\\circ\\)**。<br>
2. **求旋轉後 \\(D\\) 點的坐標**：<br>
   - 旋轉後，長方形的邊 \\(\\overline{C'D'}\\) 與 \\(\\overline{BC'}\\) 垂直，故 \\(\\overline{C'D'}\\) 向上平行於 \\(y\\) 軸，長度為 \\(\\overline{CD} = 2\\)。<br>
   - 由 \\(C'(3, 0)\\) 向上 2 單位即可得到 \\(D'\\) 點坐標：<br>
   \\[
   D' = (3,\\ 0 + 2) = \\mathbf{(3, 2)}
   \\]
故選 (A)（或「(3, 2)」）。
`;
}

fs.writeFileSync('./quiz_data/unit07.js', 'module.exports = ' + JSON.stringify(unit07, null, 2) + ';');
console.log('Unit 07 question 07-p1-9 (106會考第13題) updated successfully!');
