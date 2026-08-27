const fs = require('fs');

const unit07 = require('./quiz_data/unit07.js');

let targetQ = null;
for (const lvl of unit07.levels) {
  for (const q of lvl.questions) {
    if (q.id === "07-p2-1" || (q.source && q.source.includes("99") && q.source.includes("II") && q.source.includes("11"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 480 135" class="w-full max-w-xl mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Sub-diagram 1: L1 -->
    <g transform="translate(0, 0)">
      <!-- Axes -->
      <line x1="15" y1="75" x2="100" y2="75" stroke="#0f172a" stroke-width="1.6"/>
      <polygon points="104,75 97,72 97,78" fill="#0f172a"/>
      <text x="108" y="79" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a">x</text>

      <line x1="60" y1="120" x2="60" y2="28" stroke="#0f172a" stroke-width="1.6"/>
      <polygon points="60,24 57,31 63,31" fill="#0f172a"/>
      <text x="60" y="18" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>

      <text x="52" y="88" font-size="11" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="end">O</text>

      <!-- Line L1 (x>0, y>0) -->
      <line x1="20" y1="40" x2="95" y2="88" stroke="#0f172a" stroke-width="1.8"/>
      <text x="25" y="32" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a">L<tspan font-size="9" dy="3">1</tspan></text>
    </g>

    <!-- Sub-diagram 2: L2 -->
    <g transform="translate(120, 0)">
      <!-- Axes -->
      <line x1="15" y1="75" x2="100" y2="75" stroke="#0f172a" stroke-width="1.6"/>
      <polygon points="104,75 97,72 97,78" fill="#0f172a"/>
      <text x="108" y="79" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a">x</text>

      <line x1="60" y1="120" x2="60" y2="28" stroke="#0f172a" stroke-width="1.6"/>
      <polygon points="60,24 57,31 63,31" fill="#0f172a"/>
      <text x="60" y="18" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>

      <text x="52" y="88" font-size="11" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="end">O</text>

      <!-- Line L2 (x<0, y>0) -->
      <line x1="25" y1="88" x2="100" y2="40" stroke="#0f172a" stroke-width="1.8"/>
      <text x="95" y="32" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a">L<tspan font-size="9" dy="3">2</tspan></text>
    </g>

    <!-- Sub-diagram 3: L3 -->
    <g transform="translate(240, 0)">
      <!-- Axes -->
      <line x1="15" y1="75" x2="100" y2="75" stroke="#0f172a" stroke-width="1.6"/>
      <polygon points="104,75 97,72 97,78" fill="#0f172a"/>
      <text x="108" y="79" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a">x</text>

      <line x1="60" y1="120" x2="60" y2="28" stroke="#0f172a" stroke-width="1.6"/>
      <polygon points="60,24 57,31 63,31" fill="#0f172a"/>
      <text x="60" y="18" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>

      <text x="68" y="88" font-size="11" font-weight="bold" font-style="italic" fill="#0f172a">O</text>

      <!-- Line L3 (x<0, y<0) -->
      <line x1="20" y1="62" x2="95" y2="110" stroke="#0f172a" stroke-width="1.8"/>
      <text x="98" y="118" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a">L<tspan font-size="9" dy="3">3</tspan></text>
    </g>

    <!-- Sub-diagram 4: L4 -->
    <g transform="translate(360, 0)">
      <!-- Axes -->
      <line x1="15" y1="75" x2="100" y2="75" stroke="#0f172a" stroke-width="1.6"/>
      <polygon points="104,75 97,72 97,78" fill="#0f172a"/>
      <text x="108" y="79" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a">x</text>

      <line x1="60" y1="120" x2="60" y2="28" stroke="#0f172a" stroke-width="1.6"/>
      <polygon points="60,24 57,31 63,31" fill="#0f172a"/>
      <text x="60" y="18" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>

      <text x="52" y="88" font-size="11" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="end">O</text>

      <!-- Line L4 (x>0, y<0) -->
      <line x1="25" y1="110" x2="100" y2="62" stroke="#0f172a" stroke-width="1.8"/>
      <text x="18" y="122" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a">L<tspan font-size="9" dy="3">4</tspan></text>
    </g>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "\\(L_4\\)", isCorrect: true },
    { text: "\\(L_3\\)", isCorrect: false },
    { text: "\\(L_2\\)", isCorrect: false },
    { text: "\\(L_1\\)", isCorrect: false }
  ];

  targetQ.explanation = `
求直線方程式 \\(13x - 25y = 62\\) 與兩坐標軸的交點：<br>
1. **\\(x\\) 軸交點**：令 \\(y = 0 \\implies 13x = 62 \\implies x = \\frac{62}{13} > 0\\)（與 \\(x\\) 軸交於**正向**）。<br>
2. **\\(y\\) 軸交點**：令 \\(x = 0 \\implies -25y = 62 \\implies y = -\\frac{62}{25} < 0\\)（與 \\(y\\) 軸交於**負向**）。<br>
由交點符號可知此直線通過第一、三、四象限，交 \\(x\\) 軸於正向、交 \\(y\\) 軸於負向，對應為直線 **\\(L_4\\)**。<br>
故選 (C)（或「\\(L_4\\)」）。
`;
}

fs.writeFileSync('./quiz_data/unit07.js', 'module.exports = ' + JSON.stringify(unit07, null, 2) + ';');
console.log('Unit 07 question 07-p2-1 (99基測II第11題) updated successfully!');
