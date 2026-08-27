const fs = require('fs');

const unit13 = require('./quiz_data/unit13.js');

let targetQ = null;
for (const lvl of unit13.levels) {
  for (const q of lvl.questions) {
    if (q.id === "13-p3-4" || (q.source && q.source.includes("97") && q.source.includes("II") && q.source.includes("18"))) {
      targetQ = q;
      break;
    }
  }
}

const svgCode = `
<div class="p-2 text-center">
  <svg viewBox="0 0 260 165" class="w-60 h-44 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Stage Box -->
    <rect x="70" y="8" width="80" height="24" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
    <text x="110" y="24" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">表演臺</text>

    <!-- Row 1 -->
    <path d="M 60,46 Q 110,64 160,46" fill="none" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="3,3"/>
    <!-- Left 2 seats -->
    <circle cx="68" cy="46" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
    <circle cx="78" cy="51" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
    <!-- Right 2 seats -->
    <circle cx="142" cy="51" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
    <circle cx="152" cy="46" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
    <!-- Label -->
    <text x="165" y="47" font-size="12" font-weight="bold" fill="#0f172a">第 1 排</text>

    <!-- Row 2 -->
    <path d="M 48,66 Q 110,88 172,66" fill="none" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="3,3"/>
    <!-- Left 2 seats -->
    <circle cx="56" cy="67" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
    <circle cx="67" cy="73" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
    <!-- Right 2 seats -->
    <circle cx="153" cy="73" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
    <circle cx="164" cy="67" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
    <!-- Label -->
    <text x="177" y="68" font-size="12" font-weight="bold" fill="#0f172a">第 2 排</text>

    <!-- Row 3 -->
    <path d="M 38,86 Q 110,112 182,86" fill="none" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="3,3"/>
    <!-- Left 2 seats -->
    <circle cx="45" cy="88" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
    <circle cx="56" cy="95" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
    <!-- Right 2 seats -->
    <circle cx="164" cy="95" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
    <circle cx="175" cy="88" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
    <!-- Label -->
    <text x="188" y="89" font-size="12" font-weight="bold" fill="#0f172a">第 3 排</text>

    <!-- Vertical Dotted Line in Center -->
    <g fill="#0f172a">
      <circle cx="110" cy="115" r="1.3"/>
      <circle cx="110" cy="122" r="1.3"/>
      <circle cx="110" cy="129" r="1.3"/>
      <circle cx="110" cy="136" r="1.3"/>
    </g>

    <!-- Row 15 -->
    <path d="M 22,126 Q 110,166 198,126" fill="none" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="3,3"/>
    <!-- Left 3 seats -->
    <circle cx="28" cy="125" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
    <circle cx="38" cy="132" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
    <circle cx="49" cy="140" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
    <!-- Right 3 seats -->
    <circle cx="171" cy="140" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
    <circle cx="182" cy="132" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
    <circle cx="192" cy="125" r="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
    <!-- Label -->
    <text x="204" y="129" font-size="12" font-weight="bold" fill="#0f172a">第 15 排</text>
  </svg>
</div>
`;

if (targetQ) {
  targetQ.diagramSvg = svgCode;
  targetQ.options = [
    { text: "第 14 班", isCorrect: true },
    { text: "第 12 班", isCorrect: false },
    { text: "第 13 班", isCorrect: false },
    { text: "第 15 班", isCorrect: false }
  ];

  targetQ.explanation = `
1. **計算第 8 排座位的起訖編號**：<br>
   - 第一排有 \\(a_1 = 30\\) 個座位，公差 \\(d = 2\\)。<br>
   - 第 8 排座位數為：\\(a_8 = 30 + (8 - 1) \\times 2 = 30 + 14 = 44\\) 個。<br>
   - 前 7 排座位總數（前 7 排累積坐滿人數）：<br>
     \\[
     S_7 = \\frac{7 \\times [2(30) + (7 - 1) \\times 2]}{2} = \\frac{7 \\times (60 + 12)}{2} = \\frac{7 \\times 72}{2} = \\mathbf{252}\\text{ 個}
     \\]
   - 前 8 排座位總數：\\(S_8 = S_7 + a_8 = 252 + 44 = \\mathbf{296}\\text{ 個}\\)。<br>
   - 因此，**第 8 排容納的學生座號區間為第 253 號 ～ 第 296 號**。<br>
2. **分析各班學生（每班 20 人）的座號區間**：<br>
   - 第 13 班（第 241 ～ 260 號）：前 12 人在第 7 排，後 8 人在第 8 排。<br>
   - **第 14 班（第 261 ～ 280 號）**：全部 20 人都在 253 ～ 296 號之間，**全部坐在第 8 排**！<br>
   - 第 15 班（第 281 ～ 300 號）：前 16 人在第 8 排，後 4 人在第 9 排。<br>
故選 (B)（或選項 [B] 對應的「第 14 班」）。
`;
}

fs.writeFileSync('./quiz_data/unit13.js', 'module.exports = ' + JSON.stringify(unit13, null, 2) + ';');
console.log('Unit 13 question 13-p3-4 (97基測II第18題) updated successfully!');
