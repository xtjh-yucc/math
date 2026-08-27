const fs = require('fs');

const unit07 = require('./quiz_data/unit07.js');

let targetQ = null;
for (const lvl of unit07.levels) {
  for (const q of lvl.questions) {
    if (q.id === "07-p2-11" || (q.source && q.source.includes("90") && q.source.includes("I") && q.source.includes("7"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 250 210" class="w-52 h-48 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- X-axis -->
    <line x1="30" y1="110" x2="190" y2="110" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="195,110 187,106 187,114" fill="#0f172a"/>
    <text x="200" y="114" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">x</text>

    <!-- Y-axis -->
    <line x1="90" y1="195" x2="90" y2="25" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="90,20 86,28 94,28" fill="#0f172a"/>
    <text x="90" y="14" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>

    <!-- Origin O -->
    <circle cx="90" cy="110" r="2.5" fill="#0f172a"/>
    <text x="98" y="105" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a">O</text>

    <!-- Rectangle ABCD -->
    <polygon points="58,62 154,62 154,158 58,158" fill="none" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Vertex A(-2, 3) -->
    <circle cx="58" cy="62" r="3.5" fill="#0f172a"/>
    <text x="40" y="52" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">A ( -2 , 3 )</text>

    <!-- Vertex B(-2, -3) -->
    <circle cx="58" cy="158" r="3.5" fill="#0f172a"/>
    <text x="40" y="178" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">B ( -2 , -3 )</text>

    <!-- Vertex D(4, 3) -->
    <circle cx="154" cy="62" r="3.5" fill="#0f172a"/>
    <text x="175" y="52" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">D ( 4 , 3 )</text>

    <!-- Vertex C -->
    <circle cx="154" cy="158" r="3.5" fill="#0f172a"/>
    <text x="160" y="175" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">C</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "y + 3 = 0", isCorrect: true },
    { text: "y - 3 = 0", isCorrect: false },
    { text: "x - 4 = 0", isCorrect: false },
    { text: "x - 1 = 0", isCorrect: false }
  ];

  targetQ.explanation = `
1. **矩形邊長與頂點性質**：<br>
   矩形 \\(ABCD\\) 的各邊分別與坐標軸平行或垂直：<br>
   - 上邊 \\(\\overline{AD}\\) 位於水平線 \\(y = 3\\)（即 \\(y - 3 = 0\\)）。<br>
   - 左邊 \\(\\overline{AB}\\) 位於鉛直線 \\(x = -2\\)。<br>
   - 下邊 \\(\\overline{BC}\\) 為通過 \\(B(-2, -3)\\) 且平行於 \\(x\\) 軸的水平直線。<br>
2. **直線 \\(BC\\) 的方程式**：<br>
   由於直線 \\(BC\\) 上的所有點 \\(y\\) 坐標皆為 \\(-3\\)，<br>
   因此直線 \\(BC\\) 的方程式為：<br>
   \\[
   y = -3 \\implies y + 3 = 0
   \\]
故選 (D)（或「\\(y + 3 = 0\\)」）。
`;
}

fs.writeFileSync('./quiz_data/unit07.js', 'module.exports = ' + JSON.stringify(unit07, null, 2) + ';');
console.log('Unit 07 question 07-p2-11 (90基測I第7題) updated successfully!');
