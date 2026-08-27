const fs = require('fs');

const unit13 = require('./quiz_data/unit13.js');

let targetQ = null;
for (const lvl of unit13.levels) {
  for (const q of lvl.questions) {
    if (q.id === "13-p1-20" || (q.source && q.source.includes("95") && q.source.includes("II") && q.source.includes("15"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 240 210" class="w-56 h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- X-axis -->
    <line x1="25" y1="70" x2="205" y2="70" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="212,70 203,66 203,74" fill="#0f172a"/>
    <text x="218" y="74" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">x</text>

    <!-- Y-axis -->
    <line x1="90" y1="195" x2="90" y2="18" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="90,12 86,21 94,21" fill="#0f172a"/>
    <text x="90" y="8" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>

    <!-- X-axis Ticks -->
    <!-- -4 to 7 -->
    <line x1="48" y1="67" x2="48" y2="73" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="62" y1="67" x2="62" y2="73" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="76" y1="67" x2="76" y2="73" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="104" y1="67" x2="104" y2="73" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="118" y1="67" x2="118" y2="73" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="132" y1="67" x2="132" y2="73" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="146" y1="67" x2="146" y2="73" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="160" y1="67" x2="160" y2="73" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="174" y1="67" x2="174" y2="73" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="188" y1="67" x2="188" y2="73" stroke="#0f172a" stroke-width="1.2"/>

    <!-- Y-axis Ticks -->
    <line x1="87" y1="28" x2="93" y2="28" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="87" y1="42" x2="93" y2="42" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="87" y1="56" x2="93" y2="56" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="87" y1="84" x2="93" y2="84" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="87" y1="98" x2="93" y2="98" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="87" y1="112" x2="93" y2="112" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="87" y1="126" x2="93" y2="126" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="87" y1="140" x2="93" y2="140" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="87" y1="154" x2="93" y2="154" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="87" y1="168" x2="93" y2="168" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="87" y1="182" x2="93" y2="182" stroke="#0f172a" stroke-width="1.2"/>

    <!-- Axis Labels -->
    <text x="78" y="84" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">O</text>
    <text x="104" y="84" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">1</text>
    <text x="80" y="60" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="end">1</text>

    <!-- Path of Little Ming -->
    <polyline points="90,182 104,182 104,140 118,140 118,98 132,98 132,56 146,56 146,26" fill="none" stroke="#0f172a" stroke-width="1.8"/>
    <!-- Path Arrow at end -->
    <polygon points="146,20 142,29 150,29" fill="#0f172a"/>

    <!-- Point A(0, -8) -->
    <circle cx="90" cy="182" r="3" fill="#0f172a"/>
    <text x="82" y="186" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="end">A ( 0 , -8 )</text>

    <!-- Point A1(1, -5) -->
    <circle cx="104" cy="140" r="3" fill="#0f172a"/>
    <text x="100" y="132" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="end">A<tspan font-size="9" dy="3">1</tspan></text>

    <!-- Point A2(2, -2) -->
    <circle cx="118" cy="98" r="3" fill="#0f172a"/>
    <text x="114" y="90" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="end">A<tspan font-size="9" dy="3">2</tspan></text>

    <!-- Point A3(3, 1) -->
    <circle cx="132" cy="56" r="3" fill="#0f172a"/>
    <text x="130" y="48" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">A<tspan font-size="9" dy="3">3</tspan></text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "(9, 19)", isCorrect: true },
    { text: "(8, 19)", isCorrect: false },
    { text: "(9, 16)", isCorrect: false },
    { text: "(8, 16)", isCorrect: false }
  ];

  targetQ.explanation = `
1. **分析坐標位移的等差規律**：<br>
   - 起點為 \\(A(0, -8)\\)。<br>
   - 每天向右走 1 單位（\\(x\\) 坐標每天 \\(+1\\)）。<br>
   - 每天向上走 3 單位（\\(y\\) 坐標每天 \\(+3\\)）。<br>
2. **計算每天到達的點坐標**：<br>
   - 第一天：\\(A_1 = (0 + 1,\\ -8 + 3) = (1, -5)\\)<br>
   - 第二天：\\(A_2 = (1 + 1,\\ -5 + 3) = (2, -2)\\)<br>
   - 第三天：\\(A_3 = (2 + 1,\\ -2 + 3) = (3, 1)\\)<br>
   - 第 \\(n\\) 天：\\(A_n = (0 + n \\times 1,\\ -8 + n \\times 3)\\)<br>
3. **求第九天到達的點 \\(A_9\\)**：<br>
   \\[
   x = 0 + 9 \\times 1 = \\mathbf{9}
   \\]
   \\[
   y = -8 + 9 \\times 3 = -8 + 27 = \\mathbf{19}
   \\]
   因此小明第九天會到達 **\\((9, 19)\\)**。
故選 (D)（或「(9, 19)」）。
`;
}

fs.writeFileSync('./quiz_data/unit13.js', 'module.exports = ' + JSON.stringify(unit13, null, 2) + ';');
console.log('Unit 13 question 13-p1-20 (95基測II第15題) updated successfully!');
