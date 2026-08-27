const fs = require('fs');

const unit08 = require('./quiz_data/unit08.js');

const qIndex = unit08.levels[1].questions.findIndex(q => q.id === "08-p1-4");

if (qIndex !== -1) {
  unit08.levels[1].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【108 會考 第 2 題 圖示】</div>
  <svg viewBox="0 0 350 215" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="hatch107" width="5" height="5" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="5" stroke="#0f172a" stroke-width="1.6" />
      </pattern>
    </defs>

    <!-- Legend at Top -->
    <rect x="75" y="6" width="14" height="10" fill="#475569" stroke="#0f172a" stroke-width="1"/>
    <text x="93" y="15" font-size="10" font-weight="bold" fill="#0f172a">105年</text>

    <rect x="140" y="6" width="14" height="10" fill="#cbd5e1" stroke="#0f172a" stroke-width="1"/>
    <text x="158" y="15" font-size="10" font-weight="bold" fill="#0f172a">106年</text>

    <rect x="205" y="6" width="14" height="10" fill="url(#hatch107)" stroke="#0f172a" stroke-width="1"/>
    <text x="223" y="15" font-size="10" font-weight="bold" fill="#0f172a">107年</text>

    <!-- Axes & Grid -->
    <line x1="60" y1="28" x2="60" y2="168" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="60" y1="168" x2="280" y2="168" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Horizontal Grid Lines -->
    <line x1="60" y1="28" x2="265" y2="28" stroke="#e2e8f0" stroke-width="1"/>
    <line x1="60" y1="48" x2="265" y2="48" stroke="#e2e8f0" stroke-width="1"/>
    <line x1="60" y1="68" x2="265" y2="68" stroke="#e2e8f0" stroke-width="1"/>
    <line x1="60" y1="88" x2="265" y2="88" stroke="#e2e8f0" stroke-width="1"/>
    <line x1="60" y1="108" x2="265" y2="108" stroke="#e2e8f0" stroke-width="1"/>
    <line x1="60" y1="128" x2="265" y2="128" stroke="#e2e8f0" stroke-width="1"/>
    <line x1="60" y1="148" x2="265" y2="148" stroke="#e2e8f0" stroke-width="1"/>

    <!-- Y-axis Values -->
    <text x="54" y="32" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">3500</text>
    <text x="54" y="52" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">3000</text>
    <text x="54" y="72" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">2500</text>
    <text x="54" y="92" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">2000</text>
    <text x="54" y="112" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">1500</text>
    <text x="54" y="132" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">1000</text>
    <text x="54" y="152" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">500</text>
    <text x="54" y="172" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">0</text>

    <!-- Y-axis Title -->
    <g transform="translate(18, 98) rotate(-90)">
      <text x="0" y="0" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">人口數量(人)</text>
    </g>

    <!-- X-axis Title -->
    <text x="290" y="172" font-size="10" font-weight="bold" fill="#0f172a">區域</text>

    <!-- BARS: 南區 (x=88, 106, 124) -->
    <!-- 105年: 1200 -> y=120, h=48 -->
    <rect x="88" y="120" width="18" height="48" fill="#475569" stroke="#0f172a" stroke-width="1.2"/>
    <!-- 106年: 2400 -> y=72, h=96 -->
    <rect x="106" y="72" width="18" height="96" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.2"/>
    <!-- 107年: 2000 -> y=88, h=80 -->
    <rect x="124" y="88" width="18" height="80" fill="url(#hatch107)" stroke="#0f172a" stroke-width="1.2"/>
    <text x="115" y="184" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">南區</text>

    <!-- BARS: 北區 (x=175, 193, 211) -->
    <!-- 105年: 1000 -> y=128, h=40 -->
    <rect x="175" y="128" width="18" height="40" fill="#475569" stroke="#0f172a" stroke-width="1.2"/>
    <!-- 106年: 2000 -> y=88, h=80 -->
    <rect x="193" y="88" width="18" height="80" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.2"/>
    <!-- 107年: 3200 -> y=40, h=128 -->
    <rect x="211" y="40" width="18" height="128" fill="url(#hatch107)" stroke="#0f172a" stroke-width="1.2"/>
    <text x="202" y="184" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">北區</text>
  </svg>
</div>
`;

  unit08.levels[1].questions[qIndex].options = [
    { text: "逐年增加", isCorrect: true },
    { text: "逐年減少", isCorrect: false },
    { text: "先增加，再減少", isCorrect: false },
    { text: "先減少，再增加", isCorrect: false }
  ];

  unit08.levels[1].questions[qIndex].explanation = `
由長條圖分別讀出各年度南、北兩區的人口數並計算城市總人口：<br>
- **105 年**：南區約 1200 人，北區約 1000 人 $\\implies$ 總人口約 \\(1200 + 1000 = 2200\\) 人<br>
- **106 年**：南區約 2400 人，北區約 2000 人 $\\implies$ 總人口約 \\(2400 + 2000 = 4400\\) 人<br>
- **107 年**：南區約 2000 人，北區約 3200 人 $\\implies$ 總人口約 \\(2000 + 3200 = 5200\\) 人<br>
觀察總人口數走勢：\\(2200 < 4400 < 5200\\)，呈現 **逐年增加**。<br>
故選 (C)（或「逐年增加」）。
`;
}

fs.writeFileSync('./quiz_data/unit08.js', 'module.exports = ' + JSON.stringify(unit08, null, 2) + ';');
console.log('Unit 08 question 08-p1-4 (108會考第2題) updated successfully!');
