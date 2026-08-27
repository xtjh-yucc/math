const fs = require('fs');

const unit02 = require('./quiz_data/unit02.js');

let targetQ = null;
for (const lvl of unit02.levels) {
  for (const q of lvl.questions) {
    if (q.id === "02-p1-4" || (q.source && q.source.includes("98") && q.source.includes("I") && q.source.includes("3"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-2">【98 基測 I 第 3 題 各選項數線】</div>
  <svg viewBox="0 0 480 125" class="w-full max-w-xl mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- ==================== Row 1: (A) and (B) ==================== -->
    <!-- (A): B(65), O(95), A(170) -> OB=30, OA=75 -> |a| > |b| -->
    <g transform="translate(10, 5)">
      <text x="5" y="29" font-size="13" font-weight="bold" fill="#0f172a">(A)</text>
      <!-- Line -->
      <line x1="30" y1="25" x2="200" y2="25" stroke="#0f172a" stroke-width="1.8"/>
      <polygon points="207,25 198,21 198,29" fill="#0f172a"/>
      <!-- Points -->
      <circle cx="65" cy="25" r="3" fill="#0f172a"/>
      <text x="65" y="14" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">B</text>
      <circle cx="95" cy="25" r="3" fill="#0f172a"/>
      <text x="95" y="14" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">O</text>
      <circle cx="170" cy="25" r="3" fill="#0f172a"/>
      <text x="170" y="14" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>
    </g>

    <!-- (B): B(280), O(385), A(415) -> OB=105, OA=30 -> |a| < |b| (Correct) -->
    <g transform="translate(245, 5)">
      <text x="5" y="29" font-size="13" font-weight="bold" fill="#16a34a">(B) ★</text>
      <!-- Line -->
      <line x1="35" y1="25" x2="200" y2="25" stroke="#0f172a" stroke-width="1.8"/>
      <polygon points="207,25 198,21 198,29" fill="#0f172a"/>
      <!-- Points -->
      <circle cx="70" cy="25" r="3" fill="#0f172a"/>
      <text x="70" y="14" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">B</text>
      <circle cx="155" cy="25" r="3" fill="#0f172a"/>
      <text x="155" y="14" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">O</text>
      <circle cx="185" cy="25" r="3" fill="#0f172a"/>
      <text x="185" y="14" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>
    </g>

    <!-- ==================== Row 2: (C) and (D) ==================== -->
    <!-- (C): A(65), O(150), B(185) -> OA=85, OB=35 -> |a| > |b| -->
    <g transform="translate(10, 65)">
      <text x="5" y="29" font-size="13" font-weight="bold" fill="#0f172a">(C)</text>
      <!-- Line -->
      <line x1="30" y1="25" x2="200" y2="25" stroke="#0f172a" stroke-width="1.8"/>
      <polygon points="207,25 198,21 198,29" fill="#0f172a"/>
      <!-- Points -->
      <circle cx="65" cy="25" r="3" fill="#0f172a"/>
      <text x="65" y="14" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>
      <circle cx="150" cy="25" r="3" fill="#0f172a"/>
      <text x="150" y="14" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">O</text>
      <circle cx="185" cy="25" r="3" fill="#0f172a"/>
      <text x="185" y="14" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">B</text>
    </g>

    <!-- (D): A(65), B(150), O(185) -> OA=120, OB=35 -> |a| > |b| -->
    <g transform="translate(245, 65)">
      <text x="5" y="29" font-size="13" font-weight="bold" fill="#0f172a">(D)</text>
      <!-- Line -->
      <line x1="35" y1="25" x2="200" y2="25" stroke="#0f172a" stroke-width="1.8"/>
      <polygon points="207,25 198,21 198,29" fill="#0f172a"/>
      <!-- Points -->
      <circle cx="70" cy="25" r="3" fill="#0f172a"/>
      <text x="70" y="14" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>
      <circle cx="155" cy="25" r="3" fill="#0f172a"/>
      <text x="155" y="14" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">B</text>
      <circle cx="185" cy="25" r="3" fill="#0f172a"/>
      <text x="185" y="14" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">O</text>
    </g>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "(B)", isCorrect: true },
    { text: "(A)", isCorrect: false },
    { text: "(C)", isCorrect: false },
    { text: "(D)", isCorrect: false }
  ];

  targetQ.explanation = `
在數線上：<br>
- \\(|a|\\) 代表 \\(A\\) 點到原點 \\(O\\) 的距離（即線段長 \\(\\overline{OA}\\)）。<br>
- \\(|b|\\) 代表 \\(B\\) 點到原點 \\(O\\) 的距離（即線段長 \\(\\overline{OB}\\)）。<br>
題目要求 \\(|a| < |b|\\)，即表示 \\(\\overline{OA} < \\overline{OB}\\)（\\(A\\) 點離原點 \\(O\\) 較近，\\(B\\) 點離原點 \\(O\\) 較遠）。<br>
觀察各選項圖形：<br>
- (A)：\\(\\overline{OA} > \\overline{OB} \\implies |a| > |b|\\)<br>
- **(B)**：\\(\\overline{OA} < \\overline{OB} \\implies |a| < |b|\\)（符合條件）<br>
- (C)：\\(\\overline{OA} > \\overline{OB} \\implies |a| > |b|\\)<br>
- (D)：\\(\\overline{OA} > \\overline{OB} \\implies |a| > |b|\\)<br>
故選 (B)（或選項 [C] 對應的 (B)）。
`;
}

fs.writeFileSync('./quiz_data/unit02.js', 'module.exports = ' + JSON.stringify(unit02, null, 2) + ';');
console.log('Unit 02 question 02-p1-4 (98基測I第3題) updated successfully!');
