const fs = require('fs');

const unit08 = require('./quiz_data/unit08.js');

const qIndex = unit08.levels[2].questions.findIndex(q => q.id === "08-p2-1");

if (qIndex !== -1) {
  unit08.levels[2].questions[qIndex].questionText = "圖(四)是小克班上同學工藝成績折線圖。根據圖中的數據，判斷該班平均工藝成績為幾分？";
  
  unit08.levels[2].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【95 基測 1 第 11 題 圖示】</div>
  <svg viewBox="0 0 370 215" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Axes -->
    <line x1="55" y1="15" x2="55" y2="155" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="55" y1="155" x2="310" y2="155" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Y-axis Ticks and Values: 0(155), 2(135), 4(115), 6(95), 8(75), 10(55), 12(35), 14(15) -->
    <line x1="50" y1="155" x2="55" y2="155" stroke="#0f172a" stroke-width="1.5"/>
    <text x="46" y="159" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">0</text>

    <line x1="50" y1="135" x2="55" y2="135" stroke="#0f172a" stroke-width="1.5"/>
    <text x="46" y="139" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">2</text>

    <line x1="50" y1="115" x2="55" y2="115" stroke="#0f172a" stroke-width="1.5"/>
    <text x="46" y="119" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">4</text>

    <line x1="50" y1="95" x2="55" y2="95" stroke="#0f172a" stroke-width="1.5"/>
    <text x="46" y="99" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">6</text>

    <line x1="50" y1="75" x2="55" y2="75" stroke="#0f172a" stroke-width="1.5"/>
    <text x="46" y="79" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">8</text>

    <line x1="50" y1="55" x2="55" y2="55" stroke="#0f172a" stroke-width="1.5"/>
    <text x="46" y="59" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">10</text>

    <line x1="50" y1="35" x2="55" y2="35" stroke="#0f172a" stroke-width="1.5"/>
    <text x="46" y="39" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">12</text>

    <line x1="50" y1="15" x2="55" y2="15" stroke="#0f172a" stroke-width="1.5"/>
    <text x="46" y="19" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">14</text>

    <!-- Y Title -->
    <text x="25" y="20" font-size="10" font-weight="bold" fill="#0f172a">次</text>
    <text x="25" y="34" font-size="10" font-weight="bold" fill="#0f172a">數</text>
    <text x="22" y="47" font-size="9" font-weight="bold" fill="#0f172a">(</text>
    <text x="23" y="59" font-size="9" font-weight="bold" fill="#0f172a">人</text>
    <text x="22" y="71" font-size="9" font-weight="bold" fill="#0f172a">)</text>

    <!-- Horizontal Dotted Guidelines -->
    <line x1="55" y1="95" x2="265" y2="95" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
    <line x1="55" y1="75" x2="195" y2="75" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
    <line x1="55" y1="35" x2="230" y2="35" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>

    <!-- X-axis Ticks & Labels: 70(90), 75(125), 80(160), 85(195), 90(230), 95(265), 100(300) -->
    <line x1="90" y1="155" x2="90" y2="150" stroke="#0f172a" stroke-width="1.5"/>
    <text x="90" y="170" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">70</text>

    <line x1="125" y1="155" x2="125" y2="150" stroke="#0f172a" stroke-width="1.5"/>
    <text x="125" y="170" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">75</text>

    <line x1="160" y1="155" x2="160" y2="150" stroke="#0f172a" stroke-width="1.5"/>
    <text x="160" y="170" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">80</text>

    <line x1="195" y1="155" x2="195" y2="150" stroke="#0f172a" stroke-width="1.5"/>
    <text x="195" y="170" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">85</text>

    <line x1="230" y1="155" x2="230" y2="150" stroke="#0f172a" stroke-width="1.5"/>
    <text x="230" y="170" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">90</text>

    <line x1="265" y1="155" x2="265" y2="150" stroke="#0f172a" stroke-width="1.5"/>
    <text x="265" y="170" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">95</text>

    <line x1="300" y1="155" x2="300" y2="150" stroke="#0f172a" stroke-width="1.5"/>
    <text x="300" y="170" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">100</text>

    <!-- X Title -->
    <text x="315" y="170" font-size="10" font-weight="bold" fill="#0f172a">成績 (分)</text>

    <!-- Polyline & Data Points -->
    <!-- (90,95) (125,35) (160,75) (195,75) (230,35) (265,95) -->
    <polyline points="90,95 125,35 160,75 195,75 230,35 265,95" fill="none" stroke="#0f172a" stroke-width="2"/>
    <circle cx="90" cy="95" r="3.5" fill="#0f172a"/>
    <circle cx="125" cy="35" r="3.5" fill="#0f172a"/>
    <circle cx="160" cy="75" r="3.5" fill="#0f172a"/>
    <circle cx="195" cy="75" r="3.5" fill="#0f172a"/>
    <circle cx="230" cy="35" r="3.5" fill="#0f172a"/>
    <circle cx="265" cy="95" r="3.5" fill="#0f172a"/>

    <!-- Chart Title -->
    <text x="180" y="198" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 四 )</text>
  </svg>
</div>
`;

  unit08.levels[2].questions[qIndex].options = [
    { text: "82.5", isCorrect: true },
    { text: "77.5", isCorrect: false },
    { text: "75", isCorrect: false },
    { text: "90", isCorrect: false }
  ];

  unit08.levels[2].questions[qIndex].explanation = `
由折線圖讀出各分數的人數如下：<br>
- 70 分：6 人<br>
- 75 分：12 人<br>
- 80 分：8 人<br>
- 85 分：8 人<br>
- 90 分：12 人<br>
- 95 分：6 人<br>
<br>
**【方法一：利用對稱性求平均】**<br>
觀察數據分佈具有對稱性：<br>
- 70 分與 95 分各有 6 人，其平均為 \\(\\frac{70 + 95}{2} = 82.5\\) 分<br>
- 75 分與 90 分各有 12 人，其平均為 \\(\\frac{75 + 90}{2} = 82.5\\) 分<br>
- 80 分與 85 分各有 8 人，其平均為 \\(\\frac{80 + 85}{2} = 82.5\\) 分<br>
每對對稱分數的平均皆為 82.5 分，故全班平均成績必為 **82.5** 分。<br>
<br>
**【方法二：總分除以總人數】**<br>
全班總人數 \\(= 6 + 12 + 8 + 8 + 12 + 6 = 52\\) 人。<br>
全班總分 \\(= 70\\times 6 + 75\\times 12 + 80\\times 8 + 85\\times 8 + 90\\times 12 + 95\\times 6 = 420 + 900 + 640 + 680 + 1080 + 570 = 4290\\) 分。<br>
平均成績 \\(= 4290 \\div 52 = 82.5\\) 分。<br>
故選 (A)（或「82.5」）。
`;
}

fs.writeFileSync('./quiz_data/unit08.js', 'module.exports = ' + JSON.stringify(unit08, null, 2) + ';');
console.log('Unit 08 question 08-p2-1 (95基測1第11題) updated successfully!');
