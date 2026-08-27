const fs = require('fs');

const unit16 = require('./quiz_data/unit16.js');

const qIndex = unit16.levels[0].questions.findIndex(q => q.id === "16-exam-4");

if (qIndex !== -1) {
  unit16.levels[0].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 210 260" class="w-44 h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Faces Background & Outlines -->
    <!-- Left lateral face ABED -->
    <polygon points="40,20 72,78 72,203 40,145" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Right lateral face BCFE -->
    <polygon points="72,78 175,45 175,170 72,203" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Top Base ABC -->
    <polygon points="40,20 72,78 175,45" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Hidden rear bottom edge DF (dashed) -->
    <line x1="40" y1="145" x2="175" y2="170" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="3.5,3"/>

    <!-- Bottom visible edges DE and EF -->
    <line x1="40" y1="145" x2="72" y2="203" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="72" y1="203" x2="175" y2="170" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Vertical lateral edges AD, BE, CF -->
    <line x1="40" y1="20" x2="40" y2="145" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="72" y1="78" x2="72" y2="203" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="175" y1="45" x2="175" y2="170" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Vertex Labels -->
    <text x="24" y="24" font-size="16" font-weight="bold" font-style="italic" fill="#0f172a">A</text>
    <text x="76" y="88" font-size="16" font-weight="bold" font-style="italic" fill="#0f172a">B</text>
    <text x="182" y="47" font-size="16" font-weight="bold" font-style="italic" fill="#0f172a">C</text>
    <text x="22" y="150" font-size="16" font-weight="bold" font-style="italic" fill="#0f172a">D</text>
    <text x="72" y="224" font-size="16" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">E</text>
    <text x="182" y="174" font-size="16" font-weight="bold" font-style="italic" fill="#0f172a">F</text>

    <!-- Figure label -->
    <text x="105" y="250" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 一 )</text>
  </svg>
</div>
`;

  unit16.levels[0].questions[qIndex].options = [
    { text: "\\(\\angle ABC = 60^\\circ, \\angle BCF = 90^\\circ\\)", isCorrect: true },
    { text: "\\(\\angle ABC = 90^\\circ, \\angle BCF = 90^\\circ\\)", isCorrect: false },
    { text: "\\(\\angle ABC = 60^\\circ, \\angle BCF = 60^\\circ\\)", isCorrect: false },
    { text: "\\(\\angle ABC = 90^\\circ, \\angle BCF = 60^\\circ\\)", isCorrect: false }
  ];

  unit16.levels[0].questions[qIndex].explanation = `
1. **底面內角 \\(\\angle ABC\\)**：<br>
   直角柱 \\(ABCDEF\\) 的底面 \\(\\triangle ABC\\) 為正三角形，正三角形的三個內角皆為 \\(60^\\circ\\)，故 \\(\\angle ABC = 60^\\circ\\)。<br>
2. **側面內角 \\(\\angle BCF\\)**：<br>
   直角柱的側面四邊形 \\(BCFE\\) 為矩形（長方形），矩形的四個內角皆為 \\(90^\\circ\\)，故 \\(\\angle BCF = 90^\\circ\\)。<br>
綜合上述，\\(\\angle ABC = 60^\\circ\\)，\\(\\angle BCF = 90^\\circ\\)。<br>
故選 (D)（或「\\(\\angle ABC = 60^\\circ, \\angle BCF = 90^\\circ\\)」）。
`;
}

fs.writeFileSync('./quiz_data/unit16.js', 'module.exports = ' + JSON.stringify(unit16, null, 2) + ';');
console.log('Unit 16 question 16-exam-4 (115會考第二題) updated successfully!');
