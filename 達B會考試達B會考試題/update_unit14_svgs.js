const fs = require('fs');

// ==========================================
// 1. UPDATE UNIT 14 WITH COMPREHENSIVE SVGs
// ==========================================
const unit14 = require('./quiz_data/unit14.js');

// 14-exam-1 (111會考(補) 第三題) - 四個三角形選項圖
unit14.levels[0].questions[0].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-2">【111會考(補) 第3題 四個三角形標示】</div>
  <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
    <div class="p-2 bg-white rounded-xl border border-amber-200 text-center">
      <div class="font-bold text-amber-800 mb-1">(A)</div>
      <svg viewBox="0 0 100 80" class="w-20 h-16 mx-auto">
        <polygon points="50,15 20,70 80,70" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
        <text x="50" y="32" font-size="8" text-anchor="middle" fill="#78350f">60°</text>
        <text x="30" y="45" font-size="8" fill="#78350f">3</text>
        <text x="68" y="45" font-size="8" fill="#78350f">3</text>
      </svg>
    </div>
    <div class="p-2 bg-white rounded-xl border border-amber-200 text-center">
      <div class="font-bold text-amber-800 mb-1">(B)</div>
      <svg viewBox="0 0 100 80" class="w-20 h-16 mx-auto">
        <polygon points="50,15 20,70 80,70" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
        <text x="35" y="65" font-size="8" fill="#78350f">60°</text>
        <text x="65" y="65" font-size="8" text-anchor="end" fill="#78350f">60°</text>
      </svg>
    </div>
    <div class="p-2 bg-white rounded-xl border border-amber-200 text-center">
      <div class="font-bold text-amber-800 mb-1">(C)</div>
      <svg viewBox="0 0 100 80" class="w-20 h-16 mx-auto">
        <polygon points="50,15 20,70 80,70" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
        <text x="50" y="32" font-size="8" text-anchor="middle" fill="#78350f">60°</text>
        <text x="35" y="65" font-size="8" fill="#78350f">60°</text>
      </svg>
    </div>
    <div class="p-2 bg-white rounded-xl border-2 border-rose-400 text-center">
      <div class="font-bold text-rose-800 mb-1">(D) 非正三角形</div>
      <svg viewBox="0 0 100 80" class="w-20 h-16 mx-auto">
        <polygon points="50,15 20,70 80,70" fill="#fee2e2" stroke="#e11d48" stroke-width="1.5"/>
        <text x="35" y="65" font-size="8" fill="#991b1b">60°</text>
        <text x="30" y="45" font-size="8" fill="#991b1b">3</text>
        <text x="68" y="45" font-size="8" fill="#991b1b">3</text>
      </svg>
    </div>
  </div>
</div>
`;

// 14-exam-2 (112會考 第八題) - 梯形 ABCD 與 BD 垂直 CD
unit14.levels[0].questions[1].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(三) 梯形 \\(ABCD\\)】</div>
  <svg viewBox="0 0 240 120" class="w-56 h-28 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Trapezoid vertices: A(80, 20), D(150, 20), B(30, 95), C(210, 95) -->
    <polygon points="80,20 150,20 210,95 30,95" fill="#fef3c7" stroke="#334155" stroke-width="2"/>
    <!-- Diagonal BD -->
    <line x1="30" y1="95" x2="150" y2="20" stroke="#be123c" stroke-width="2"/>
    <!-- Right angle symbol on angle BDC: at (150, 20) between DB and DC -->
    <path d="M 140,26 L 146,36 L 156,30" fill="none" stroke="#be123c" stroke-width="1.5"/>
    <!-- Labels -->
    <text x="75" y="15" font-size="11" font-weight="bold" fill="#0f172a">A</text>
    <text x="155" y="15" font-size="11" font-weight="bold" fill="#0f172a">D</text>
    <text x="18" y="100" font-size="11" font-weight="bold" fill="#0f172a">B</text>
    <text x="215" y="100" font-size="11" font-weight="bold" fill="#0f172a">C</text>
    <!-- Angle ADC label -->
    <text x="125" y="32" font-size="9" font-weight="bold" fill="#b45309">140°</text>
  </svg>
</div>
`;

// 14-exam-3 (112會考大陸考場 第七題) - 圖(二)
unit14.levels[0].questions[2].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(二) 全等三角形 \\(\\triangle ABC \\cong \\triangle ACD\\)】</div>
  <svg viewBox="0 0 200 130" class="w-48 h-32 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Kite shape: A(100, 15), B(45, 65), C(100, 115), D(155, 65) -->
    <polygon points="100,15 45,65 100,115 155,65" fill="#fef3c7" stroke="#334155" stroke-width="1.8"/>
    <line x1="100" y1="15" x2="100" y2="115" stroke="#be123c" stroke-width="1.5" stroke-dasharray="3,3"/>
    <text x="100" y="10" font-size="11" font-weight="bold" text-anchor="middle">A</text>
    <text x="32" y="68" font-size="11" font-weight="bold">B</text>
    <text x="100" y="127" font-size="11" font-weight="bold" text-anchor="middle">C</text>
    <text x="162" y="68" font-size="11" font-weight="bold">D</text>
  </svg>
</div>
`;

// 14-exam-4 (114會考 第五題) - 圖(二)
unit14.levels[0].questions[3].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(二) \\(\\triangle ABC\\) 與線段 \\(\\overline{AD}\\)】</div>
  <svg viewBox="0 0 220 130" class="w-52 h-32 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <polygon points="110,15 30,110 190,110" fill="#fef3c7" stroke="#334155" stroke-width="2"/>
    <line x1="110" y1="15" x2="95" y2="110" stroke="#be123c" stroke-width="1.8"/>
    <text x="110" y="10" font-size="11" font-weight="bold" text-anchor="middle">A</text>
    <text x="18" y="115" font-size="11" font-weight="bold">B</text>
    <text x="92" y="124" font-size="11" font-weight="bold">D</text>
    <text x="195" y="115" font-size="11" font-weight="bold">C</text>
    <text x="100" y="45" font-size="9" fill="#78350f">p</text>
    <text x="120" y="45" font-size="9" fill="#78350f">30°</text>
    <text x="45" y="105" font-size="9" fill="#78350f">q</text>
    <text x="160" y="105" font-size="9" fill="#78350f">70°</text>
    <text x="105" y="102" font-size="9" fill="#be123c">r</text>
  </svg>
</div>
`;

// 14-p1-1
unit14.levels[1].questions[0].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【\\(\\triangle ABC\\) 與內角標示】</div>
  <svg viewBox="0 0 200 130" class="w-48 h-32 mx-auto">
    <polygon points="100,15 30,115 170,115" fill="#fef3c7" stroke="#334155" stroke-width="2"/>
    <line x1="60" y1="72" x2="140" y2="85" stroke="#be123c" stroke-width="1.5"/>
    <text x="100" y="10" font-size="10" font-weight="bold" text-anchor="middle">A</text>
    <text x="20" y="120" font-size="10" font-weight="bold">B</text>
    <text x="175" y="120" font-size="10" font-weight="bold">C</text>
    <text x="50" y="68" font-size="9">D</text>
    <text x="50" y="90" font-size="9">E</text>
    <text x="145" y="65" font-size="9">F</text>
    <text x="145" y="90" font-size="9">G</text>
    <text x="100" y="32" font-size="8" text-anchor="middle">85°</text>
    <text x="45" y="110" font-size="8">65°</text>
    <text x="150" y="110" font-size="8">75°</text>
    <text x="75" y="80" font-size="8">75°</text>
    <text x="120" y="80" font-size="8">y°</text>
    <text x="90" y="95" font-size="8">x°</text>
  </svg>
</div>
`;

// 14-p1-3
unit14.levels[1].questions[2].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 200 130" class="w-48 h-32 mx-auto">
    <!-- Triangle ABC (30-60-90): B(80,110), C(150,110), A(150,20) -->
    <!-- Triangle BDE (45-45-90): B(80,110), D(30,110), E(130,60) -->
    <polygon points="80,110 150,110 150,20" fill="#fef3c7" stroke="#334155" stroke-width="1.8"/>
    <polygon points="80,110 30,110 130,60" fill="#fed7aa" stroke="#ea580c" stroke-width="1.8" opacity="0.85"/>
    <line x1="130" y1="60" x2="150" y2="110" stroke="#be123c" stroke-width="1.8"/>
    <text x="155" y="20" font-size="10" font-weight="bold">A</text>
    <text x="75" y="125" font-size="10" font-weight="bold">B</text>
    <text x="155" y="120" font-size="10" font-weight="bold">C</text>
    <text x="20" y="115" font-size="10" font-weight="bold">D</text>
    <text x="135" y="55" font-size="10" font-weight="bold">E</text>
    <text x="45" y="105" font-size="8">45°</text>
    <text x="145" y="40" font-size="8">30°</text>
  </svg>
</div>
`;

// 14-p1-4
unit14.levels[1].questions[3].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 180 120" class="w-44 h-28 mx-auto">
    <polygon points="90,20 40,95 140,95" fill="#fef3c7" stroke="#334155" stroke-width="1.8"/>
    <!-- Extensions for exterior angles -->
    <line x1="140" y1="95" x2="175" y2="95" stroke="#64748b" stroke-width="1.5" stroke-dasharray="2,2"/>
    <line x1="40" y1="95" x2="90" y2="20" stroke="#334155" stroke-width="1.8"/>
    <line x1="90" y1="20" x2="115" y2="-10" stroke="#64748b" stroke-width="1.5" stroke-dasharray="2,2"/>
    <text x="90" y="15" font-size="10" font-weight="bold" text-anchor="middle">C</text>
    <text x="28" y="100" font-size="10" font-weight="bold">A</text>
    <text x="142" y="108" font-size="10" font-weight="bold">B</text>
    <text x="150" y="90" font-size="9" font-weight="bold" fill="#be123c">∠1</text>
    <text x="102" y="15" font-size="9" font-weight="bold" fill="#be123c">∠2</text>
  </svg>
</div>
`;

// 14-p1-6
unit14.levels[1].questions[5].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 200 100" class="w-48 h-24 mx-auto">
    <line x1="20" y1="80" x2="180" y2="80" stroke="#334155" stroke-width="2"/>
    <text x="185" y="83" font-size="8">地面</text>
    <line x1="40" y1="80" x2="120" y2="20" stroke="#be123c" stroke-width="2.5"/>
    <line x1="150" y1="80" x2="110" y2="15" stroke="#0284c7" stroke-width="2.5"/>
    <text x="125" y="25" font-size="9" font-weight="bold" fill="#be123c">A</text>
    <text x="155" y="60" font-size="9" font-weight="bold" fill="#0284c7">B</text>
    <text x="55" y="75" font-size="8">∠1</text>
    <text x="155" y="75" font-size="8">∠2</text>
    <text x="110" y="38" font-size="8">∠3=110°</text>
  </svg>
</div>
`;

// 14-p1-7
unit14.levels[1].questions[6].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 220 120" class="w-52 h-28 mx-auto">
    <polygon points="120,20 40,95 180,95" fill="#fef3c7" stroke="#334155" stroke-width="1.8"/>
    <line x1="120" y1="20" x2="140" y2="0" stroke="#334155" stroke-width="1.5"/>
    <line x1="140" y1="0" x2="150" y2="95" stroke="#be123c" stroke-width="1.8"/>
    <text x="115" y="15" font-size="10" font-weight="bold">A</text>
    <text x="30" y="100" font-size="10" font-weight="bold">B</text>
    <text x="185" y="100" font-size="10" font-weight="bold">C</text>
    <text x="148" y="108" font-size="10" font-weight="bold">D</text>
    <text x="145" y="0" font-size="10" font-weight="bold">F</text>
    <text x="135" y="55" font-size="10" font-weight="bold">E</text>
  </svg>
</div>
`;

// 14-p1-8
unit14.levels[1].questions[7].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 180 120" class="w-44 h-28 mx-auto">
    <polygon points="90,15 40,105 140,105" fill="#fef3c7" stroke="#334155" stroke-width="1.8"/>
    <line x1="40" y1="105" x2="120" y2="60" stroke="#be123c" stroke-width="1.5"/>
    <line x1="120" y1="60" x2="105" y2="105" stroke="#0891b2" stroke-width="1.5"/>
    <text x="90" y="10" font-size="10" font-weight="bold">A</text>
    <text x="28" y="110" font-size="10" font-weight="bold">B</text>
    <text x="145" y="110" font-size="10" font-weight="bold">C</text>
    <text x="125" y="60" font-size="10" font-weight="bold">D</text>
    <text x="105" y="118" font-size="10" font-weight="bold">E</text>
    <text x="90" y="32" font-size="8">40°</text>
  </svg>
</div>
`;

// 14-p2-1
unit14.levels[2].questions[0].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 200 130" class="w-48 h-32 mx-auto">
    <polygon points="100,15 40,45 45,110 155,110 160,45" fill="#fef3c7" stroke="#334155" stroke-width="1.8"/>
    <polygon points="100,15 45,110 155,110" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>
    <text x="100" y="10" font-size="10" font-weight="bold" text-anchor="middle">A</text>
    <text x="28" y="45" font-size="10" font-weight="bold">B</text>
    <text x="35" y="120" font-size="10" font-weight="bold">C</text>
    <text x="160" y="120" font-size="10" font-weight="bold">D</text>
    <text x="168" y="45" font-size="10" font-weight="bold">E</text>
    <text x="155" y="55" font-size="8">115°</text>
  </svg>
</div>
`;

// 14-p2-4
unit14.levels[2].questions[3].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 200 120" class="w-48 h-28 mx-auto">
    <rect x="50" y="40" width="60" height="60" fill="#fef3c7" stroke="#334155" stroke-width="1.5"/>
    <g transform="translate(50, 40) rotate(20)">
      <rect x="0" y="0" width="60" height="60" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5" opacity="0.8"/>
    </g>
    <text x="45" y="35" font-size="10" font-weight="bold">A</text>
    <text x="38" y="105" font-size="10" font-weight="bold">B</text>
    <text x="115" y="105" font-size="10" font-weight="bold">C</text>
    <text x="115" y="35" font-size="10" font-weight="bold">D</text>
    <text x="120" y="80" font-size="10" font-weight="bold" fill="#be123c">E</text>
    <text x="42" y="25" font-size="8">20°</text>
  </svg>
</div>
`;

// 14-p3-1
unit14.levels[3].questions[0].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 180 120" class="w-44 h-28 mx-auto">
    <polygon points="40,20 40,95 140,95" fill="#fef3c7" stroke="#334155" stroke-width="1.8"/>
    <line x1="90" y1="57" x2="65" y2="20" stroke="#be123c" stroke-width="1.5"/>
    <text x="28" y="20" font-size="10" font-weight="bold">A</text>
    <text x="28" y="100" font-size="10" font-weight="bold">S</text>
    <text x="145" y="100" font-size="10" font-weight="bold">H</text>
    <text x="65" y="15" font-size="10" font-weight="bold">R</text>
    <text x="25" y="60" font-size="8">3</text>
    <text x="95" y="85" font-size="8">5</text>
    <text x="95" y="55" font-size="8" fill="#be123c">L</text>
  </svg>
</div>
`;

// 14-p3-2
unit14.levels[3].questions[1].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 200 120" class="w-48 h-28 mx-auto">
    <polygon points="40,20 100,20 160,95 40,95" fill="#fef3c7" stroke="#334155" stroke-width="1.8"/>
    <text x="28" y="20" font-size="10" font-weight="bold">A</text>
    <text x="105" y="15" font-size="10" font-weight="bold">D</text>
    <text x="28" y="100" font-size="10" font-weight="bold">B</text>
    <text x="165" y="100" font-size="10" font-weight="bold">C</text>
    <text x="70" y="15" font-size="8">5</text>
    <text x="100" y="110" font-size="8">13</text>
  </svg>
</div>
`;

// 14-p4-1
unit14.levels[4].questions[0].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 220 120" class="w-52 h-28 mx-auto">
    <line x1="20" y1="45" x2="200" y2="45" stroke="#334155" stroke-width="1.5"/><text x="205" y="48" font-size="8">L4</text>
    <line x1="20" y1="85" x2="200" y2="85" stroke="#334155" stroke-width="1.5"/><text x="205" y="88" font-size="8">L5</text>
    <line x1="60" y1="15" x2="60" y2="105" stroke="#be123c" stroke-width="1.5"/><text x="60" y="10" font-size="8" text-anchor="middle">L1</text>
    <line x1="110" y1="15" x2="110" y2="105" stroke="#0891b2" stroke-width="1.5"/><text x="110" y="10" font-size="8" text-anchor="middle">L2</text>
    <line x1="160" y1="15" x2="160" y2="105" stroke="#0891b2" stroke-width="1.5"/><text x="160" y="10" font-size="8" text-anchor="middle">L3</text>
    <text x="70" y="40" font-size="8">92°</text>
    <text x="70" y="80" font-size="8">88°</text>
    <text x="120" y="40" font-size="8">92°</text>
    <text x="170" y="80" font-size="8">88°</text>
  </svg>
</div>
`;

fs.writeFileSync('./quiz_data/unit14.js', 'module.exports = ' + JSON.stringify(unit14, null, 2) + ';');
console.log('Unit 14 updated with detailed SVGs');
