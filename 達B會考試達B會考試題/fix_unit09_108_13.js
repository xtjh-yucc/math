const fs = require('fs');

const unit09 = require('./quiz_data/unit09.js');

const qIndex = unit09.levels[1].questions.findIndex(q => q.id === "09-p1-6");

if (qIndex !== -1) {
  unit09.levels[1].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【108 會考 第 13 題 圖示】</div>
  <svg viewBox="0 0 260 170" class="w-64 h-44 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Triangle ABC: B(70, 135), C(205, 135), A(124, 34) -->
    <polygon points="70,135 205,135 124,34" fill="#fef3c7" stroke="#1e293b" stroke-width="2"/>

    <!-- Segment AD: from A(124, 34) to D(140, 135) -->
    <line x1="124" y1="34" x2="140" y2="135" stroke="#1e293b" stroke-width="1.8"/>

    <!-- Segment AE: from A(124, 34) to E(32, 78) -->
    <line x1="124" y1="34" x2="32" y2="78" stroke="#1e293b" stroke-width="2"/>

    <!-- Segment AF: from A(124, 34) to F(220, 72) -->
    <line x1="124" y1="34" x2="220" y2="72" stroke="#1e293b" stroke-width="2"/>

    <!-- Points D, E, F -->
    <circle cx="140" cy="135" r="2.8" fill="#0f172a"/>
    <circle cx="32" cy="78" r="2.8" fill="#0f172a"/>
    <circle cx="220" cy="72" r="2.8" fill="#0f172a"/>

    <!-- Angle arcs -->
    <!-- Angle B = 62° -->
    <path d="M 85,135 A 15 15 0 0 0 78,118" fill="none" stroke="#334155" stroke-width="1.3"/>
    <text x="86" y="126" font-size="10" font-weight="bold" fill="#0f172a">62°</text>

    <!-- Angle C = 51° -->
    <path d="M 190,135 A 15 15 0 0 1 195,122" fill="none" stroke="#334155" stroke-width="1.3"/>
    <text x="160" y="126" font-size="10" font-weight="bold" fill="#0f172a">51°</text>

    <!-- Vertex Labels -->
    <text x="124" y="24" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">A</text>
    <text x="54" y="150" font-size="13" font-weight="bold" fill="#0f172a">B</text>
    <text x="210" y="150" font-size="13" font-weight="bold" fill="#0f172a">C</text>
    <text x="135" y="152" font-size="13" font-weight="bold" fill="#0f172a">D</text>
    <text x="24" y="70" font-size="13" font-weight="bold" fill="#0f172a">E</text>
    <text x="225" y="66" font-size="13" font-weight="bold" fill="#0f172a">F</text>
  </svg>
</div>
`;

  unit09.levels[1].questions[qIndex].explanation = `
在 \\(\\triangle ABC\\) 中：\\(\\angle BAC = 180^\\circ - 62^\\circ - 51^\\circ = 67^\\circ\\)。<br>
因為 \\(E\\) 為 \\(D\\) 以 \\(\\overline{AB}\\) 為對稱軸的對稱點，所以 \\(\\angle EAB = \\angle BAD\\)。<br>
因為 \\(F\\) 為 \\(D\\) 以 \\(\\overline{AC}\\) 為對稱軸的對稱點，所以 \\(\\angle FAC = \\angle DAC\\)。<br>
因此：<br>
\\(\\angle EAF = \\angle EAB + \\angle BAD + \\angle DAC + \\angle FAC\\)<br>
\\(= 2 \\times \\angle BAD + 2 \\times \\angle DAC = 2 \\times (\\angle BAD + \\angle DAC) = 2 \\times \\angle BAC\\)<br>
\\(= 2 \\times 67^\\circ = 134^\\circ\\)。<br>
故選 (C)（或 134°）。
`;
}

fs.writeFileSync('./quiz_data/unit09.js', 'module.exports = ' + JSON.stringify(unit09, null, 2) + ';');
console.log('Unit 09 question 09-p1-6 (108會考第13題) updated successfully!');
