const fs = require('fs');

const unit17 = require('./quiz_data/unit17.js');

let targetQ = null;
for (const lvl of unit17.levels) {
  for (const q of lvl.questions) {
    if (q.id === "17-p1-8" || (q.source && q.source.includes("104") && q.source.includes("13"))) {
      targetQ = q;
      break;
    }
  }
}

const svgCode = `
<div class="p-2 text-center">
  <svg viewBox="0 0 320 220" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- ==================== Top Diagram: 圖一 ==================== -->
    <!-- Top Ruler (甲尺) -->
    <rect x="25" y="8" width="270" height="38" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
    <text x="160" y="30" font-size="15" font-weight="bold" fill="#0f172a" text-anchor="middle">甲 尺</text>
    
    <!-- Ticks: Top Ruler -->
    <line x1="38" y1="36" x2="38" y2="46" stroke="#0f172a" stroke-width="1.6"/>
    <text x="38" y="27" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">0</text>
    <line x1="45" y1="40" x2="45" y2="46" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="52" y1="40" x2="52" y2="46" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="59" y1="40" x2="59" y2="46" stroke="#0f172a" stroke-width="1.1"/>

    <line x1="64" y1="43" x2="230" y2="43" stroke="#0f172a" stroke-width="1" stroke-dasharray="2,2"/>

    <line x1="235" y1="40" x2="235" y2="46" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="242" y1="40" x2="242" y2="46" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="249" y1="36" x2="249" y2="46" stroke="#0f172a" stroke-width="1.6"/>
    <text x="249" y="27" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">36</text>
    <line x1="256" y1="40" x2="256" y2="46" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="263" y1="40" x2="263" y2="46" stroke="#0f172a" stroke-width="1.1"/>

    <!-- Bottom Ruler (乙尺) -->
    <rect x="25" y="46" width="270" height="38" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
    <text x="160" y="72" font-size="15" font-weight="bold" fill="#0f172a" text-anchor="middle">乙 尺</text>

    <!-- Ticks: Bottom Ruler -->
    <line x1="38" y1="46" x2="38" y2="56" stroke="#0f172a" stroke-width="1.6"/>
    <text x="38" y="74" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">0</text>
    <line x1="45" y1="46" x2="45" y2="52" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="52" y1="46" x2="52" y2="52" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="59" y1="46" x2="59" y2="52" stroke="#0f172a" stroke-width="1.1"/>

    <line x1="64" y1="49" x2="230" y2="49" stroke="#0f172a" stroke-width="1" stroke-dasharray="2,2"/>

    <line x1="235" y1="46" x2="235" y2="52" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="242" y1="46" x2="242" y2="52" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="249" y1="46" x2="249" y2="56" stroke="#0f172a" stroke-width="1.6"/>
    <text x="249" y="74" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">48</text>
    <line x1="256" y1="46" x2="256" y2="52" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="263" y1="46" x2="263" y2="52" stroke="#0f172a" stroke-width="1.1"/>

    <!-- Middle Caption: 圖一 -->
    <text x="160" y="104" font-size="15" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 一</text>

    <!-- ==================== Bottom Diagram: 平移後 ==================== -->
    <!-- Top Ruler (甲尺, Shifted Right) -->
    <rect x="42" y="118" width="250" height="38" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
    <text x="135" y="140" font-size="15" font-weight="bold" fill="#0f172a" text-anchor="middle">甲 尺</text>

    <line x1="55" y1="146" x2="55" y2="156" stroke="#0f172a" stroke-width="1.6"/>
    <text x="55" y="137" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">0</text>
    <line x1="62" y1="150" x2="62" y2="156" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="69" y1="150" x2="69" y2="156" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="76" y1="150" x2="76" y2="156" stroke="#0f172a" stroke-width="1.1"/>

    <line x1="81" y1="153" x2="175" y2="153" stroke="#0f172a" stroke-width="1" stroke-dasharray="2,2"/>

    <line x1="180" y1="150" x2="180" y2="156" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="187" y1="150" x2="187" y2="156" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="194" y1="146" x2="194" y2="156" stroke="#0f172a" stroke-width="1.6"/>
    <text x="194" y="137" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">21</text>
    <line x1="201" y1="150" x2="201" y2="156" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="208" y1="150" x2="208" y2="156" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="213" y1="153" x2="280" y2="153" stroke="#0f172a" stroke-width="1" stroke-dasharray="2,2"/>

    <!-- Bottom Ruler (乙尺) -->
    <rect x="22" y="156" width="255" height="38" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
    <text x="135" y="182" font-size="15" font-weight="bold" fill="#0f172a" text-anchor="middle">乙 尺</text>

    <line x1="27" y1="159" x2="49" y2="159" stroke="#0f172a" stroke-width="1" stroke-dasharray="2,2"/>
    <line x1="43" y1="156" x2="43" y2="162" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="49" y1="156" x2="49" y2="162" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="55" y1="156" x2="55" y2="166" stroke="#0f172a" stroke-width="1.6"/>
    <text x="55" y="184" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">4</text>
    <line x1="62" y1="156" x2="62" y2="162" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="69" y1="156" x2="69" y2="162" stroke="#0f172a" stroke-width="1.1"/>

    <line x1="76" y1="159" x2="175" y2="159" stroke="#0f172a" stroke-width="1" stroke-dasharray="2,2"/>

    <line x1="180" y1="156" x2="180" y2="162" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="187" y1="156" x2="187" y2="162" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="194" y1="156" x2="194" y2="166" stroke="#0f172a" stroke-width="1.6"/>
    <text x="194" y="185" font-size="16" font-weight="bold" fill="#0f172a" text-anchor="middle">？</text>
    <line x1="201" y1="156" x2="201" y2="162" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="208" y1="156" x2="208" y2="162" stroke="#0f172a" stroke-width="1.1"/>
    <line x1="213" y1="159" x2="265" y2="159" stroke="#0f172a" stroke-width="1" stroke-dasharray="2,2"/>
  </svg>
</div>
`;

if (targetQ) {
  targetQ.diagramSvg = svgCode;
  targetQ.options = [
    { text: "32", isCorrect: true },
    { text: "31", isCorrect: false },
    { text: "24", isCorrect: false },
    { text: "28", isCorrect: false }
  ];

  targetQ.explanation = `
1. **分析甲、乙兩尺刻度的比例關係**：<br>
   由圖一可知，兩尺刻度 0 對齊時，甲尺刻度 36 對準乙尺刻度 48。<br>
   這表示甲尺每 1 個刻度長度相當於乙尺的：<br>
   \\[
   \\frac{48}{36} = \\frac{4}{3}\\text{ 個刻度長}
   \\]
2. **計算平移後甲尺刻度 21 對應的乙尺刻度**：<br>
   將甲尺向右平移使得甲尺刻度 0 對準乙尺刻度 4。<br>
   甲尺刻度 21 距離其刻度 0 有 21 個甲尺單位長，換算成乙尺單位長為：<br>
   \\[
   21 \\times \\frac{4}{3} = 28\\text{ 個刻度長}
   \\]
   因此對齊的乙尺刻度為：<br>
   \\[
   4 + 28 = \\mathbf{32}
   \\]
故選 (D)（或選項 [C] 對應的「32」）。
`;
}

fs.writeFileSync('./quiz_data/unit17.js', 'module.exports = ' + JSON.stringify(unit17, null, 2) + ';');
console.log('Unit 17 question 17-p1-8 (104會考第13題) updated successfully!');
