const fs = require('fs');

const unit03 = require('./quiz_data/unit03.js');

let targetQ = null;
for (const lvl of unit03.levels) {
  for (const q of lvl.questions) {
    if (q.id === "03-exam-5" || (q.source && q.source.includes("115") && q.source.includes("8"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 320 170" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- ==================== Left: 3D Petri Dish ==================== -->
    <g transform="translate(10, 20)">
      <!-- Top rim / body of petri dish -->
      <ellipse cx="50" cy="40" rx="42" ry="14" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="8" y1="40" x2="8" y2="58" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="92" y1="40" x2="92" y2="58" stroke="#0f172a" stroke-width="1.4"/>
      <path d="M 8,58 A 42,14 0 0,0 92,58" fill="none" stroke="#0f172a" stroke-width="1.4"/>

      <!-- Lower dish / base -->
      <ellipse cx="50" cy="48" rx="43" ry="14" fill="none" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="2,2"/>
      <line x1="7" y1="48" x2="7" y2="66" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="93" y1="48" x2="93" y2="66" stroke="#0f172a" stroke-width="1.4"/>
      <path d="M 7,66 A 43,14 0 0,0 93,66" fill="none" stroke="#0f172a" stroke-width="1.4"/>

      <!-- Label -->
      <text x="50" y="92" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">培養皿</text>
    </g>

    <!-- Arrow -->
    <polygon points="128,68 116,63 116,73" fill="#0f172a"/>
    <line x1="108" y1="68" x2="124" y2="68" stroke="#0f172a" stroke-width="2.5"/>

    <!-- ==================== Right: Top-down View ==================== -->
    <g transform="translate(145, 5)">
      <!-- Petri dish boundary circle -->
      <circle cx="80" cy="70" r="66" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

      <!-- Region 丙 (Huge: r=28) -->
      <circle cx="50" cy="56" r="28" fill="none" stroke="#94a3b8" stroke-width="1.6"/>
      <text x="50" y="24" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">丙</text>

      <!-- Region 乙 (Small: r=10) -->
      <circle cx="112" cy="48" r="10" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
      <text x="112" y="34" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">乙</text>

      <!-- Region 丁 (Medium: r=16) -->
      <circle cx="82" cy="104" r="16" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
      <text x="82" y="84" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">丁</text>

      <!-- Region 甲 (Tiny: r=3) -->
      <circle cx="116" cy="100" r="3" fill="none" stroke="#94a3b8" stroke-width="1.4"/>
      <text x="116" y="93" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">甲</text>
    </g>

    <!-- Figure Caption -->
    <text x="160" y="162" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 二 )</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "1.7 × 10⁷ 個", isCorrect: true },
    { text: "1.7 × 10⁵ 個", isCorrect: false },
    { text: "1.7 × 10⁶ 個", isCorrect: false },
    { text: "1.7 × 10⁸ 個", isCorrect: false }
  ];

  targetQ.explanation = `
1. **由俯視圖判斷四個區域面積的大小關係**：<br>
   觀察圖(二)中各圓形區域的大小：<br>
   \\[
   \\text{甲} < \\text{乙} < \\text{丁} < \\text{丙}
   \\]
2. **比較細菌數量範圍**：<br>
   已知細菌均勻分布，區域面積越大細菌數越多：<br>
   - 乙區域細菌數 \\(= 7.3 \\times 10^6\\) 個<br>
   - 丙區域細菌數 \\(= 5.4 \\times 10^7\\) 個<br>
   因此丁區域的細菌數必定介於乙與丙之間：<br>
   \\[
   7.3 \\times 10^6 < \\text{丁} < 5.4 \\times 10^7
   \\]
   化為相同次方比較：<br>
   \\[
   0.73 \\times 10^7 < \\text{丁} < 5.4 \\times 10^7
   \\]
3. **比對選項**：<br>
   只有 **\\(1.7 \\times 10^7\\)** 落在此範圍內（\\(0.73 \\times 10^7 < 1.7 \\times 10^7 < 5.4 \\times 10^7\\)）。<br>
故選 (B)（或「\\(1.7 \\times 10^7\\) 個」）。
`;
}

fs.writeFileSync('./quiz_data/unit03.js', 'module.exports = ' + JSON.stringify(unit03, null, 2) + ';');
console.log('Unit 03 question 03-exam-5 (115會考第8題) updated successfully!');
