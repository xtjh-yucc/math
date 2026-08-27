const fs = require('fs');

const unit08 = require('./quiz_data/unit08.js');

const qIndex = unit08.levels[2].questions.findIndex(q => q.id === "08-p2-2");

if (qIndex !== -1) {
  unit08.levels[2].questions[qIndex].questionText = "小華班上比賽投籃，每人投 6 球，右圖是班上所有學生投進球數的圓形圖。根據右圖，下列關於班上所有學生投進球數的統計量，何者正確？";
  
  unit08.levels[2].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【102 基測 第 2 題 圖示】</div>
  <svg viewBox="0 0 200 200" class="w-48 h-48 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Outer Circle -->
    <circle cx="100" cy="100" r="75" fill="#fefce8" stroke="#0f172a" stroke-width="2"/>

    <!-- Sector division lines from center (100, 100) -->
    <!-- Ray 1 (between 3球 and 2球) -->
    <line x1="100" y1="100" x2="126" y2="28" stroke="#0f172a" stroke-width="1.8"/>
    <!-- Ray 2 (between 2球 and 1球) -->
    <line x1="100" y1="100" x2="161" y2="143" stroke="#0f172a" stroke-width="1.8"/>
    <!-- Ray 3 (between 1球 and 0球) -->
    <line x1="100" y1="100" x2="100" y2="175" stroke="#0f172a" stroke-width="1.8"/>
    <!-- Ray 4 (between 0球 and 5球) -->
    <line x1="100" y1="100" x2="47" y2="153" stroke="#0f172a" stroke-width="1.8"/>
    <!-- Ray 5 (between 5球 and 4球) -->
    <line x1="100" y1="100" x2="25" y2="100" stroke="#0f172a" stroke-width="1.8"/>
    <!-- Ray 6 (between 4球 and 3球) -->
    <line x1="100" y1="100" x2="47" y2="47" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Sector Labels -->
    <text x="134" y="94" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">2 球</text>
    <text x="122" y="152" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">1 球</text>
    <text x="70" y="148" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">0 球</text>
    <text x="52" y="118" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">5 球</text>
    <text x="52" y="80" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">4 球</text>
    <text x="86" y="48" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">3 球</text>
  </svg>
</div>
`;

  unit08.levels[2].questions[qIndex].options = [
    { text: "眾數為 2", isCorrect: true },
    { text: "眾數為 5", isCorrect: false },
    { text: "中位數為 3", isCorrect: false },
    { text: "中位數為 2.5", isCorrect: false }
  ];

  unit08.levels[2].questions[qIndex].explanation = `
在圓形圖中，各扇形的圓心角大小（面積大小）代表該組資料所佔比例與次數多少。<br>
由圖中可清楚看出「投進 2 球」所佔的扇形圓心角與面積最大，表示投進 2 球的人數最多。<br>
因此投進球數的 **眾數為 2**。<br>
故選 (C)（或「眾數為 2」）。
`;
}

fs.writeFileSync('./quiz_data/unit08.js', 'module.exports = ' + JSON.stringify(unit08, null, 2) + ';');
console.log('Unit 08 question 08-p2-2 (102基測第2題) updated successfully!');
