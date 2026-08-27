const fs = require('fs');

const unit05 = require('./quiz_data/unit05.js');

let targetQ = null;
for (const lvl of unit05.levels) {
  for (const q of lvl.questions) {
    if (q.id === "05-p2-10" || (q.source && q.source.includes("107") && q.source.includes("10"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.questionText = "右圖為大興電器行的促銷活動傳單，已知促銷第一天美食牌微波爐賣出 10 台且其銷售額為 61000 元。若活動期間此款微波爐總共賣出 50 台，則其總銷售額為多少元？";

  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 220 200" class="w-56 h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Outer flyer card frame -->
    <rect x="5" y="5" width="210" height="190" fill="#ffffff" stroke="#1e293b" stroke-width="1.8" rx="4"/>

    <!-- Flyer Title -->
    <text x="110" y="24" font-size="14" font-weight="extrabold" fill="#0f172a" text-anchor="middle">美食牌微波爐</text>

    <!-- ==================== Microwave Vector ==================== -->
    <g transform="translate(20, 32)">
      <!-- Top 3D face -->
      <polygon points="15,15 50,2 170,2 140,15" fill="#94a3b8" stroke="#334155" stroke-width="1.2"/>
      <!-- Right 3D face -->
      <polygon points="140,15 170,2 170,72 140,85" fill="#64748b" stroke="#334155" stroke-width="1.2"/>
      <!-- Front main body -->
      <rect x="15" y="15" width="125" height="70" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
      <!-- Glass door -->
      <rect x="22" y="22" width="78" height="56" rx="2" fill="#ffffff" stroke="#475569" stroke-width="1.2"/>
      <ellipse cx="61" cy="55" rx="28" ry="10" fill="none" stroke="#94a3b8" stroke-width="1.2"/>
      <!-- Control Panel -->
      <rect x="105" y="22" width="28" height="56" fill="#f8fafc" stroke="#64748b" stroke-width="1"/>
      <!-- Digital display -->
      <rect x="108" y="26" width="22" height="10" rx="1" fill="#0f172a"/>
      <text x="119" y="34" font-size="7" font-weight="bold" fill="#22c55e" text-anchor="middle">00:00</text>
      <!-- Keypad buttons -->
      <circle cx="112" cy="42" r="1.5" fill="#64748b"/>
      <circle cx="119" cy="42" r="1.5" fill="#64748b"/>
      <circle cx="126" cy="42" r="1.5" fill="#64748b"/>
      <circle cx="112" cy="48" r="1.5" fill="#64748b"/>
      <circle cx="119" cy="48" r="1.5" fill="#64748b"/>
      <circle cx="126" cy="48" r="1.5" fill="#64748b"/>
      <circle cx="112" cy="54" r="1.5" fill="#64748b"/>
      <circle cx="119" cy="54" r="1.5" fill="#64748b"/>
      <circle cx="126" cy="54" r="1.5" fill="#64748b"/>
      <rect x="111" y="62" width="16" height="8" rx="1" fill="#cbd5e1" stroke="#64748b" stroke-width="0.8"/>
    </g>

    <!-- ==================== Bottom Banner ==================== -->
    <rect x="5" y="130" width="210" height="65" fill="#1e293b" rx="0"/>
    <line x1="5" y1="130" x2="215" y2="130" stroke="#1e293b" stroke-width="1.5"/>

    <!-- Banner Text -->
    <g fill="#ffffff">
      <!-- Original Price (strikethrough) -->
      <text x="14" y="148" font-size="11" font-weight="bold">原價</text>
      <text x="40" y="148" font-size="12" font-weight="extrabold" fill="#cbd5e1">7800</text>
      <line x1="38" y1="144" x2="72" y2="144" stroke="#ef4444" stroke-width="1.8"/>
      <text x="74" y="148" font-size="11" font-weight="bold">元</text>

      <!-- Limited quantity -->
      <text x="14" y="166" font-size="11" font-weight="bold">限量 <tspan font-size="13" font-weight="extrabold" fill="#facc15">50</tspan> 台！</text>

      <!-- First 20 discount -->
      <text x="14" y="184" font-size="11" font-weight="bold">前 <tspan font-size="12" font-weight="extrabold" fill="#facc15">20</tspan> 台 每台 再折 <tspan font-size="12" font-weight="extrabold" fill="#f87171">800</tspan> 元</text>
    </g>

    <!-- Starburst badge (特價中) -->
    <g transform="translate(178, 155)">
      <!-- 12-pointed star -->
      <path d="M 0,-18 L 4,-10 L 13,-13 L 10,-4 L 18,0 L 10,4 L 13,13 L 4,10 L 0,18 L -4,10 L -13,13 L -10,4 L -18,0 L -10,-4 L -13,-13 L -4,-10 Z" fill="#ef4444" stroke="#ffffff" stroke-width="1"/>
      <text x="0" y="4" font-size="9" font-weight="extrabold" fill="#ffffff" text-anchor="middle">特價中</text>
    </g>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "329000", isCorrect: true },
    { text: "305000", isCorrect: false },
    { text: "321000", isCorrect: false },
    { text: "342000", isCorrect: false }
  ];

  targetQ.explanation = `
1. **求特價金額**：<br>
   設微波爐促銷特價為 \\(x\\) 元。<br>
   因為「前 20 台每台再折 800 元」，所以前 20 台每台售價為 \\((x - 800)\\) 元。<br>
   第一天賣出 10 台（皆屬於前 20 台優惠範圍）：<br>
   \\[
   10(x - 800) = 61000 \\implies x - 800 = 6100 \\implies x = 6900\\text{ 元（促銷特價）}
   \\]
   前 20 台每台實際售價為 \\(6900 - 800 = 6100\\) 元。<br>
2. **計算 50 台全數售出之總銷售額**：<br>
   - 前 20 台（折價售出）：\\(20 \\times 6100 = 122000\\) 元。<br>
   - 後 30 台（以特價 6900 元售出）：\\(30 \\times 6900 = 207000\\) 元。<br>
   - 總銷售額為：<br>
   \\[
   122000 + 207000 = \\mathbf{329000}\\text{ 元}
   \\]
故選 (C)（或「329000」）。
`;
}

fs.writeFileSync('./quiz_data/unit05.js', 'module.exports = ' + JSON.stringify(unit05, null, 2) + ';');
console.log('Unit 05 question 05-p2-10 (107會考第10題) updated successfully!');
