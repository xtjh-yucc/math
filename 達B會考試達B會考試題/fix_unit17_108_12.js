const fs = require('fs');

const unit17 = require('./quiz_data/unit17.js');

let targetQ = null;
for (const lvl of unit17.levels) {
  for (const q of lvl.questions) {
    if (q.id === "17-p2-14" || (q.source && q.source.includes("108") && (q.source.includes("12") || q.source.includes("十二")))) {
      targetQ = q;
      break;
    }
  }
}

function cupcake(cx, cy, scale = 0.8) {
  return `
    <g transform="translate(${cx}, ${cy}) scale(${scale})">
      <!-- Cup base with ridges -->
      <polygon points="-9,0 9,0 7,14 -7,14" fill="#f8fafc" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="-4" y1="0" x2="-3" y2="14" stroke="#0f172a" stroke-width="0.9"/>
      <line x1="0" y1="0" x2="0" y2="14" stroke="#0f172a" stroke-width="0.9"/>
      <line x1="4" y1="0" x2="3" y2="14" stroke="#0f172a" stroke-width="0.9"/>
      <!-- Muffin top dome -->
      <path d="M -11,0 C -13,-12 13,-12 11,0 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.3"/>
      <!-- Nut / chocolate chips -->
      <circle cx="-4" cy="-5" r="1" fill="#0f172a"/>
      <circle cx="3" cy="-6" r="1" fill="#0f172a"/>
      <circle cx="0" cy="-2" r="1" fill="#0f172a"/>
      <circle cx="-2" cy="-8" r="1" fill="#0f172a"/>
    </g>
  `;
}

const svgCode = `
<div class="p-2 text-center">
  <svg viewBox="0 0 320 175" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Outer Frame -->
    <rect x="8" y="6" width="304" height="162" fill="#ffffff" stroke="#0f172a" stroke-width="1.6" rx="4"/>
    <!-- Vertical Divider -->
    <line x1="160" y1="6" x2="160" y2="168" stroke="#0f172a" stroke-width="1.4"/>

    <!-- ==================== Left Column: 桂圓蛋糕 ==================== -->
    <text x="84" y="26" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">桂圓蛋糕</text>

    <!-- Gift Box Graphic (Left) -->
    <g transform="translate(18, 32)">
      <!-- Main Box -->
      <polygon points="10,25 90,12 122,24 42,38" fill="#f8fafc" stroke="#0f172a" stroke-width="1.2"/>
      <polygon points="10,25 42,38 42,68 10,54" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
      <polygon points="42,38 122,24 122,54 42,68" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
      <!-- Open Lid Arcs -->
      <path d="M 10,25 Q 40,-6 90,12" fill="none" stroke="#0f172a" stroke-width="1.2"/>
      <path d="M 42,38 Q 72,8 122,24" fill="none" stroke="#0f172a" stroke-width="1.2"/>
      <!-- Window cutouts on front of box -->
      <rect x="18" y="38" width="10" height="10" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="0.8"/>
      <rect x="28" y="42" width="10" height="10" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="0.8"/>
      <!-- Cupcakes in front of box -->
      ${cupcake(96, 68, 0.75)}
      ${cupcake(116, 64, 0.75)}
    </g>

    <!-- Pricing (Left) -->
    <text x="84" y="132" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">一盒 <tspan font-size="14" font-weight="900">12</tspan> 個</text>
    <text x="84" y="152" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">售價 <tspan font-size="14" font-weight="900">350</tspan> 元</text>

    <!-- ==================== Right Column: 金棗蛋糕 ==================== -->
    <text x="240" y="26" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">金棗蛋糕</text>

    <!-- Gift Box Graphic (Right) -->
    <g transform="translate(174, 32)">
      <!-- Main Box -->
      <polygon points="10,26 82,14 114,24 42,38" fill="#f8fafc" stroke="#0f172a" stroke-width="1.2"/>
      <polygon points="10,26 42,38 42,66 10,53" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
      <polygon points="42,38 114,24 114,52 42,66" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
      <!-- Handle -->
      <path d="M 28,15 Q 60,0 90,8" fill="none" stroke="#0f172a" stroke-width="1.4"/>
      <!-- Window cutouts -->
      <rect x="18" y="38" width="9" height="9" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="0.8"/>
      <rect x="27" y="41" width="9" height="9" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="0.8"/>
      <!-- Cupcakes in front of box -->
      ${cupcake(90, 68, 0.75)}
      ${cupcake(110, 64, 0.75)}
    </g>

    <!-- Pricing (Right) -->
    <text x="240" y="132" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">一盒 <tspan font-size="14" font-weight="900">6</tspan> 個</text>
    <text x="240" y="152" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">售價 <tspan font-size="14" font-weight="900">200</tspan> 元</text>
  </svg>
</div>
`;

if (targetQ) {
  targetQ.questionText = "阿慧在店內購買兩種蛋糕當伴手禮，右圖為蛋糕的價目表。已知阿慧購買 10 盒蛋糕，花費的金額不超過 2500 元。若他將蛋糕分給 75 位同事，每人至少能拿到一個蛋糕，則阿慧花多少元購買蛋糕？";

  targetQ.diagramSvg = svgCode;

  targetQ.options = [
    { text: "2450", isCorrect: true },
    { text: "2350", isCorrect: false },
    { text: "2250", isCorrect: false },
    { text: "2150", isCorrect: false }
  ];

  targetQ.explanation = `
1. **設未知數並建立不等式組**：<br>
   設購買桂圓蛋糕 \\(x\\) 盒，則購買金棗蛋糕 \\((10 - x)\\) 盒（\\(x\\) 為整數且 \\(0 \\le x \\le 10\\)）。<br>
   - **蛋糕總個數條件（至少 75 個）**：<br>
     \\[
     12x + 6(10 - x) \\ge 75 \\implies 12x + 60 - 6x \\ge 75 \\implies 6x \\ge 15 \\implies x \\ge 2.5
     \\]
   - **總花費金額條件（不超過 2500 元）**：<br>
     \\[
     350x + 200(10 - x) \\le 2500 \\implies 350x + 2000 - 200x \\le 2500 \\implies 150x \\le 500 \\implies x \\le 3.\\overline{3}
     \\]
2. **求解整數盒數 \\(x\\)**：<br>
   由 \\(2.5 \\le x \\le 3.\\overline{3}\\) 且 \\(x\\) 為整數，可得唯一整數解：<br>
   \\[
   x = \\mathbf{3}\\text{ 盒}
   \\]
   因此阿慧買了桂圓蛋糕 3 盒、金棗蛋糕 \\(10 - 3 = 7\\) 盒。<br>
3. **計算總花費**：<br>
   \\[
   3 \\times 350 + 7 \\times 200 = 1050 + 1400 = \\mathbf{2450}\\text{ 元}
   \\]
故選 (D)（或選項 [D] 對應的「2450」）。
`;
}

fs.writeFileSync('./quiz_data/unit17.js', 'module.exports = ' + JSON.stringify(unit17, null, 2) + ';');
console.log('Unit 17 question 17-p2-14 (108會考第12題) updated successfully!');
