const fs = require('fs');

const unit07 = require('./quiz_data/unit07.js');

let targetQ = null;
for (const lvl of unit07.levels) {
  for (const q of lvl.questions) {
    if (q.id === "07-p2-5" || (q.source && q.source.includes("92") && q.source.includes("II") && q.source.includes("4"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 220 215" class="w-48 h-48 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- X-axis -->
    <line x1="20" y1="140" x2="185" y2="140" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="190,140 182,136 182,144" fill="#0f172a"/>
    <text x="194" y="144" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">x</text>

    <!-- Y-axis -->
    <line x1="100" y1="190" x2="100" y2="25" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="100,20 96,28 104,28" fill="#0f172a"/>
    <text x="100" y="15" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>

    <!-- X-axis tick marks: -3, -2, -1, 1, 2, 3 (step=16, origin at (100, 140)) -->
    <line x1="52" y1="137" x2="52" y2="143" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="68" y1="137" x2="68" y2="143" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="84" y1="137" x2="84" y2="143" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="116" y1="137" x2="116" y2="143" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="132" y1="137" x2="132" y2="143" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="148" y1="137" x2="148" y2="143" stroke="#0f172a" stroke-width="1.2"/>

    <!-- Y-axis tick marks: -2, -1, 1, 2, 3 -->
    <line x1="97" y1="172" x2="103" y2="172" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="97" y1="156" x2="103" y2="156" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="97" y1="124" x2="103" y2="124" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="97" y1="108" x2="103" y2="108" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="97" y1="92" x2="103" y2="92" stroke="#0f172a" stroke-width="1.2"/>

    <!-- Origin O -->
    <text x="92" y="153" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="end">O</text>

    <!-- Line L (x + y - 3 = 0, passes (100, 92) and (148, 140)) -->
    <line x1="68" y1="60" x2="172" y2="164" stroke="#0f172a" stroke-width="1.8"/>
    <text x="62" y="56" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">L</text>

    <!-- Point P(2, 1) on Line L -->
    <circle cx="132" cy="124" r="3.5" fill="#0f172a"/>
    <text x="139" y="120" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">P</text>

    <!-- Point Q(4, 3) -->
    <circle cx="164" cy="92" r="3.5" fill="#0f172a"/>
    <text x="171" y="94" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">Q</text>

    <!-- Point R(-3, 2) -->
    <circle cx="52" cy="108" r="3.5" fill="#0f172a"/>
    <text x="45" y="112" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="end">R</text>

    <!-- Point S(1, -1) -->
    <circle cx="119" cy="159" r="3.5" fill="#0f172a"/>
    <text x="126" y="163" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">S</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "P", isCorrect: true },
    { text: "Q", isCorrect: false },
    { text: "R", isCorrect: false },
    { text: "S", isCorrect: false }
  ];

  targetQ.explanation = `
1. **直線方程式特性**：<br>
   直線方程式 \\(x + y - 3 = 0 \\implies x + y = 3\\)。<br>
   若點在直線上，則該點坐標代入必滿足此方程式（即為方程式的解）。<br>
2. **觀察圖形**：<br>
   - \\(P\\) 點剛好落在直線 \\(L\\) 上（坐標為 \\((2, 1)\\)，且 \\(2 + 1 - 3 = 0\\) 成立）。<br>
   - \\(Q\\)、\\(R\\)、\\(S\\) 三點均不落在直線 \\(L\\) 上。<br>
故 \\(P\\) 點的坐標為此方程式的解。<br>
故選 (A)（或「P」）。
`;
}

fs.writeFileSync('./quiz_data/unit07.js', 'module.exports = ' + JSON.stringify(unit07, null, 2) + ';');
console.log('Unit 07 question 07-p2-5 (92基測II第4題) updated successfully!');
