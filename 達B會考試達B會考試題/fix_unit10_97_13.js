const fs = require('fs');

const unit10 = require('./quiz_data/unit10.js');

let targetQ = null;
for (const lvl of unit10.levels) {
  for (const q of lvl.questions) {
    if (q.id === "10-p1-10" || (q.source && q.source.includes("97") && q.source.includes("I") && q.source.includes("13"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 200 195" class="w-52 h-48 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Top Dimension Arc 27.6 -->
    <path d="M 30,22 Q 95,10 160,22" fill="none" stroke="#0f172a" stroke-width="1.3"/>
    <text x="95" y="13" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">27.6</text>

    <!-- Main Mask Square (Gray filled) -->
    <rect x="30" y="25" width="130" height="130" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Cutout 1: Left Eye (Diamond) -->
    <g transform="translate(66, 52) rotate(45)">
      <rect x="-9" y="-9" width="18" height="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
    </g>

    <!-- Cutout 2: Right Eye (Diamond) -->
    <g transform="translate(124, 52) rotate(45)">
      <rect x="-9" y="-9" width="18" height="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
    </g>

    <!-- Cutout 3: Nose (Diamond) -->
    <g transform="translate(95, 88) rotate(45)">
      <rect x="-9" y="-9" width="18" height="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
    </g>

    <!-- Cutout 4: Mouth (Square) -->
    <rect x="86" y="120" width="18" height="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>

    <!-- Dimension 3.8 pointer for eye -->
    <path d="M 64,36 Q 78,36 82,48" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="86" y="42" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="start">3.8</text>

    <!-- Bottom Unit Caption -->
    <text x="95" y="178" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">（單位：公分）</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "704", isCorrect: true },
    { text: "552", isCorrect: false },
    { text: "656.88", isCorrect: false },
    { text: "566.44", isCorrect: false }
  ];

  targetQ.explanation = `
利用**乘法公式（平方差公式）**快速求解面具剩餘面積：<br>
1. **面具面積算式**：<br>
   \\[
   \\text{面積} = 27.6^2 - 4 \\times 3.8^2
   \\]
2. **利用平方差公式簡化**：<br>
   因為 \\(4 \\times 3.8^2 = (2 \\times 3.8)^2 = 7.6^2\\)，所以：<br>
   \\[
   27.6^2 - 7.6^2 = (27.6 + 7.6)(27.6 - 7.6)
   \\]
   \\[
   = 35.2 \\times 20 = \\mathbf{704}
   \\]
故選 (A)（或「704」）。
`;
}

fs.writeFileSync('./quiz_data/unit10.js', 'module.exports = ' + JSON.stringify(unit10, null, 2) + ';');
console.log('Unit 10 question 10-p1-10 (97基測I第13題) updated successfully!');
