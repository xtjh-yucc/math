const fs = require('fs');

const unit14 = require('./quiz_data/unit14.js');

// 14-p4-5 (100 聯測 第 8 題) in Practice 4
const qIndex = unit14.levels[4].questions.findIndex(q => q.id === "14-p4-5");

if (qIndex !== -1) {
  unit14.levels[4].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【100 聯測 第 8 題 圖示】</div>
  <svg viewBox="0 0 240 180" class="w-60 h-44 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Line L1: from (45, 80) to (215, 145) -->
    <line x1="45" y1="80" x2="215" y2="145" stroke="#1e293b" stroke-width="1.8"/>
    <text x="28" y="82" font-size="11" font-weight="bold" fill="#0f172a">L₁</text>

    <!-- Line L2: from (45, 125) to (205, 40) -->
    <line x1="45" y1="125" x2="205" y2="40" stroke="#1e293b" stroke-width="1.8"/>
    <text x="28" y="132" font-size="11" font-weight="bold" fill="#0f172a">L₂</text>

    <!-- Line L3: from (120, 20) to (160, 160) -->
    <line x1="120" y1="20" x2="160" y2="160" stroke="#1e293b" stroke-width="1.8"/>
    <text x="120" y="14" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">L₃</text>

    <!-- Line L4: vertical at x=180, from (180, 15) to (180, 160) -->
    <line x1="180" y1="15" x2="180" y2="160" stroke="#1e293b" stroke-width="1.8"/>
    <text x="180" y="14" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">L₄</text>

    <!-- Angle Labels: 1, 2, 3, 4, 5, 6, 7 -->
    <!-- At L1 & L2 intersection -->
    <text x="60" y="98" font-size="10" font-weight="bold" fill="#be123c">1</text>
    <text x="74" y="118" font-size="10" font-weight="bold" fill="#be123c">2</text>

    <!-- At L3 & L2 intersection -->
    <text x="120" y="60" font-size="10" font-weight="bold" fill="#be123c">7</text>

    <!-- At L3 & L1 intersection -->
    <text x="132" y="135" font-size="10" font-weight="bold" fill="#be123c">3</text>

    <!-- At L4 & L2 intersection -->
    <text x="190" y="52" font-size="10" font-weight="bold" fill="#be123c">5</text>
    <text x="168" y="65" font-size="10" font-weight="bold" fill="#be123c">6</text>

    <!-- At L4 & L1 intersection -->
    <text x="168" y="128" font-size="10" font-weight="bold" fill="#be123c">4</text>
  </svg>
</div>
`;

  unit14.levels[4].questions[qIndex].explanation = `
觀察由直線 \\(L_1、L_2、L_4\\) 所圍成的三角形：<br>
1. 在直線 \\(L_1\\) 與 \\(L_2\\) 交點處，對頂角相等，三角形內角等於 \\(\\angle 1\\)。<br>
2. 在直線 \\(L_2\\) 與 \\(L_4\\) 交點處，三角形內角為 \\(\\angle 6\\)。<br>
3. 在直線 \\(L_1\\) 與 \\(L_4\\) 交點處，三角形內角為 \\(\\angle 4\\)。<br>
因為三角形三內角和為 \\(180^\\circ\\)，所以 \\(\\angle 1 + \\angle 4 + \\angle 6 = 180^\\circ\\)。故選 (C)（或對應選項）。
`;
}

fs.writeFileSync('./quiz_data/unit14.js', 'module.exports = ' + JSON.stringify(unit14, null, 2) + ';');
console.log('Unit 14 question 14-p4-5 (100聯測第8題) updated successfully!');
