const fs = require('fs');

const unit13 = require('./quiz_data/unit13.js');

let targetQ = null;
for (const lvl of unit13.levels) {
  for (const q of lvl.questions) {
    if (q.id === "13-p1-22" || (q.source && q.source.includes("109") && q.source.includes("23"))) {
      targetQ = q;
      break;
    }
  }
}

// Single puzzle path helper
// x0, y0 is the top-left of the piece's bounding square (w: 32, h: 30)
function puzzlePiece(x0, y0) {
  return `
    <path d="M ${x0},${y0} 
             L ${x0},${y0 + 10} A 4.5 4.5 0 0 1 ${x0},${y0 + 20} L ${x0},${y0 + 30} 
             L ${x0 + 11},${y0 + 30} A 4.5 4.5 0 0 1 ${x0 + 21},${y0 + 30} L ${x0 + 32},${y0 + 30} 
             L ${x0 + 32},${y0 + 20} A 4.5 4.5 0 0 0 ${x0 + 32},${y0 + 10} L ${x0 + 32},${y0} 
             L ${x0 + 21},${y0} A 4.5 4.5 0 0 0 ${x0 + 11},${y0} Z" 
          fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
  `;
}

const svgCode = `
<div class="p-2 text-center">
  <svg viewBox="0 0 360 260" class="w-full max-w-md mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- ==================== Figure 1: 1 Piece ==================== -->
    <g transform="translate(10, 8)">
      ${puzzlePiece(15, 6)}
      <!-- Dashed projection lines -->
      <line x1="15" y1="0" x2="15" y2="52" stroke="#0f172a" stroke-width="1" stroke-dasharray="2,2"/>
      <line x1="51.5" y1="0" x2="51.5" y2="52" stroke="#0f172a" stroke-width="1" stroke-dasharray="2,2"/>
      <!-- Dimension: 長度 -->
      <line x1="15" y1="46" x2="51.5" y2="46" stroke="#0f172a" stroke-width="1.2"/>
      <polygon points="15,46 20,43.5 20,48.5" fill="#0f172a"/>
      <polygon points="51.5,46 46.5,43.5 46.5,48.5" fill="#0f172a"/>
      <text x="33" y="44" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">長度</text>
      <!-- Label: 圖一 -->
      <text x="260" y="24" font-size="14" font-weight="bold" fill="#0f172a">圖 一</text>
    </g>

    <!-- ==================== Figure 2: 4 Pieces ==================== -->
    <g transform="translate(10, 80)">
      <!-- Ground line -->
      <line x1="0" y1="36" x2="250" y2="36" stroke="#0f172a" stroke-width="1.2"/>
      <!-- 4 pieces joined (pitch = 32) -->
      ${puzzlePiece(15, 6)}
      ${puzzlePiece(47, 6)}
      ${puzzlePiece(79, 6)}
      ${puzzlePiece(111, 6)}
      <!-- Dashed projection lines -->
      <line x1="15" y1="0" x2="15" y2="56" stroke="#0f172a" stroke-width="1" stroke-dasharray="2,2"/>
      <line x1="147.5" y1="0" x2="147.5" y2="56" stroke="#0f172a" stroke-width="1" stroke-dasharray="2,2"/>
      <!-- Dimension: 23公分 -->
      <line x1="15" y1="48" x2="147.5" y2="48" stroke="#0f172a" stroke-width="1.2"/>
      <polygon points="15,48 21,45.5 21,50.5" fill="#0f172a"/>
      <polygon points="147.5,48 141.5,45.5 141.5,50.5" fill="#0f172a"/>
      <text x="81" y="45" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">23公分</text>
      <!-- Label: 圖二 -->
      <text x="260" y="24" font-size="14" font-weight="bold" fill="#0f172a">圖 二</text>
    </g>

    <!-- ==================== Figure 3: 10 Pieces (with ellipsis) ==================== -->
    <g transform="translate(10, 165)">
      <!-- Ground line -->
      <line x1="0" y1="36" x2="340" y2="36" stroke="#0f172a" stroke-width="1.2"/>
      <!-- 3 pieces on left -->
      ${puzzlePiece(15, 6)}
      ${puzzlePiece(47, 6)}
      ${puzzlePiece(79, 6)}
      <!-- Ellipsis -->
      <text x="145" y="24" font-size="16" font-weight="bold" fill="#0f172a" text-anchor="middle" letter-spacing="3">......</text>
      <!-- 2 pieces on right -->
      ${puzzlePiece(180, 6)}
      ${puzzlePiece(212, 6)}
      <!-- Dashed projection lines -->
      <line x1="15" y1="0" x2="15" y2="56" stroke="#0f172a" stroke-width="1" stroke-dasharray="2,2"/>
      <line x1="248.5" y1="0" x2="248.5" y2="56" stroke="#0f172a" stroke-width="1" stroke-dasharray="2,2"/>
      <!-- Dimension: 56公分 -->
      <line x1="15" y1="48" x2="248.5" y2="48" stroke="#0f172a" stroke-width="1.2"/>
      <polygon points="15,48 21,45.5 21,50.5" fill="#0f172a"/>
      <polygon points="248.5,48 242.5,45.5 242.5,50.5" fill="#0f172a"/>
      <text x="132" y="45" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">56公分</text>
      <!-- Label: 圖三 -->
      <text x="260" y="24" font-size="14" font-weight="bold" fill="#0f172a">圖 三</text>
    </g>
  </svg>
</div>
`;

if (targetQ) {
  targetQ.diagramSvg = svgCode;
  targetQ.options = [
    { text: "6.5", isCorrect: true },
    { text: "5.75", isCorrect: false },
    { text: "5.5", isCorrect: false },
    { text: "5.6", isCorrect: false }
  ];

  targetQ.explanation = `
1. **分析拼圖排列長度的等差關係**：<br>
   設 1 片拼圖的長度為 \\(a_1\\) 公分，之後每多拼接 1 片，總長度增加 \\(d\\) 公分。<br>
   - 4 片拼圖長度：\\(a_4 = a_1 + 3d = 23\\)<br>
   - 10 片拼圖長度：\\(a_{10} = a_1 + 9d = 56\\)<br>
2. **解聯立方程式求公差 \\(d\\) 與首項 \\(a_1\\)**：<br>
   兩式相減：<br>
   \\[
   (a_1 + 9d) - (a_1 + 3d) = 56 - 23 \\implies 6d = 33 \\implies d = 5.5\\text{ 公分}
   \\]
   代回第一式求 1 片拼圖的長度 \\(a_1\\)：<br>
   \\[
   a_1 + 3(5.5) = 23 \\implies a_1 + 16.5 = 23 \\implies a_1 = \\mathbf{6.5}\\text{ 公分}
   \\]
故選 (D)（或選項 [C] 對應的「6.5」）。
`;
}

fs.writeFileSync('./quiz_data/unit13.js', 'module.exports = ' + JSON.stringify(unit13, null, 2) + ';');
console.log('Unit 13 question 13-p1-22 (109會考第23題) updated successfully!');
