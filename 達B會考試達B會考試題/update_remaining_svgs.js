const fs = require('fs');

// ==========================================
// UPDATE UNIT 02 SVGs
// ==========================================
const unit02 = require('./quiz_data/unit02.js');

// 02-exam-1: 數線上 A, B, C, D, O
unit02.levels[0].questions[0].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(一) 數線與點 \\(A, B, C, D\\)】</div>
  <svg viewBox="0 0 280 60" class="w-72 h-16 mx-auto">
    <line x1="20" y1="30" x2="260" y2="30" stroke="#334155" stroke-width="2"/>
    <polygon points="260,26 268,30 260,34" fill="#334155"/>
    <line x1="50" y1="24" x2="50" y2="36" stroke="#334155" stroke-width="2"/>
    <text x="50" y="18" font-size="10" font-weight="bold" text-anchor="middle">A</text>
    <text x="50" y="48" font-size="9" text-anchor="middle">-3</text>
    <line x1="100" y1="24" x2="100" y2="36" stroke="#334155" stroke-width="2"/>
    <text x="100" y="18" font-size="10" font-weight="bold" text-anchor="middle">B</text>
    <text x="100" y="48" font-size="9" text-anchor="middle">-1</text>
    <line x1="140" y1="24" x2="140" y2="36" stroke="#b45309" stroke-width="2"/>
    <text x="140" y="18" font-size="10" font-weight="bold" text-anchor="middle" fill="#b45309">O</text>
    <text x="140" y="48" font-size="9" font-weight="bold" text-anchor="middle" fill="#b45309">0</text>
    <line x1="180" y1="24" x2="180" y2="36" stroke="#334155" stroke-width="2"/>
    <text x="180" y="18" font-size="10" font-weight="bold" text-anchor="middle">C</text>
    <text x="180" y="48" font-size="9" text-anchor="middle">1</text>
    <line x1="230" y1="24" x2="230" y2="36" stroke="#334155" stroke-width="2"/>
    <text x="230" y="18" font-size="10" font-weight="bold" text-anchor="middle">D</text>
    <text x="230" y="48" font-size="9" text-anchor="middle">3</text>
  </svg>
</div>
`;

// 02-p1-1: -2與-1八等分
unit02.levels[1].questions[0].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 240 50" class="w-64 h-14 mx-auto">
    <line x1="20" y1="25" x2="220" y2="25" stroke="#334155" stroke-width="2"/>
    <line x1="40" y1="18" x2="40" y2="32" stroke="#334155" stroke-width="2"/>
    <text x="40" y="44" font-size="9" font-weight="bold" text-anchor="middle">-2</text>
    <line x1="200" y1="18" x2="200" y2="32" stroke="#334155" stroke-width="2"/>
    <text x="200" y="44" font-size="9" font-weight="bold" text-anchor="middle">-1</text>
    <line x1="60" y1="21" x2="60" y2="29" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="80" y1="18" x2="80" y2="32" stroke="#be123c" stroke-width="2"/>
    <text x="80" y="14" font-size="10" font-weight="bold" text-anchor="middle" fill="#be123c">A</text>
    <line x1="100" y1="21" x2="100" y2="29" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="120" y1="21" x2="120" y2="29" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="140" y1="21" x2="140" y2="29" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="160" y1="21" x2="160" y2="29" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="180" y1="21" x2="180" y2="29" stroke="#94a3b8" stroke-width="1.5"/>
  </svg>
</div>
`;

// 02-p1-2: 公車站 P, O, Q, R, S
unit02.levels[1].questions[1].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 280 55" class="w-72 h-14 mx-auto">
    <line x1="15" y1="25" x2="265" y2="25" stroke="#334155" stroke-width="2"/>
    <circle cx="40" cy="25" r="3.5" fill="#334155"/>
    <text x="40" y="15" font-size="9" font-weight="bold" text-anchor="middle">P(-1.3)</text>
    <circle cx="80" cy="25" r="3.5" fill="#b45309"/>
    <text x="80" y="15" font-size="9" font-weight="bold" text-anchor="middle" fill="#b45309">O(0)</text>
    <circle cx="150" cy="25" r="3.5" fill="#334155"/>
    <text x="150" y="15" font-size="9" font-weight="bold" text-anchor="middle">Q(2.4)</text>
    <circle cx="200" cy="25" r="3.5" fill="#334155"/>
    <text x="200" y="15" font-size="9" font-weight="bold" text-anchor="middle">R(3.7)</text>
    <circle cx="245" cy="25" r="3.5" fill="#334155"/>
    <text x="245" y="15" font-size="9" font-weight="bold" text-anchor="middle">S(5.0)</text>
  </svg>
</div>
`;

// 02-p1-8: 數線上 p, q, r, s
unit02.levels[1].questions[7].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 260 50" class="w-64 h-14 mx-auto">
    <line x1="15" y1="25" x2="245" y2="25" stroke="#334155" stroke-width="2"/>
    <circle cx="45" cy="25" r="3" fill="#334155"/>
    <text x="45" y="15" font-size="9" font-weight="bold" text-anchor="middle">p</text>
    <circle cx="95" cy="25" r="3" fill="#334155"/>
    <text x="95" y="15" font-size="9" font-weight="bold" text-anchor="middle">q</text>
    <circle cx="130" cy="25" r="3" fill="#b45309"/>
    <text x="130" y="15" font-size="9" font-weight="bold" text-anchor="middle" fill="#b45309">0</text>
    <circle cx="170" cy="25" r="3" fill="#334155"/>
    <text x="170" y="15" font-size="9" font-weight="bold" text-anchor="middle">r</text>
    <circle cx="215" cy="25" r="3" fill="#334155"/>
    <text x="215" y="15" font-size="9" font-weight="bold" text-anchor="middle">s</text>
  </svg>
</div>
`;

// 02-p1-10: 數線上 A(-5), C(c), O(0), B(5)
unit02.levels[1].questions[9].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 240 50" class="w-60 h-14 mx-auto">
    <line x1="20" y1="25" x2="220" y2="25" stroke="#334155" stroke-width="2"/>
    <circle cx="40" cy="25" r="3.5" fill="#334155"/>
    <text x="40" y="15" font-size="9" font-weight="bold" text-anchor="middle">A(-5)</text>
    <circle cx="85" cy="25" r="3.5" fill="#be123c"/>
    <text x="85" y="15" font-size="9" font-weight="bold" text-anchor="middle" fill="#be123c">C(c)</text>
    <circle cx="120" cy="25" r="3.5" fill="#b45309"/>
    <text x="120" y="15" font-size="9" font-weight="bold" text-anchor="middle" fill="#b45309">O(0)</text>
    <circle cx="200" cy="25" r="3.5" fill="#334155"/>
    <text x="200" y="15" font-size="9" font-weight="bold" text-anchor="middle">B(5)</text>
  </svg>
</div>
`;

// 02-p1-11: 數線上 A, C(x), O(0), B
unit02.levels[1].questions[10].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 240 50" class="w-60 h-14 mx-auto">
    <line x1="20" y1="25" x2="220" y2="25" stroke="#334155" stroke-width="2"/>
    <circle cx="40" cy="25" r="3.5" fill="#334155"/>
    <text x="40" y="15" font-size="9" font-weight="bold" text-anchor="middle">A</text>
    <circle cx="75" cy="25" r="3.5" fill="#be123c"/>
    <text x="75" y="15" font-size="9" font-weight="bold" text-anchor="middle" fill="#be123c">C(x)</text>
    <circle cx="120" cy="25" r="3.5" fill="#b45309"/>
    <text x="120" y="15" font-size="9" font-weight="bold" text-anchor="middle" fill="#b45309">O(0)</text>
    <circle cx="200" cy="25" r="3.5" fill="#334155"/>
    <text x="200" y="15" font-size="9" font-weight="bold" text-anchor="middle">B</text>
  </svg>
</div>
`;

fs.writeFileSync('./quiz_data/unit02.js', 'module.exports = ' + JSON.stringify(unit02, null, 2) + ';');

// ==========================================
// UPDATE UNIT 07 SVGs
// ==========================================
const unit07 = require('./quiz_data/unit07.js');

// 07-exam-2 (111會考(補) 第一題)
unit07.levels[0].questions[1].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(一) 坐標平面移動】</div>
  <svg viewBox="0 0 160 140" class="w-40 h-36 mx-auto">
    <line x1="10" y1="80" x2="150" y2="80" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="60" y1="10" x2="60" y2="130" stroke="#94a3b8" stroke-width="1.5"/>
    <text x="145" y="75" font-size="8">x</text>
    <text x="65" y="15" font-size="8">y</text>
    <circle cx="45" cy="50" r="3.5" fill="#be123c"/>
    <text x="35" y="42" font-size="8" font-weight="bold" fill="#be123c">(-1, 2)</text>
    <circle cx="105" cy="95" r="3.5" fill="#0891b2"/>
    <text x="110" y="108" font-size="8" font-weight="bold" fill="#0891b2">(3, -1)</text>
    <path d="M 45,50 L 105,50 L 105,95" fill="none" stroke="#e11d48" stroke-width="1.5" stroke-dasharray="3,3"/>
  </svg>
</div>
`;

// 07-exam-4 (112會考 第七題)
unit07.levels[0].questions[3].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(二) 直線 \\(L: x=-5, M: y=-3\\) 與點 \\(P\\)】</div>
  <svg viewBox="0 0 160 140" class="w-40 h-36 mx-auto">
    <line x1="10" y1="60" x2="150" y2="60" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="100" y1="10" x2="100" y2="130" stroke="#94a3b8" stroke-width="1.5"/>
    <text x="145" y="55" font-size="8">x</text>
    <text x="105" y="15" font-size="8">y</text>
    <line x1="40" y1="10" x2="40" y2="130" stroke="#be123c" stroke-width="1.5"/>
    <text x="40" y="8" font-size="8" text-anchor="middle" fill="#be123c">L: x=-5</text>
    <line x1="10" y1="100" x2="150" y2="100" stroke="#0284c7" stroke-width="1.5"/>
    <text x="145" y="112" font-size="8" fill="#0284c7">M: y=-3</text>
    <circle cx="40" cy="100" r="3.5" fill="#0f172a"/>
    <text x="25" y="112" font-size="9" font-weight="bold">P</text>
  </svg>
</div>
`;

// 07-exam-5 (112會考大陸考場 第五題)
unit07.levels[0].questions[4].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(一) 棋盤坐標圖】</div>
  <svg viewBox="0 0 160 140" class="w-40 h-36 mx-auto">
    <!-- Grid lines -->
    <defs>
      <pattern id="grid7" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="160" height="140" fill="url(#grid7)" />
    <!-- Axes at (80, 80) -->
    <line x1="10" y1="80" x2="150" y2="80" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="80" y1="10" x2="80" y2="130" stroke="#94a3b8" stroke-width="1.5"/>
    <circle cx="40" cy="60" r="5" fill="#0f172a"/>
    <text x="30" y="52" font-size="8" font-weight="bold">(-2, 1)</text>
    <circle cx="60" cy="40" r="5" fill="#0f172a"/>
    <text x="50" y="32" font-size="8" font-weight="bold">(-1, 2)</text>
    <circle cx="100" cy="60" r="5" fill="#0f172a"/>
    <text x="105" y="55" font-size="8" font-weight="bold">(1, 1)</text>
    <circle cx="80" cy="80" r="5" fill="#ffffff" stroke="#be123c" stroke-width="2"/>
    <text x="85" y="95" font-size="8" font-weight="bold" fill="#be123c">白棋(0, 0)</text>
  </svg>
</div>
`;

// 07-p1-1
unit07.levels[1].questions[0].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 140 120" class="w-36 h-32 mx-auto">
    <line x1="10" y1="60" x2="130" y2="60" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="70" y1="10" x2="70" y2="110" stroke="#94a3b8" stroke-width="1.5"/>
    <circle cx="35" cy="90" r="3.5" fill="#be123c"/>
    <text x="25" y="105" font-size="8" font-weight="bold" fill="#be123c">P(a, b)</text>
    <text x="120" y="55" font-size="8">x</text>
    <text x="75" y="15" font-size="8">y</text>
  </svg>
</div>
`;

// 07-p2-5
unit07.levels[2].questions[4].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 160 140" class="w-40 h-36 mx-auto">
    <line x1="10" y1="70" x2="150" y2="70" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="80" y1="10" x2="80" y2="130" stroke="#94a3b8" stroke-width="1.5"/>
    <!-- Line L -->
    <line x1="20" y1="120" x2="140" y2="20" stroke="#be123c" stroke-width="2"/>
    <text x="142" y="18" font-size="9" font-weight="bold" fill="#be123c">L</text>
    <circle cx="50" cy="40" r="3" fill="#0f172a"/><text x="45" y="32" font-size="8">P</text>
    <circle cx="110" cy="40" r="3" fill="#0f172a"/><text x="115" y="38" font-size="8">Q</text>
    <circle cx="50" cy="100" r="3" fill="#0f172a"/><text x="40" y="108" font-size="8">R</text>
    <circle cx="110" cy="100" r="3" fill="#0f172a"/><text x="115" y="108" font-size="8">S</text>
  </svg>
</div>
`;

fs.writeFileSync('./quiz_data/unit07.js', 'module.exports = ' + JSON.stringify(unit07, null, 2) + ';');

// ==========================================
// UPDATE UNIT 08 SVGs (CHARTS & TABLES)
// ==========================================
const unit08 = require('./quiz_data/unit08.js');

// 08-exam-1: 圖(七) 癌症存活率
unit08.levels[0].questions[0].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(七) 各期 3 年存活率長條圖 (部分癌症)】</div>
  <svg viewBox="0 0 280 130" class="w-72 h-36 mx-auto">
    <!-- Axes -->
    <line x1="40" y1="15" x2="40" y2="105" stroke="#334155" stroke-width="1.5"/>
    <line x1="40" y1="105" x2="265" y2="105" stroke="#334155" stroke-width="1.5"/>
    <text x="35" y="20" font-size="8" text-anchor="end">100%</text>
    <text x="35" y="60" font-size="8" text-anchor="end">50%</text>
    <text x="35" y="105" font-size="8" text-anchor="end">0%</text>
    <!-- Lung cancer bars: I(85%), II(55%), III(30%), IV(10%) -->
    <text x="65" y="118" font-size="8" font-weight="bold" text-anchor="middle">肺癌</text>
    <rect x="48" y="30" width="8" height="75" fill="#38bdf8"/>
    <rect x="58" y="55" width="8" height="50" fill="#38bdf8"/>
    <rect x="68" y="78" width="8" height="27" fill="#38bdf8"/>
    <rect x="78" y="96" width="8" height="9" fill="#0284c7"/>
    <!-- Liver cancer bars -->
    <text x="115" y="118" font-size="8" font-weight="bold" text-anchor="middle">肝癌</text>
    <rect x="98" y="40" width="8" height="65" fill="#fb923c"/>
    <rect x="108" y="60" width="8" height="45" fill="#fb923c"/>
    <rect x="118" y="80" width="8" height="25" fill="#fb923c"/>
    <rect x="128" y="93" width="8" height="12" fill="#ea580c"/>
    <!-- Colon cancer bars -->
    <text x="165" y="118" font-size="8" font-weight="bold" text-anchor="middle">結腸直腸癌</text>
    <rect x="148" y="22" width="8" height="83" fill="#4ade80"/>
    <rect x="158" y="32" width="8" height="73" fill="#4ade80"/>
    <rect x="168" y="42" width="8" height="63" fill="#4ade80"/>
    <rect x="178" y="85" width="8" height="20" fill="#16a34a"/>
    <!-- Breast cancer bars -->
    <text x="220" y="118" font-size="8" font-weight="bold" text-anchor="middle">乳癌</text>
    <rect x="203" y="18" width="8" height="87" fill="#f472b6"/>
    <rect x="213" y="24" width="8" height="81" fill="#f472b6"/>
    <rect x="223" y="35" width="8" height="70" fill="#f472b6"/>
    <rect x="233" y="65" width="8" height="40" fill="#db2777"/>
  </svg>
</div>
`;

// 08-exam-3: 表(一) 文旦重量品質雙向表
unit08.levels[0].questions[2].diagramSvg = `
<div class="p-2 text-center overflow-x-auto">
  <div class="text-xs font-bold text-amber-900 mb-1">【表(一) 文旦重量與品質統計表】</div>
  <table class="mx-auto border-collapse border border-amber-300 text-xs bg-white">
    <thead>
      <tr class="bg-amber-100 font-bold">
        <th class="border border-amber-300 px-3 py-1">品質 \\ 重量</th>
        <th class="border border-amber-300 px-3 py-1">小於 400g</th>
        <th class="border border-amber-300 px-3 py-1">400 ~ 600g</th>
        <th class="border border-amber-300 px-3 py-1">大於 600g</th>
        <th class="border border-amber-300 px-3 py-1">合計</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-amber-300 px-3 py-1 font-bold">特級</td>
        <td class="border border-amber-300 px-3 py-1">10</td>
        <td class="border border-amber-300 px-3 py-1">35</td>
        <td class="border border-amber-300 px-3 py-1">5</td>
        <td class="border border-amber-300 px-3 py-1">50</td>
      </tr>
      <tr>
        <td class="border border-amber-300 px-3 py-1 font-bold">優級</td>
        <td class="border border-amber-300 px-3 py-1">15</td>
        <td class="border border-amber-300 px-3 py-1">20</td>
        <td class="border border-amber-300 px-3 py-1">15</td>
        <td class="border border-amber-300 px-3 py-1">50</td>
      </tr>
      <tr class="bg-amber-50 font-bold">
        <td class="border border-amber-300 px-3 py-1">合計</td>
        <td class="border border-amber-300 px-3 py-1">25</td>
        <td class="border border-amber-300 px-3 py-1">55</td>
        <td class="border border-amber-300 px-3 py-1">20</td>
        <td class="border border-amber-300 px-3 py-1">100</td>
      </tr>
    </tbody>
  </table>
</div>
`;

// 08-p2-2: 投籃圓形圖
unit08.levels[1].questions[1].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【投籃進球數圓形圖】</div>
  <svg viewBox="0 0 160 140" class="w-40 h-36 mx-auto">
    <circle cx="80" cy="70" r="50" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <!-- Pie slices: 0球(10%), 1球(20%), 2球(30%), 3球(25%), 4球(10%), 5球(5%) -->
    <path d="M 80,70 L 80,20 A 50 50 0 0 1 127,54 Z" fill="#38bdf8" opacity="0.8"/>
    <path d="M 80,70 L 127,54 A 50 50 0 0 1 115,108 Z" fill="#4ade80" opacity="0.8"/>
    <path d="M 80,70 L 115,108 A 50 50 0 0 1 45,105 Z" fill="#facc15" opacity="0.8"/>
    <path d="M 80,70 L 45,105 A 50 50 0 0 1 35,50 Z" fill="#fb923c" opacity="0.8"/>
    <path d="M 80,70 L 35,50 A 50 50 0 0 1 80,20 Z" fill="#f472b6" opacity="0.8"/>
    <text x="100" y="45" font-size="8" font-weight="bold">1球(20%)</text>
    <text x="105" y="85" font-size="8" font-weight="bold">2球(30%)</text>
    <text x="65" y="105" font-size="8" font-weight="bold">3球(25%)</text>
    <text x="45" y="70" font-size="8" font-weight="bold">0球(15%)</text>
    <text x="55" y="40" font-size="8" font-weight="bold">4,5球(10%)</text>
  </svg>
</div>
`;

fs.writeFileSync('./quiz_data/unit08.js', 'module.exports = ' + JSON.stringify(unit08, null, 2) + ';');

// ==========================================
// UPDATE UNIT 16 SVGs (3D GEOMETRY)
// ==========================================
const unit16 = require('./quiz_data/unit16.js');

// 16-exam-1 (111會考 第四題) - 長方體展開圖
unit16.levels[0].questions[0].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(二) 長方體展開圖 (底面為正方形)】</div>
  <svg viewBox="0 0 200 160" class="w-48 h-40 mx-auto">
    <!-- 4 vertical side rectangles: each width 25, height 100 -->
    <!-- Total width of 4 faces = 100 (represents 12) -->
    <!-- Top & bottom square flaps on face 2: width 25, height 25 -->
    <!-- Total height = 25 + 100 + 25 = 150 (represents 22) -->
    <rect x="50" y="30" width="25" height="100" fill="#fef3c7" stroke="#334155" stroke-width="1.5"/>
    <rect x="75" y="30" width="25" height="100" fill="#fef3c7" stroke="#334155" stroke-width="1.5"/>
    <rect x="100" y="30" width="25" height="100" fill="#fef3c7" stroke="#334155" stroke-width="1.5"/>
    <rect x="125" y="30" width="25" height="100" fill="#fef3c7" stroke="#334155" stroke-width="1.5"/>
    <!-- Top base square -->
    <rect x="75" y="5" width="25" height="25" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>
    <!-- Bottom base square -->
    <rect x="75" y="130" width="25" height="25" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>
    <!-- Dimension arrows -->
    <!-- Width 12 -->
    <line x1="50" y1="20" x2="150" y2="20" stroke="#be123c" stroke-width="1.5"/>
    <text x="100" y="16" font-size="9" font-weight="bold" fill="#be123c" text-anchor="middle">寬 12</text>
    <!-- Height 22 -->
    <line x1="160" y1="5" x2="160" y2="155" stroke="#be123c" stroke-width="1.5"/>
    <text x="175" y="85" font-size="9" font-weight="bold" fill="#be123c">高 22</text>
  </svg>
</div>
`;

// 16-exam-2 (111會考(補) 第六題) - 直三角柱
unit16.levels[0].questions[1].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(二) 直角柱 (底面兩股 3、4，斜邊 5，柱高 4)】</div>
  <svg viewBox="0 0 160 130" class="w-40 h-32 mx-auto">
    <!-- Top triangle: (40,25), (100,25), (40,55) -->
    <polygon points="40,25 100,25 40,55" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>
    <!-- Bottom triangle: (40,75), (100,75), (40,105) -->
    <polygon points="40,75 100,75 40,105" fill="#fef3c7" stroke="#334155" stroke-width="1.5"/>
    <!-- Vertical edges -->
    <line x1="40" y1="25" x2="40" y2="75" stroke="#334155" stroke-width="1.5"/>
    <line x1="100" y1="25" x2="100" y2="75" stroke="#334155" stroke-width="1.5"/>
    <line x1="40" y1="55" x2="40" y2="105" stroke="#334155" stroke-width="1.5"/>
    <text x="68" y="20" font-size="8" font-weight="bold">3</text>
    <text x="30" y="42" font-size="8" font-weight="bold">4</text>
    <text x="75" y="48" font-size="8" font-weight="bold">5</text>
    <text x="108" y="55" font-size="8" font-weight="bold" fill="#be123c">柱高 4</text>
  </svg>
</div>
`;

// 16-exam-3 (113會考 第二題) - 直三角柱展開圖
unit16.levels[0].questions[2].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(一) 直三角柱展開圖】</div>
  <svg viewBox="0 0 180 120" class="w-44 h-28 mx-auto">
    <!-- Middle 3 rectangles: left (乙), center, right (丙) -->
    <rect x="30" y="40" width="35" height="45" fill="#fed7aa" stroke="#334155" stroke-width="1.5"/>
    <text x="47" y="65" font-size="10" font-weight="bold" text-anchor="middle">乙</text>
    <rect x="65" y="40" width="45" height="45" fill="#fef3c7" stroke="#334155" stroke-width="1.5"/>
    <rect x="110" y="40" width="35" height="45" fill="#fed7aa" stroke="#334155" stroke-width="1.5"/>
    <text x="127" y="65" font-size="10" font-weight="bold" text-anchor="middle">丙</text>
    <!-- Top & Bottom triangles on center rectangle: 甲 -->
    <polygon points="65,40 110,40 87,10" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>
    <text x="87" y="30" font-size="10" font-weight="bold" text-anchor="middle" fill="#166534">甲</text>
    <polygon points="65,85 110,85 87,115" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/>
  </svg>
</div>
`;

// 16-exam-4 (115會考 第二題) - 直角柱 ABCDEF
unit16.levels[0].questions[3].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(一) 正三稜柱 \\(ABCDEF\\)】</div>
  <svg viewBox="0 0 160 130" class="w-40 h-32 mx-auto">
    <polygon points="80,15 40,40 120,40" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>
    <polygon points="80,75 40,100 120,100" fill="#fef3c7" stroke="#334155" stroke-width="1.5"/>
    <line x1="80" y1="15" x2="80" y2="75" stroke="#334155" stroke-width="1.5"/>
    <line x1="40" y1="40" x2="40" y2="100" stroke="#334155" stroke-width="1.5"/>
    <line x1="120" y1="40" x2="120" y2="100" stroke="#334155" stroke-width="1.5"/>
    <text x="80" y="10" font-size="9" font-weight="bold" text-anchor="middle">A</text>
    <text x="30" y="42" font-size="9" font-weight="bold">B</text>
    <text x="125" y="42" font-size="9" font-weight="bold">C</text>
    <text x="80" y="90" font-size="9" font-weight="bold" text-anchor="middle">D</text>
    <text x="30" y="105" font-size="9" font-weight="bold">E</text>
    <text x="125" y="105" font-size="9" font-weight="bold">F</text>
  </svg>
</div>
`;

fs.writeFileSync('./quiz_data/unit16.js', 'module.exports = ' + JSON.stringify(unit16, null, 2) + ';');

console.log('All remaining units updated with rich SVGs and tables');
