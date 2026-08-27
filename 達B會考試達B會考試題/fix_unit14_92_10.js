const fs = require('fs');

const unit14 = require('./quiz_data/unit14.js');

// 14-p4-3 (92 基測 II 第 10 題) in Practice 4
const qIndex = unit14.levels[4].questions.findIndex(q => q.id === "14-p4-3");

if (qIndex !== -1) {
  unit14.levels[4].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【92 基測 II 第 10 題 圖示】</div>
  <svg viewBox="0 0 240 160" class="w-60 h-40 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Line L1 (horizontal y=55) -->
    <line x1="35" y1="55" x2="195" y2="55" stroke="#1e293b" stroke-width="2"/>
    <text x="200" y="59" font-size="12" font-weight="bold" fill="#0f172a">L₁</text>

    <!-- Line L2 (horizontal y=115) -->
    <line x1="35" y1="115" x2="195" y2="115" stroke="#1e293b" stroke-width="2"/>
    <text x="200" y="119" font-size="12" font-weight="bold" fill="#0f172a">L₂</text>

    <!-- Transversal line L3: from (126, 22) to (114, 150) -->
    <line x1="126" y1="22" x2="114" y2="150" stroke="#1e293b" stroke-width="2"/>
    <text x="126" y="16" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a">L₃</text>

    <!-- Angle Labels at L1 intersection (around 123, 55) -->
    <!-- 2 (top-left), 1 (top-right) -->
    <text x="108" y="47" font-size="10" font-weight="bold" fill="#be123c">2</text>
    <text x="130" y="47" font-size="10" font-weight="bold" fill="#be123c">1</text>
    <!-- 3 (bottom-left), 4 (bottom-right) -->
    <text x="108" y="71" font-size="10" font-weight="bold" fill="#be123c">3</text>
    <text x="130" y="71" font-size="10" font-weight="bold" fill="#be123c">4</text>

    <!-- Angle Labels at L2 intersection (around 118, 115) -->
    <!-- 6 (top-left), 5 (top-right) -->
    <text x="104" y="107" font-size="10" font-weight="bold" fill="#be123c">6</text>
    <text x="126" y="107" font-size="10" font-weight="bold" fill="#be123c">5</text>
    <!-- 7 (bottom-left), 8 (bottom-right) -->
    <text x="104" y="131" font-size="10" font-weight="bold" fill="#be123c">7</text>
    <text x="126" y="131" font-size="10" font-weight="bold" fill="#be123c">8</text>
  </svg>
</div>
`;

  unit14.levels[4].questions[qIndex].explanation = `
因為 \\(L_1 // L_2\\) 且 \\(L_1\\) 與 \\(L_3\\) 不垂直：<br>
1. 內錯角相等：\\(\\angle 4 = \\angle 6\\)、\\(\\angle 3 = \\angle 5\\)（正確）。<br>
2. 同位角相等：\\(\\angle 3 = \\angle 7\\)、\\(\\angle 1 = \\angle 5\\)、\\(\\angle 2 = \\angle 6\\)（正確）。<br>
3. 對頂角相等：\\(\\angle 2 = \\angle 4 = \\angle 6 = \\angle 8\\)（正確）。<br>
4. \\(\\angle 1\\) 與 \\(\\angle 6\\) 為同側內角，兩者互補（\\(\\angle 1 + \\angle 6 = 180^\\circ\\)）。因不垂直，故 \\(\\angle 1 \\ne \\angle 6\\)。<br>
因此關係式 \\(\\angle 1 = \\angle 6\\) 為錯誤。故選 (C)（或 \\(\\angle 1 = \\angle 6\\)）。
`;
}

fs.writeFileSync('./quiz_data/unit14.js', 'module.exports = ' + JSON.stringify(unit14, null, 2) + ';');
console.log('Unit 14 question 14-p4-3 (92基測II第10題) updated successfully!');
