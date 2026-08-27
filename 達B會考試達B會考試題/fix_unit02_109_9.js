const fs = require('fs');

const unit02 = require('./quiz_data/unit02.js');

let targetQ = null;
for (const lvl of unit02.levels) {
  for (const q of lvl.questions) {
    if (q.id === "02-p1-7" || (q.source && q.source.includes("109") && q.source.includes("補") && (q.source.includes("09") || q.source.includes("9")))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 310 65" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Number line with arrow -->
    <line x1="15" y1="25" x2="285" y2="25" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="292,25 283,21 283,29" fill="#0f172a"/>

    <!-- Point A -->
    <circle cx="60" cy="25" r="3.5" fill="#0f172a"/>
    <text x="60" y="14" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>

    <!-- Point B (-1) -->
    <circle cx="180" cy="25" r="3.5" fill="#0f172a"/>
    <text x="180" y="14" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">B</text>
    <text x="180" y="47" font-size="15" font-weight="bold" fill="#0f172a" text-anchor="middle">-1</text>

    <!-- Point C (3) -->
    <circle cx="240" cy="25" r="3.5" fill="#0f172a"/>
    <text x="240" y="14" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">C</text>
    <text x="240" y="47" font-size="15" font-weight="bold" fill="#0f172a" text-anchor="middle">3</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "-9", isCorrect: true },
    { text: "-13", isCorrect: false },
    { text: "-5", isCorrect: false },
    { text: "-7", isCorrect: false }
  ];

  targetQ.explanation = `
1. **計算線段 \\(\\overline{BC}\\) 的長度**：<br>
   \\[
   \\overline{BC} = 3 - (-1) = 4
   \\]
2. **計算線段 \\(\\overline{AC}\\) 的長度**：<br>
   \\[
   \\overline{AC} = 3 \\times \\overline{BC} = 3 \\times 4 = 12
   \\]
3. **求 \\(A\\) 點的坐標**：<br>
   因為 \\(A\\) 點位於 \\(C\\) 點的左側，故 \\(A\\) 點坐標為：<br>
   \\[
   C - \\overline{AC} = 3 - 12 = \\mathbf{-9}
   \\]
故選 (A)（或「-9」）。
`;
}

fs.writeFileSync('./quiz_data/unit02.js', 'module.exports = ' + JSON.stringify(unit02, null, 2) + ';');
console.log('Unit 02 question 02-p1-7 (109會考補考09) updated successfully!');
