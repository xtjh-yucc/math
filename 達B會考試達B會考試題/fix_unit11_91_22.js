const fs = require('fs');

const unit11 = require('./quiz_data/unit11.js');

let targetQ = null;
for (const lvl of unit11.levels) {
  for (const q of lvl.questions) {
    if (q.id === "11-p3-1" || (q.source && q.source.includes("91") && q.source.includes("II") && q.source.includes("22"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 190 170" class="w-48 h-44 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Quadrilateral ABCD -->
    <polygon points="109,32 140,50 140,140 50,140" fill="none" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Right angle at C(140, 140) -->
    <polyline points="140,131 131,131 131,140" fill="none" stroke="#0f172a" stroke-width="1.2"/>

    <!-- Right angle at A(109, 32) -->
    <polyline points="116,36 112,43 105,39" fill="none" stroke="#0f172a" stroke-width="1.2"/>

    <!-- Vertex Labels -->
    <!-- A -->
    <text x="105" y="22" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>

    <!-- D -->
    <text x="152" y="50" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a">D</text>

    <!-- C -->
    <text x="152" y="146" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a">C</text>

    <!-- B -->
    <text x="36" y="146" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="end">B</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "6 < \\overline{AB} < 7", isCorrect: true },
    { text: "5 < \\overline{AB} < 6", isCorrect: false },
    { text: "7 < \\overline{AB} < 8", isCorrect: false },
    { text: "8 < \\overline{AB} < 9", isCorrect: false }
  ];

  targetQ.explanation = `
1. **連接對角線 \\(\\overline{BD}\\)**：<br>
   在直角 \\(\\triangle BCD\\) 中（\\(\\angle C = 90^\\circ\\)）：<br>
   \\[
   \\overline{BD}^2 = \\overline{BC}^2 + \\overline{CD}^2 = 5^2 + 5^2 = 25 + 25 = 50
   \\]
2. **在直角 \\(\\triangle ABD\\) 中求 \\(\\overline{AB}\\)**：<br>
   已知 \\(\\angle A = 90^\\circ\\)，斜邊為 \\(\\overline{BD}\\)：<br>
   \\[
   \\overline{AB}^2 + \\overline{AD}^2 = \\overline{BD}^2
   \\]
   \\[
   \\overline{AB}^2 + 2^2 = 50 \\implies \\overline{AB}^2 = 50 - 4 = 46
   \\]
   \\[
   \\overline{AB} = \\sqrt{46}
   \\]
3. **估算 \\(\\overline{AB}\\) 的範圍**：<br>
   因為 \\(6^2 = 36 < 46 < 7^2 = 49\\)，所以：<br>
   \\[
   \\mathbf{6 < \\overline{AB} < 7}
   \\]
故選 (A)（或「\\(6 < \\overline{AB} < 7\\)」）。
`;
}

fs.writeFileSync('./quiz_data/unit11.js', 'module.exports = ' + JSON.stringify(unit11, null, 2) + ';');
console.log('Unit 11 question 11-p3-1 (91基測II第22題) updated successfully!');
