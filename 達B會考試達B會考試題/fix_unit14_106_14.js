const fs = require('fs');

const unit14 = require('./quiz_data/unit14.js');

// 14-p4-1 (106 會考 第 14 題) in Practice 4
const qIndex = unit14.levels[4].questions.findIndex(q => q.id === "14-p4-1");

if (qIndex !== -1) {
  unit14.levels[4].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【106 會考 第 14 題 圖示】</div>
  <svg viewBox="0 0 250 180" class="w-64 h-44 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Three vertical lines: L1 (x=65), L2 (x=125), L3 (x=185) -->
    <line x1="65" y1="22" x2="65" y2="160" stroke="#1e293b" stroke-width="2"/>
    <text x="65" y="15" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a">L₁</text>

    <line x1="125" y1="22" x2="125" y2="160" stroke="#1e293b" stroke-width="2"/>
    <text x="125" y="15" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a">L₂</text>

    <line x1="185" y1="22" x2="185" y2="160" stroke="#1e293b" stroke-width="2"/>
    <text x="185" y="15" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a">L₃</text>

    <!-- Two horizontal lines: L4 (y=60), L5 (y=125) -->
    <line x1="35" y1="60" x2="225" y2="60" stroke="#1e293b" stroke-width="2"/>
    <text x="232" y="64" font-size="12" font-weight="bold" fill="#0f172a">L₄</text>

    <line x1="35" y1="125" x2="225" y2="125" stroke="#1e293b" stroke-width="2"/>
    <text x="232" y="129" font-size="12" font-weight="bold" fill="#0f172a">L₅</text>

    <!-- 1. Angle 92° at L1 & L4 (bottom-right) -->
    <path d="M 65,74 A 14 14 0 0 0 79,60" fill="none" stroke="#1e293b" stroke-width="1.3"/>
    <text x="82" y="78" font-size="9" font-weight="bold" fill="#0f172a">92°</text>

    <!-- 2. Angle 92° at L3 & L4 (bottom-left) -->
    <path d="M 171,60 A 14 14 0 0 0 185,74" fill="none" stroke="#1e293b" stroke-width="1.3"/>
    <text x="154" y="78" font-size="9" font-weight="bold" fill="#0f172a">92°</text>

    <!-- 3. Angle 88° at L2 & L5 (top-left) -->
    <path d="M 111,125 A 14 14 0 0 0 125,111" fill="none" stroke="#1e293b" stroke-width="1.3"/>
    <text x="96" y="115" font-size="9" font-weight="bold" fill="#0f172a">88°</text>

    <!-- 4. Angle 88° at L3 & L5 (bottom-right) -->
    <path d="M 185,139 A 14 14 0 0 0 199,125" fill="none" stroke="#1e293b" stroke-width="1.3"/>
    <text x="195" y="145" font-size="9" font-weight="bold" fill="#0f172a">88°</text>
  </svg>
</div>
`;

  unit14.levels[4].questions[qIndex].explanation = `
1. 檢驗 \\(L_2\\) 與 \\(L_3\\) 被直線 \\(L_5\\) 所截：<br>
   \\(L_2\\) 與 \\(L_5\\) 的左上角為 \\(88^\\circ\\)，其對頂角（右下角）亦為 \\(88^\\circ\\)。<br>
   與 \\(L_3\\) 及 \\(L_5\\) 交點處的右下角 \\(88^\\circ\\) 為同位角且相等，故 \\(L_2 // L_3\\)（\\(L_2\\) 和 \\(L_3\\) 平行）。<br>
2. 檢驗 \\(L_1\\) 與 \\(L_3\\) 被直線 \\(L_4\\) 所截：<br>
   兩直線在 \\(L_4\\) 下側的同側內角分別為 \\(92^\\circ\\) 與 \\(92^\\circ\\)。<br>
   同側內角和 \\(= 92^\\circ + 92^\\circ = 184^\\circ \\ne 180^\\circ\\)，故 \\(L_1\\) 和 \\(L_3\\) 不平行。<br>
綜合上述，\\(L_1\\) 和 \\(L_3\\) 不平行，\\(L_2\\) 和 \\(L_3\\) 平行。故選 (C)（或對應選項）。
`;
}

fs.writeFileSync('./quiz_data/unit14.js', 'module.exports = ' + JSON.stringify(unit14, null, 2) + ';');
console.log('Unit 14 question 14-p4-1 (106會考第14題) updated successfully!');
