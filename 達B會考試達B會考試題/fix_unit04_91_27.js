const fs = require('fs');

const unit04 = require('./quiz_data/unit04.js');

let targetQ = null;
for (const lvl of unit04.levels) {
  for (const q of lvl.questions) {
    if (q.id === "04-p2-15" || (q.source && q.source.includes("91") && q.source.includes("2") && q.source.includes("27"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.questionText = "小琪將 \\(a、b\\) 兩個正整數作質因數分解，完整的作法如右。已知 \\(a > b\\)，\\(e\\) 是質數，且 \\(a、b\\) 的最大公因數是 14，最小公倍數是 98，則下列哪一個關係是正確的？";

  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 160 115" class="w-36 h-28 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Row 1: 2 | a   b -->
    <text x="32" y="26" font-size="16" font-weight="bold" fill="#0f172a" text-anchor="middle">2</text>
    <text x="72" y="26" font-size="16" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">a</text>
    <text x="110" y="26" font-size="16" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">b</text>

    <!-- Short division bracket 1 -->
    <line x1="48" y1="10" x2="48" y2="36" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="48" y1="36" x2="130" y2="36" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Row 2: e | c   d -->
    <text x="32" y="60" font-size="16" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">e</text>
    <text x="72" y="60" font-size="16" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">c</text>
    <text x="110" y="60" font-size="16" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">d</text>

    <!-- Short division bracket 2 -->
    <line x1="48" y1="36" x2="48" y2="70" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="48" y1="70" x2="130" y2="70" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Row 3:     f   g -->
    <text x="72" y="96" font-size="16" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">f</text>
    <text x="110" y="96" font-size="16" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">g</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "e > g", isCorrect: true },
    { text: "d > e", isCorrect: false },
    { text: "e > f", isCorrect: false },
    { text: "f > d", isCorrect: false }
  ];

  targetQ.explanation = `
由短除法過程可得：<br>
1. **最大公因數**：<br>
   \\[
   (a, b) = 2 \\times e = 14 \\implies e = 7
   \\]
   （且 \\(e = 7\\) 符合題意為質數）<br>
2. **最小公倍數**：<br>
   \\[
   [a, b] = 2 \\times e \\times f \\times g = 98
   \\]
   \\[
   14 \\times f \\times g = 98 \\implies f \\times g = 7
   \\]
3. **求各數值**：<br>
   因為 \\(7\\) 為質數，且已知 \\(a > b \\implies f > g\\)，<br>
   所以 \\(f = 7,\\ g = 1\\)。<br>
   進一步可求得 \\(d = e \\times g = 7 \\times 1 = 7\\)。<br>
4. **檢驗各選項關係**：<br>
   - (A) \\(d > e\\)：\\(7 > 7\\)（錯誤，\\(d = e\\)）。<br>
   - (B) \\(e > f\\)：\\(7 > 7\\)（錯誤，\\(e = f\\)）。<br>
   - **(C) \\(e > g\\)**：\\(7 > 1\\)（**正確**）。<br>
   - (D) \\(f > d\\)：\\(7 > 7\\)（錯誤，\\(f = d\\)）。<br>
故選 (C)（或「\\(e > g\\)」）。
`;
}

fs.writeFileSync('./quiz_data/unit04.js', 'module.exports = ' + JSON.stringify(unit04, null, 2) + ';');
console.log('Unit 04 question 04-p2-15 (91基測2第27題) updated successfully!');
