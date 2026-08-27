const fs = require('fs');

const unit13 = require('./quiz_data/unit13.js');

let targetQ = null;
for (const lvl of unit13.levels) {
  for (const q of lvl.questions) {
    if (q.id === "13-p1-13" || (q.source && q.source.includes("99") && q.source.includes("II") && q.source.includes("10"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 325 65" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Number line with arrow -->
    <line x1="15" y1="28" x2="300" y2="28" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="307,28 298,24 298,32" fill="#0f172a"/>

    <!-- Point O (0) -->
    <circle cx="45" cy="28" r="3.5" fill="#0f172a"/>
    <text x="45" y="16" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">O</text>
    <text x="45" y="49" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">0</text>

    <!-- Point A (a) -->
    <circle cx="135" cy="28" r="3.5" fill="#0f172a"/>
    <text x="135" y="16" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>
    <text x="135" y="49" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">a</text>

    <!-- Point B (b) -->
    <circle cx="180" cy="28" r="3.5" fill="#0f172a"/>
    <text x="180" y="16" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">B</text>
    <text x="180" y="49" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">b</text>

    <!-- Point C (20) -->
    <circle cx="225" cy="28" r="3.5" fill="#0f172a"/>
    <text x="225" y="16" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">C</text>
    <text x="225" y="49" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">20</text>

    <!-- Point D (d) -->
    <circle cx="270" cy="28" r="3.5" fill="#0f172a"/>
    <text x="270" y="16" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">D</text>
    <text x="270" y="49" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">d</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "12", isCorrect: true },
    { text: "14", isCorrect: false },
    { text: "11", isCorrect: false },
    { text: "13", isCorrect: false }
  ];

  targetQ.explanation = `
1. **設等差數列的公差為 \\(k\\)**：<br>
   由數線由左至右可知 \\(a < b < 20 < d\\)，故公差 \\(k > 0\\)。<br>
   數列各項可表示為：<br>
   - \\(b = a + k\\)<br>
   - \\(C = 20 = a + 2k\\)<br>
   - \\(d = a + 3k\\)<br>
2. **利用 \\(|a - d| = 12\\) 求公差 \\(k\\)**：<br>
   \\[
   |a - d| = d - a = (a + 3k) - a = 3k = 12 \\implies k = 4
   \\]
3. **求 \\(a\\) 的值**：<br>
   將 \\(k = 4\\) 代入 \\(a + 2k = 20\\)：<br>
   \\[
   a + 2(4) = 20 \\implies a + 8 = 20 \\implies a = \\mathbf{12}
   \\]
故選 (D)（或選項 [D] 對應的「12」）。
`;
}

fs.writeFileSync('./quiz_data/unit13.js', 'module.exports = ' + JSON.stringify(unit13, null, 2) + ';');
console.log('Unit 13 question 13-p1-13 (99基測II第10題) updated successfully!');
