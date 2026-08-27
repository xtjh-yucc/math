const fs = require('fs');

const unit14 = require('./quiz_data/unit14.js');

// 14-p3-3 (105 會考 第 12 題) in Practice 3
const qIndex = unit14.levels[3].questions.findIndex(q => q.id === "14-p3-3");

if (qIndex !== -1) {
  unit14.levels[3].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【105 會考 第 12 題 圖示】</div>
  <svg viewBox="0 0 220 160" class="w-56 h-40 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Triangle ABC: A(50, 25), B(50, 130), C(185, 130) -->
    <polygon points="50,25 50,130 185,130" fill="#fef3c7" stroke="#1e293b" stroke-width="2"/>

    <!-- Point E(117, 130), Point D(117, 78) -->
    <!-- Perpendicular bisector DE -->
    <line x1="117" y1="78" x2="117" y2="130" stroke="#1e293b" stroke-width="1.8"/>

    <!-- Angle bisector BD -->
    <line x1="50" y1="130" x2="117" y2="78" stroke="#1e293b" stroke-width="1.8"/>

    <!-- Right angle symbol at E -->
    <path d="M 117,120 L 127,120 L 127,130" fill="none" stroke="#1e293b" stroke-width="1.2"/>

    <!-- Vertex Labels -->
    <text x="50" y="16" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">A</text>
    <text x="38" y="142" font-size="11" font-weight="bold" fill="#0f172a">B</text>
    <text x="190" y="142" font-size="11" font-weight="bold" fill="#0f172a">C</text>
    <text x="117" y="70" font-size="11" font-weight="bold" fill="#0f172a">D</text>
    <text x="117" y="146" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">E</text>
  </svg>
</div>
`;

  unit14.levels[3].questions[qIndex].explanation = `
因為 \\(\\overline{DE}\\) 為 \\(\\overline{BC}\\) 的中垂線，所以 \\(\\overline{DB} = \\overline{DC}\\) 且 \\(\\angle BDE = \\angle CDE\\)。<br>
又 \\(\\overline{BD}\\) 為 \\(\\angle ADE\\) 的角平分線，故 \\(\\angle ADB = \\angle BDE\\)。<br>
因此 \\(\\angle ADB = \\angle BDE = \\angle CDE = 180^\\circ \\div 3 = 60^\\circ\\)。<br>
在 \\(\\triangle ABD\\) 中：\\(\\angle A = 58^\\circ\\)，\\(\\angle ADB = 60^\\circ\\)。<br>
求得 \\(\\angle ABD = 180^\\circ - 58^\\circ - 60^\\circ = 62^\\circ\\)。故選 (D)（或 62°）。
`;
}

fs.writeFileSync('./quiz_data/unit14.js', 'module.exports = ' + JSON.stringify(unit14, null, 2) + ';');
console.log('Unit 14 question 14-p3-3 (105會考第12題) updated successfully!');
