const fs = require('fs');

const unit08 = require('./quiz_data/unit08.js');

const qIndex = unit08.levels[1].questions.findIndex(q => q.id === "08-p1-1");

if (qIndex !== -1) {
  unit08.levels[1].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【94 基測 II 第 3 題 圖示】</div>
  <svg viewBox="0 0 350 200" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Y and X Axes -->
    <line x1="55" y1="20" x2="55" y2="160" stroke="#0f172a" stroke-width="2"/>
    <line x1="55" y1="160" x2="315" y2="160" stroke="#0f172a" stroke-width="2"/>

    <!-- Axis Titles -->
    <text x="35" y="24" font-size="11" font-weight="bold" fill="#0f172a">成</text>
    <text x="35" y="38" font-size="11" font-weight="bold" fill="#0f172a">績</text>
    <text x="35" y="52" font-size="11" font-weight="bold" fill="#0f172a">(分)</text>
    <text x="295" y="178" font-size="11" font-weight="bold" fill="#0f172a">週考 (次)</text>

    <!-- Y Ticks and Values -->
    <line x1="50" y1="42" x2="55" y2="42" stroke="#0f172a" stroke-width="1.5"/>
    <text x="46" y="46" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="end">100</text>

    <line x1="50" y1="100" x2="55" y2="100" stroke="#0f172a" stroke-width="1.5"/>
    <text x="46" y="104" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="end">60</text>

    <line x1="50" y1="115" x2="55" y2="115" stroke="#0f172a" stroke-width="1.5"/>
    <text x="46" y="119" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="end">50</text>

    <!-- 60 points Dashed Reference Line -->
    <line x1="55" y1="100" x2="310" y2="100" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3"/>

    <!-- X Ticks and Labels (一 ~ 八) -->
    <!-- Tick 1 -->
    <line x1="80" y1="160" x2="80" y2="155" stroke="#0f172a" stroke-width="1.5"/>
    <text x="80" y="176" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">一</text>
    <!-- Tick 2 -->
    <line x1="108" y1="160" x2="108" y2="155" stroke="#0f172a" stroke-width="1.5"/>
    <text x="108" y="176" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">二</text>
    <!-- Tick 3 -->
    <line x1="136" y1="160" x2="136" y2="155" stroke="#0f172a" stroke-width="1.5"/>
    <text x="136" y="176" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">三</text>
    <!-- Tick 4 -->
    <line x1="164" y1="160" x2="164" y2="155" stroke="#0f172a" stroke-width="1.5"/>
    <text x="164" y="176" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">四</text>
    <!-- Tick 5 -->
    <line x1="192" y1="160" x2="192" y2="155" stroke="#0f172a" stroke-width="1.5"/>
    <text x="192" y="176" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">五</text>
    <!-- Tick 6 -->
    <line x1="220" y1="160" x2="220" y2="155" stroke="#0f172a" stroke-width="1.5"/>
    <text x="220" y="176" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">六</text>
    <!-- Tick 7 -->
    <line x1="248" y1="160" x2="248" y2="155" stroke="#0f172a" stroke-width="1.5"/>
    <text x="248" y="176" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">七</text>
    <!-- Tick 8 -->
    <line x1="276" y1="160" x2="276" y2="155" stroke="#0f172a" stroke-width="1.5"/>
    <text x="276" y="176" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">八</text>

    <!-- 1. 元元 (Black Solid Line & Dots) -->
    <!-- Points: (80,70) (108,55) (136,106) (164,70) (192,78) (220,100) (248,85) (276,100) -->
    <polyline points="80,70 108,55 136,106 164,70 192,78 220,100 248,85 276,100" fill="none" stroke="#0f172a" stroke-width="2"/>
    <circle cx="80" cy="70" r="3.5" fill="#0f172a"/>
    <circle cx="108" cy="55" r="3.5" fill="#0f172a"/>
    <circle cx="136" cy="106" r="3.5" fill="#0f172a"/>
    <circle cx="164" cy="70" r="3.5" fill="#0f172a"/>
    <circle cx="192" cy="78" r="3.5" fill="#0f172a"/>
    <circle cx="220" cy="100" r="3.5" fill="#0f172a"/>
    <circle cx="248" cy="85" r="3.5" fill="#0f172a"/>
    <circle cx="276" cy="100" r="3.5" fill="#0f172a"/>
    <text x="80" y="48" font-size="12" font-weight="bold" fill="#0f172a">元元</text>

    <!-- 2. 嘉嘉 (Gray Line & Dots) -->
    <!-- Points: (80,112) (108,106) (136,110) (164,112) (192,110) (220,100) (248,94) (276,90) -->
    <polyline points="80,112 108,106 136,110 164,112 192,110 220,100 248,94 276,90" fill="none" stroke="#64748b" stroke-width="1.8"/>
    <circle cx="80" cy="112" r="3" fill="#64748b"/>
    <circle cx="108" cy="106" r="3" fill="#64748b"/>
    <circle cx="136" cy="110" r="3" fill="#64748b"/>
    <circle cx="164" cy="112" r="3" fill="#64748b"/>
    <circle cx="192" cy="110" r="3" fill="#64748b"/>
    <circle cx="220" cy="100" r="3" fill="#64748b"/>
    <circle cx="248" cy="94" r="3.5" fill="#64748b"/>
    <circle cx="276" cy="90" r="3.5" fill="#64748b"/>
    <text x="80" y="132" font-size="12" font-weight="bold" fill="#64748b">嘉嘉</text>
  </svg>
</div>
`;

  unit08.levels[1].questions[qIndex].options = [
    { text: "元元這八次週考的平均分數超過 60 分", isCorrect: true },
    { text: "嘉嘉這八次週考的平均分數超過 60 分", isCorrect: false },
    { text: "兩人每次週考成績相差最多為 60 分", isCorrect: false },
    { text: "兩人每次週考成績相差最少為 60 分", isCorrect: false }
  ];

  unit08.levels[1].questions[qIndex].explanation = `
觀察折線圖中兩人的分數與 60 分基準線的關係：<br>
- **元元**：第 1、2、4、5、7 次週考成績皆在 70～90 分之間，第 6、8 次恰為 60 分，僅有第 3 次略低於 60 分（約 55 分）。8 次中有 7 次高於或等於 60 分，因此 **元元這八次週考的平均分數超過 60 分** 為正確。<br>
- **嘉嘉**：前 5 次成績皆在 50～56 分之間（均低於 60 分），平均分數未滿 60 分。<br>
- 兩人在第 6 次週考成績皆為 60 分（相差 0 分），故相差最少為 0 分，非 60 分；相差最多約 35 分，非 60 分。<br>
故選 (A)（或「元元這八次週考的平均分數超過 60 分」）。
`;
}

fs.writeFileSync('./quiz_data/unit08.js', 'module.exports = ' + JSON.stringify(unit08, null, 2) + ';');
console.log('Unit 08 question 08-p1-1 (94基測II第3題) updated successfully!');
