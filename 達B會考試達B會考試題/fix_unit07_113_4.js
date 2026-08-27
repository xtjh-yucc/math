const fs = require('fs');

const unit07 = require('./quiz_data/unit07.js');

const qIndex = unit07.levels[0].questions.findIndex(q => q.id === "07-exam-6");

if (qIndex !== -1) {
  unit07.levels[0].questions[qIndex].questionText = "若想在圖(二)的方格紙上沿著格線畫出坐標平面的 \\(x\\) 軸、\\(y\\) 軸並標記原點，且以小方格邊長作為單位長，則下列哪一種畫法可在方格紙的範圍內標出 \\((5, 3)、(-4, -4)、(-3, 4)、(3, -5)\\) 四點？";

  // Helper to draw a 10x10 grid with axes
  const makeGrid = (originCol, originRowFromBottom, label, isCorrect = false) => {
    // 10 squares = 10 * 8 = 80px
    let gridLines = '';
    for (let i = 0; i <= 10; i++) {
      gridLines += `<line x1="10" y1="${10 + i * 8}" x2="90" y2="${10 + i * 8}" stroke="#cbd5e1" stroke-width="0.8"/>`;
      gridLines += `<line x1="${10 + i * 8}" y1="10" x2="${10 + i * 8}" y2="90" stroke="#cbd5e1" stroke-width="0.8"/>`;
    }
    
    // Axes coordinates
    const ox = 10 + originCol * 8;
    const oy = 90 - originRowFromBottom * 8;

    return `
    <div class="border ${isCorrect ? 'border-2 border-emerald-500 bg-emerald-50/30' : 'border-slate-300 bg-white'} rounded p-1.5 shadow-sm flex flex-col items-center">
      <div class="text-xs font-bold ${isCorrect ? 'text-emerald-800' : 'text-slate-800'} self-start pl-1">${label}</div>
      <svg viewBox="0 0 100 100" class="w-28 h-28 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <!-- Outer Border -->
        <rect x="10" y="10" width="80" height="80" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
        ${gridLines}
        <!-- X-axis -->
        <line x1="10" y1="${oy}" x2="88" y2="${oy}" stroke="#0f172a" stroke-width="1.6"/>
        <polygon points="90,${oy} 85,${oy - 3} 85,${oy + 3}" fill="#0f172a"/>
        <text x="82" y="${oy + 9}" font-size="8" font-weight="bold" fill="#0f172a">x</text>

        <!-- Y-axis -->
        <line x1="${ox}" y1="90" x2="${ox}" y2="12" stroke="#0f172a" stroke-width="1.6"/>
        <polygon points="${ox},10 ${ox - 3},15 ${ox + 3},15}" fill="#0f172a"/>
        <text x="${ox + 3}" y="19" font-size="8" font-weight="bold" fill="#0f172a">y</text>

        <!-- Origin O -->
        <text x="${ox - 4}" y="${oy + 8}" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="end">O</text>
      </svg>
    </div>
    `;
  };

  unit07.levels[0].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-2">【113 會考 第四題 題幹圖(二)與各選項畫法】</div>
  <div class="flex flex-col md:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">
    
    <!-- 4 Options Grid -->
    <div class="grid grid-cols-2 gap-2 flex-1">
      <!-- (A): ox=4, oy=3 from bottom -->
      ${makeGrid(4, 3, '(A)')}
      <!-- (B): ox=5, oy=3 from bottom -->
      ${makeGrid(5, 3, '(B)')}
      <!-- (C): ox=4, oy=3 from bottom (shifted) -->
      ${makeGrid(4, 3, '(C)')}
      <!-- (D): ox=4, oy=6 from bottom (6 units down, 4 units up) -> Fits -5 to 4 and -4 to 5! -->
      ${makeGrid(4, 6, '(D) ★ 正確畫法', true)}
    </div>

    <!-- Right: 圖(二) 10x10 空白方格紙 -->
    <div class="border border-slate-300 rounded p-2 bg-white shadow-sm flex flex-col items-center">
      <div class="text-xs font-bold text-slate-700 mb-1">【圖(二) 方格紙】</div>
      <svg viewBox="0 0 100 100" class="w-28 h-28" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="10" width="80" height="80" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
        <g stroke="#cbd5e1" stroke-width="0.8">
          <line x1="10" y1="18" x2="90" y2="18"/><line x1="10" y1="26" x2="90" y2="26"/>
          <line x1="10" y1="34" x2="90" y2="34"/><line x1="10" y1="42" x2="90" y2="42"/>
          <line x1="10" y1="50" x2="90" y2="50"/><line x1="10" y1="58" x2="90" y2="58"/>
          <line x1="10" y1="66" x2="90" y2="66"/><line x1="10" y1="74" x2="90" y2="74"/>
          <line x1="10" y1="82" x2="90" y2="82"/>
          <line x1="18" y1="10" x2="18" y2="90"/><line x1="26" y1="10" x2="26" y2="90"/>
          <line x1="34" y1="10" x2="34" y2="90"/><line x1="42" y1="10" x2="42" y2="90"/>
          <line x1="50" y1="10" x2="50" y2="90"/><line x1="58" y1="10" x2="58" y2="90"/>
          <line x1="66" y1="10" x2="66" y2="90"/><line x1="74" y1="10" x2="74" y2="90"/>
          <line x1="82" y1="10" x2="82" y2="90"/>
        </g>
      </svg>
      <div class="text-xs font-bold text-slate-700 mt-1">圖 ( 二 )</div>
    </div>
  </div>
</div>
`;

  unit07.levels[0].questions[qIndex].options = [
    { text: "(D)", isCorrect: true },
    { text: "(A)", isCorrect: false },
    { text: "(B)", isCorrect: false },
    { text: "(C)", isCorrect: false }
  ];

  unit07.levels[0].questions[qIndex].explanation = `
欲在 \\(10 \\times 10\\) 的方格紙內完整標出 \\((5, 3)、(-4, -4)、(-3, 4)、(3, -5)\\) 四點：<br>
1. **\\(x\\) 軸方向範圍**：<br>
   - 最小值為 \\(-4\\)，最大值為 \\(5\\)。<br>
   - \\(y\\) 軸左側至少需有 4 格，右側至少需有 5 格。<br>
2. **\\(y\\) 軸方向範圍**：<br>
   - 最小值為 \\(-5\\)，最大值為 \\(4\\)。<br>
   - \\(x\\) 軸下方至少需有 5 格（容納 \\(y = -5\\)），上方至少需有 4 格（容納 \\(y = 4\\)）。<br>
3. **各選項檢查**：<br>
   - 選項 (A)、(B)、(C) 的 \\(x\\) 軸下方皆僅有 3 格，無法標出 \\(y = -5\\) 的點 \\((3, -5)\\)（超出下邊界）。<br>
   - 選項 **(D)** 的 \\(x\\) 軸位於偏上方（下方留有 6 格，上方留有 4 格；左側留有 4 格，右側留有 6 格），恰可完整容納此四點。<br>
故選 (D)。
`;
}

fs.writeFileSync('./quiz_data/unit07.js', 'module.exports = ' + JSON.stringify(unit07, null, 2) + ';');
console.log('Unit 07 question 07-exam-6 (113會考第四題) updated successfully!');
