const fs = require('fs');

const unit13 = require('./quiz_data/unit13.js');

let targetQ = null;
for (const lvl of unit13.levels) {
  for (const q of lvl.questions) {
    if (q.id === "13-p1-21" || (q.source && q.source.includes("108") && q.source.includes("9"))) {
      targetQ = q;
      break;
    }
  }
}

const svgCode = `
<div class="p-2 text-center">
  <svg viewBox="0 0 380 75" class="w-full max-w-lg mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Outer rectangle walkway frame -->
    <!-- Left Section -->
    <line x1="20" y1="15" x2="160" y2="15" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="20" y1="55" x2="160" y2="55" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="20" y1="15" x2="20" y2="55" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Left end 'X' -->
    <line x1="20" y1="15" x2="60" y2="55" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="20" y1="55" x2="60" y2="15" stroke="#0f172a" stroke-width="1.6"/>

    <!-- Gray Square 1 -->
    <polygon points="40,35 60,15 80,35 60,55" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>

    <!-- Top & Bottom triangles between Sq 1 & 2 -->
    <line x1="60" y1="15" x2="100" y2="55" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="60" y1="55" x2="100" y2="15" stroke="#0f172a" stroke-width="1.6"/>

    <!-- Gray Square 2 -->
    <polygon points="80,35 100,15 120,35 100,55" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>

    <!-- Top & Bottom lines towards break -->
    <line x1="100" y1="15" x2="140" y2="55" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="100" y1="55" x2="140" y2="15" stroke="#0f172a" stroke-width="1.6"/>

    <!-- Gray Square 3 (partial) -->
    <polygon points="120,35 140,15 155,30 148,45 140,55" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
    <path d="M 140,15 Q 160,25 148,45 L 140,55" fill="none" stroke="#0f172a" stroke-width="1.4"/>

    <!-- Middle Ellipsis -->
    <g fill="#0f172a">
      <circle cx="178" cy="35" r="2"/>
      <circle cx="190" cy="35" r="2"/>
      <circle cx="202" cy="35" r="2"/>
      <circle cx="214" cy="35" r="2"/>
      <circle cx="226" cy="35" r="2"/>
    </g>

    <!-- Right Section -->
    <line x1="240" y1="15" x2="360" y2="15" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="240" y1="55" x2="360" y2="55" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="360" y1="15" x2="360" y2="55" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Partial square before Sq 39 -->
    <path d="M 240,15 Q 230,35 240,55" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.4"/>
    <line x1="240" y1="55" x2="280" y2="15" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="240" y1="15" x2="280" y2="55" stroke="#0f172a" stroke-width="1.6"/>

    <!-- Gray Square 39 -->
    <polygon points="260,35 280,15 300,35 280,55" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>

    <!-- Top & Bottom lines between Sq 39 & 40 -->
    <line x1="280" y1="15" x2="320" y2="55" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="280" y1="55" x2="320" y2="15" stroke="#0f172a" stroke-width="1.6"/>

    <!-- Gray Square 40 -->
    <polygon points="300,35 320,15 340,35 320,55" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>

    <!-- Right end 'X' -->
    <line x1="320" y1="15" x2="360" y2="55" stroke="#0f172a" stroke-width="1.6"/>
    <line x1="320" y1="55" x2="360" y2="15" stroke="#0f172a" stroke-width="1.6"/>
  </svg>
</div>
`;

if (targetQ) {
  targetQ.diagramSvg = svgCode;
  targetQ.options = [
    { text: "86", isCorrect: true },
    { text: "162", isCorrect: false },
    { text: "160", isCorrect: false },
    { text: "84", isCorrect: false }
  ];

  targetQ.explanation = `
1. **分析步道中白色等腰直角三角形地磚的分布規律**：<br>
   觀察圖形中三角形地磚的排列方式：<br>
   - **最左端**：由對角線交叉圍成 **4 個** 白色三角形地磚（左邊 1 個、上下各 1 個、右邊 1 個）。<br>
   - **最右端**：同樣由對角線交叉圍成 **4 個** 白色三角形地磚。<br>
   - **正方形地磚之間**：每相鄰 2 個灰色正方形地磚之間，上方有 1 個、下方有 1 個，共 **2 個** 白色三角形地磚。<br>
2. **計算 40 個正方形地磚所需的三角形總數**：<br>
   40 個正方形地磚相鄰共有 \\(40 - 1 = 39\\) 個間隔：<br>
   \\[
   \\text{中間三角形總數} = 39 \\times 2 = 78\\text{ 個}
   \\]
   加上左、右兩端的三角形地磚：<br>
   \\[
   \\text{總數} = 78 + 4 + 4 = \\mathbf{86}\\text{ 個}
   \\]
故選 (B)（或選項 [B] 對應的「86」）。
`;
}

fs.writeFileSync('./quiz_data/unit13.js', 'module.exports = ' + JSON.stringify(unit13, null, 2) + ';');
console.log('Unit 13 question 13-p1-21 (108會考第9題) updated successfully!');
