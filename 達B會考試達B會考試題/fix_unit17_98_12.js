const fs = require('fs');

const unit17 = require('./quiz_data/unit17.js');

let targetQ = null;
for (const lvl of unit17.levels) {
  for (const q of lvl.questions) {
    if (q.id === "17-p2-8" || (q.source && q.source.includes("98") && q.source.includes("12"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  // SVG drawing for the prompt figure and 4 option number lines
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【題幹附圖：\\(x - 1 < 0\\) 解的範圍】</div>
  <svg viewBox="0 0 480 165" class="w-full max-w-xl mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- ==================== Top: Prompt Diagram ==================== -->
    <g transform="translate(160, 5)">
      <!-- Number line -->
      <line x1="10" y1="28" x2="150" y2="28" stroke="#0f172a" stroke-width="1.6"/>
      <polygon points="155,28 147,24 147,32" fill="#0f172a"/>
      <!-- Ticks 0 and 1 -->
      <line x1="60" y1="24" x2="60" y2="32" stroke="#0f172a" stroke-width="1.4"/>
      <text x="60" y="44" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">0</text>
      <line x1="95" y1="24" x2="95" y2="32" stroke="#0f172a" stroke-width="1.4"/>
      <text x="95" y="44" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">1</text>
      <!-- Ray x < 1 (open circle at 95, 14, ray to left 20) -->
      <line x1="20" y1="14" x2="90" y2="14" stroke="#0f172a" stroke-width="2"/>
      <circle cx="95" cy="14" r="3.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
    </g>

    <!-- Divider line -->
    <line x1="30" y1="58" x2="450" y2="58" stroke="#e2e8f0" stroke-width="1"/>

    <!-- ==================== Bottom: 4 Options ==================== -->
    <!-- (A): x < 3 -->
    <g transform="translate(10, 65)">
      <line x1="10" y1="40" x2="105" y2="40" stroke="#0f172a" stroke-width="1.4"/>
      <polygon points="108,40 102,37 102,43" fill="#0f172a"/>
      <line x1="45" y1="36" x2="45" y2="44" stroke="#0f172a" stroke-width="1.2"/>
      <text x="45" y="55" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">0</text>
      <line x1="75" y1="36" x2="75" y2="44" stroke="#0f172a" stroke-width="1.2"/>
      <text x="75" y="55" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">3</text>
      <!-- Ray to left -->
      <line x1="20" y1="26" x2="71" y2="26" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="75" cy="26" r="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <text x="60" y="78" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">(A)</text>
    </g>

    <!-- (B): x < 12 (Correct) -->
    <g transform="translate(130, 65)">
      <line x1="10" y1="40" x2="105" y2="40" stroke="#0f172a" stroke-width="1.4"/>
      <polygon points="108,40 102,37 102,43" fill="#0f172a"/>
      <line x1="35" y1="36" x2="35" y2="44" stroke="#0f172a" stroke-width="1.2"/>
      <text x="35" y="55" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">0</text>
      <line x1="85" y1="36" x2="85" y2="44" stroke="#0f172a" stroke-width="1.2"/>
      <text x="85" y="55" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">12</text>
      <!-- Ray to left -->
      <line x1="15" y1="26" x2="81" y2="26" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="85" cy="26" r="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <text x="60" y="78" font-size="12" font-weight="bold" fill="#16a34a" text-anchor="middle">(B) ★</text>
    </g>

    <!-- (C): x > 3 -->
    <g transform="translate(250, 65)">
      <line x1="10" y1="40" x2="105" y2="40" stroke="#0f172a" stroke-width="1.4"/>
      <polygon points="108,40 102,37 102,43" fill="#0f172a"/>
      <line x1="45" y1="36" x2="45" y2="44" stroke="#0f172a" stroke-width="1.2"/>
      <text x="45" y="55" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">0</text>
      <line x1="75" y1="36" x2="75" y2="44" stroke="#0f172a" stroke-width="1.2"/>
      <text x="75" y="55" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">3</text>
      <!-- Ray to right -->
      <line x1="79" y1="26" x2="105" y2="26" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="75" cy="26" r="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <text x="60" y="78" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">(C)</text>
    </g>

    <!-- (D): x > 12 -->
    <g transform="translate(370, 65)">
      <line x1="10" y1="40" x2="105" y2="40" stroke="#0f172a" stroke-width="1.4"/>
      <polygon points="108,40 102,37 102,43" fill="#0f172a"/>
      <line x1="35" y1="36" x2="35" y2="44" stroke="#0f172a" stroke-width="1.2"/>
      <text x="35" y="55" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">0</text>
      <line x1="85" y1="36" x2="85" y2="44" stroke="#0f172a" stroke-width="1.2"/>
      <text x="85" y="55" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">12</text>
      <!-- Ray to right -->
      <line x1="89" y1="26" x2="105" y2="26" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="85" cy="26" r="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <text x="60" y="78" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">(D)</text>
    </g>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "(B)", isCorrect: true },
    { text: "(A)", isCorrect: false },
    { text: "(C)", isCorrect: false },
    { text: "(D)", isCorrect: false }
  ];

  targetQ.explanation = `
1. **解一元一次不等式**：<br>
   \\[
   3x + 15 > 5x - 9
   \\]
   \\[
   15 + 9 > 5x - 3x \\implies 24 > 2x \\implies x < 12
   \\]
2. **數線圖示表示法**：<br>
   - 不等式為 \\(x < 12\\)（不包含 12），因此在數線的 \\(12\\) 處畫**空心圓圈**。
   - 小於 \\(12\\) 的數位於 \\(12\\) 的左邊，故箭頭/粗線向**左方延伸**。
   - 對照各選項，選項 **(B)** 正確呈現 \\(12\\) 處空心圓圈並向左延伸。
故選 (B)（或選項 [D] 對應的 (B)）。
`;
}

fs.writeFileSync('./quiz_data/unit17.js', 'module.exports = ' + JSON.stringify(unit17, null, 2) + ';');
console.log('Unit 17 question 17-p2-8 (98基測1第12題) updated successfully!');
