const fs = require('fs');

const unit11 = require('./quiz_data/unit11.js');

let targetQ = null;
for (const lvl of unit11.levels) {
  for (const q of lvl.questions) {
    if (q.id === "11-p1-11" || (q.source && q.source.includes("103") && q.source.includes("11"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 290 65" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Number line with arrow -->
    <line x1="15" y1="28" x2="265" y2="28" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="272,28 263,24 263,32" fill="#0f172a"/>

    <!-- Ticks and Integer Labels: -3, -2, -1, 0, 1 -->
    <!-- -3 at x=40 -->
    <line x1="40" y1="22" x2="40" y2="34" stroke="#0f172a" stroke-width="1.6"/>
    <text x="40" y="50" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">-3</text>

    <!-- -2 at x=85 -->
    <line x1="85" y1="22" x2="85" y2="34" stroke="#0f172a" stroke-width="1.6"/>
    <text x="85" y="50" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">-2</text>

    <!-- -1 at x=130 -->
    <line x1="130" y1="22" x2="130" y2="34" stroke="#0f172a" stroke-width="1.6"/>
    <text x="130" y="50" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">-1</text>

    <!-- 0 at x=175 -->
    <line x1="175" y1="22" x2="175" y2="34" stroke="#0f172a" stroke-width="1.6"/>
    <text x="175" y="50" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">0</text>

    <!-- 1 at x=220 -->
    <line x1="220" y1="22" x2="220" y2="34" stroke="#0f172a" stroke-width="1.6"/>
    <text x="220" y="50" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">1</text>

    <!-- Points A, B, C, D -->
    <!-- Point A (-2.5) -->
    <circle cx="62.5" cy="28" r="3.5" fill="#0f172a"/>
    <text x="62.5" y="16" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>

    <!-- Point B (-1.5) -->
    <circle cx="107.5" cy="28" r="3.5" fill="#0f172a"/>
    <text x="107.5" y="16" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">B</text>

    <!-- Point C (-0.5) -->
    <circle cx="152.5" cy="28" r="3.5" fill="#0f172a"/>
    <text x="152.5" y="16" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">C</text>

    <!-- Point D (0.5) -->
    <circle cx="197.5" cy="28" r="3.5" fill="#0f172a"/>
    <text x="197.5" y="16" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">D</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "B", isCorrect: true },
    { text: "A", isCorrect: false },
    { text: "C", isCorrect: false },
    { text: "D", isCorrect: false }
  ];

  targetQ.explanation = `
1. **估算 \\(2\\sqrt{39}\\) 的數值**：<br>
   \\[
   2\\sqrt{39} = \\sqrt{4 \\times 39} = \\sqrt{156}
   \\]
   因為 \\(12.4^2 = 153.76\\)，\\(12.5^2 = 156.25\\)，<br>
   所以 \\(\\sqrt{156} \\approx 12.49\\)（約等於 \\(12.5\\)）。<br>
2. **計算算式的值**：<br>
   \\[
   11 - 2\\sqrt{39} = 11 - \\sqrt{156} \\approx 11 - 12.49 = \\mathbf{-1.49}
   \\]
3. **比對數線上各點的位置**：<br>
   - \\(A \\approx -2.5\\)<br>
   - \\(B \\approx -1.5\\)<br>
   - \\(C \\approx -0.5\\)<br>
   - \\(D \\approx 0.5\\)<br>
   因此 \\(-1.49\\) 與點 **\\(B\\)** 最接近。<br>
故選 (C)（或選項 [C] 對應的「B」）。
`;
}

fs.writeFileSync('./quiz_data/unit11.js', 'module.exports = ' + JSON.stringify(unit11, null, 2) + ';');
console.log('Unit 11 question 11-p1-11 (103會考第11題) updated successfully!');
