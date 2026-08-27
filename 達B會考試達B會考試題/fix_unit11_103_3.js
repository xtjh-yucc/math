const fs = require('fs');

const unit11 = require('./quiz_data/unit11.js');

let targetQ = null;
for (const lvl of unit11.levels) {
  for (const q of lvl.questions) {
    if (q.id === "11-p3-4" || (q.source && q.source.includes("103") && q.source.includes("3"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 230 150" class="w-56 h-40 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Trapezoid ABCD outer frame -->
    <polygon points="90,38 175,38 208,98 12,98" fill="none" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Altitude AE -->
    <line x1="90" y1="38" x2="90" y2="98" stroke="#0f172a" stroke-width="1.6"/>

    <!-- Segment DE -->
    <line x1="175" y1="38" x2="90" y2="98" stroke="#0f172a" stroke-width="1.6"/>

    <!-- Right angle mark at E -->
    <polyline points="82,98 82,90 90,90" fill="none" stroke="#94a3b8" stroke-width="1.3"/>

    <!-- Vertex Labels -->
    <text x="90" y="28" font-size="16" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>
    <text x="175" y="28" font-size="16" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">D</text>
    <text x="4" y="104" font-size="16" font-weight="bold" font-style="italic" fill="#0f172a">B</text>
    <text x="90" y="116" font-size="16" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">E</text>
    <text x="214" y="104" font-size="16" font-weight="bold" font-style="italic" fill="#0f172a">C</text>

    <!-- Bottom Caption -->
    <text x="110" y="140" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 一 )</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "6\\sqrt{2}", isCorrect: true },
    { text: "6\\sqrt{3}", isCorrect: false },
    { text: "9", isCorrect: false },
    { text: "8", isCorrect: false }
  ];

  targetQ.explanation = `
1. **在直角 \\(\\triangle ABE\\) 中求高 \\(\\overline{AE}\\)**：<br>
   已知 \\(\\overline{AE} \\perp \\overline{BC}\\)，\\(\\overline{AB} = 10\\)，\\(\\overline{BE} = 8\\)：<br>
   \\[
   \\overline{AE} = \\sqrt{\\overline{AB}^2 - \\overline{BE}^2} = \\sqrt{10^2 - 8^2} = \\sqrt{100 - 64} = \\sqrt{36} = \\mathbf{6}
   \\]
2. **在直角 \\(\\triangle ADE\\) 中求 \\(\\overline{AD}\\)**：<br>
   因為 \\(\\overline{AD} // \\overline{BC}\\) 且 \\(\\overline{AE} \\perp \\overline{BC}\\)，所以 \\(\\overline{AE} \\perp \\overline{AD}\\)（\\(\\angle DAE = 90^\\circ\\)）。<br>
   在直角 \\(\\triangle ADE\\) 中，斜邊為 \\(\\overline{DE} = 6\\sqrt{3}\\)，股為 \\(\\overline{AE} = 6\\)：<br>
   \\[
   \\overline{AD} = \\sqrt{\\overline{DE}^2 - \\overline{AE}^2} = \\sqrt{(6\\sqrt{3})^2 - 6^2}
   \\]
   \\[
   = \\sqrt{108 - 36} = \\sqrt{72} = \\mathbf{6\\sqrt{2}}
   \\]
故選 (C)（或選項 [C] 對應的「\\(6\\sqrt{2}\\)」）。
`;
}

fs.writeFileSync('./quiz_data/unit11.js', 'module.exports = ' + JSON.stringify(unit11, null, 2) + ';');
console.log('Unit 11 question 11-p3-4 (103會考第3題) updated successfully!');
