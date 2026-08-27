const fs = require('fs');

// ==========================================
// UPDATE UNIT 03 SVGs
// ==========================================
const unit03 = require('./quiz_data/unit03.js');
// 03-exam-5: 培養皿與俯視圖 (Page 20)
unit03.levels[0].questions[4].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【培養皿俯視圖】</div>
  <svg viewBox="0 0 160 140" class="w-40 h-36 mx-auto">
    <circle cx="80" cy="70" r="55" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
    <circle cx="58" cy="50" r="16" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
    <text x="58" y="54" font-size="9" font-weight="bold" text-anchor="middle" fill="#78350f">甲</text>
    <circle cx="102" cy="50" r="16" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>
    <text x="102" y="54" font-size="9" font-weight="bold" text-anchor="middle" fill="#9a3412">乙</text>
    <circle cx="58" cy="90" r="16" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="58" y="94" font-size="9" font-weight="bold" text-anchor="middle" fill="#166534">丙</text>
    <circle cx="102" cy="90" r="16" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
    <text x="102" y="94" font-size="9" font-weight="bold" text-anchor="middle" fill="#3730a3">丁</text>
  </svg>
</div>
`;
fs.writeFileSync('./quiz_data/unit03.js', 'module.exports = ' + JSON.stringify(unit03, null, 2) + ';');

// ==========================================
// UPDATE UNIT 04 SVGs
// ==========================================
const unit04 = require('./quiz_data/unit04.js');
// 04-p1-7: 短除法分解質因數
unit04.levels[1].questions[6].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【短除法求質因數分解】</div>
  <div class="inline-block bg-white p-3 rounded-xl border border-amber-300 font-mono text-xs text-left">
    2 ) <u> a </u><br>
    2 ) <u> b </u><br>
    2 ) <u> c </u><br>
    3 ) <u> d </u><br>
    3 ) <u> e </u><br>
    5 ) <u> f </u><br>
    5 ) <u> g </u><br>
    &nbsp;&nbsp;&nbsp;&nbsp; 7
  </div>
</div>
`;
fs.writeFileSync('./quiz_data/unit04.js', 'module.exports = ' + JSON.stringify(unit04, null, 2) + ';');

// ==========================================
// UPDATE UNIT 05 SVGs / CARDS
// ==========================================
const unit05 = require('./quiz_data/unit05.js');
// 05-p1-8: 朵朵披薩屋
unit05.levels[1].questions[7].diagramSvg = `
<div class="p-2 text-center">
  <div class="inline-block bg-rose-50 border-2 border-rose-300 rounded-2xl p-4 max-w-sm text-left shadow-sm">
    <div class="text-rose-900 font-black text-xs sm:text-sm mb-1 text-center">🍕 朵朵披薩屋 外送公告 🍕</div>
    <div class="text-xs text-slate-700 leading-relaxed font-bold">
      • 訂購一個大披薩送 2 罐飲料<br>
      • 每次外送外加外送費 50 元<br>
      • 滿額優惠活動：當次消費總金額可折抵 80 元
    </div>
  </div>
</div>
`;
fs.writeFileSync('./quiz_data/unit05.js', 'module.exports = ' + JSON.stringify(unit05, null, 2) + ';');

// ==========================================
// UPDATE UNIT 09 SVGs (3D BLOCKS & SYMMETRY)
// ==========================================
const unit09 = require('./quiz_data/unit09.js');
// 09-exam-1: 立體積木
unit09.levels[0].questions[0].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(一) 立體積木堆疊與觀察方向】</div>
  <svg viewBox="0 0 180 130" class="w-44 h-32 mx-auto">
    <!-- Isometric block structure -->
    <!-- Base block 1 -->
    <polygon points="50,65 75,50 100,65 75,80" fill="#fed7aa" stroke="#ea580c" stroke-width="1.2"/>
    <polygon points="50,65 50,85 75,100 75,80" fill="#fdba74" stroke="#ea580c" stroke-width="1.2"/>
    <polygon points="100,65 100,85 75,100 75,80" fill="#fb923c" stroke="#ea580c" stroke-width="1.2"/>
    <!-- Top block -->
    <polygon points="50,45 75,30 100,45 75,60" fill="#fed7aa" stroke="#ea580c" stroke-width="1.2"/>
    <polygon points="50,45 50,65 75,80 75,60" fill="#fdba74" stroke="#ea580c" stroke-width="1.2"/>
    <polygon points="100,45 100,65 75,80 75,60" fill="#fb923c" stroke="#ea580c" stroke-width="1.2"/>
    <!-- Right block -->
    <polygon points="100,65 125,50 150,65 125,80" fill="#fed7aa" stroke="#ea580c" stroke-width="1.2"/>
    <polygon points="100,65 100,85 125,100 125,80" fill="#fdba74" stroke="#ea580c" stroke-width="1.2"/>
    <polygon points="150,65 150,85 125,100 125,80" fill="#fb923c" stroke="#ea580c" stroke-width="1.2"/>
    <!-- Viewing arrows -->
    <text x="75" y="120" font-size="9" font-weight="bold" fill="#0284c7" text-anchor="middle">甲 ⬆</text>
    <text x="15" y="80" font-size="9" font-weight="bold" fill="#0284c7">乙 ➔</text>
    <text x="160" y="80" font-size="9" font-weight="bold" fill="#0284c7">⬅ 丙</text>
    <text x="75" y="18" font-size="9" font-weight="bold" fill="#0284c7" text-anchor="middle">丁 ⬇</text>
  </svg>
</div>
`;
// 09-exam-4: 八條等長線段
unit09.levels[0].questions[3].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(一) 八條等長線段與對稱軸】</div>
  <svg viewBox="0 0 160 130" class="w-40 h-32 mx-auto">
    <!-- Star/radial shape of 8 lines from center (80,65) -->
    <line x1="80" y1="20" x2="80" y2="110" stroke="#be123c" stroke-width="1.5" stroke-dasharray="3,3"/>
    <text x="85" y="18" font-size="9" font-weight="bold" fill="#be123c">L (對稱軸)</text>
    <line x1="80" y1="65" x2="35" y2="35" stroke="#334155" stroke-width="2"/><text x="25" y="32" font-size="9">①</text>
    <line x1="80" y1="65" x2="30" y2="65" stroke="#334155" stroke-width="2"/><text x="18" y="68" font-size="9">②</text>
    <line x1="80" y1="65" x2="125" y2="35" stroke="#334155" stroke-width="2"/><text x="132" y="32" font-size="9">③</text>
    <line x1="80" y1="65" x2="130" y2="65" stroke="#334155" stroke-width="2"/><text x="138" y="68" font-size="9">④</text>
  </svg>
</div>
`;
fs.writeFileSync('./quiz_data/unit09.js', 'module.exports = ' + JSON.stringify(unit09, null, 2) + ';');

// ==========================================
// UPDATE UNIT 11 SVGs (PYTHAGOREAN & QUADRILATERALS)
// ==========================================
const unit11 = require('./quiz_data/unit11.js');
// 11-p1-2: 直角三角形 2, 3, a
unit11.levels[1].questions[1].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 140 100" class="w-36 h-28 mx-auto">
    <polygon points="30,20 30,80 110,80" fill="#fef3c7" stroke="#334155" stroke-width="1.8"/>
    <path d="M 30,70 L 40,70 L 40,80" fill="none" stroke="#334155" stroke-width="1.2"/>
    <text x="18" y="55" font-size="9" font-weight="bold">2</text>
    <text x="70" y="93" font-size="9" font-weight="bold">3</text>
    <text x="75" y="45" font-size="9" font-weight="bold" fill="#be123c">a</text>
  </svg>
</div>
`;
// 11-p3-1: 四邊形 ABCD
unit11.levels[3].questions[0].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 160 120" class="w-40 h-30 mx-auto">
    <polygon points="30,30 30,90 130,90 110,30" fill="#fef3c7" stroke="#334155" stroke-width="1.8"/>
    <line x1="30" y1="90" x2="110" y2="30" stroke="#be123c" stroke-width="1.5" stroke-dasharray="2,2"/>
    <text x="20" y="30" font-size="9" font-weight="bold">A</text>
    <text x="20" y="95" font-size="9" font-weight="bold">B</text>
    <text x="135" y="95" font-size="9" font-weight="bold">C</text>
    <text x="115" y="25" font-size="9" font-weight="bold">D</text>
    <text x="65" y="25" font-size="8">2</text>
    <text x="125" y="60" font-size="8">5</text>
    <text x="80" y="102" font-size="8">5</text>
  </svg>
</div>
`;
fs.writeFileSync('./quiz_data/unit11.js', 'module.exports = ' + JSON.stringify(unit11, null, 2) + ';');

// ==========================================
// UPDATE UNIT 13 SVGs (SEQUENCES & PATTERNS)
// ==========================================
const unit13 = require('./quiz_data/unit13.js');
// 13-exam-1: 聖誕樹便利貼
unit13.levels[0].questions[0].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(三) 聖誕樹便利貼排列】</div>
  <svg viewBox="0 0 180 130" class="w-44 h-32 mx-auto">
    <!-- Layer 1: 1, 3, 5 -->
    <rect x="85" y="10" width="10" height="10" fill="#fde047" stroke="#a16207" stroke-width="0.8"/>
    <rect x="75" y="22" width="10" height="10" fill="#fde047" stroke="#a16207" stroke-width="0.8"/>
    <rect x="85" y="22" width="10" height="10" fill="#fde047" stroke="#a16207" stroke-width="0.8"/>
    <rect x="95" y="22" width="10" height="10" fill="#fde047" stroke="#a16207" stroke-width="0.8"/>
    <!-- Layer 2 -->
    <text x="140" y="25" font-size="8" fill="#78350f">第 1 層 (9張)</text>
    <text x="140" y="55" font-size="8" fill="#78350f">第 2 層 (15張)</text>
    <text x="140" y="85" font-size="8" fill="#78350f">第 3 層 (21張)</text>
    <text x="90" y="115" font-size="8" fill="#78350f" text-anchor="middle">... 共 10 層</text>
  </svg>
</div>
`;
// 13-exam-2: 無障礙停車位
unit13.levels[0].questions[1].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(五) 無障礙停車位與共用下車區】</div>
  <svg viewBox="0 0 240 80" class="w-60 h-20 mx-auto">
    <!-- Lower area 150 -->
    <rect x="15" y="20" width="25" height="40" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1"/>
    <text x="27" y="43" font-size="7" text-anchor="middle" fill="#1e3a8a">下車區</text>
    <rect x="40" y="20" width="35" height="40" fill="#fef3c7" stroke="#b45309" stroke-width="1"/>
    <text x="57" y="43" font-size="7" text-anchor="middle">車位1</text>
    <rect x="75" y="20" width="25" height="40" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1"/>
    <text x="87" y="43" font-size="7" text-anchor="middle" fill="#1e3a8a">下車區</text>
    <rect x="100" y="20" width="35" height="40" fill="#fef3c7" stroke="#b45309" stroke-width="1"/>
    <text x="117" y="43" font-size="7" text-anchor="middle">車位2</text>
    <text x="150" y="43" font-size="9" text-anchor="middle">... 20個車位</text>
    <rect x="180" y="20" width="25" height="40" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1"/>
    <text x="192" y="43" font-size="7" text-anchor="middle" fill="#1e3a8a">下車區</text>
    <text x="27" y="14" font-size="7" text-anchor="middle" fill="#be123c">150</text>
    <text x="57" y="14" font-size="7" text-anchor="middle" fill="#be123c">200</text>
  </svg>
</div>
`;
fs.writeFileSync('./quiz_data/unit13.js', 'module.exports = ' + JSON.stringify(unit13, null, 2) + ';');

// ==========================================
// UPDATE UNIT 17 SVGs (PROPORTION & SCALES)
// ==========================================
const unit17 = require('./quiz_data/unit17.js');
// 17-p1-2: 體積比較
unit17.levels[1].questions[1].diagramSvg = `
<div class="p-2 text-center">
  <div class="flex justify-center items-center gap-6">
    <div class="text-center">
      <div class="text-xs font-bold text-amber-900 mb-1">甲 (6 × 3 × 4)</div>
      <svg viewBox="0 0 90 70" class="w-20 h-16 mx-auto">
        <polygon points="10,25 55,25 75,10 30,10" fill="#fed7aa" stroke="#ea580c" stroke-width="1.2"/>
        <rect x="10" y="25" width="45" height="35" fill="#fef3c7" stroke="#b45309" stroke-width="1.2"/>
        <polygon points="55,25 75,10 75,45 55,60" fill="#fdba74" stroke="#ea580c" stroke-width="1.2"/>
      </svg>
    </div>
    <div class="text-center">
      <div class="text-xs font-bold text-amber-900 mb-1">乙 (2 × 3 × 8)</div>
      <svg viewBox="0 0 70 70" class="w-16 h-16 mx-auto">
        <polygon points="10,20 30,20 45,10 25,10" fill="#fed7aa" stroke="#ea580c" stroke-width="1.2"/>
        <rect x="10" y="20" width="20" height="48" fill="#fef3c7" stroke="#b45309" stroke-width="1.2"/>
        <polygon points="30,20 45,10 45,58 30,68" fill="#fdba74" stroke="#ea580c" stroke-width="1.2"/>
      </svg>
    </div>
  </div>
</div>
`;
// 17-p2-8: 數線 x < 12
unit17.levels[2].questions[7].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【數線不等式圖示範例：\\(x < 1\\)】</div>
  <svg viewBox="0 0 200 45" class="w-52 h-12 mx-auto">
    <line x1="15" y1="20" x2="185" y2="20" stroke="#334155" stroke-width="2"/>
    <circle cx="120" cy="20" r="4" fill="#ffffff" stroke="#be123c" stroke-width="2"/>
    <line x1="20" y1="20" x2="116" y2="20" stroke="#be123c" stroke-width="3.5"/>
    <text x="120" y="36" font-size="9" font-weight="bold" text-anchor="middle">1</text>
  </svg>
</div>
`;
fs.writeFileSync('./quiz_data/unit17.js', 'module.exports = ' + JSON.stringify(unit17, null, 2) + ';');

console.log('All unit SVGs comprehensively updated!');
