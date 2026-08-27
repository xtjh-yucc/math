const fs = require('fs');

const unit14 = require('./quiz_data/unit14.js');

// 14-p4-4 (98 基測 I 第 7 題) in Practice 4
const qIndex = unit14.levels[4].questions.findIndex(q => q.id === "14-p4-4");

if (qIndex !== -1) {
  unit14.levels[4].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【98 基測 I 第 7 題 圖示】</div>
  <svg viewBox="0 0 240 160" class="w-60 h-40 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Line L1 (horizontal y=55) -->
    <line x1="35" y1="55" x2="195" y2="55" stroke="#1e293b" stroke-width="2"/>
    <text x="200" y="59" font-size="12" font-weight="bold" fill="#0f172a">L₁</text>

    <!-- Line L2 (horizontal y=115) -->
    <line x1="35" y1="115" x2="195" y2="115" stroke="#1e293b" stroke-width="2"/>
    <text x="200" y="119" font-size="12" font-weight="bold" fill="#0f172a">L₂</text>

    <!-- Transversal line L: slopes up-right from (142, 145) to (170, 25) -->
    <line x1="142" y1="145" x2="170" y2="25" stroke="#1e293b" stroke-width="2"/>
    <text x="170" y="18" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a">L</text>

    <!-- Angle Labels at L1 intersection (around 163, 55) -->
    <!-- 7 (top-left), 5 (top-right) -->
    <text x="148" y="47" font-size="10" font-weight="bold" fill="#be123c">7</text>
    <text x="170" y="47" font-size="10" font-weight="bold" fill="#be123c">5</text>
    <!-- 3 (bottom-left), 1 (bottom-right) -->
    <text x="148" y="71" font-size="10" font-weight="bold" fill="#be123c">3</text>
    <text x="170" y="71" font-size="10" font-weight="bold" fill="#be123c">1</text>

    <!-- Angle Labels at L2 intersection (around 149, 115) -->
    <!-- 2 (top-left), 4 (top-right) -->
    <text x="134" y="107" font-size="10" font-weight="bold" fill="#be123c">2</text>
    <text x="156" y="107" font-size="10" font-weight="bold" fill="#be123c">4</text>
    <!-- 6 (bottom-left), 8 (bottom-right) -->
    <text x="134" y="131" font-size="10" font-weight="bold" fill="#be123c">6</text>
    <text x="156" y="131" font-size="10" font-weight="bold" fill="#be123c">8</text>
  </svg>
</div>
`;

  unit14.levels[4].questions[qIndex].explanation = `
在直線 \\(L_2\\) 上，\\(\\angle 4\\) 與 \\(\\angle 8\\) 為對頂角，故 \\(\\angle 4 = \\angle 8\\)。<br>
若 \\(\\angle 3 + \\angle 8 = 180^\\circ\\)，則 \\(\\angle 3 + \\angle 4 = 180^\\circ\\)。<br>
因為 \\(\\angle 3\\) 與 \\(\\angle 4\\) 為直線 \\(L_1、L_2\\) 被 \\(L\\) 所截的同側內角，且同側內角互補，所以可判斷 \\(L_1 // L_2\\)。故選 (B)（或 \\(\\angle 3 + \\angle 8 = 180^\\circ\\)）。
`;
}

fs.writeFileSync('./quiz_data/unit14.js', 'module.exports = ' + JSON.stringify(unit14, null, 2) + ';');
console.log('Unit 14 question 14-p4-4 (98基測I第7題) updated successfully!');
