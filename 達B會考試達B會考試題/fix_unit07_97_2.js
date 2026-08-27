const fs = require('fs');

const unit07 = require('./quiz_data/unit07.js');

let targetQ = null;
for (const lvl of unit07.levels) {
  for (const q of lvl.questions) {
    if (q.id === "07-p1-6" || (q.source && q.source.includes("97") && q.source.includes("II") && q.source.includes("2"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.questionText = "小華從右圖的 \\(A\\) 點出發，沿 \\(ABCDEF\\) 路線行走。已知 \\(A、B\\) 兩點坐標分別為 \\((-1, -2)、(9, -2)\\)，且 \\(\\overline{AB} = 10，\\overline{BC} = 8，\\overline{CD} = 6，\\overline{DE} = 4，\\overline{EF} = 2\\)，則終點 \\(F\\) 坐標為何？";

  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 230 185" class="w-56 h-48 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- X-axis -->
    <line x1="25" y1="130" x2="195" y2="130" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="202,130 193,126 193,134" fill="#0f172a"/>
    <text x="208" y="134" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">x</text>

    <!-- Y-axis -->
    <line x1="50" y1="165" x2="50" y2="20" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="50,14 46,23 54,23" fill="#0f172a"/>
    <text x="50" y="10" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>

    <!-- Path ABCDEF -->
    <polyline points="38,154 158,154 158,58 86,58 86,106 110,106" fill="none" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Right angle marks -->
    <!-- At B(158, 154) -->
    <polygon points="158,146 150,146 150,154" fill="none" stroke="#0f172a" stroke-width="1.2"/>
    <!-- At C(158, 58) -->
    <polygon points="150,58 150,66 158,66" fill="none" stroke="#0f172a" stroke-width="1.2"/>
    <!-- At D(86, 58) -->
    <polygon points="86,66 94,66 94,58" fill="none" stroke="#0f172a" stroke-width="1.2"/>
    <!-- At E(86, 106) -->
    <polygon points="94,106 94,98 86,98" fill="none" stroke="#0f172a" stroke-width="1.2"/>

    <!-- Points and Labels -->
    <!-- Point A -->
    <circle cx="38" cy="154" r="3" fill="#0f172a"/>
    <text x="38" y="170" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>

    <!-- Point B -->
    <circle cx="158" cy="154" r="3" fill="#0f172a"/>
    <text x="170" y="160" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">B</text>

    <!-- Point C -->
    <circle cx="158" cy="58" r="3" fill="#0f172a"/>
    <text x="168" y="54" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">C</text>

    <!-- Point D -->
    <circle cx="86" cy="58" r="3" fill="#0f172a"/>
    <text x="86" y="48" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">D</text>

    <!-- Point E -->
    <circle cx="86" cy="106" r="3" fill="#0f172a"/>
    <text x="74" y="110" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">E</text>

    <!-- Point F (End) -->
    <circle cx="110" cy="106" r="3" fill="#0f172a"/>
    <text x="122" y="108" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">F</text>
    <text x="110" y="122" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">終點</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "(5, 2)", isCorrect: true },
    { text: "(6, 4)", isCorrect: false },
    { text: "(4, 1)", isCorrect: false },
    { text: "(2, 1)", isCorrect: false }
  ];

  targetQ.explanation = `
依圖示方向逐步計算各轉折點坐標：<br>
1. **起點 \\(A(-1, -2)\\)**<br>
2. 向東（右）移動 10 單位到達 \\(B(9, -2)\\)<br>
3. 轉彎向北（上）移動 \\(\\overline{BC} = 8\\) 單位到達：<br>
   \\[
   C(9,\\ -2 + 8) = C(9, 6)
   \\]
4. 轉彎向西（左）移動 \\(\\overline{CD} = 6\\) 單位到達：<br>
   \\[
   D(9 - 6,\\ 6) = D(3, 6)
   \\]
5. 轉彎向南（下）移動 \\(\\overline{DE} = 4\\) 單位到達：<br>
   \\[
   E(3,\\ 6 - 4) = E(3, 2)
   \\]
6. 轉彎向東（右）移動 \\(\\overline{EF} = 2\\) 單位到達終點 \\(F\\)：<br>
   \\[
   F(3 + 2,\\ 2) = \\mathbf{F(5, 2)}
   \\]
故選 (B)（或「(5, 2)」）。
`;
}

fs.writeFileSync('./quiz_data/unit07.js', 'module.exports = ' + JSON.stringify(unit07, null, 2) + ';');
console.log('Unit 07 question 07-p1-6 (97基測II第2題) updated successfully!');
