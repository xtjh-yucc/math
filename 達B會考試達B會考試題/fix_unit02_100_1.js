const fs = require('fs');

const unit02 = require('./quiz_data/unit02.js');

let targetQ = null;
for (const lvl of unit02.levels) {
  for (const q of lvl.questions) {
    if (q.id === "02-p1-5" || (q.source && q.source.includes("100") && q.source.includes("聯測") && q.source.includes("1"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.questionText = "右圖數線上的 \\(O\\) 是原點，\\(A、B、C\\) 三點所表示的數分別為 \\(a、b、c\\)。根據圖中各點的位置，下列各數的絕對值的比較何者正確？";

  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 320 65" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Number line with arrow -->
    <line x1="15" y1="30" x2="295" y2="30" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="302,30 293,26 293,34" fill="#0f172a"/>

    <!-- Tick C -->
    <line x1="35" y1="23" x2="35" y2="37" stroke="#0f172a" stroke-width="1.6"/>
    <text x="35" y="52" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">C</text>

    <!-- Tick A -->
    <line x1="135" y1="23" x2="135" y2="37" stroke="#0f172a" stroke-width="1.6"/>
    <text x="135" y="52" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>

    <!-- Tick O (Origin) -->
    <line x1="210" y1="23" x2="210" y2="37" stroke="#0f172a" stroke-width="1.6"/>
    <text x="210" y="52" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">O</text>

    <!-- Tick B -->
    <line x1="250" y1="23" x2="250" y2="37" stroke="#0f172a" stroke-width="1.6"/>
    <text x="250" y="52" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">B</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "|b| < |c|", isCorrect: true },
    { text: "|b| > |c|", isCorrect: false },
    { text: "|a| < |b|", isCorrect: false },
    { text: "|a| > |c|", isCorrect: false }
  ];

  targetQ.explanation = `
在數線上，一個數的「絕對值」代表該點到原點 \\(O\\) 的「距離」：<br>
- \\(|a| = \\overline{OA}\\)<br>
- \\(|b| = \\overline{OB}\\)<br>
- \\(|c| = \\overline{OC}\\)<br>
觀察數線上各點到原點 \\(O\\) 的距離可知：<br>
\\(\\overline{OC} > \\overline{OA} > \\overline{OB} \\implies |c| > |a| > |b|\\)。<br>
因此 **\\(|b| < |c|\\)** 為正確敘述。<br>
故選 (A)（或選項 [C] 對應的「\\(|b| < |c|\\)」）。
`;
}

fs.writeFileSync('./quiz_data/unit02.js', 'module.exports = ' + JSON.stringify(unit02, null, 2) + ';');
console.log('Unit 02 question 02-p1-5 (100聯測第1題) updated successfully!');
