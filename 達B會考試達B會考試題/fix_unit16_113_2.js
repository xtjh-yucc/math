const fs = require('fs');

const unit16 = require('./quiz_data/unit16.js');

const qIndex = unit16.levels[0].questions.findIndex(q => q.id === "16-exam-3");

if (qIndex !== -1) {
  unit16.levels[0].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 260 250" class="w-48 h-48 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Top Rectangle -->
    <rect x="80" y="15" width="100" height="70" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Middle Rectangle -->
    <rect x="80" y="85" width="100" height="60" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Bottom Rectangle (丙) -->
    <rect x="80" y="145" width="100" height="60" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
    <text x="130" y="182" font-size="16" font-weight="bold" fill="#0f172a" text-anchor="middle">丙</text>

    <!-- Left Triangle (甲) -->
    <polygon points="80,15 80,85 30,52" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
    <text x="60" y="56" font-size="16" font-weight="bold" fill="#0f172a" text-anchor="middle">甲</text>

    <!-- Right Triangle (乙) -->
    <polygon points="180,85 180,145 235,122" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
    <text x="200" y="122" font-size="16" font-weight="bold" fill="#0f172a" text-anchor="middle">乙</text>

    <!-- Figure label -->
    <text x="130" y="235" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 一 )</text>
  </svg>
</div>
`;

  unit16.levels[0].questions[qIndex].options = [
    { text: "甲與乙平行，甲與丙垂直", isCorrect: true },
    { text: "甲與乙垂直，甲與丙垂直", isCorrect: false },
    { text: "甲與乙平行，甲與丙平行", isCorrect: false },
    { text: "甲與乙垂直，甲與丙平行", isCorrect: false }
  ];

  unit16.levels[0].questions[qIndex].explanation = `
由圖(一)直三角柱的展開圖可知：<br>
- **甲** 與 **乙** 分別為直三角柱的兩個**三角形底面**。<br>
- **丙** 為直三角柱的三個**矩形側面**之一。<br>
在直三角柱中：<br>
1. 兩底面互相平行 $\\implies$ **甲與乙平行**。<br>
2. 任一底面與側面互相垂直 $\\implies$ **甲與丙垂直**。<br>
因此「甲與乙平行，甲與丙垂直」為正確敘述。<br>
故選 (A)（或「甲與乙平行，甲與丙垂直」）。
`;
}

fs.writeFileSync('./quiz_data/unit16.js', 'module.exports = ' + JSON.stringify(unit16, null, 2) + ';');
console.log('Unit 16 question 16-exam-3 (113會考第二題) updated successfully!');
