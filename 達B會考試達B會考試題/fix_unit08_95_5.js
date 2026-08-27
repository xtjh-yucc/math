const fs = require('fs');

const unit08 = require('./quiz_data/unit08.js');

const qIndex = unit08.levels[1].questions.findIndex(q => q.id === "08-p1-3");

if (qIndex !== -1) {
  unit08.levels[1].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-2">【95 基測 II 第 5 題 題幹圖形與各選項】</div>
  
  <!-- 1. Question base line chart -->
  <div class="border border-slate-300 rounded p-2 bg-white shadow-sm max-w-sm mx-auto mb-3">
    <div class="text-xs font-bold text-slate-700 mb-1">【小華 6～12 月份零用錢與支出費用折線圖】</div>
    <svg viewBox="0 0 320 200" class="w-full h-40 mx-auto" xmlns="http://www.w3.org/2000/svg">
      <!-- Axes -->
      <line x1="45" y1="15" x2="45" y2="160" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="45" y1="160" x2="295" y2="160" stroke="#0f172a" stroke-width="1.8"/>

      <!-- Y Grid & Ticks: 100 (y=140), 200 (y=115), 300 (y=90), 400 (y=65), 500 (y=40), 600 (y=15) -->
      <line x1="45" y1="140" x2="290" y2="140" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="2,2"/>
      <text x="40" y="144" font-size="9" font-weight="bold" fill="#0f172a" text-anchor="end">100</text>

      <line x1="45" y1="115" x2="290" y2="115" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="2,2"/>
      <text x="40" y="119" font-size="9" font-weight="bold" fill="#0f172a" text-anchor="end">200</text>

      <line x1="45" y1="90" x2="290" y2="90" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="2,2"/>
      <text x="40" y="94" font-size="9" font-weight="bold" fill="#0f172a" text-anchor="end">300</text>

      <line x1="45" y1="65" x2="290" y2="65" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="2,2"/>
      <text x="40" y="69" font-size="9" font-weight="bold" fill="#0f172a" text-anchor="end">400</text>

      <line x1="45" y1="40" x2="290" y2="40" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="2,2"/>
      <text x="40" y="44" font-size="9" font-weight="bold" fill="#0f172a" text-anchor="end">500</text>

      <line x1="45" y1="15" x2="290" y2="15" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="2,2"/>
      <text x="40" y="19" font-size="9" font-weight="bold" fill="#0f172a" text-anchor="end">600</text>

      <!-- Axis Labels -->
      <text x="25" y="18" font-size="9" font-weight="bold" fill="#0f172a">金額(元)</text>
      <text x="260" y="180" font-size="9" font-weight="bold" fill="#0f172a">月份(月)</text>

      <!-- X Ticks & Labels: 6(65), 7(100), 8(135), 9(170), 10(205), 11(240), 12(275) -->
      <line x1="65" y1="160" x2="65" y2="156" stroke="#0f172a" stroke-width="1.5"/>
      <text x="65" y="174" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">6</text>

      <line x1="100" y1="160" x2="100" y2="156" stroke="#0f172a" stroke-width="1.5"/>
      <text x="100" y="174" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">7</text>

      <line x1="135" y1="160" x2="135" y2="156" stroke="#0f172a" stroke-width="1.5"/>
      <text x="135" y="174" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">8</text>

      <line x1="170" y1="160" x2="170" y2="156" stroke="#0f172a" stroke-width="1.5"/>
      <text x="170" y="174" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">9</text>

      <line x1="205" y1="160" x2="205" y2="156" stroke="#0f172a" stroke-width="1.5"/>
      <text x="205" y="174" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">10</text>

      <line x1="240" y1="160" x2="240" y2="156" stroke="#0f172a" stroke-width="1.5"/>
      <text x="240" y="174" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">11</text>

      <line x1="275" y1="160" x2="275" y2="156" stroke="#0f172a" stroke-width="1.5"/>
      <text x="275" y="174" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">12</text>

      <!-- 1. 零用錢 Line (Black): (65,115) (100,102.5) (135,90) (170,77.5) (205,65) (240,40) (275,15) -->
      <polyline points="65,115 100,102.5 135,90 170,77.5 205,65 240,40 275,15" fill="none" stroke="#0f172a" stroke-width="2"/>
      <circle cx="65" cy="115" r="2.8" fill="#0f172a"/>
      <circle cx="100" cy="102.5" r="2.8" fill="#0f172a"/>
      <circle cx="135" cy="90" r="2.8" fill="#0f172a"/>
      <circle cx="170" cy="77.5" r="2.8" fill="#0f172a"/>
      <circle cx="205" cy="65" r="2.8" fill="#0f172a"/>
      <circle cx="240" cy="40" r="2.8" fill="#0f172a"/>
      <circle cx="275" cy="15" r="2.8" fill="#0f172a"/>
      <text x="248" y="32" font-size="10" font-weight="bold" fill="#0f172a">零用錢</text>

      <!-- 2. 支出費用 Line (Gray): (65,140) (100,127.5) (135,115) (170,102.5) (205,90) (240,77.5) (275,65) -->
      <polyline points="65,140 100,127.5 135,115 170,102.5 205,90 240,77.5 275,65" fill="none" stroke="#64748b" stroke-width="1.8"/>
      <circle cx="65" cy="140" r="2.5" fill="#64748b"/>
      <circle cx="100" cy="127.5" r="2.5" fill="#64748b"/>
      <circle cx="135" cy="115" r="2.5" fill="#64748b"/>
      <circle cx="170" cy="102.5" r="2.5" fill="#64748b"/>
      <circle cx="205" cy="90" r="2.5" fill="#64748b"/>
      <circle cx="240" cy="77.5" r="2.5" fill="#64748b"/>
      <circle cx="275" cy="65" r="2.5" fill="#64748b"/>
      <text x="256" y="80" font-size="10" font-weight="bold" fill="#64748b">支出費用</text>
    </svg>
  </div>

  <!-- 2. Four Options (A), (B), (C), (D) -->
  <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-2xl mx-auto">
    <!-- Option A -->
    <div class="border border-amber-300 rounded p-1.5 bg-amber-50/60 shadow-sm flex flex-col items-center">
      <div class="text-xs font-bold text-slate-800 self-start pl-1">(A)</div>
      <svg viewBox="0 0 160 120" class="w-36 h-28 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <line x1="30" y1="10" x2="30" y2="100" stroke="#0f172a" stroke-width="1.2"/>
        <line x1="30" y1="100" x2="150" y2="100" stroke="#0f172a" stroke-width="1.2"/>
        <text x="18" y="14" font-size="7" font-weight="bold" fill="#0f172a">350</text>
        <text x="18" y="55" font-size="7" font-weight="bold" fill="#0f172a">200</text>
        <text x="18" y="96" font-size="7" font-weight="bold" fill="#0f172a">50</text>
        <polyline points="40,20 56,33 72,46 88,59 104,72 120,85 136,98" fill="none" stroke="#0f172a" stroke-width="1.5"/>
        <circle cx="40" cy="20" r="2" fill="#0f172a"/>
        <circle cx="136" cy="98" r="2" fill="#0f172a"/>
        <text x="40" y="112" font-size="8" fill="#0f172a">6</text>
        <text x="136" y="112" font-size="8" fill="#0f172a">12</text>
      </svg>
    </div>

    <!-- Option B -->
    <div class="border border-amber-300 rounded p-1.5 bg-amber-50/60 shadow-sm flex flex-col items-center">
      <div class="text-xs font-bold text-slate-800 self-start pl-1">(B)</div>
      <svg viewBox="0 0 160 120" class="w-36 h-28 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <line x1="30" y1="10" x2="30" y2="100" stroke="#0f172a" stroke-width="1.2"/>
        <line x1="30" y1="100" x2="150" y2="100" stroke="#0f172a" stroke-width="1.2"/>
        <text x="18" y="14" font-size="7" font-weight="bold" fill="#0f172a">350</text>
        <text x="18" y="55" font-size="7" font-weight="bold" fill="#0f172a">200</text>
        <text x="18" y="96" font-size="7" font-weight="bold" fill="#0f172a">50</text>
        <polyline points="40,98 56,85 72,72 88,59 104,46 120,33 136,20" fill="none" stroke="#0f172a" stroke-width="1.5"/>
        <circle cx="40" cy="98" r="2" fill="#0f172a"/>
        <circle cx="136" cy="20" r="2" fill="#0f172a"/>
        <text x="40" y="112" font-size="8" fill="#0f172a">6</text>
        <text x="136" y="112" font-size="8" fill="#0f172a">12</text>
      </svg>
    </div>

    <!-- Option C -->
    <div class="border border-amber-300 rounded p-1.5 bg-amber-50/60 shadow-sm flex flex-col items-center">
      <div class="text-xs font-bold text-slate-800 self-start pl-1">(C)</div>
      <svg viewBox="0 0 160 120" class="w-36 h-28 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <line x1="30" y1="10" x2="30" y2="100" stroke="#0f172a" stroke-width="1.2"/>
        <line x1="30" y1="100" x2="150" y2="100" stroke="#0f172a" stroke-width="1.2"/>
        <text x="18" y="14" font-size="7" font-weight="bold" fill="#0f172a">350</text>
        <text x="18" y="74" font-size="7" font-weight="bold" fill="#0f172a">100</text>
        <polyline points="40,74 56,74 72,74 88,74 104,74 120,87 136,100" fill="none" stroke="#0f172a" stroke-width="1.5"/>
        <circle cx="40" cy="74" r="2" fill="#0f172a"/>
        <circle cx="104" cy="74" r="2" fill="#0f172a"/>
        <circle cx="136" cy="100" r="2" fill="#0f172a"/>
        <text x="40" y="112" font-size="8" fill="#0f172a">6</text>
        <text x="136" y="112" font-size="8" fill="#0f172a">12</text>
      </svg>
    </div>

    <!-- Option D (Correct) -->
    <div class="border border-amber-300 rounded p-1.5 bg-amber-50/60 shadow-sm flex flex-col items-center">
      <div class="text-xs font-bold text-slate-800 self-start pl-1">(D)</div>
      <svg viewBox="0 0 160 120" class="w-36 h-28 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <line x1="30" y1="10" x2="30" y2="100" stroke="#0f172a" stroke-width="1.2"/>
        <line x1="30" y1="100" x2="150" y2="100" stroke="#0f172a" stroke-width="1.2"/>
        <text x="18" y="14" font-size="7" font-weight="bold" fill="#0f172a">350</text>
        <text x="18" y="55" font-size="7" font-weight="bold" fill="#0f172a">200</text>
        <text x="18" y="74" font-size="7" font-weight="bold" fill="#0f172a">100</text>
        <polyline points="40,74 56,74 72,74 88,74 104,74 120,61 136,48" fill="none" stroke="#0f172a" stroke-width="1.5"/>
        <circle cx="40" cy="74" r="2" fill="#0f172a"/>
        <circle cx="104" cy="74" r="2" fill="#0f172a"/>
        <circle cx="120" cy="61" r="2" fill="#0f172a"/>
        <circle cx="136" cy="48" r="2" fill="#0f172a"/>
        <text x="40" y="112" font-size="8" fill="#0f172a">6</text>
        <text x="136" y="112" font-size="8" fill="#0f172a">12</text>
      </svg>
    </div>
  </div>
</div>
`;

  unit08.levels[1].questions[qIndex].options = [
    { text: "(A)", isCorrect: false },
    { text: "(B)", isCorrect: false },
    { text: "(C)", isCorrect: false },
    { text: "(D)", isCorrect: true }
  ];

  unit08.levels[1].questions[qIndex].explanation = `
計算小華 6～12 月份每月的存錢金額（所存金額 ＝ 零用錢 − 支出費用）：<br>
- 6 月：\\(200 - 100 = 100\\) 元<br>
- 7 月：\\(250 - 150 = 100\\) 元<br>
- 8 月：\\(300 - 200 = 100\\) 元<br>
- 9 月：\\(350 - 250 = 100\\) 元<br>
- 10 月：\\(400 - 300 = 100\\) 元<br>
- 11 月：\\(500 - 350 = 150\\) 元<br>
- 12 月：\\(600 - 400 = 200\\) 元<br>
因此所存金額折線圖在 6～10 月維持水平線（均為 100 元），11 月上升至 150 元，12 月上升至 200 元。<br>
此走勢完全符合選項 **(D)** 的折線圖。<br>
故選 (D)。
`;
}

fs.writeFileSync('./quiz_data/unit08.js', 'module.exports = ' + JSON.stringify(unit08, null, 2) + ';');
console.log('Unit 08 question 08-p1-3 (95基測II第5題) updated successfully!');
