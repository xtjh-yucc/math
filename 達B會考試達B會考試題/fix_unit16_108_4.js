const fs = require('fs');

const unit16 = require('./quiz_data/unit16.js');

let targetQ = null;
for (const lvl of unit16.levels) {
  for (const q of lvl.questions) {
    if (q.id === "16-p1-2" || (q.source && q.source.includes("108") && q.source.includes("4"))) {
      targetQ = q;
      break;
    }
  }
}

// Coordinate calculations:
// Base y = 135
// Extrusion vector: dx = 65, dy = -36
const dx = 65;
const dy = -36;

// Figure 2 (Single prism):
// Front base triangle: side = 46, height = 46 * sqrt(3)/2 = 39.8
// A2 = (30, 135), B2 = (76, 135), C2 = (53, 95.2)
// Extrusion:
// C2' = (53 + 65, 95.2 - 36) = (118, 59.2)
// B2' = (76 + 65, 135 - 36) = (141, 99)

// Figure 3 (4 prisms stacked into 1 large prism):
// Front base large triangle: side = 92, height = 92 * sqrt(3)/2 = 79.7
// T1 = (175, 135), T2 = (267, 135), T3 = (221, 55.3)
// Midpoints:
// M12 = (221, 135)
// M13 = (198, 95.2)
// M23 = (244, 95.2)
// Extrusion:
// T3' = (221 + 65, 55.3 - 36) = (286, 19.3)
// M23' = (244 + 65, 95.2 - 36) = (309, 59.2)
// T2' = (267 + 65, 135 - 36) = (332, 99)

const svgCode = `
<div class="p-2 text-center">
  <svg viewBox="0 0 380 170" class="w-full max-w-md mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- ==================== Left: 圖(二) 單個直三稜柱 ==================== -->
    <g>
      <!-- Right lateral face -->
      <polygon points="53,95.2 118,59.2 141,99 76,135" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

      <!-- Front triangular base -->
      <polygon points="30,135 53,95.2 76,135" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

      <!-- Caption -->
      <text x="85" y="158" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 二 )</text>
    </g>

    <!-- ==================== Right: 圖(三) 4個直三稜柱堆疊成大直三稜柱 ==================== -->
    <g>
      <!-- Upper lateral rectangle -->
      <polygon points="221,55.3 286,19.3 309,59.2 244,95.2" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

      <!-- Lower lateral rectangle -->
      <polygon points="244,95.2 309,59.2 332,99 267,135" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

      <!-- Front large triangular face (4 sub-triangles) -->
      <polygon points="175,135 221,55.3 267,135" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

      <!-- Sub-triangle division lines -->
      <line x1="198" y1="95.2" x2="244" y2="95.2" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="198" y1="95.2" x2="221" y2="135" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="244" y1="95.2" x2="221" y2="135" stroke="#0f172a" stroke-width="1.8"/>

      <!-- Caption -->
      <text x="254" y="158" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 三 )</text>
    </g>
  </svg>
</div>
`;

if (targetQ) {
  targetQ.diagramSvg = svgCode;
  targetQ.options = [
    { text: "8a + 6b", isCorrect: true },
    { text: "8a + 12b", isCorrect: false },
    { text: "4a + 4b", isCorrect: false },
    { text: "4a + 2b", isCorrect: false }
  ];

  targetQ.explanation = `
觀察圖 (三) 堆疊而成的大直角柱：<br>
1. **底面積（前後 2 個大正三角形底面）**：<br>
   每個大正三角形底面由 4 個小正三角形組成，其面積為 \\(4a\\)。<br>
   因此前後 2 個底面的面積總和 \\(= 2 \\times 4a = \\mathbf{8a}\\)。<br>
2. **側面積（3 個大矩形側面）**：<br>
   大正三角形的每條邊長為小正三角形邊長的 2 倍，故每個大矩形側面的面積為小矩形面積的 2 倍（即 \\(2b\\)）。<br>
   因此 3 個側面的面積總和 \\(= 3 \\times 2b = \\mathbf{6b}\\)。<br>
3. **大直角柱的總表面積**：<br>
   \\[
   \\text{總表面積} = \\text{兩底面積} + \\text{側面積} = \\mathbf{8a + 6b}
   \\]
故選 (A)（或選項 [A] 對應的「\\(8a + 6b\\)」）。
`;
}

fs.writeFileSync('./quiz_data/unit16.js', 'module.exports = ' + JSON.stringify(unit16, null, 2) + ';');
console.log('Unit 16 question 16-p1-2 (108會考第4題) updated successfully!');
