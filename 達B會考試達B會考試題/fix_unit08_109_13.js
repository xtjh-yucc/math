const fs = require('fs');

const unit08 = require('./quiz_data/unit08.js');

const qIndex = unit08.levels[2].questions.findIndex(q => q.id === "08-p2-5");

if (qIndex !== -1) {
  unit08.levels[2].questions[qIndex].questionText = "圖(五)為甲班 36 名學生參加投籃測驗的投進球數長條圖。判斷甲班學生中，有多少人的投進球數小於該班學生投進球數的中位數？";
  
  unit08.levels[2].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【109 會考 第 13 題 圖示】</div>
  <svg viewBox="0 0 350 230" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Outer frame -->
    <rect x="55" y="20" width="250" height="152" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Horizontal Grid Lines (1~7) -->
    <line x1="55" y1="39" x2="305" y2="39" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="55" y1="58" x2="305" y2="58" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="55" y1="77" x2="305" y2="77" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="55" y1="96" x2="305" y2="96" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="55" y1="115" x2="305" y2="115" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="55" y1="134" x2="305" y2="134" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="55" y1="153" x2="305" y2="153" stroke="#cbd5e1" stroke-width="1"/>

    <!-- Y-axis Values: 0 ~ 8 -->
    <text x="48" y="24" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">8</text>
    <text x="48" y="43" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">7</text>
    <text x="48" y="62" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">6</text>
    <text x="48" y="81" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">5</text>
    <text x="48" y="100" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">4</text>
    <text x="48" y="119" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">3</text>
    <text x="48" y="138" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">2</text>
    <text x="48" y="157" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">1</text>
    <text x="48" y="176" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">0</text>

    <!-- Y Title -->
    <text x="25" y="22" font-size="10" font-weight="bold" fill="#0f172a">次</text>
    <text x="25" y="36" font-size="10" font-weight="bold" fill="#0f172a">數</text>
    <text x="22" y="49" font-size="9" font-weight="bold" fill="#0f172a">(</text>
    <text x="23" y="61" font-size="9" font-weight="bold" fill="#0f172a">人</text>
    <text x="22" y="73" font-size="9" font-weight="bold" fill="#0f172a">)</text>

    <!-- BARS: 0球(2), 1球(3), 2球(5), 3球(4), 4球(6), 5球(8), 6球(8) -->
    <!-- 0球: x=62, y=134, h=38 -->
    <rect x="62" y="134" width="22" height="38" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.3"/>
    <!-- 1球: x=97.7, y=115, h=57 -->
    <rect x="97.7" y="115" width="22" height="57" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.3"/>
    <!-- 2球: x=133.4, y=77, h=95 -->
    <rect x="133.4" y="77" width="22" height="95" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.3"/>
    <!-- 3球: x=169.1, y=96, h=76 -->
    <rect x="169.1" y="96" width="22" height="76" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.3"/>
    <!-- 4球: x=204.8, y=58, h=114 -->
    <rect x="204.8" y="58" width="22" height="114" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.3"/>
    <!-- 5球: x=240.5, y=20, h=152 -->
    <rect x="240.5" y="20" width="22" height="152" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.3"/>
    <!-- 6球: x=276.2, y=20, h=152 -->
    <rect x="276.2" y="20" width="22" height="152" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.3"/>

    <!-- X-axis Labels: 0 ~ 6 -->
    <text x="73" y="188" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">0</text>
    <text x="108.7" y="188" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">1</text>
    <text x="144.4" y="188" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">2</text>
    <text x="180.1" y="188" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">3</text>
    <text x="215.8" y="188" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">4</text>
    <text x="251.5" y="188" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">5</text>
    <text x="287.2" y="188" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">6</text>

    <!-- X Title & Figure Label -->
    <text x="180" y="205" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">投進球數(球)</text>
    <text x="180" y="222" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 五 )</text>
  </svg>
</div>
`;

  unit08.levels[2].questions[qIndex].options = [
    { text: "14", isCorrect: true },
    { text: "10", isCorrect: false },
    { text: "17", isCorrect: false },
    { text: "18", isCorrect: false }
  ];

  unit08.levels[2].questions[qIndex].explanation = `
1. **由長條圖讀出各球數人數**：<br>
   - 0 球：2 人<br>
   - 1 球：3 人<br>
   - 2 球：5 人<br>
   - 3 球：4 人<br>
   - 4 球：6 人<br>
   - 5 球：8 人<br>
   - 6 球：8 人<br>
   全班總人數：\\(2 + 3 + 5 + 4 + 6 + 8 + 8 = 36\\) 人。<br>
2. **求中位數**：<br>
   中位數為由小到大排序後第 18 位與第 19 位同學的平均值。<br>
   - 累計進 0～3 球人數：\\(2 + 3 + 5 + 4 = 14\\) 人（涵蓋第 1～14 位）<br>
   - 進 4 球人數：6 人（涵蓋第 15～20 位）<br>
   因此第 18 位與第 19 位同學投進球數皆為 4 球，中位數為 **4 球**。<br>
3. **求投進球數小於中位數（小於 4 球）的人數**：<br>
   投進 0、1、2、3 球的人數總和 \\(= 2 + 3 + 5 + 4 = 14\\) 人。<br>
故選 (C)（或「14」）。
`;
}

fs.writeFileSync('./quiz_data/unit08.js', 'module.exports = ' + JSON.stringify(unit08, null, 2) + ';');
console.log('Unit 08 question 08-p2-5 (109會考第13題) updated successfully!');
