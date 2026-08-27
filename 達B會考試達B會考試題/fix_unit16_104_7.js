const fs = require('fs');

const unit16 = require('./quiz_data/unit16.js');

const qIndex = unit16.levels[1].questions.findIndex(q => q.id === "16-p1-1");

if (qIndex !== -1) {
  unit16.levels[1].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 420 185" class="w-full max-w-lg mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Left Diagram: 圖(二) 正四角錐 ABCDE -->
    <g transform="translate(10, 5)">
      <!-- Base edges (visible: BC, CD, DE, BE) -->
      <polygon points="55,75 15,108 100,108 140,75" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>

      <!-- Lateral edges from Apex A(58, 15) -->
      <line x1="58" y1="15" x2="55" y2="75" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="58" y1="15" x2="15" y2="108" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="58" y1="15" x2="100" y2="108" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="58" y1="15" x2="140" y2="75" stroke="#0f172a" stroke-width="1.8"/>

      <!-- Labels -->
      <text x="58" y="10" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>
      <text x="66" y="80" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a">B</text>
      <text x="5" y="120" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a">C</text>
      <text x="102" y="122" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a">D</text>
      <text x="145" y="80" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a">E</text>

      <text x="75" y="155" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 二 )</text>
    </g>

    <!-- Right Diagram: 圖(三) 展開圖 -->
    <g transform="translate(185, 5)">
      <!-- Center square base (x=50..95, y=55..100) -->
      <rect x="50" y="55" width="45" height="45" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

      <!-- Left single triangle (attached to x=50, y=55..100, vertex at x=0, y=77.5) -->
      <polygon points="50,55 50,100 0,77.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

      <!-- Right 3-triangle cluster sharing vertex at (180, 77.5) -->
      <!-- Middle triangle attached to x=95, y=55..100 -->
      <polygon points="95,55 95,100 180,77.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
      <!-- Top triangle -->
      <polygon points="95,55 180,77.5 118,20" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
      <!-- Bottom triangle -->
      <polygon points="95,100 180,77.5 118,135" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

      <text x="100" y="155" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 三 )</text>
    </g>
  </svg>
</div>
`;

  unit16.levels[1].questions[qIndex].options = [
    { text: "\\(\\overline{AC}、\\overline{AD}、\\overline{BC}、\\overline{DE}\\)", isCorrect: true },
    { text: "\\(\\overline{AC}、\\overline{AD}、\\overline{AE}、\\overline{BC}\\)", isCorrect: false },
    { text: "\\(\\overline{AC}、\\overline{BC}、\\overline{AE}、\\overline{DE}\\)", isCorrect: false },
    { text: "\\(\\overline{AB}、\\overline{BE}、\\overline{DE}、\\overline{CD}\\)", isCorrect: false }
  ];

  unit16.levels[1].questions[qIndex].explanation = `
觀察展開圖圖(三)的拓撲特徵：<br>
1. **底面正方形的連接邊**：<br>
   正方形底面僅在相對的兩邊與側面三角形相連，另外兩邊則完全分離，故底面的兩條對邊（如 \\(\\overline{BC}、\\overline{DE}\\)）必被剪開。<br>
2. **側面三角形的連接邊**：<br>
   - 左側單獨一個三角形，其左右側棱與其它面分離。<br>
   - 右側三個三角形相連成扇形（共用頂點 \\(A\\)），表示有 2 條側棱（\\(\\overline{AB}、\\overline{AE}\\)）未剪開。<br>
   - 故被剪開的側棱為 \\(\\overline{AC}、\\overline{AD}\\)。<br>
綜合上述，剪開的四個邊為 **\\(\\overline{AC}、\\overline{AD}、\\overline{BC}、\\overline{DE}\\)**。<br>
故選 (B)（或「\\(\\overline{AC}、\\overline{AD}、\\overline{BC}、\\overline{DE}\\)」）。
`;
}

fs.writeFileSync('./quiz_data/unit16.js', 'module.exports = ' + JSON.stringify(unit16, null, 2) + ';');
console.log('Unit 16 question 16-p1-1 (104會考第7題) updated successfully!');
