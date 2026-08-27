const fs = require('fs');

const unit08 = require('./quiz_data/unit08.js');

const qIndex = unit08.levels[2].questions.findIndex(q => q.id === "08-p2-3");

if (qIndex !== -1) {
  unit08.levels[2].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【105 會考 第 7 題 圖示】</div>
  <svg viewBox="0 0 380 200" class="w-full max-w-lg mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Chart 1: 甲班 (圖一) -->
    <text x="100" y="16" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">甲班</text>
    <rect x="30" y="24" width="140" height="120" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Y Grid & Ticks (甲班): 5(124), 10(104), 15(84), 20(64), 25(44) -->
    <line x1="30" y1="124" x2="170" y2="124" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
    <text x="24" y="128" font-size="9" font-weight="bold" fill="#0f172a" text-anchor="end">5</text>

    <line x1="30" y1="104" x2="170" y2="104" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
    <text x="24" y="108" font-size="9" font-weight="bold" fill="#0f172a" text-anchor="end">10</text>

    <line x1="30" y1="84" x2="170" y2="84" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
    <text x="24" y="88" font-size="9" font-weight="bold" fill="#0f172a" text-anchor="end">15</text>

    <line x1="30" y1="64" x2="170" y2="64" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
    <text x="24" y="68" font-size="9" font-weight="bold" fill="#0f172a" text-anchor="end">20</text>

    <line x1="30" y1="44" x2="170" y2="44" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
    <text x="24" y="48" font-size="9" font-weight="bold" fill="#0f172a" text-anchor="end">25</text>

    <text x="18" y="32" font-size="8" font-weight="bold" fill="#0f172a">次數</text>

    <!-- Bars 甲班 (5: 5人, 6: 0人, 7: 15人, 8: 20人, 9: 15人) -->
    <!-- 5球: h=20, y=124 -->
    <rect x="40" y="124" width="16" height="20" fill="#9ca3af" stroke="#0f172a" stroke-width="1.2"/>
    <!-- 7球: h=60, y=84 -->
    <rect x="90" y="84" width="16" height="60" fill="#9ca3af" stroke="#0f172a" stroke-width="1.2"/>
    <!-- 8球: h=80, y=64 -->
    <rect x="115" y="64" width="16" height="80" fill="#9ca3af" stroke="#0f172a" stroke-width="1.2"/>
    <!-- 9球: h=60, y=84 -->
    <rect x="140" y="84" width="16" height="60" fill="#9ca3af" stroke="#0f172a" stroke-width="1.2"/>

    <!-- X ticks & labels (甲班) -->
    <text x="48" y="157" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">5</text>
    <text x="73" y="157" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">6</text>
    <text x="98" y="157" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">7</text>
    <text x="123" y="157" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">8</text>
    <text x="148" y="157" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">9</text>

    <text x="100" y="174" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">投進球數 (球)</text>
    <text x="100" y="192" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 一 )</text>


    <!-- Chart 2: 乙班 (圖二) -->
    <text x="280" y="16" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">乙班</text>
    <rect x="210" y="24" width="140" height="120" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Y Grid & Ticks (乙班): 5(124), 10(104), 15(84), 20(64), 25(44) -->
    <line x1="210" y1="124" x2="350" y2="124" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
    <text x="204" y="128" font-size="9" font-weight="bold" fill="#0f172a" text-anchor="end">5</text>

    <line x1="210" y1="104" x2="350" y2="104" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
    <text x="204" y="108" font-size="9" font-weight="bold" fill="#0f172a" text-anchor="end">10</text>

    <line x1="210" y1="84" x2="350" y2="84" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
    <text x="204" y="88" font-size="9" font-weight="bold" fill="#0f172a" text-anchor="end">15</text>

    <line x1="210" y1="64" x2="350" y2="64" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
    <text x="204" y="68" font-size="9" font-weight="bold" fill="#0f172a" text-anchor="end">20</text>

    <line x1="210" y1="44" x2="350" y2="44" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
    <text x="204" y="48" font-size="9" font-weight="bold" fill="#0f172a" text-anchor="end">25</text>

    <text x="198" y="32" font-size="8" font-weight="bold" fill="#0f172a">次數</text>

    <!-- Bars 乙班 (5: 0人, 6: 25人, 7: 5人, 8: 15人, 9: 10人) -->
    <!-- 6球: h=100, y=44 -->
    <rect x="245" y="44" width="16" height="100" fill="#9ca3af" stroke="#0f172a" stroke-width="1.2"/>
    <!-- 7球: h=20, y=124 -->
    <rect x="270" y="124" width="16" height="20" fill="#9ca3af" stroke="#0f172a" stroke-width="1.2"/>
    <!-- 8球: h=60, y=84 -->
    <rect x="295" y="84" width="16" height="60" fill="#9ca3af" stroke="#0f172a" stroke-width="1.2"/>
    <!-- 9球: h=40, y=104 -->
    <rect x="320" y="104" width="16" height="40" fill="#9ca3af" stroke="#0f172a" stroke-width="1.2"/>

    <!-- X ticks & labels (乙班) -->
    <text x="228" y="157" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">5</text>
    <text x="253" y="157" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">6</text>
    <text x="278" y="157" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">7</text>
    <text x="303" y="157" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">8</text>
    <text x="328" y="157" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">9</text>

    <text x="280" y="174" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">投進球數 (球)</text>
    <text x="280" y="192" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 二 )</text>
  </svg>
</div>
`;

  unit08.levels[2].questions[qIndex].options = [
    { text: "a > b，c > d", isCorrect: true },
    { text: "a > b，c < d", isCorrect: false },
    { text: "a < b，c > d", isCorrect: false },
    { text: "a < b，c < d", isCorrect: false }
  ];

  unit08.levels[2].questions[qIndex].explanation = `
1. **眾數分析**：<br>
   - 甲班投進球數次數最多的是 8 球（20人），故眾數 \\(a = 8\\)。<br>
   - 乙班投進球數次數最多的是 6 球（25人），故眾數 \\(b = 6\\)。<br>
   因此 \\(a > b\\)（\\(8 > 6\\)）。<br>
2. **中位數分析**：<br>
   - 甲班總人數：\\(5 + 0 + 15 + 20 + 15 = 55\\) 人，中位數為第 28 位同學的球數。<br>
     累計至 7 球為 20 人，8 球涵蓋第 21～40 位，故甲班中位數 \\(c = 8\\) 球。<br>
   - 乙班總人數：\\(0 + 25 + 5 + 15 + 10 = 55\\) 人，中位數為第 28 位同學的球數。<br>
     累計至 6 球為 25 人，7 球涵蓋第 26～30 位，故乙班中位數 \\(d = 7\\) 球。<br>
   因此 \\(c > d\\)（\\(8 > 7\\)）。<br>
綜合上述，\\(a > b\\) 且 \\(c > d\\)。故選 (A)（或「\\(a > b，c > d\\)」）。
`;
}

fs.writeFileSync('./quiz_data/unit08.js', 'module.exports = ' + JSON.stringify(unit08, null, 2) + ';');
console.log('Unit 08 question 08-p2-3 (105會考第7題) updated successfully!');
