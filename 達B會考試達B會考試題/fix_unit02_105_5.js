const fs = require('fs');

const unit02 = require('./quiz_data/unit02.js');

let targetQ = null;
for (const lvl of unit02.levels) {
  for (const q of lvl.questions) {
    if (q.id === "02-p1-9" || (q.source && q.source.includes("105") && q.source.includes("5"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 320 55" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Number line with arrow -->
    <line x1="15" y1="25" x2="295" y2="25" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="302,25 293,21 293,29" fill="#0f172a"/>

    <!-- Point A -->
    <circle cx="55" cy="25" r="3.5" fill="#0f172a"/>
    <text x="55" y="14" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>

    <!-- Point B (AB = 3 units -> 80px) -->
    <circle cx="135" cy="25" r="3.5" fill="#0f172a"/>
    <text x="135" y="14" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">B</text>

    <!-- Point C (BC = 5 units -> 133px) -->
    <circle cx="268" cy="25" r="3.5" fill="#0f172a"/>
    <text x="268" y="14" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">C</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "介於 A、B 之間", isCorrect: false },
    { text: "在 C 的右邊", isCorrect: false },
    { text: "在 A 的左邊", isCorrect: false },
    { text: "介於 B、C 之間", isCorrect: true }
  ];

  targetQ.explanation = `
1. **分析各點間距離**：<br>
   - 線段 \\(\\overline{AB} = |a - b| = 3\\)<br>
   - 線段 \\(\\overline{BC} = |b - c| = 5\\)<br>
2. **判斷原點 \\(O\\) 的位置**：<br>
   - 原點 \\(O\\) 到 \\(A\\) 的距離為 4，到 \\(B\\) 的距離為 1。<br>
   - 因為 \\(\\overline{OA} = \\overline{AB} + \\overline{OB} = 3 + 1 = 4\\)，這表示點 \\(B\\) 介於 \\(A\\) 與 \\(O\\) 之間（即 \\(O\\) 位於 \\(B\\) 的右側 1 單位處）。<br>
   - 又因為 \\(\\overline{BC} = 5 > 1\\)，所以原點 \\(O\\) 位於 \\(B\\) 點右邊 1 單位處，恰好**介於 \\(B、C\\) 之間**。<br>
故選 (C)（或「介於 B、C 之間」）。
`;
}

fs.writeFileSync('./quiz_data/unit02.js', 'module.exports = ' + JSON.stringify(unit02, null, 2) + ';');
console.log('Unit 02 question 02-p1-9 (105會考第5題) updated successfully!');
