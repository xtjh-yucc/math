const fs = require('fs');

const unit08 = require('./quiz_data/unit08.js');

const qIndex = unit08.levels[1].questions.findIndex(q => q.id === "08-p1-2");

if (qIndex !== -1) {
  unit08.levels[1].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【95 基測 I 第 3 題 圖示】</div>
  <svg viewBox="0 0 380 250" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Grid Frame -->
    <rect x="65" y="20" width="240" height="195" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Horizontal grid lines (every 2% -> 15px) -->
    <line x1="65" y1="35" x2="305" y2="35" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="65" y1="50" x2="305" y2="50" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="65" y1="65" x2="305" y2="65" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="65" y1="80" x2="305" y2="80" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="65" y1="95" x2="305" y2="95" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="65" y1="110" x2="305" y2="110" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="65" y1="125" x2="305" y2="125" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="65" y1="140" x2="305" y2="140" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="65" y1="155" x2="305" y2="155" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="65" y1="170" x2="305" y2="170" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="65" y1="185" x2="305" y2="185" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="65" y1="200" x2="305" y2="200" stroke="#cbd5e1" stroke-width="1"/>

    <!-- Vertical grid lines (every year -> 48px) -->
    <line x1="113" y1="20" x2="113" y2="215" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="161" y1="20" x2="161" y2="215" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="209" y1="20" x2="209" y2="215" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="257" y1="20" x2="257" y2="215" stroke="#cbd5e1" stroke-width="1"/>

    <!-- Y-axis Ticks & Values -->
    <text x="58" y="24" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">26</text>
    <text x="58" y="39" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">24</text>
    <text x="58" y="54" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">22</text>
    <text x="58" y="69" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">20</text>
    <text x="58" y="84" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">18</text>
    <text x="58" y="99" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">16</text>
    <text x="58" y="114" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">14</text>
    <text x="58" y="129" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">12</text>
    <text x="58" y="144" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">10</text>
    <text x="58" y="159" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">8</text>
    <text x="58" y="174" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">6</text>
    <text x="58" y="189" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">4</text>
    <text x="58" y="204" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">2</text>
    <text x="58" y="219" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">0</text>

    <!-- Y-axis Title -->
    <text x="32" y="24" font-size="10" font-weight="bold" fill="#0f172a">市</text>
    <text x="32" y="37" font-size="10" font-weight="bold" fill="#0f172a">場</text>
    <text x="32" y="50" font-size="10" font-weight="bold" fill="#0f172a">占</text>
    <text x="32" y="63" font-size="10" font-weight="bold" fill="#0f172a">有</text>
    <text x="32" y="76" font-size="10" font-weight="bold" fill="#0f172a">率</text>
    <text x="30" y="89" font-size="9" font-weight="bold" fill="#0f172a">(</text>
    <text x="30" y="100" font-size="9" font-weight="bold" fill="#0f172a">%</text>
    <text x="30" y="111" font-size="9" font-weight="bold" fill="#0f172a">)</text>

    <!-- X-axis Labels (2000 ~ 2005) -->
    <text x="65" y="230" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">2000</text>
    <text x="113" y="230" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">2001</text>
    <text x="161" y="230" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">2002</text>
    <text x="209" y="230" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">2003</text>
    <text x="257" y="230" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">2004</text>
    <text x="305" y="230" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">2005</text>
    <text x="345" y="230" font-size="10" font-weight="bold" fill="#0f172a">西元 (年)</text>

    <!-- Line chart polyline and dots -->
    <!-- (65, 200), (113, 146), (161, 120), (209, 125), (257, 114), (305, 65) -->
    <polyline points="65,200 113,146 161,120 209,125 257,114 305,65" fill="none" stroke="#0f172a" stroke-width="2.2"/>
    <circle cx="65" cy="200" r="3.5" fill="#0f172a"/>
    <circle cx="113" cy="146" r="3.5" fill="#0f172a"/>
    <circle cx="161" cy="120" r="3.5" fill="#0f172a"/>
    <circle cx="209" cy="125" r="3.5" fill="#0f172a"/>
    <circle cx="257" cy="114" r="3.5" fill="#0f172a"/>
    <circle cx="305" cy="65" r="3.5" fill="#0f172a"/>
  </svg>
</div>
`;

  unit08.levels[1].questions[qIndex].options = [
    { text: "10", isCorrect: true },
    { text: "18", isCorrect: false },
    { text: "20", isCorrect: false },
    { text: "5", isCorrect: false }
  ];

  unit08.levels[1].questions[qIndex].explanation = `
由折線圖可讀出：<br>
- 西元 2000 年甲廠牌房車的市場占有率為 **2%**<br>
- 西元 2005 年甲廠牌房車的市場占有率為 **20%**<br>
計算倍數：\\(20\\% \\div 2\\% = 10\\) 倍。<br>
故選 (A)（或「10」）。
`;
}

fs.writeFileSync('./quiz_data/unit08.js', 'module.exports = ' + JSON.stringify(unit08, null, 2) + ';');
console.log('Unit 08 question 08-p1-2 (95基測I第3題) updated successfully!');
