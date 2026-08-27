const fs = require('fs');

const unit02 = require('./quiz_data/unit02.js');

let targetQ = null;
for (const lvl of unit02.levels) {
  for (const q of lvl.questions) {
    if (q.id === "02-p1-8" || (q.source && q.source.includes("97") && q.source.includes("I") && q.source.includes("4"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 320 60" class="w-full max-w-md mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Number line with arrow -->
    <line x1="15" y1="25" x2="295" y2="25" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="302,25 293,21 293,29" fill="#0f172a"/>

    <!-- Point p -->
    <circle cx="45" cy="25" r="3.5" fill="#0f172a"/>
    <text x="45" y="48" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">p</text>

    <!-- Point q -->
    <circle cx="100" cy="25" r="3.5" fill="#0f172a"/>
    <text x="100" y="48" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">q</text>

    <!-- Point r -->
    <circle cx="228" cy="25" r="3.5" fill="#0f172a"/>
    <text x="228" y="48" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">r</text>

    <!-- Point s -->
    <circle cx="265" cy="25" r="3.5" fill="#0f172a"/>
    <text x="265" y="48" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">s</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "7", isCorrect: true },
    { text: "13", isCorrect: false },
    { text: "11", isCorrect: false },
    { text: "9", isCorrect: false }
  ];

  targetQ.explanation = `
由數線上四點由左至右順序可知 \\(p < q < r < s\\)：<br>
1. \\(|p - r| = r - p = 10\\)（線段 \\(\\overline{PR} = 10\\)）<br>
2. \\(|p - s| = s - p = 12\\)（線段 \\(\\overline{PS} = 12\\)）<br>
3. \\(|q - s| = s - q = 9\\)（線段 \\(\\overline{QS} = 9\\)）<br>
因此：<br>
- 線段 \\(\\overline{RS} = \\overline{PS} - \\overline{PR} = 12 - 10 = 2\\)<br>
- 線段 \\(\\overline{QR} = \\overline{QS} - \\overline{RS} = 9 - 2 = 7\\)<br>
故 \\(|q - r| = \\overline{QR} = \\mathbf{7}\\)。<br>
故選 (A)（或「7」）。
`;
}

fs.writeFileSync('./quiz_data/unit02.js', 'module.exports = ' + JSON.stringify(unit02, null, 2) + ';');
console.log('Unit 02 question 02-p1-8 (97基測I第4題) updated successfully!');
