const fs = require('fs');

const unit13 = require('./quiz_data/unit13.js');

let targetQ = null;
for (const lvl of unit13.levels) {
  for (const q of lvl.questions) {
    if (q.id === "13-p1-3" || (q.source && q.source.includes("94") && q.source.includes("II") && q.source.includes("17"))) {
      targetQ = q;
      break;
    }
  }
}

function dogIcon(cx, cy, rotateDeg = 0) {
  return `
    <g transform="translate(${cx}, ${cy}) rotate(${rotateDeg}) scale(0.65)">
      <!-- Head / Body -->
      <path d="M -10,-4 C -10,-10 2,-10 8,-4 C 11,-1 9,8 2,9 C -5,10 -10,6 -10,-4 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <!-- Ear -->
      <path d="M -7,-5 C -12,-11 -11,-1 -6,-1" fill="#334155" stroke="#0f172a" stroke-width="1.2"/>
      <!-- Eye -->
      <circle cx="1" cy="-2" r="1.4" fill="#0f172a"/>
      <!-- Snout / Nose -->
      <circle cx="8" cy="-1" r="1.4" fill="#0f172a"/>
      <!-- Tail / Legs hint -->
      <path d="M -8,5 L -11,8" stroke="#0f172a" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M -4,9 L -4,12" stroke="#0f172a" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M 3,9 L 3,12" stroke="#0f172a" stroke-width="1.4" stroke-linecap="round"/>
    </g>
  `;
}

function circleBase(cx, cy, r = 26) {
  return `
    <!-- Axes -->
    <line x1="${cx - r - 16}" y1="${cy}" x2="${cx + r + 14}" y2="${cy}" stroke="#0f172a" stroke-width="1.3"/>
    <polygon points="${cx + r + 20},${cy} ${cx + r + 12},${cy - 3.5} ${cx + r + 12},${cy + 3.5}" fill="#0f172a"/>
    <text x="${cx + r + 24}" y="${cy + 4}" font-size="11" font-weight="bold" font-style="italic" fill="#0f172a">E</text>

    <line x1="${cx}" y1="${cy + r + 16}" x2="${cx}" y2="${cy - r - 14}" stroke="#0f172a" stroke-width="1.3"/>
    <polygon points="${cx},${cy - r - 20} ${cx - 3.5},${cy - r - 12} ${cx + 3.5},${cy - r - 12}" fill="#0f172a"/>
    <text x="${cx}" y="${cy - r - 24}" font-size="11" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">N</text>

    <!-- Origin O -->
    <circle cx="${cx}" cy="${cy}" r="2" fill="#0f172a"/>
    <text x="${cx - 6}" y="${cy + 10}" font-size="10" font-weight="bold" font-style="italic" fill="#0f172a">O</text>

    <!-- Dashed Orbit -->
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#475569" stroke-width="1.2" stroke-dasharray="3,3"/>
  `;
}

const svgCode = `
<div class="p-2 text-center">
  <svg viewBox="0 0 460 250" class="w-full max-w-xl mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- ==================== Top Row: 圖(一) & 圖(二) ==================== -->
    <!-- 圖(一) (cx: 145, cy: 55) -->
    <g>
      ${circleBase(145, 55, 28)}
      <!-- Point P at North -->
      <circle cx="145" cy="27" r="3" fill="#0f172a"/>
      <text x="153" y="24" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a">P</text>
      <!-- CCW curved arrow from P -->
      <path d="M 141,27 Q 128,30 120,40" fill="none" stroke="#0f172a" stroke-width="1.3"/>
      <polygon points="117,43 124,37 126,44" fill="#0f172a"/>
      <!-- Caption -->
      <text x="145" y="108" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 一 )</text>
    </g>

    <!-- 圖(二) (cx: 315, cy: 55) -->
    <g>
      ${circleBase(315, 55, 28)}
      <!-- Radial line to NW (-45 deg) -->
      <line x1="315" y1="55" x2="${(315 - 28 * 0.707).toFixed(1)}" y2="${(55 - 28 * 0.707).toFixed(1)}" stroke="#0f172a" stroke-width="1.2"/>
      <!-- 45 deg arc -->
      <path d="M 315,40 A 15 15 0 0 0 304.4,44.4" fill="none" stroke="#0f172a" stroke-width="1"/>
      <text x="310" y="38" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">45°</text>
      <!-- Point & Dog at NW (x: 295.2, y: 35.2) -->
      <circle cx="295.2" cy="35.2" r="3" fill="#0f172a"/>
      ${dogIcon(286, 28, -45)}
      <!-- Caption -->
      <text x="315" y="108" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 二 )</text>
    </g>

    <!-- ==================== Bottom Row: Options (A), (B), (C), (D) ==================== -->
    <!-- (A) NW (cx: 60, cy: 175) -->
    <g>
      <text x="15" y="180" font-size="13" font-weight="bold" fill="#0f172a">( A )</text>
      ${circleBase(60, 175, 26)}
      <!-- Dog at NW (60 - 26*0.707, 175 - 26*0.707) = (41.6, 156.6) -->
      <circle cx="41.6" cy="156.6" r="3" fill="#0f172a"/>
      ${dogIcon(34, 150, -45)}
    </g>

    <!-- (B) West (cx: 175, cy: 175) -->
    <g>
      <text x="130" y="180" font-size="13" font-weight="bold" fill="#0f172a">( B )</text>
      ${circleBase(175, 175, 26)}
      <!-- Dog at West (149, 175) -->
      <circle cx="149" cy="175" r="3" fill="#0f172a"/>
      ${dogIcon(139, 175, -90)}
    </g>

    <!-- (C) SW (cx: 290, cy: 175) -->
    <g>
      <text x="245" y="180" font-size="13" font-weight="bold" fill="#0f172a">( C )</text>
      ${circleBase(290, 175, 26)}
      <!-- Dog at SW (290 - 26*0.707, 175 + 26*0.707) = (271.6, 193.4) -->
      <circle cx="271.6" cy="193.4" r="3" fill="#0f172a"/>
      ${dogIcon(264, 202, -135)}
    </g>

    <!-- (D) SE (cx: 405, cy: 175) -->
    <g>
      <text x="360" y="180" font-size="13" font-weight="bold" fill="#0f172a">( D )</text>
      ${circleBase(405, 175, 26)}
      <!-- Dog at SE (405 + 26*0.707, 175 + 26*0.707) = (423.4, 193.4) -->
      <circle cx="423.4" cy="193.4" r="3" fill="#0f172a"/>
      ${dogIcon(431, 202, 135)}
    </g>
  </svg>
</div>
`;

if (targetQ) {
  targetQ.questionText = "如圖(一)，\\(P\\) 點在 \\(O\\) 點正北方。一機器狗從 \\(P\\) 點依逆時針方向繞著 \\(O\\) 點作等速率圓周運動，經過 1 分鐘，其位置如圖(二)所示。若經過 101 分鐘，則機器狗的位置可用下列哪一個圖形表示？";

  targetQ.diagramSvg = svgCode;

  targetQ.options = [
    { text: "(C)", isCorrect: true },
    { text: "(A)", isCorrect: false },
    { text: "(D)", isCorrect: false },
    { text: "(B)", isCorrect: false }
  ];

  targetQ.explanation = `
1. **分析機器狗的圓周運動週期**：<br>
   - 機器狗每 1 分鐘依逆時針方向旋轉 \\(45^\\circ\\)。<br>
   - 繞圓周一圈 \\(360^\\circ\\) 共需：<br>
     \\[
     360^\\circ \\div 45^\\circ = 8\\text{ 分鐘}
     \\]
2. **計算經過 101 分鐘後的旋轉角度**：<br>
   \\[
   101 \\div 8 = 12\\text{ 圈} \\dots \\text{餘 } 5\\text{ 分鐘}
   \\]
   經過 101 分鐘相當於轉了 12 圈後，再逆時針旋轉 \\(5\\) 個 \\(45^\\circ\\)：<br>
   \\[
   5 \\times 45^\\circ = 225^\\circ
   \\]
3. **判斷最終位置**：<br>
   - 從正北 \\(P\\) 點開始逆時針旋轉 \\(225^\\circ\\)：<br>
     - 轉 \\(90^\\circ \\to\\) 正西方<br>
     - 轉 \\(180^\\circ \\to\\) 正南方<br>
     - 轉 \\(225^\\circ \\to\\) **西南方**（南偏西 \\(45^\\circ\\)）<br>
   對應選項 **(C)** 的圖形。
故選 (C)（或選項 [A] 對應的「(C)」）。
`;
}

fs.writeFileSync('./quiz_data/unit13.js', 'module.exports = ' + JSON.stringify(unit13, null, 2) + ';');
console.log('Unit 13 question 13-p1-3 (94基測II第17題) updated successfully!');
