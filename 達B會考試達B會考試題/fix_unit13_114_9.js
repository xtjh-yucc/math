const fs = require('fs');

const unit13 = require('./quiz_data/unit13.js');

let targetQ = null;
for (const lvl of unit13.levels) {
  for (const q of lvl.questions) {
    if (q.id === "13-exam-2" || (q.source && q.source.includes("114") && (q.source.includes("9") || q.source.includes("九")))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.questionText = "某園區想將 20 個無障礙停車位設置在出入口附近，為了符合規定，規劃每個停車位的長度為 600 公分，寬度為 200 公分，並且停車位旁需設置寬度為 150 公分的下車區，相鄰的停車位可以共用下車區。若以圖(五)的方式讓這些停車位相鄰，且兩個相鄰的停車位之間皆有下車區，則圖中的停車位及下車區的總寬度是多少公分？";

  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 380 200" class="w-full max-w-lg mx-auto" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="diagonalHatch" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="6" stroke="#475569" stroke-width="1.2"/>
      </pattern>
    </defs>

    <!-- Top Unit Caption -->
    <text x="330" y="16" font-size="12" font-weight="bold" fill="#0f172a">單位:公分</text>

    <!-- Dimension Arcs on Top -->
    <!-- 200 (Bay 1) -->
    <path d="M 20,24 Q 40,16 60,24" fill="none" stroke="#0f172a" stroke-width="1.1"/>
    <text x="40" y="18" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">200</text>

    <!-- 150 (Drop-off 1) -->
    <path d="M 60,24 Q 75,16 90,24" fill="none" stroke="#0f172a" stroke-width="1.1"/>
    <text x="75" y="18" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">150</text>

    <!-- 200 (Bay 2) -->
    <path d="M 90,24 Q 110,16 130,24" fill="none" stroke="#0f172a" stroke-width="1.1"/>
    <text x="110" y="18" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">200</text>

    <!-- 150 (Drop-off 2) -->
    <path d="M 130,24 Q 145,16 160,24" fill="none" stroke="#0f172a" stroke-width="1.1"/>
    <text x="145" y="18" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">150</text>

    <!-- 150 (Drop-off 19) -->
    <path d="M 250,24 Q 265,16 280,24" fill="none" stroke="#0f172a" stroke-width="1.1"/>
    <text x="265" y="18" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">150</text>

    <!-- 200 (Bay 20) -->
    <path d="M 280,24 Q 300,16 320,24" fill="none" stroke="#0f172a" stroke-width="1.1"/>
    <text x="300" y="18" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">200</text>

    <!-- Gray Background Block -->
    <rect x="18" y="26" width="304" height="124" fill="#cbd5e1"/>

    <!-- Bay 1 (x: 20 -> 60) -->
    <rect x="20" y="28" width="40" height="120" fill="#f8fafc" stroke="#0f172a" stroke-width="1.4"/>
    <text x="40" y="55" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">停</text>
    <text x="40" y="69" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">車</text>
    <text x="40" y="83" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">位</text>
    <text x="40" y="99" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">1</text>
    <!-- Handicap icon -->
    <g transform="translate(32, 122)">
      <rect x="0" y="0" width="16" height="16" fill="#ffffff" stroke="#0f172a" stroke-width="0.8"/>
      <circle cx="8" cy="4" r="1.5" fill="#0f172a"/>
      <path d="M 6,7.5 L 8.5,7.5 L 9.5,12 L 12,12 M 6,10.5 A 3 3 0 1 0 9 13.5" fill="none" stroke="#0f172a" stroke-width="1.2"/>
    </g>

    <!-- Drop-off 1 (x: 60 -> 90) -->
    <rect x="60" y="28" width="30" height="120" fill="url(#diagonalHatch)" stroke="#0f172a" stroke-width="1.4"/>
    <rect x="64" y="52" width="22" height="48" fill="#ffffff" opacity="0.85" rx="3"/>
    <text x="75" y="65" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">下</text>
    <text x="75" y="78" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">車</text>
    <text x="75" y="91" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">區</text>

    <!-- Bay 2 (x: 90 -> 130) -->
    <rect x="90" y="28" width="40" height="120" fill="#f8fafc" stroke="#0f172a" stroke-width="1.4"/>
    <text x="110" y="55" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">停</text>
    <text x="110" y="69" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">車</text>
    <text x="110" y="83" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">位</text>
    <text x="110" y="99" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">2</text>
    <g transform="translate(102, 122)">
      <rect x="0" y="0" width="16" height="16" fill="#ffffff" stroke="#0f172a" stroke-width="0.8"/>
      <circle cx="8" cy="4" r="1.5" fill="#0f172a"/>
      <path d="M 6,7.5 L 8.5,7.5 L 9.5,12 L 12,12 M 6,10.5 A 3 3 0 1 0 9 13.5" fill="none" stroke="#0f172a" stroke-width="1.2"/>
    </g>

    <!-- Drop-off 2 (x: 130 -> 160) -->
    <rect x="130" y="28" width="30" height="120" fill="url(#diagonalHatch)" stroke="#0f172a" stroke-width="1.4"/>
    <rect x="134" y="52" width="22" height="48" fill="#ffffff" opacity="0.85" rx="3"/>
    <text x="145" y="65" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">下</text>
    <text x="145" y="78" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">車</text>
    <text x="145" y="91" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">區</text>

    <!-- Middle Ellipsis -->
    <text x="205" y="92" font-size="18" font-weight="bold" fill="#0f172a" text-anchor="middle" letter-spacing="3">......</text>

    <!-- Drop-off 19 (x: 250 -> 280) -->
    <rect x="250" y="28" width="30" height="120" fill="url(#diagonalHatch)" stroke="#0f172a" stroke-width="1.4"/>
    <rect x="254" y="52" width="22" height="48" fill="#ffffff" opacity="0.85" rx="3"/>
    <text x="265" y="65" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">下</text>
    <text x="265" y="78" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">車</text>
    <text x="265" y="91" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">區</text>

    <!-- Bay 20 (x: 280 -> 320) -->
    <rect x="280" y="28" width="40" height="120" fill="#f8fafc" stroke="#0f172a" stroke-width="1.4"/>
    <text x="300" y="55" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">停</text>
    <text x="300" y="69" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">車</text>
    <text x="300" y="83" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">位</text>
    <text x="300" y="99" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">20</text>
    <g transform="translate(292, 122)">
      <rect x="0" y="0" width="16" height="16" fill="#ffffff" stroke="#0f172a" stroke-width="0.8"/>
      <circle cx="8" cy="4" r="1.5" fill="#0f172a"/>
      <path d="M 6,7.5 L 8.5,7.5 L 9.5,12 L 12,12 M 6,10.5 A 3 3 0 1 0 9 13.5" fill="none" stroke="#0f172a" stroke-width="1.2"/>
    </g>

    <!-- Right Bracket 600 -->
    <path d="M 324,28 Q 329,28 329,58 Q 329,88 334,88 Q 329,88 329,118 Q 329,148 324,148" fill="none" stroke="#0f172a" stroke-width="1.4"/>
    <text x="340" y="93" font-size="13" font-weight="bold" fill="#0f172a">600</text>

    <!-- Bottom Bracket 總寬度 -->
    <path d="M 20,152 Q 20,158 95,158 Q 170,158 170,164 Q 170,158 245,158 Q 320,158 320,152" fill="none" stroke="#0f172a" stroke-width="1.4"/>
    <text x="170" y="178" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">總寬度</text>

    <!-- Caption -->
    <text x="170" y="196" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 五 )</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "6850", isCorrect: true },
    { text: "7000", isCorrect: false },
    { text: "7150", isCorrect: false },
    { text: "7200", isCorrect: false }
  ];

  targetQ.explanation = `
1. **分析停車位與下車區的個數關係**：<br>
   - 共有 **20 個** 停車位，每個寬度為 \\(200\\) 公分。<br>
   - 由圖 (五) 可知，下車區位於每兩個相鄰停車位之間，故 20 個停車位之間共有 \\(20 - 1 = \\mathbf{19}\\) 個下車區，每個寬度為 \\(150\\) 公分。<br>
2. **計算總寬度**：<br>
   \\[
   \\text{總寬度} = 20 \\times 200 + 19 \\times 150
   \\]
   \\[
   = 4000 + 2850 = \\mathbf{6850}\\text{ 公分}
   \\]
故選 (A)（或選項 [D] 對應的「6850」）。
`;
}

fs.writeFileSync('./quiz_data/unit13.js', 'module.exports = ' + JSON.stringify(unit13, null, 2) + ';');
console.log('Unit 13 question 13-exam-2 (114會考第九題) updated successfully!');
