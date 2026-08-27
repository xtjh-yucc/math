const fs = require('fs');

const unit14 = require('./quiz_data/unit14.js');

// 14-p2-4 (94 基測 II 第 6 題) in Practice 2
const qIndex = unit14.levels[2].questions.findIndex(q => q.id === "14-p2-4");

if (qIndex !== -1) {
  unit14.levels[2].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【94 基測 II 第 6 題 圖示】</div>
  <svg viewBox="0 0 240 180" class="w-60 h-44 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Square ABCD: A(110, 20), B(50, 80), C(110, 140), D(170, 80) -->
    <polygon points="110,20 50,80 110,140 170,80" fill="#fef3c7" stroke="#1e293b" stroke-width="1.8"/>

    <!-- Square APQR: A(110, 20), P(74, 97), Q(151, 133), R(187, 56) -->
    <polygon points="110,20 74,97 151,133 187,56" fill="none" stroke="#1e293b" stroke-width="1.8"/>

    <!-- 20° angle arc and pointer at A -->
    <path d="M 90,40 A 25 25 0 0 0 97,49" fill="none" stroke="#334155" stroke-width="1.2"/>
    <line x1="60" y1="42" x2="88" y2="44" stroke="#334155" stroke-width="1"/>
    <text x="40" y="45" font-size="9" font-weight="bold" fill="#0f172a">20°</text>

    <!-- Vertex Labels -->
    <text x="110" y="14" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">A</text>
    <text x="36" y="85" font-size="11" font-weight="bold" fill="#0f172a">B</text>
    <text x="108" y="156" font-size="11" font-weight="bold" fill="#0f172a">C</text>
    <text x="162" y="74" font-size="11" font-weight="bold" fill="#0f172a">D</text>
    <text x="80" y="93" font-size="11" font-weight="bold" fill="#0f172a">P</text>
    <text x="156" y="138" font-size="11" font-weight="bold" fill="#0f172a">Q</text>
    <text x="193" y="58" font-size="11" font-weight="bold" fill="#0f172a">R</text>
    <text x="126" y="110" font-size="11" font-weight="bold" fill="#be123c">E</text>
  </svg>
</div>
`;

  unit14.levels[2].questions[qIndex].explanation = `
四邊形 \\(ABCD\\) 與 \\(APQR\\) 為正方形：<br>
\\(\\angle BAD = 90^\\circ\\)，\\(\\angle BAP = 20^\\circ \\implies \\angle PAD = 90^\\circ - 20^\\circ = 70^\\circ\\)。<br>
在四邊形 \\(APED\\) 中：<br>
\\(\\angle P = 90^\\circ\\)，\\(\\angle D = 90^\\circ\\)，\\(\\angle PAD = 70^\\circ\\)。<br>
\\(\\angle PED = 360^\\circ - 90^\\circ - 90^\\circ - 70^\\circ = 110^\\circ\\)。<br>
因為 \\(\\angle PEC\\) 與 \\(\\angle PED\\) 互補，所以 \\(\\angle PEC = 180^\\circ - 110^\\circ = 70^\\circ\\)（亦等於 \\(\\angle PAD\\)）。故選 (C)。
`;
}

fs.writeFileSync('./quiz_data/unit14.js', 'module.exports = ' + JSON.stringify(unit14, null, 2) + ';');
console.log('Unit 14 question 14-p2-4 (94基測II第6題) updated to match original diagram!');
