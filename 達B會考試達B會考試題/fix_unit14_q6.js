const fs = require('fs');

const unit14 = require('./quiz_data/unit14.js');

// 14-p1-6 (92 基測 I 第 5 題)
// Question index in practice 1 is 5 (id: "14-p1-6")
const qIndex = unit14.levels[1].questions.findIndex(q => q.id === "14-p1-6");

if (qIndex !== -1) {
  unit14.levels[1].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【92 基測 I 第 5 題 圖示】</div>
  <svg viewBox="0 0 240 120" class="w-60 h-30 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Ground line -->
    <line x1="20" y1="95" x2="220" y2="95" stroke="#334155" stroke-width="2"/>
    <text x="195" y="90" font-size="9" font-weight="bold" fill="#475569">地面</text>

    <!-- Board A: from (50, 95) to (130, 12) -->
    <line x1="50" y1="95" x2="130" y2="12" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>

    <!-- Board B: from (90, 53.5) to (150, 95) -->
    <line x1="90" y1="53.5" x2="150" y2="95" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>

    <!-- Angle 1 arc at (50, 95) -->
    <path d="M 68,95 A 18 18 0 0 0 62,82" fill="none" stroke="#334155" stroke-width="1.2"/>
    <text x="70" y="90" font-size="9" font-weight="bold" fill="#0f172a">1</text>

    <!-- Angle 2 arc at (150, 95) -->
    <path d="M 138,87 A 15 15 0 0 1 165,95" fill="none" stroke="#334155" stroke-width="1.2"/>
    <text x="160" y="86" font-size="9" font-weight="bold" fill="#0f172a">2</text>

    <!-- Angle 3 arc between upper A and B at (90, 53.5) -->
    <path d="M 103,63 A 16 16 0 0 0 102,41" fill="none" stroke="#334155" stroke-width="1.2"/>
    <text x="109" y="54" font-size="9" font-weight="bold" fill="#0f172a">3</text>

    <!-- Arrow to A -->
    <line x1="155" y1="25" x2="120" y2="25" stroke="#334155" stroke-width="1.2"/>
    <polygon points="120,22 114,25 120,28" fill="#334155"/>
    <text x="162" y="28" font-size="10" font-weight="bold" fill="#0f172a">A</text>

    <!-- Arrow to B -->
    <line x1="165" y1="68" x2="125" y2="68" stroke="#334155" stroke-width="1.2"/>
    <polygon points="125,65 119,68 125,71" fill="#334155"/>
    <text x="172" y="71" font-size="10" font-weight="bold" fill="#0f172a">B</text>
  </svg>
</div>
`;
}

fs.writeFileSync('./quiz_data/unit14.js', 'module.exports = ' + JSON.stringify(unit14, null, 2) + ';');
console.log('Unit 14 question 14-p1-6 updated with accurate diagram!');
