const fs = require('fs');

const unit11 = require('./quiz_data/unit11.js');

let targetQ = null;
for (const lvl of unit11.levels) {
  for (const q of lvl.questions) {
    if (q.id === "11-p3-2" || (q.source && q.source.includes("95") && q.source.includes("II") && q.source.includes("10"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 230 175" class="w-56 h-44 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Quadrilateral ABCD -->
    <polygon points="45,30 58,140 170,125 182,65" fill="none" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Right angle at B -->
    <polyline points="57,131 66,130 67,139" fill="none" stroke="#0f172a" stroke-width="1.2"/>

    <!-- Right angle at D -->
    <polyline points="173,63 171.5,71.5 180,74" fill="none" stroke="#0f172a" stroke-width="1.2"/>

    <!-- Vertex Labels -->
    <text x="36" y="28" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a">A</text>
    <text x="46" y="156" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a">B</text>
    <text x="178" y="140" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a">C</text>
    <text x="194" y="65" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a">D</text>

    <!-- Side Length Labels -->
    <text x="38" y="88" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">7</text>
    <text x="120" y="26" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">9</text>
    <text x="114" y="152" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">a</text>
    <text x="190" y="100" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">b</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "32", isCorrect: true },
    { text: "16", isCorrect: false },
    { text: "63", isCorrect: false },
    { text: "130", isCorrect: false }
  ];

  targetQ.explanation = `
1. **連接共用斜邊 \\(\\overline{AC}\\)**：<br>
   - 在直角 \\(\\triangle ABC\\) 中（\\(\\angle B = 90^\\circ\\)）：<br>
     \\[
     \\overline{AC}^2 = \\overline{AB}^2 + \\overline{BC}^2 = 7^2 + a^2 = 49 + a^2
     \\]
   - 在直角 \\(\\triangle ADC\\) 中（\\(\\angle D = 90^\\circ\\)）：<br>
     \\[
     \\overline{AC}^2 = \\overline{AD}^2 + \\overline{CD}^2 = 9^2 + b^2 = 81 + b^2
     \\]
2. **利用畢氏定理列等式與平方差公式**：<br>
   \\[
   49 + a^2 = 81 + b^2 \\implies a^2 - b^2 = 81 - 49 = 32
   \\]
   根據平方差公式：<br>
   \\[
   (a + b)(a - b) = a^2 - b^2 = \\mathbf{32}
   \\]
故選 (C)（或選項 [C] 對應的「32」）。
`;
}

fs.writeFileSync('./quiz_data/unit11.js', 'module.exports = ' + JSON.stringify(unit11, null, 2) + ';');
console.log('Unit 11 question 11-p3-2 (95基測II第10題) updated successfully!');
