const fs = require('fs');

const unit13 = require('./quiz_data/unit13.js');

let targetQ = null;
for (const lvl of unit13.levels) {
  for (const q of lvl.questions) {
    if (q.id === "13-p1-17" || (q.source && q.source.includes("90") && q.source.includes("II") && q.source.includes("16"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 320 75" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- ==================== Figure 1 (1 Triangle) ==================== -->
    <polygon points="20,40 50,40 35,14" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <text x="35" y="60" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">第一個</text>

    <!-- Arrow 1 -->
    <line x1="62" y1="27" x2="78" y2="27" stroke="#0f172a" stroke-width="1.6"/>
    <polygon points="83,27 75,23.5 75,30.5" fill="#0f172a"/>

    <!-- ==================== Figure 2 (2 Triangles) ==================== -->
    <polygon points="95,40 125,40 140,14 110,14" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="110" y1="14" x2="125" y2="40" stroke="#0f172a" stroke-width="1.8"/>
    <text x="118" y="60" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">第二個</text>

    <!-- Arrow 2 -->
    <line x1="152" y1="27" x2="168" y2="27" stroke="#0f172a" stroke-width="1.6"/>
    <polygon points="173,27 165,23.5 165,30.5" fill="#0f172a"/>

    <!-- ==================== Figure 3 (3 Triangles) ==================== -->
    <polygon points="185,40 245,40 230,14 200,14" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="200" y1="14" x2="215" y2="40" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="230" y1="14" x2="215" y2="40" stroke="#0f172a" stroke-width="1.8"/>
    <text x="215" y="60" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">第三個</text>

    <!-- Arrow 3 -->
    <line x1="257" y1="27" x2="273" y2="27" stroke="#0f172a" stroke-width="1.6"/>
    <polygon points="278,27 270,23.5 270,30.5" fill="#0f172a"/>

    <!-- Ellipsis -->
    <text x="295" y="32" font-size="18" font-weight="bold" fill="#0f172a" text-anchor="middle" letter-spacing="2">...</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "21", isCorrect: true },
    { text: "30", isCorrect: false },
    { text: "23", isCorrect: false },
    { text: "19", isCorrect: false }
  ];

  targetQ.explanation = `
1. **觀察吸管數量變化規律**：<br>
   - 第 1 個圖形（1 個三角形）：需要 3 根吸管（\\(a_1 = 3\\)）。<br>
   - 第 2 個圖形（2 個相連三角形）：共用 1 邊，需要 \\(3 + 2 = 5\\) 根吸管（\\(a_2 = 5\\)）。<br>
   - 第 3 個圖形（3 個相連三角形）：需要 \\(5 + 2 = 7\\) 根吸管（\\(a_3 = 7\\)）。<br>
2. **分析等差數列公式**：<br>
   首項 \\(a_1 = 3\\)，公差 \\(d = 2\\)，第 \\(n\\) 個圖形所需吸管數為：<br>
   \\[
   a_n = a_1 + (n - 1) \\times d = 3 + (n - 1) \\times 2 = 2n + 1
   \\]
3. **求第十個圖形所需吸管數**：<br>
   \\[
   a_{10} = 2(10) + 1 = \\mathbf{21}\\text{ 根}
   \\]
故選 (C)（或選項 [C] 對應的「21」）。
`;
}

fs.writeFileSync('./quiz_data/unit13.js', 'module.exports = ' + JSON.stringify(unit13, null, 2) + ';');
console.log('Unit 13 question 13-p1-17 (90基測II第16題) updated successfully!');
