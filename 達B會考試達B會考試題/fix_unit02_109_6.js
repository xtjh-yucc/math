const fs = require('fs');

const unit02 = require('./quiz_data/unit02.js');

let targetQ = null;
for (const lvl of unit02.levels) {
  for (const q of lvl.questions) {
    if (q.id === "02-p1-6" || (q.source && q.source.includes("109") && q.source.includes("6"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.questionText = "右圖數線上的 \\(A、B、C\\) 三點所表示的數分別為 \\(a、b、c\\)，且原點為 \\(O\\)。根據圖中各點位置，判斷下列四個式子的值何者最大？";

  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 320 70" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Number Line with arrow -->
    <line x1="15" y1="35" x2="295" y2="35" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="302,35 293,31 293,39" fill="#0f172a"/>

    <!-- Point B (b) -->
    <circle cx="35" cy="35" r="3" fill="#0f172a"/>
    <text x="35" y="21" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">B</text>
    <text x="35" y="53" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">b</text>

    <!-- Point C (c) -->
    <circle cx="95" cy="35" r="3" fill="#0f172a"/>
    <text x="95" y="21" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">C</text>
    <text x="95" y="53" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">c</text>

    <!-- Origin O -->
    <circle cx="205" cy="35" r="3" fill="#0f172a"/>
    <text x="205" y="21" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">O</text>

    <!-- Point A (a) -->
    <circle cx="260" cy="35" r="3" fill="#0f172a"/>
    <text x="260" y="21" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>
    <text x="260" y="53" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">a</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "|a| + |b|", isCorrect: true },
    { text: "|a| + |c|", isCorrect: false },
    { text: "|a - c|", isCorrect: false },
    { text: "|b - c|", isCorrect: false }
  ];

  targetQ.explanation = `
由數線上各點的幾何意義（兩點間距離與絕對值定義）分析：<br>
- \\(|b - c| = \\overline{BC}\\)（\\(B\\) 到 \\(C\\) 的距離）<br>
- \\(|a - c| = |a| + |c| = \\overline{AC}\\)（\\(A\\) 到 \\(C\\) 的距離）<br>
- \\(|a| + |b| = \\overline{OA} + \\overline{OB} = \\overline{AB}\\)（最左端點 \\(B\\) 到最右端點 \\(A\\) 的距離）<br>
觀察數線可知線段長度 \\(\\overline{AB} > \\overline{AC} > \\overline{BC}\\)，<br>
因此 **\\(|a| + |b|\\)** 的值為最大。<br>
故選 (D)（或「\\(|a| + |b|\\)」）。
`;
}

fs.writeFileSync('./quiz_data/unit02.js', 'module.exports = ' + JSON.stringify(unit02, null, 2) + ';');
console.log('Unit 02 question 02-p1-6 (109會考第6題) updated successfully!');
