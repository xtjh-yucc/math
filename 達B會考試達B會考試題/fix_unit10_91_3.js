const fs = require('fs');

const unit10 = require('./quiz_data/unit10.js');

let targetQ = null;
for (const lvl of unit10.levels) {
  for (const q of lvl.questions) {
    if (q.id === "10-p2-8" || (q.source && q.source.includes("91") && q.source.includes("II") && q.source.includes("3"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 230 195" class="w-56 h-48 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Outer bounds of rectangles -->
    <!-- ㄅ: x: 35 -> 185 (w: 150), y: 30 -> 48 (h: 18) -->
    <rect x="35" y="30" width="150" height="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
    <text x="110" y="44" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">ㄅ</text>

    <!-- ㄆ: x: 35 -> 105 (w: 70), y: 48 -> 96 (h: 48) -->
    <rect x="35" y="48" width="70" height="48" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
    <text x="70" y="84" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">ㄆ</text>

    <!-- ㄇ: x: 105 -> 130 (w: 25), y: 48 -> 178 (h: 130) -->
    <rect x="105" y="48" width="25" height="130" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
    <text x="124" y="98" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">ㄇ</text>

    <!-- ㄈ: x: 130 -> 185 (w: 55), y: 48 -> 128 (h: 80) -->
    <rect x="130" y="48" width="55" height="80" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
    <text x="160" y="98" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">ㄈ</text>

    <!-- ==================== Dimension Arcs & Labels ==================== -->
    <!-- Top 6x -->
    <path d="M 35,26 Q 110,14 185,26" fill="none" stroke="#0f172a" stroke-width="1.2"/>
    <text x="110" y="18" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">6x</text>

    <!-- Left 1 (Height of ㄅ) -->
    <path d="M 31,30 Q 23,39 31,48" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="18" y="43" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">1</text>

    <!-- Left 2 (Height of ㄆ) -->
    <path d="M 31,48 Q 20,72 31,96" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="15" y="76" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">2</text>

    <!-- 3x (Width of ㄆ) -->
    <path d="M 38,52 Q 70,61 102,52" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="70" y="62" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">3x</text>

    <!-- 2x (Width of ㄈ) -->
    <path d="M 133,52 Q 157,61 182,52" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="157" y="62" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">2x</text>

    <!-- 3x (Height of ㄈ on right) -->
    <path d="M 189,48 Q 198,88 189,128" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="208" y="92" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">3x</text>

    <!-- 6 (Height of ㄇ inside) -->
    <path d="M 108,50 Q 118,110 108,176" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="116" y="128" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">6</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "ㄈ", isCorrect: true },
    { text: "ㄅ", isCorrect: false },
    { text: "ㄆ", isCorrect: false },
    { text: "ㄇ", isCorrect: false }
  ];

  targetQ.explanation = `
分別計算四個長方形的面積（長 $\\times$ 寬）：<br>
1. **長方形 ㄅ**：<br>
   \\[
   \\text{面積} = 6x \\times 1 = \\mathbf{6x}
   \\]
2. **長方形 ㄆ**：<br>
   \\[
   \\text{面積} = 3x \\times 2 = \\mathbf{6x}
   \\]
3. **長方形 ㄇ**：<br>
   - 寬 \\(= 6x - 3x - 2x = x\\)<br>
   - 長 \\(= 6\\)<br>
   \\[
   \\text{面積} = x \\times 6 = \\mathbf{6x}
   \\]
4. **長方形 ㄈ**：<br>
   \\[
   \\text{面積} = 2x \\times 3x = \\mathbf{6x^2} \\neq 6x
   \\]
因此面積不是 \\(6x\\) 的長方形為 **ㄈ**。<br>
故選 (D)（或「ㄈ」）。
`;
}

fs.writeFileSync('./quiz_data/unit10.js', 'module.exports = ' + JSON.stringify(unit10, null, 2) + ';');
console.log('Unit 10 question 10-p2-8 (91基測II第3題) updated successfully!');
