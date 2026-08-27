const fs = require('fs');

const unit11 = require('./quiz_data/unit11.js');

let targetQ = null;
for (const lvl of unit11.levels) {
  for (const q of lvl.questions) {
    if (q.id === "11-p1-8" || (q.source && q.source.includes("98") && q.source.includes("II") && q.source.includes("4"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 310 65" class="w-full max-w-md mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Number line with arrow -->
    <line x1="15" y1="28" x2="280" y2="28" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="287,28 278,24 278,32" fill="#0f172a"/>

    <!-- Ticks & Labels: 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7 -->
    <!-- 3 (x=35) -->
    <line x1="35" y1="22" x2="35" y2="34" stroke="#0f172a" stroke-width="1.4"/>
    <text x="35" y="50" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">3</text>

    <!-- 3.5 (x=65) -->
    <line x1="65" y1="22" x2="65" y2="34" stroke="#0f172a" stroke-width="1.4"/>
    <text x="65" y="50" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">3.5</text>

    <!-- 4 (x=95) -->
    <line x1="95" y1="22" x2="95" y2="34" stroke="#0f172a" stroke-width="1.4"/>
    <text x="95" y="50" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">4</text>

    <!-- 4.5 (x=125) -->
    <line x1="125" y1="22" x2="125" y2="34" stroke="#0f172a" stroke-width="1.4"/>
    <text x="125" y="50" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">4.5</text>

    <!-- 5 (x=155) -->
    <line x1="155" y1="22" x2="155" y2="34" stroke="#0f172a" stroke-width="1.4"/>
    <text x="155" y="50" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">5</text>

    <!-- 5.5 (x=185) -->
    <line x1="185" y1="22" x2="185" y2="34" stroke="#0f172a" stroke-width="1.4"/>
    <text x="185" y="50" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">5.5</text>

    <!-- 6 (x=215) -->
    <line x1="215" y1="22" x2="215" y2="34" stroke="#0f172a" stroke-width="1.4"/>
    <text x="215" y="50" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">6</text>

    <!-- 6.5 (x=245) -->
    <line x1="245" y1="22" x2="245" y2="34" stroke="#0f172a" stroke-width="1.4"/>
    <text x="245" y="50" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">6.5</text>

    <!-- 7 (x=275) -->
    <line x1="275" y1="22" x2="275" y2="34" stroke="#0f172a" stroke-width="1.4"/>
    <text x="275" y="50" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">7</text>

    <!-- Points A, B, C, D -->
    <!-- Point A (at 3.5 -> x=65) -->
    <circle cx="65" cy="28" r="3.5" fill="#0f172a"/>
    <text x="65" y="16" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>

    <!-- Point B (at 4.2 -> x=107) -->
    <circle cx="107" cy="28" r="3.5" fill="#0f172a"/>
    <text x="107" y="16" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">B</text>

    <!-- Point C (at 5.25 -> x=170) -->
    <circle cx="170" cy="28" r="3.5" fill="#0f172a"/>
    <text x="170" y="16" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">C</text>

    <!-- Point D (at 6.5 -> x=245) -->
    <circle cx="245" cy="28" r="3.5" fill="#0f172a"/>
    <text x="245" y="16" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">D</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "A", isCorrect: true },
    { text: "B", isCorrect: false },
    { text: "C", isCorrect: false },
    { text: "D", isCorrect: false }
  ];

  targetQ.explanation = `
1. **估算 \\(\\sqrt{13.1}\\) 的數值**：<br>
   因為 \\(3.6^2 = 12.96\\)，\\(3.7^2 = 13.69\\)，<br>
   所以 \\(\\sqrt{13.1} \\approx 3.62\\)。<br>
2. **比較數線上各點的位置**：<br>
   - 點 \\(A\\) 在 \\(3.5\\) 處，\\(|3.62 - 3.5| = 0.12\\)。<br>
   - 點 \\(B\\) 在約 \\(4.2\\) 處，\\(|4.2 - 3.62| = 0.58\\)。<br>
   - 點 \\(C\\) 與點 \\(D\\) 皆大於 \\(5\\)。<br>
   因此與 \\(\\sqrt{13.1}\\) 最接近的點為 **\\(A\\)**。<br>
故選 (B)（或選項 [B] 對應的「A」）。
`;
}

fs.writeFileSync('./quiz_data/unit11.js', 'module.exports = ' + JSON.stringify(unit11, null, 2) + ';');
console.log('Unit 11 question 11-p1-8 (98基測II第4題) updated successfully!');
