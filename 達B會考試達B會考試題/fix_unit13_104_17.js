const fs = require('fs');

const unit13 = require('./quiz_data/unit13.js');

let targetQ = null;
for (const lvl of unit13.levels) {
  for (const q of lvl.questions) {
    if (q.id === "13-p1-15" || (q.source && q.source.includes("104") && q.source.includes("17"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 450 115" class="w-full max-w-lg mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Buildings at A -->
    <g transform="translate(15, 22)">
      <rect x="10" y="8" width="12" height="42" fill="#94a3b8" stroke="#334155" stroke-width="0.8"/>
      <rect x="23" y="16" width="10" height="34" fill="#cbd5e1" stroke="#334155" stroke-width="0.8"/>
      <rect x="4" y="24" width="8" height="26" fill="#64748b" stroke="#334155" stroke-width="0.8"/>
    </g>

    <!-- Main Road Line -->
    <line x1="45" y1="72" x2="410" y2="72" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Point A (0) -->
    <line x1="45" y1="66" x2="45" y2="78" stroke="#0f172a" stroke-width="1.6"/>
    <text x="32" y="82" font-size="16" font-weight="bold" font-style="italic" fill="#0f172a">A</text>
    <text x="45" y="96" font-size="15" font-weight="bold" fill="#0f172a" text-anchor="middle">0</text>

    <!-- Signboard 1 (12) -->
    <line x1="85" y1="66" x2="85" y2="78" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="85" y1="72" x2="85" y2="46" stroke="#475569" stroke-width="1.6"/>
    <rect x="74" y="44" width="22" height="15" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.2"/>
    <text x="85" y="96" font-size="15" font-weight="bold" fill="#0f172a" text-anchor="middle">12</text>

    <!-- Signboard 2 (39) -->
    <line x1="150" y1="66" x2="150" y2="78" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="150" y1="72" x2="150" y2="46" stroke="#475569" stroke-width="1.6"/>
    <rect x="139" y="44" width="22" height="15" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.2"/>
    <text x="150" y="96" font-size="15" font-weight="bold" fill="#0f172a" text-anchor="middle">39</text>

    <!-- Signboard 3 (66) -->
    <line x1="215" y1="66" x2="215" y2="78" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="215" y1="72" x2="215" y2="46" stroke="#475569" stroke-width="1.6"/>
    <rect x="204" y="44" width="22" height="15" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.2"/>
    <text x="215" y="96" font-size="15" font-weight="bold" fill="#0f172a" text-anchor="middle">66</text>

    <!-- Ellipsis Dots in Middle -->
    <g fill="#0f172a">
      <circle cx="275" cy="54" r="2"/>
      <circle cx="290" cy="54" r="2"/>
      <circle cx="305" cy="54" r="2"/>
      <circle cx="320" cy="54" r="2"/>
      <circle cx="335" cy="54" r="2"/>
      <circle cx="350" cy="54" r="2"/>

      <circle cx="275" cy="94" r="2"/>
      <circle cx="290" cy="94" r="2"/>
      <circle cx="305" cy="94" r="2"/>
      <circle cx="320" cy="94" r="2"/>
      <circle cx="335" cy="94" r="2"/>
      <circle cx="350" cy="94" r="2"/>
    </g>

    <!-- Scenery & Point B -->
    <g transform="translate(375, 18)">
      <!-- Tree 1 -->
      <circle cx="7" cy="38" r="7" fill="#94a3b8" stroke="#475569" stroke-width="0.8"/>
      <line x1="7" y1="45" x2="7" y2="54" stroke="#475569" stroke-width="1.2"/>
      <!-- Tall Building -->
      <rect x="15" y="6" width="18" height="48" fill="#cbd5e1" stroke="#334155" stroke-width="1"/>
      <line x1="15" y1="18" x2="33" y2="18" stroke="#94a3b8" stroke-width="0.8"/>
      <line x1="15" y1="30" x2="33" y2="30" stroke="#94a3b8" stroke-width="0.8"/>
      <line x1="15" y1="42" x2="33" y2="42" stroke="#94a3b8" stroke-width="0.8"/>
      <!-- Tree 2 -->
      <circle cx="39" cy="41" r="5.5" fill="#94a3b8" stroke="#475569" stroke-width="0.8"/>
      <line x1="39" y1="46.5" x2="39" y2="54" stroke="#475569" stroke-width="1.2"/>
    </g>

    <!-- Point B (410) -->
    <line x1="410" y1="66" x2="410" y2="78" stroke="#0f172a" stroke-width="1.6"/>
    <text x="420" y="82" font-size="16" font-weight="bold" font-style="italic" fill="#0f172a">B</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "336", isCorrect: true },
    { text: "316", isCorrect: false },
    { text: "309", isCorrect: false },
    { text: "339", isCorrect: false }
  ];

  targetQ.explanation = `
1. **計算車子行駛後停止的位置**：<br>
   車子從距 \\(A\\) 地 19 公里處出發，向東直行 320 公里後停止：<br>
   \\[
   \\text{停止位置} = 19 + 320 = \\mathbf{339}\\text{ 公里}
   \\]
2. **分析看板位置形成等差數列**：<br>
   第 1 個看板距 \\(A\\) 地 12 公里，之後每 27 公里設一個：<br>
   \\[
   a_n = 12 + (n - 1) \\times 27
   \\]
3. **求停止前經過的最後一個看板**：<br>
   看板位置必須小於或等於停止位置 339 公里：<br>
   \\[
   12 + (n - 1) \\times 27 \\le 339
   \\]
   \\[
   (n - 1) \\times 27 \\le 327 \\implies n - 1 \\le \\frac{327}{27} = 12.11\\dots
   \\]
   取整數 \\(n - 1 = 12 \\implies n = 13\\)。<br>
4. **計算第 13 個看板距 \\(A\\) 地的距離**：<br>
   \\[
   a_{13} = 12 + 12 \\times 27 = 12 + 324 = \\mathbf{336}\\text{ 公里}
   \\]
故選 (A)（或選項 [A] 對應的「336」）。
`;
}

fs.writeFileSync('./quiz_data/unit13.js', 'module.exports = ' + JSON.stringify(unit13, null, 2) + ';');
console.log('Unit 13 question 13-p1-15 (104會考第17題) updated successfully!');
