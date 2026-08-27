const fs = require('fs');

const unit17 = require('./quiz_data/unit17.js');

let targetQ = null;
for (const lvl of unit17.levels) {
  for (const q of lvl.questions) {
    if (q.id === "17-p2-9" || (q.source && q.source.includes("94") && q.source.includes("9"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  // SVG drawing for the 3 scales
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 500 125" class="w-full max-w-xl mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Style definitions for block types -->
    <!-- y = square (12x12), z = cone (triangle w14 h14), x = sphere (circle r6) -->

    <!-- ==================== Scale 1 (Left) ==================== -->
    <g transform="translate(10, 10)">
      <!-- Fulcrum (Triangle at 75, 75) -->
      <polygon points="75,65 68,78 82,78" fill="#64748b"/>
      <!-- Lever arm (tilted down on left) -->
      <line x1="25" y1="72" x2="125" y2="58" stroke="#64748b" stroke-width="2.5"/>

      <!-- Left Pan (at 25, 72) -->
      <path d="M 12,65 L 12,74 L 38,74 L 38,65" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <!-- Left Blocks: 2 y (bottom) + 1 z (top) -->
      <rect x="13" y="62" width="12" height="12" fill="#ffffff" stroke="#0f172a" stroke-width="1.1"/>
      <text x="19" y="71" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>
      <rect x="25" y="62" width="12" height="12" fill="#ffffff" stroke="#0f172a" stroke-width="1.1"/>
      <text x="31" y="71" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>
      <polygon points="25,48 18,62 32,62" fill="#ffffff" stroke="#0f172a" stroke-width="1.1"/>
      <text x="25" y="59" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">z</text>

      <!-- Right Pan (at 125, 58) -->
      <path d="M 110,51 L 110,60 L 140,60 L 140,51" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <!-- Right Blocks: 1 y + 2 z -->
      <rect x="111" y="48" width="12" height="12" fill="#ffffff" stroke="#0f172a" stroke-width="1.1"/>
      <text x="117" y="57" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>
      <polygon points="129,46 123,60 135,60" fill="#ffffff" stroke="#0f172a" stroke-width="1.1"/>
      <text x="129" y="57" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">z</text>
      <polygon points="139,46 133,60 145,60" fill="#ffffff" stroke="#0f172a" stroke-width="1.1"/>
      <text x="139" y="57" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">z</text>
    </g>

    <!-- ==================== Scale 2 (Middle) ==================== -->
    <g transform="translate(175, 10)">
      <!-- Fulcrum -->
      <polygon points="75,65 68,78 82,78" fill="#64748b"/>
      <!-- Lever arm -->
      <line x1="25" y1="72" x2="125" y2="58" stroke="#64748b" stroke-width="2.5"/>

      <!-- Left Pan (at 25, 72) -->
      <path d="M 12,65 L 12,74 L 38,74 L 38,65" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <!-- Left Blocks: 2 y (bottom) + 1 y (top left) + 1 z (top right) -->
      <rect x="13" y="62" width="12" height="12" fill="#ffffff" stroke="#0f172a" stroke-width="1.1"/>
      <text x="19" y="71" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>
      <rect x="25" y="62" width="12" height="12" fill="#ffffff" stroke="#0f172a" stroke-width="1.1"/>
      <text x="31" y="71" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>
      <rect x="13" y="50" width="12" height="12" fill="#ffffff" stroke="#0f172a" stroke-width="1.1"/>
      <text x="19" y="59" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>
      <polygon points="31,48 25,62 37,62" fill="#ffffff" stroke="#0f172a" stroke-width="1.1"/>
      <text x="31" y="59" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">z</text>

      <!-- Right Pan (at 125, 58) -->
      <path d="M 112,51 L 112,60 L 138,60 L 138,51" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <!-- Right Blocks: 2 y (bottom) + 1 z (top left) + 1 x (top right) -->
      <rect x="113" y="48" width="12" height="12" fill="#ffffff" stroke="#0f172a" stroke-width="1.1"/>
      <text x="119" y="57" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>
      <rect x="125" y="48" width="12" height="12" fill="#ffffff" stroke="#0f172a" stroke-width="1.1"/>
      <text x="131" y="57" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>
      <polygon points="119,34 113,48 125,48" fill="#ffffff" stroke="#0f172a" stroke-width="1.1"/>
      <text x="119" y="45" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">z</text>
      <circle cx="131" cy="42" r="6" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.1"/>
      <text x="131" y="45" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">x</text>
    </g>

    <!-- ==================== Scale 3 (Right) ==================== -->
    <g transform="translate(340, 10)">
      <!-- Fulcrum -->
      <polygon points="75,65 68,78 82,78" fill="#64748b"/>
      <!-- Lever arm -->
      <line x1="25" y1="72" x2="125" y2="58" stroke="#64748b" stroke-width="2.5"/>

      <!-- Left Pan (at 25, 72) -->
      <path d="M 12,65 L 12,74 L 38,74 L 38,65" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <!-- Left Blocks: 1 y + 1 z (bottom) + 1 z + 1 x (top) -->
      <rect x="13" y="62" width="12" height="12" fill="#ffffff" stroke="#0f172a" stroke-width="1.1"/>
      <text x="19" y="71" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>
      <polygon points="31,60 25,74 37,74" fill="#ffffff" stroke="#0f172a" stroke-width="1.1"/>
      <text x="31" y="71" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">z</text>
      <polygon points="19,48 13,62 25,62" fill="#ffffff" stroke="#0f172a" stroke-width="1.1"/>
      <text x="19" y="59" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">z</text>
      <circle cx="31" cy="56" r="6" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.1"/>
      <text x="31" y="59" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">x</text>

      <!-- Right Pan (at 125, 58) -->
      <path d="M 112,51 L 112,60 L 138,60 L 138,51" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <!-- Right Blocks: 1 y + 1 x (bottom) + 1 z + 1 x (top) -->
      <rect x="113" y="48" width="12" height="12" fill="#ffffff" stroke="#0f172a" stroke-width="1.1"/>
      <text x="119" y="57" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">y</text>
      <circle cx="131" cy="54" r="6" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.1"/>
      <text x="131" y="57" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">x</text>
      <polygon points="119,34 113,48 125,48" fill="#ffffff" stroke="#0f172a" stroke-width="1.1"/>
      <text x="119" y="45" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">z</text>
      <circle cx="131" cy="42" r="6" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.1"/>
      <text x="131" y="45" font-size="8" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">x</text>
    </g>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "y ＞ z ＞ x", isCorrect: true },
    { text: "x ＞ y ＞ z", isCorrect: false },
    { text: "y ＞ x ＞ z", isCorrect: false },
    { text: "z ＞ y ＞ x", isCorrect: false }
  ];

  targetQ.explanation = `
觀察三組等臂天平的傾斜情形（左盤皆下沉，表示左盤總重量大於右盤）：<br>
1. **第一個天平**：<br>
   左盤：\\(2y + z\\)，右盤：\\(y + 2z\\)<br>
   \\(2y + z > y + 2z \\implies \\mathbf{y > z}\\)。<br>
2. **第二個天平**：<br>
   左盤：\\(3y + z\\)，右盤：\\(2y + z + x\\)<br>
   \\(3y + z > 2y + z + x \\implies \\mathbf{y > x}\\)。<br>
3. **第三個天平**：<br>
   左盤：\\(y + 2z + x\\)，右盤：\\(y + z + 2x\\)<br>
   \\(y + 2z + x > y + z + 2x \\implies \\mathbf{z > x}\\)。<br>
綜合 \\(y > z\\) 與 \\(z > x\\)，可得三者重量大小關係為：<br>
\\[
\\mathbf{y > z > x}
\\]
故選 (B)（或「y ＞ z ＞ x」）。
`;
}

fs.writeFileSync('./quiz_data/unit17.js', 'module.exports = ' + JSON.stringify(unit17, null, 2) + ';');
console.log('Unit 17 question 17-p2-9 (94基測1第9題) updated successfully!');
