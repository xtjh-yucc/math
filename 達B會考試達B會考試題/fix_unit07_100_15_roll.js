const fs = require('fs');

const unit07 = require('./quiz_data/unit07.js');
const unit13 = require('./quiz_data/unit13.js');

const svgCode = `
<div class="p-2 text-center">
  <svg viewBox="0 0 460 170" class="w-full max-w-xl mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- ==================== Left Diagram: Initial state & roll 1 ==================== -->
    <g transform="translate(0, 0)">
      <!-- X-axis -->
      <line x1="15" y1="130" x2="200" y2="130" stroke="#0f172a" stroke-width="1.8"/>
      <polygon points="206,130 198,126 198,134" fill="#0f172a"/>
      <text x="210" y="134" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a">x</text>

      <!-- Y-axis -->
      <line x1="35" y1="155" x2="35" y2="25" stroke="#0f172a" stroke-width="1.8"/>
      <polygon points="35,18 31,27 39,27" fill="#0f172a"/>
      <text x="35" y="12" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>

      <!-- Origin O -->
      <text x="25" y="144" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a">O</text>

      <!-- Dashed next state (rotated 72 deg around D(115, 130)) -->
      <g transform="rotate(72, 115, 130)">
        <polygon points="75,130 115,130 127.36,91.96 95,68.45 62.64,91.96" fill="none" stroke="#334155" stroke-width="1.4" stroke-dasharray="3,3"/>
      </g>

      <!-- Solid Pentagon ABCDE -->
      <polygon points="75,130 115,130 127.36,91.96 95,68.45 62.64,91.96" fill="none" stroke="#0f172a" stroke-width="1.8"/>

      <!-- Curved arrow at top vertex A -->
      <path d="M 98,62 Q 106,58 114,64" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <polygon points="117,66 109,61 113,67" fill="#0f172a"/>

      <!-- Labels -->
      <text x="75" y="148" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">C ( 1 , 0 )</text>
      <text x="124" y="148" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">D ( 2 , 0 )</text>
      <text x="52" y="96" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">B</text>
      <text x="86" y="66" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>
      <text x="136" y="96" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">E</text>
    </g>

    <!-- ==================== Right Diagram: State after 1st roll ==================== -->
    <g transform="translate(235, 0)">
      <!-- X-axis -->
      <line x1="15" y1="130" x2="200" y2="130" stroke="#0f172a" stroke-width="1.8"/>
      <polygon points="206,130 198,126 198,134" fill="#0f172a"/>
      <text x="210" y="134" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a">x</text>

      <!-- Y-axis -->
      <line x1="30" y1="155" x2="30" y2="25" stroke="#0f172a" stroke-width="1.8"/>
      <polygon points="30,18 26,27 34,27" fill="#0f172a"/>
      <text x="30" y="12" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>

      <!-- Origin O -->
      <text x="20" y="144" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a">O</text>

      <!-- Solid Pentagon after 1st roll (Base on D(2,0) and E(3,0)) -->
      <polygon points="90,130 130,130 142.36,91.96 110,68.45 77.64,91.96" fill="none" stroke="#0f172a" stroke-width="1.8"/>

      <!-- Curved arrow next to A -->
      <path d="M 125,74 Q 134,76 138,84" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <polygon points="140,88 133,83 138,82" fill="#0f172a"/>

      <!-- Labels -->
      <text x="82" y="148" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">D ( 2 , 0 )</text>
      <text x="138" y="148" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">E ( 3 , 0 )</text>
      <text x="68" y="96" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">C</text>
      <text x="110" y="58" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">B</text>
      <text x="152" y="96" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">A</text>
    </g>
  </svg>
</div>
`;

const explanationText = `
1. **分析正五邊形頂點接觸 \\(x\\) 軸的規律與週期性**：<br>
   正五邊形邊長為 1。滾動時依序接觸 \\(x\\) 軸上的點：<br>
   - \\(x = 1 \\implies C\\)<br>
   - \\(x = 2 \\implies D\\)<br>
   - \\(x = 3 \\implies E\\)<br>
   - \\(x = 4 \\implies A\\)<br>
   - \\(x = 5 \\implies B\\)<br>
   - \\(x = 6 \\implies C\\)<br>
   接觸點的頂點順序為 \\(C \\to D \\to E \\to A \\to B\\)，每 **5** 單位為一個完整週期。<br>
2. **計算坐標 \\((75, 0)\\) 對應的頂點**：<br>
   \\[
   75 \\div 5 = 15 \\dots \\text{餘 } 0
   \\]
   餘數為 0，對應週期的第 5 個頂點，即為 **\\(B\\)** 點。<br>
故選 (A)（或「B」）。
`;

// Update 07-p1-7
let targetQ7 = unit07.levels[1].questions.find(q => q.id === "07-p1-7");
if (targetQ7) {
  targetQ7.diagramSvg = svgCode;
  targetQ7.options = [
    { text: "B", isCorrect: true },
    { text: "C", isCorrect: false },
    { text: "A", isCorrect: false },
    { text: "D", isCorrect: false }
  ];
  targetQ7.explanation = explanationText;
}

// Update 13-p1-4
let targetQ13 = unit13.levels[1].questions.find(q => q.id === "13-p1-4");
if (targetQ13) {
  targetQ13.diagramSvg = svgCode;
  targetQ13.options = [
    { text: "B", isCorrect: true },
    { text: "C", isCorrect: false },
    { text: "A", isCorrect: false },
    { text: "D", isCorrect: false }
  ];
  targetQ13.explanation = explanationText;
}

fs.writeFileSync('./quiz_data/unit07.js', 'module.exports = ' + JSON.stringify(unit07, null, 2) + ';');
fs.writeFileSync('./quiz_data/unit13.js', 'module.exports = ' + JSON.stringify(unit13, null, 2) + ';');
console.log('100基測I第15題 updated in unit07 & unit13 successfully!');
