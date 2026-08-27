const fs = require('fs');

const unit11 = require('./quiz_data/unit11.js');

let targetQ = null;
for (const lvl of unit11.levels) {
  for (const q of lvl.questions) {
    if (q.id === "11-p3-3" || (q.source && q.source.includes("94") && q.source.includes("I") && q.source.includes("17"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 310 145" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Path 甲 -> 乙 -> 丙 -> 丁 -->
    <polyline points="31,55 95,55 125.1,111.5 231,55" fill="none" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Right angle at 丙 -->
    <polyline points="121.3,104.5 128.3,100.7 132.1,107.7" fill="none" stroke="#0f172a" stroke-width="1.2"/>

    <!-- Points -->
    <circle cx="31" cy="55" r="3" fill="#0f172a"/>
    <circle cx="95" cy="55" r="3" fill="#0f172a"/>
    <circle cx="125.1" cy="111.5" r="3" fill="#0f172a"/>
    <circle cx="231" cy="55" r="3" fill="#0f172a"/>

    <!-- Labels -->
    <text x="31" y="42" font-size="16" font-weight="bold" fill="#0f172a" text-anchor="middle">甲</text>
    <text x="95" y="42" font-size="16" font-weight="bold" fill="#0f172a" text-anchor="middle">乙</text>
    <text x="125" y="132" font-size="16" font-weight="bold" fill="#0f172a" text-anchor="middle">丙</text>
    <text x="247" y="60" font-size="16" font-weight="bold" fill="#0f172a">丁</text>

    <!-- Compass (North Arrow) -->
    <g transform="translate(285, 30)">
      <line x1="0" y1="55" x2="0" y2="15" stroke="#0f172a" stroke-width="1.6"/>
      <polygon points="0,8 -4,18 4,18" fill="#0f172a"/>
      <line x1="-5" y1="40" x2="5" y2="40" stroke="#0f172a" stroke-width="1.4"/>
      <text x="0" y="4" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">N</text>
    </g>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "25", isCorrect: true },
    { text: "19.5", isCorrect: false },
    { text: "28", isCorrect: false },
    { text: "24", isCorrect: false }
  ];

  targetQ.explanation = `
因車輛維持等速行駛，可行駛的「分鐘數」直接代表「距離比例」：<br>
1. **分析直角 \\(\\triangle \\text{乙丙丁}\\)**：<br>
   - \\(\\overline{\\text{乙丙}} = 8\\) 分鐘<br>
   - \\(\\overline{\\text{丙丁}} = 15\\) 分鐘<br>
   - 於丙處左轉 \\(90^\\circ\\)，故 \\(\\angle \\text{乙丙丁} = 90^\\circ\\)<br>
   由畢氏定理可得斜邊 \\(\\overline{\\text{乙丁}}\\)：<br>
   \\[
   \\overline{\\text{乙丁}} = \\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = \\sqrt{289} = \\mathbf{17}\\text{ 分鐘}
   \\]
2. **由甲地直接向東直行至丁地**：<br>
   已知「甲 \\(\\to\\) 乙」為向東直行，且「甲 \\(\\to\\) 丁」亦為向東直行，表示甲、乙、丁三點共線：<br>
   \\[
   \\overline{\\text{甲丁}} = \\overline{\\text{甲乙}} + \\overline{\\text{乙丁}} = 8 + 17 = \\mathbf{25}\\text{ 分鐘}
   \\]
故選 (B)（或選項 [B] 對應的「25」）。
`;
}

fs.writeFileSync('./quiz_data/unit11.js', 'module.exports = ' + JSON.stringify(unit11, null, 2) + ';');
console.log('Unit 11 question 11-p3-3 (94基測I第17題) updated successfully!');
