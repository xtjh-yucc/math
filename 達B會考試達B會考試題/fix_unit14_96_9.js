const fs = require('fs');

const unit14 = require('./quiz_data/unit14.js');

// 14-p3-4 (96 基測 I 第 9 題) in Practice 3
const qIndex = unit14.levels[3].questions.findIndex(q => q.id === "14-p3-4");

if (qIndex !== -1) {
  unit14.levels[3].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【96 基測 I 第 9 題 圖示】</div>
  <svg viewBox="0 0 240 140" class="w-60 h-36 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Triangle ABC: B(30, 110), C(210, 110), A(150, 40) -->
    <polygon points="30,110 210,110 150,40" fill="#fef3c7" stroke="#1e293b" stroke-width="2"/>

    <!-- Angle bisector AD: from A(150, 40) to D(140, 110) -->
    <line x1="150" y1="40" x2="140" y2="110" stroke="#1e293b" stroke-width="1.8"/>

    <!-- Segment DE: from D(140, 110) to E(90, 75) on AB -->
    <line x1="140" y1="110" x2="90" y2="75" stroke="#1e293b" stroke-width="1.8"/>

    <!-- Angle arcs -->
    <!-- Angle B = 30° -->
    <path d="M 52,110 A 22 22 0 0 0 49,99" fill="none" stroke="#334155" stroke-width="1.2"/>
    <text x="54" y="105" font-size="8" font-weight="bold" fill="#0f172a">30°</text>

    <!-- Angle C = 50° -->
    <path d="M 188,110 A 22 22 0 0 1 196,93" fill="none" stroke="#334155" stroke-width="1.2"/>
    <text x="178" y="103" font-size="8" font-weight="bold" fill="#0f172a">50°</text>

    <!-- Vertex Labels -->
    <text x="150" y="32" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">A</text>
    <text x="18" y="115" font-size="11" font-weight="bold" fill="#0f172a">B</text>
    <text x="218" y="115" font-size="11" font-weight="bold" fill="#0f172a">C</text>
    <text x="137" y="125" font-size="11" font-weight="bold" fill="#0f172a">D</text>
    <text x="82" y="68" font-size="11" font-weight="bold" fill="#0f172a">E</text>
  </svg>
</div>
`;

  unit14.levels[3].questions[qIndex].explanation = `
在 \\(\\triangle ABC\\) 中：\\(\\angle BAC = 180^\\circ - 30^\\circ - 50^\\circ = 100^\\circ\\)。<br>
因為 \\(\\overline{AD}\\) 平分 \\(\\angle BAC\\)，所以 \\(\\angle BAD = 100^\\circ \\div 2 = 50^\\circ\\)。<br>
在 \\(\\triangle ADE\\) 中，已知 \\(\\overline{AD} = \\overline{AE}\\)，故 \\(\\triangle ADE\\) 為等腰三角形，頂角 \\(\\angle DAE = 50^\\circ\\)。<br>
底角 \\(\\angle AED = \\frac{180^\\circ - 50^\\circ}{2} = 65^\\circ\\)。故選 (C)。
`;
}

fs.writeFileSync('./quiz_data/unit14.js', 'module.exports = ' + JSON.stringify(unit14, null, 2) + ';');
console.log('Unit 14 question 14-p3-4 (96基測I第9題) updated successfully!');
