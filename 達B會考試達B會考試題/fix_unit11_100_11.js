const fs = require('fs');

const unit11 = require('./quiz_data/unit11.js');

let targetQ = null;
for (const lvl of unit11.levels) {
  for (const q of lvl.questions) {
    if (q.id === "11-p1-9" || (q.source && q.source.includes("100") && q.source.includes("I") && q.source.includes("11"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 320 65" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Number line with arrow -->
    <line x1="15" y1="28" x2="295" y2="28" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="302,28 293,24 293,32" fill="#0f172a"/>

    <!-- Point O (0) -->
    <circle cx="45" cy="28" r="3.5" fill="#0f172a"/>
    <text x="45" y="16" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">O</text>
    <text x="45" y="49" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">0</text>

    <!-- Point A (2.5) -->
    <circle cx="132" cy="28" r="3.5" fill="#0f172a"/>
    <text x="132" y="16" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>
    <text x="132" y="49" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">2.5</text>

    <!-- Point B (3.6) -->
    <circle cx="171" cy="28" r="3.5" fill="#0f172a"/>
    <text x="171" y="16" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">B</text>
    <text x="171" y="49" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">3.6</text>

    <!-- Point C (4.7) -->
    <circle cx="210" cy="28" r="3.5" fill="#0f172a"/>
    <text x="210" y="16" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">C</text>
    <text x="210" y="49" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">4.7</text>

    <!-- Point D (5.8) -->
    <circle cx="248" cy="28" r="3.5" fill="#0f172a"/>
    <text x="248" y="16" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">D</text>
    <text x="248" y="49" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">5.8</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "\\overline{BC}", isCorrect: true },
    { text: "\\overline{OA}", isCorrect: false },
    { text: "\\overline{AB}", isCorrect: false },
    { text: "\\overline{CD}", isCorrect: false }
  ];

  targetQ.explanation = `
1. **估算 \\(\\sqrt{18}\\) 的近似值**：<br>
   因為 \\(4^2 = 16\\)，\\(4.2^2 = 17.64\\)，\\(4.3^2 = 18.49\\)，<br>
   所以 \\(4.2 < \\sqrt{18} < 4.3\\)（約等於 \\(4.24\\)）。<br>
2. **判斷落在的線段區間**：<br>
   觀察數線上各點的坐標：<br>
   \\[
   B(3.6) < \\sqrt{18} \\approx 4.24 < C(4.7)
   \\]
   因此 \\(\\sqrt{18}\\) 必定落在線段 **\\(\\overline{BC}\\)** 上。<br>
故選 (C)（或「\\(\\overline{BC}\\)」）。
`;
}

fs.writeFileSync('./quiz_data/unit11.js', 'module.exports = ' + JSON.stringify(unit11, null, 2) + ';');
console.log('Unit 11 question 11-p1-9 (100基測I第11題) updated successfully!');
