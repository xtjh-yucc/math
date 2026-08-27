const fs = require('fs');

const unit17 = require('./quiz_data/unit17.js');

let targetQ = null;
for (const lvl of unit17.levels) {
  for (const q of lvl.questions) {
    if (q.id === "17-p2-13" || (q.source && q.source.includes("107") && (q.source.includes("13") || q.source.includes("十三")))) {
      targetQ = q;
      break;
    }
  }
}

const svgCode = `
<div class="p-2 text-center">
  <svg viewBox="0 0 200 230" class="w-48 h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Flyer Dark Slate Background with wavy bottom -->
    <path d="M 12,10 L 188,10 L 188,212 Q 170,206 150,215 Q 130,222 110,212 Q 90,204 70,215 Q 50,224 30,212 Q 20,206 12,212 Z" fill="#334155"/>

    <!-- Header Logo & Title -->
    <g transform="translate(18, 16)">
      <!-- Logo icon (card printer sheet) -->
      <rect x="2" y="2" width="22" height="22" fill="#ffffff" rx="2"/>
      <path d="M 6,6 L 20,6 L 20,18 L 6,18 Z" fill="#334155"/>
      <line x1="8" y1="10" x2="18" y2="10" stroke="#ffffff" stroke-width="1.2"/>
      <line x1="8" y1="14" x2="15" y2="14" stroke="#ffffff" stroke-width="1.2"/>

      <!-- Company Name -->
      <text x="36" y="20" font-size="18" font-weight="900" fill="#ffffff" letter-spacing="1">萊克</text>
      <text x="82" y="12" font-size="9" font-weight="bold" fill="#ffffff">印刷</text>
      <text x="82" y="22" font-size="9" font-weight="bold" fill="#ffffff">公司</text>
    </g>

    <!-- White Inner Board -->
    <path d="M 22,48 L 178,48 L 178,202 Q 150,195 120,204 Q 90,196 60,204 Q 40,198 22,202 Z" fill="#ffffff"/>

    <!-- Section 1: 設計費 -->
    <g transform="translate(26, 56)">
      <circle cx="6" cy="11" r="3" fill="#0f172a"/>
      <!-- Badge: 設計費 -->
      <rect x="14" y="2" width="46" height="18" rx="4" fill="#e2e8f0" stroke="#0f172a" stroke-width="1"/>
      <text x="37" y="15" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">設計費</text>
      <!-- 每款 -->
      <rect x="64" y="4" width="24" height="14" rx="3" fill="#f1f5f9" stroke="#64748b" stroke-width="0.8"/>
      <text x="76" y="14.5" font-size="9" font-weight="bold" fill="#334155" text-anchor="middle">每款</text>
      
      <!-- Price 1000元 -->
      <text x="74" y="42" font-size="22" font-weight="900" fill="#0f172a" text-anchor="middle">1000<tspan font-size="13" font-weight="bold" dx="2">元</tspan></text>
    </g>

    <!-- Thin Divider -->
    <line x1="28" y1="114" x2="172" y2="114" stroke="#cbd5e1" stroke-width="1.2"/>

    <!-- Section 2: 印刷費 -->
    <g transform="translate(26, 122)">
      <circle cx="6" cy="11" r="3" fill="#0f172a"/>
      <!-- Badge: 印刷費 -->
      <rect x="14" y="2" width="46" height="18" rx="4" fill="#e2e8f0" stroke="#0f172a" stroke-width="1"/>
      <text x="37" y="15" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">印刷費</text>
      <!-- 每張 -->
      <rect x="64" y="4" width="24" height="14" rx="3" fill="#f1f5f9" stroke="#64748b" stroke-width="0.8"/>
      <text x="76" y="14.5" font-size="9" font-weight="bold" fill="#334155" text-anchor="middle">每張</text>

      <!-- Price 5元 -->
      <text x="36" y="52" font-size="26" font-weight="900" fill="#0f172a" text-anchor="middle">5<tspan font-size="14" font-weight="bold" dx="3">元</tspan></text>

      <!-- Sample Cards Graphic on the right -->
      <g transform="translate(90, 8)">
        <!-- Back Card -->
        <rect x="10" y="0" width="34" height="26" rx="2" fill="#f8fafc" stroke="#64748b" stroke-width="0.9" transform="rotate(12 27 13)"/>
        <!-- Front Card 1 -->
        <rect x="4" y="10" width="38" height="28" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="1.1" transform="rotate(-8 23 24)"/>
        <!-- Pattern on front card -->
        <circle cx="16" cy="24" r="5" fill="#94a3b8"/>
        <circle cx="28" cy="28" r="4" fill="#64748b"/>
        <circle cx="24" cy="18" r="3" fill="#cbd5e1"/>
      </g>
    </g>
  </svg>
</div>
`;

if (targetQ) {
  targetQ.questionText = "右圖的宣傳單為萊克印刷公司設計與印刷卡片計價方式的說明，妮娜打算請此印刷公司設計一款母親節卡片並印刷，她再將卡片以每張 15 元的價格販售。若利潤等於收入扣掉成本，且成本只考慮設計費與印刷費，則她至少需印多少張卡片，才可使得卡片全數售出後的利潤超過成本的 2 成？";

  targetQ.diagramSvg = svgCode;

  targetQ.options = [
    { text: "134", isCorrect: true },
    { text: "143", isCorrect: false },
    { text: "121", isCorrect: false },
    { text: "112", isCorrect: false }
  ];

  targetQ.explanation = `
1. **依宣傳單列出成本與收入函數**：<br>
   - 設計費：固定 \\(1000\\) 元。<br>
   - 印刷費：每張 \\(5\\) 元。<br>
   設印製並售出 \\(x\\) 張卡片：<br>
   - **總成本** \\(= 1000 + 5x\\)<br>
   - **總收入** \\(= 15x\\)<br>
   - **總利潤** \\(= \\text{收入} - \\text{成本} = 15x - (1000 + 5x) = 10x - 1000\\)<br>
2. **依「利潤超過成本的 2 成（即 \\(> 0.2 \\times \\text{成本}\\)）」列不等式**：<br>
   \\[
   10x - 1000 > 0.2 \\times (1000 + 5x)
   \\]
   \\[
   10x - 1000 > 200 + x
   \\]
   \\[
   9x > 1200 \\implies x > \\frac{1200}{9} = \\frac{400}{3} = 133.\\overline{3}
   \\]
3. **求最小整數張數**：<br>
   因為 \\(x > 133.\\overline{3}\\) 且張數必須為正整數，故妮娜至少需印 **\\(134\\)** 張卡片。
故選 (C)（或選項 [A] 對應的「134」）。
`;
}

fs.writeFileSync('./quiz_data/unit17.js', 'module.exports = ' + JSON.stringify(unit17, null, 2) + ';');
console.log('Unit 17 question 17-p2-13 (107會考第13題) updated successfully!');
