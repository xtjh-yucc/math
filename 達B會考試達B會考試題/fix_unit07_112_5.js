const fs = require('fs');

const unit07 = require('./quiz_data/unit07.js');

const qIndex = unit07.levels[0].questions.findIndex(q => q.id === "07-exam-5");

if (qIndex !== -1) {
  // Build 12x12 grid SVG lines
  let gridLines = '';
  for (let i = 0; i <= 12; i++) {
    const y = 15 + i * 15;
    const x = 20 + i * 15;
    gridLines += `<line x1="20" y1="${y}" x2="200" y2="${y}" stroke="#0f172a" stroke-width="1.1"/>\n`;
    gridLines += `<line x1="${x}" y1="15" x2="${x}" y2="195" stroke="#0f172a" stroke-width="1.1"/>\n`;
  }

  unit07.levels[0].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 220 235" class="w-48 h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Outer Frame -->
    <rect x="20" y="15" width="180" height="180" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>

    <!-- 12x12 Grid Lines -->
    ${gridLines}

    <!-- Black connecting segments -->
    <line x1="50" y1="60" x2="50" y2="105" stroke="#0f172a" stroke-width="2.5"/>
    <line x1="50" y1="105" x2="95" y2="105" stroke="#0f172a" stroke-width="2.5"/>

    <!-- 3 Black Stones -->
    <circle cx="50" cy="60" r="5.5" fill="#0f172a"/>
    <circle cx="50" cy="105" r="5.5" fill="#0f172a"/>
    <circle cx="95" cy="105" r="5.5" fill="#0f172a"/>

    <!-- 1 White Stone -->
    <circle cx="140" cy="135" r="5.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Figure label -->
    <text x="110" y="222" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 一 )</text>
  </svg>
</div>
`;

  unit07.levels[0].questions[qIndex].options = [
    { text: "(2, -2)", isCorrect: true },
    { text: "(2, -8)", isCorrect: false },
    { text: "(4, -2)", isCorrect: false },
    { text: "(4, -8)", isCorrect: false }
  ];

  unit07.levels[0].questions[qIndex].explanation = `
1. **正方形頂點坐標分析**：<br>
   設圖中三個黑棋位置分別為：<br>
   左上黑棋 \\(B_1\\)、左下黑棋 \\(B_2\\)、右下黑棋 \\(B_3\\)。<br>
   由圖可知 \\(B_1\\) 與 \\(B_2\\) 鉛直相距 3 格，\\(B_2\\) 與 \\(B_3\\) 水平相距 3 格。<br>
   欲與三黑棋形成邊長為 3 的正方形，第四個黑棋 \\(B_4\\) 必位於右上角，其坐標為 \\((-1, 3)\\)。<br>
   因此可推得其餘頂點坐標：<br>
   - \\(B_3\\)（右下黑棋）：坐標為 \\((-1, 3 - 3) = (-1, 0)\\)<br>
   - \\(B_2\\)（左下黑棋）：坐標為 \\((-1 - 3, 0) = (-4, 0)\\)<br>
   - \\(B_1\\)（左上黑棋）：坐標為 \\((-4, 3)\\)<br>
2. **求白棋坐標**：<br>
   觀察圖(一)中白棋相對於左下黑棋 \\(B_2(-4, 0)\\) 的位置：<br>
   - 向右移動 6 格 $\\implies x = -4 + 6 = 2$<br>
   - 向下移動 2 格 $\\implies y = 0 - 2 = -2$<br>
   故白棋所在位置的坐標為 **(2, -2)**。<br>
故選 (A)（或「(2, -2)」）。
`;
}

fs.writeFileSync('./quiz_data/unit07.js', 'module.exports = ' + JSON.stringify(unit07, null, 2) + ';');
console.log('Unit 07 question 07-exam-5 (112會考大陸考場第五題) updated successfully!');
