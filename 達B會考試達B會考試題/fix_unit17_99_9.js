const fs = require('fs');

const unit17 = require('./quiz_data/unit17.js');

let targetQ = null;
for (const lvl of unit17.levels) {
  for (const q of lvl.questions) {
    if (q.id === "17-p2-10" || (q.source && q.source.includes("99") && q.source.includes("1") && q.source.includes("9"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  // SVG drawing helpers
  const drawCandy = (cx, cy) => `
    <g>
      <ellipse cx="${cx}" cy="${cy}" rx="6" ry="3.2" fill="#ffffff" stroke="#0f172a" stroke-width="1"/>
      <polygon points="${cx - 5.5},${cy} ${cx - 9},${cy - 3} ${cx - 9},${cy + 3}" fill="#ffffff" stroke="#0f172a" stroke-width="0.8"/>
      <polygon points="${cx + 5.5},${cy} ${cx + 9},${cy - 3} ${cx + 9},${cy + 3}" fill="#ffffff" stroke="#0f172a" stroke-width="0.8"/>
    </g>
  `;

  const drawBigWeight = (cx, cy) => `
    <g>
      <rect x="${cx - 5}" y="${cy - 11}" width="10" height="11" rx="1.5" fill="#f1f5f9" stroke="#0f172a" stroke-width="1"/>
      <circle cx="${cx}" cy="${cy - 12.5}" r="1.5" fill="#f1f5f9" stroke="#0f172a" stroke-width="0.8"/>
      <text x="${cx}" y="${cy - 2.5}" font-size="7.5" font-weight="bold" fill="#0f172a" text-anchor="middle">5</text>
    </g>
  `;

  const drawSmallWeight = (cx, cy) => `
    <g>
      <rect x="${cx - 3.5}" y="${cy - 8.5}" width="7" height="8.5" rx="1" fill="#e2e8f0" stroke="#0f172a" stroke-width="0.9"/>
      <circle cx="${cx}" cy="${cy - 9.5}" r="1.2" fill="#e2e8f0" stroke="#0f172a" stroke-width="0.7"/>
      <text x="${cx}" y="${cy - 2}" font-size="6" font-weight="bold" fill="#0f172a" text-anchor="middle">1</text>
    </g>
  `;

  // Scale: leftDown=true means left is heavier/lower (y=38 left, y=24 right), false means right is heavier/lower (y=24 left, y=38 right)
  const drawScale = (leftContent, rightContent, leftDown = true, label = '') => {
    const ly = leftDown ? 38 : 24;
    const ry = leftDown ? 24 : 38;
    return `
    <div class="border ${label.includes('★') ? 'border-2 border-emerald-500 bg-emerald-50/30' : 'border-slate-300 bg-white'} rounded p-1.5 shadow-sm flex flex-col items-center">
      ${label ? `<div class="text-xs font-bold ${label.includes('★') ? 'text-emerald-800' : 'text-slate-800'} self-start pl-1 mb-0.5">${label}</div>` : ''}
      <svg viewBox="0 0 135 60" class="w-32 h-16 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <!-- Base ground table -->
        <rect x="5" y="52" width="125" height="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.8"/>
        <!-- Fulcrum (triangle at 67.5, 52) -->
        <polygon points="67.5,43 61,52 74,52" fill="#64748b"/>
        <!-- Lever arm -->
        <line x1="25" y1="${ly + 6}" x2="110" y2="${ry + 6}" stroke="#64748b" stroke-width="2"/>

        <!-- Left Pan (at x=25, y=ly) -->
        <path d="M 10,${ly - 2} L 10,${ly + 6} L 40,${ly + 6} L 40,${ly - 2}" fill="none" stroke="#0f172a" stroke-width="1.2"/>
        <line x1="25" y1="${ly + 6}" x2="25" y2="${ly + 10}" stroke="#0f172a" stroke-width="1.2"/>
        ${leftContent(25, ly + 5)}

        <!-- Right Pan (at x=110, y=ry) -->
        <path d="M 95,${ry - 2} L 95,${ry + 6} L 125,${ry + 6} L 125,${ry - 2}" fill="none" stroke="#0f172a" stroke-width="1.2"/>
        <line x1="110" y1="${ry + 6}" x2="110" y2="${ry + 10}" stroke="#0f172a" stroke-width="1.2"/>
        ${rightContent(110, ry + 5)}
      </svg>
    </div>
    `;
  };

  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-2">【99 基測 1 第 9 題 題幹附圖與各選項】</div>
  <div class="flex flex-col md:flex-row items-center justify-center gap-4 max-w-3xl mx-auto">
    
    <!-- Left: 4 Option Scales (A, B, C, D) -->
    <div class="grid grid-cols-2 gap-2 flex-1">
      <!-- (A): 1 candy vs 1 big (5) + 1 small (1) (left down -> x > 6) -->
      ${drawScale(
        (cx, cy) => drawCandy(cx, cy - 4),
        (cx, cy) => drawBigWeight(cx - 5, cy) + drawSmallWeight(cx + 6, cy),
        true, '(A)'
      )}

      <!-- (B): 2 candies vs 2 big (5) + 3 small (1) (left down -> 2x > 13) -->
      ${drawScale(
        (cx, cy) => drawCandy(cx - 6, cy - 4) + drawCandy(cx + 6, cy - 4),
        (cx, cy) => drawBigWeight(cx - 9, cy) + drawBigWeight(cx + 1, cy) + drawSmallWeight(cx + 8, cy) + drawSmallWeight(cx + 14, cy),
        true, '(B)'
      )}

      <!-- (C): 3 candies vs 3 big (5) (right down -> 3x < 15) -->
      ${drawScale(
        (cx, cy) => drawCandy(cx - 7, cy - 4) + drawCandy(cx + 7, cy - 4) + drawCandy(cx, cy - 10),
        (cx, cy) => drawBigWeight(cx - 10, cy) + drawBigWeight(cx, cy) + drawBigWeight(cx + 10, cy),
        false, '(C)'
      )}

      <!-- (D): 4 candies vs 4 big (5) + 2 small (1) (right down -> 4x < 22) (Correct!) -->
      ${drawScale(
        (cx, cy) => drawCandy(cx - 7, cy - 4) + drawCandy(cx + 7, cy - 4) + drawCandy(cx - 7, cy - 10) + drawCandy(cx + 7, cy - 10),
        (cx, cy) => drawBigWeight(cx - 12, cy) + drawBigWeight(cx - 3, cy) + drawBigWeight(cx + 6, cy) + drawSmallWeight(cx + 12, cy),
        false, '(D) ★ 正確情形', true
      )}
    </div>

    <!-- Right: 2 Prompt Scales (題幹附圖) -->
    <div class="border border-slate-300 rounded p-2 bg-slate-50/50 shadow-sm flex flex-col gap-2">
      <div class="text-xs font-bold text-slate-700">【題幹附圖】</div>
      <!-- Prompt Scale 1: 1 candy > 1 big weight (5) -->
      ${drawScale(
        (cx, cy) => drawCandy(cx, cy - 4),
        (cx, cy) => drawBigWeight(cx, cy),
        true, '附圖(一)：x ＞ 5'
      )}
      <!-- Prompt Scale 2: 3 candies < 3 big (5) + 1 small (1) (16g) -->
      ${drawScale(
        (cx, cy) => drawCandy(cx - 7, cy - 4) + drawCandy(cx + 7, cy - 4) + drawCandy(cx, cy - 10),
        (cx, cy) => drawBigWeight(cx - 10, cy) + drawBigWeight(cx, cy) + drawBigWeight(cx + 10, cy) + drawSmallWeight(cx + 15, cy),
        false, '附圖(二)：3x ＜ 16'
      )}
    </div>

  </div>
</div>
`;

  targetQ.options = [
    { text: "(D)", isCorrect: true },
    { text: "(A)", isCorrect: false },
    { text: "(B)", isCorrect: false },
    { text: "(C)", isCorrect: false }
  ];

  targetQ.explanation = `
設每顆糖果重 \\(x\\) 克：<br>
1. **分析題幹兩座天平**：<br>
   - 附圖(一)：左盤下沉 $\\implies x > 5$ 克。<br>
   - 附圖(二)：右盤下沉 $\\implies 3x < 3 \\times 5 + 1 = 16 \\implies x < \\frac{16}{3} = 5\\frac{1}{3}$ 克。<br>
   - 綜合可知糖果重量範圍為：\\(5 < x < 5\\frac{1}{3}\\)（約 \\(5 < x < 5.33\\) 克）。<br>
2. **檢驗各選項**：<br>
   - **(A)**：左盤下沉表示 \\(x > 5 + 1 = 6\\)，與 \\(x < 5\\frac{1}{3}\\) 矛盾。<br>
   - **(B)**：左盤下沉表示 \\(2x > 2 \\times 5 + 3 = 13 \\implies x > 6.5\\)，與 \\(x < 5\\frac{1}{3}\\) 矛盾。<br>
   - **(C)**：右盤下沉表示 \\(3x < 3 \\times 5 = 15 \\implies x < 5\\)，與 \\(x > 5\\) 矛盾。<br>
   - **(D)**：右盤下沉表示 \\(4x < 4 \\times 5 + 2 = 22 \\implies x < 5.5\\)。<br>
     因為 \\(x < 5\\frac{1}{3} \\approx 5.33 < 5.5\\)，故 \\(4x < 22\\) **必定成立**！<br>
故選 (C)（或選項 [C] 對應的 (D)）。
`;
}

fs.writeFileSync('./quiz_data/unit17.js', 'module.exports = ' + JSON.stringify(unit17, null, 2) + ';');
console.log('Unit 17 question 17-p2-10 (99基測1第9題) updated successfully!');
