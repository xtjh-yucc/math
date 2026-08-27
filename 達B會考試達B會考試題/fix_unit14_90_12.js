const fs = require('fs');

const unit14 = require('./quiz_data/unit14.js');

// 14-p4-7 (90 基測 I 第 12 題) in Practice 4
const qIndex = unit14.levels[4].questions.findIndex(q => q.id === "14-p4-7");

if (qIndex !== -1) {
  unit14.levels[4].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【90 基測 I 第 12 題 圖示】</div>
  <svg viewBox="0 0 240 200" class="w-60 h-50 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Line L1 (horizontal y=50) -->
    <line x1="30" y1="50" x2="180" y2="50" stroke="#1e293b" stroke-width="1.8"/>
    <text x="185" y="54" font-size="11" font-weight="bold" fill="#0f172a">L₁</text>

    <!-- Line L2 (horizontal y=90) -->
    <line x1="30" y1="90" x2="180" y2="90" stroke="#1e293b" stroke-width="1.8"/>
    <text x="185" y="94" font-size="11" font-weight="bold" fill="#0f172a">L₂</text>

    <!-- Transversal line L: passes through (105, 15), A(95, 50), B(80, 90), C(65, 145) -->
    <line x1="105" y1="15" x2="60" y2="155" stroke="#1e293b" stroke-width="2"/>
    <text x="105" y="12" font-size="11" font-weight="bold" fill="#0f172a">L</text>

    <!-- Point A(95, 50), Point B(80, 90), Point C(65, 135) -->
    <circle cx="95" cy="50" r="2.5" fill="#0f172a"/>
    <text x="82" y="46" font-size="11" font-weight="bold" fill="#0f172a">A</text>

    <circle cx="80" cy="90" r="2.5" fill="#0f172a"/>
    <text x="68" y="86" font-size="11" font-weight="bold" fill="#0f172a">B</text>

    <circle cx="67" cy="132" r="2.5" fill="#0f172a"/>
    <text x="54" y="136" font-size="11" font-weight="bold" fill="#0f172a">C</text>

    <!-- Point D on L2 at (135, 90) -->
    <circle cx="135" cy="90" r="2.5" fill="#0f172a"/>
    <text x="135" y="82" font-size="11" font-weight="bold" fill="#0f172a">D</text>

    <!-- Ray AO from A(95, 50) to O(170, 185) -->
    <line x1="95" y1="50" x2="170" y2="185" stroke="#1e293b" stroke-width="1.8"/>

    <!-- Ray BO from B(80, 90) to O(170, 185) -->
    <line x1="80" y1="90" x2="170" y2="185" stroke="#1e293b" stroke-width="1.8"/>

    <circle cx="170" cy="185" r="2.5" fill="#0f172a"/>
    <text x="178" y="192" font-size="11" font-weight="bold" fill="#0f172a">O</text>

    <!-- Angle Labels: 1, 2, 3 -->
    <text x="105" y="44" font-size="9" font-weight="bold" fill="#be123c">1</text>
    <text x="110" y="66" font-size="9" font-weight="bold" fill="#be123c">2</text>
    <text x="150" y="152" font-size="9" font-weight="bold" fill="#be123c">3</text>
  </svg>
</div>
`;

  unit14.levels[4].questions[qIndex].explanation = `
因為 \\(L_1 // L_2\\)，同側內角互補：\\(\\angle 1 + \\angle DBC = 180^\\circ \\implies \\angle DBC = 180^\\circ - 80^\\circ = 100^\\circ\\)。<br>
因為 \\(\\overline{BO}\\) 平分 \\(\\angle DBC\\)，所以 \\(\\angle DBO = 100^\\circ \\div 2 = 50^\\circ\\)。<br>
在 \\(\\triangle ABO\\) 中：<br>
\\(\\angle BAO = 180^\\circ - \\angle 1 - \\angle 2 = 180^\\circ - 80^\\circ - 60^\\circ = 40^\\circ\\)。<br>
\\(\\angle ABO = \\angle ABD + \\angle DBO = 80^\\circ + 50^\\circ = 130^\\circ\\)。<br>
求得 \\(\\angle 3 = 180^\\circ - \\angle BAO - \\angle ABO = 180^\\circ - 40^\\circ - 130^\\circ = 10^\\circ\\)。故選 (A)（或 10°）。
`;
}

fs.writeFileSync('./quiz_data/unit14.js', 'module.exports = ' + JSON.stringify(unit14, null, 2) + ';');
console.log('Unit 14 question 14-p4-7 (90基測I第12題) updated successfully!');
