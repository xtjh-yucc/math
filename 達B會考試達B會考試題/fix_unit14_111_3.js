const fs = require('fs');

const unit14 = require('./quiz_data/unit14.js');

let targetQ = null;
for (const lvl of unit14.levels) {
  for (const q of lvl.questions) {
    if (q.id === "14-exam-1" || (q.source && q.source.includes("111") && q.source.includes("補") && (q.source.includes("3") || q.source.includes("三")))) {
      targetQ = q;
      break;
    }
  }
}

const svgCode = `
<div class="p-2 text-center">
  <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
    <!-- (A) -->
    <div class="p-3 bg-white rounded-xl border border-slate-200 text-center shadow-sm">
      <div class="font-bold text-slate-800 text-sm mb-1">(A)</div>
      <svg viewBox="0 0 100 85" class="w-24 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <polygon points="50,16 18,72 82,72" fill="none" stroke="#0f172a" stroke-width="1.6"/>
        <!-- Top angle arc 60 deg -->
        <path d="M 45,25 A 10 10 0 0 0 55,25" fill="none" stroke="#0f172a" stroke-width="1"/>
        <text x="50" y="36" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">60°</text>
        <!-- Side lengths 3 -->
        <text x="24" y="44" font-size="12" font-weight="bold" fill="#0f172a">3</text>
        <text x="70" y="44" font-size="12" font-weight="bold" fill="#0f172a">3</text>
      </svg>
    </div>

    <!-- (B) -->
    <div class="p-3 bg-white rounded-xl border border-slate-200 text-center shadow-sm">
      <div class="font-bold text-slate-800 text-sm mb-1">(B)</div>
      <svg viewBox="0 0 100 85" class="w-24 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <polygon points="50,16 18,72 82,72" fill="none" stroke="#0f172a" stroke-width="1.6"/>
        <!-- Left angle arc 60 deg -->
        <path d="M 27,72 A 10 10 0 0 0 23,63" fill="none" stroke="#0f172a" stroke-width="1"/>
        <text x="34" y="67" font-size="10" font-weight="bold" fill="#0f172a">60°</text>
        <!-- Right angle arc 60 deg -->
        <path d="M 73,72 A 10 10 0 0 1 77,63" fill="none" stroke="#0f172a" stroke-width="1"/>
        <text x="66" y="67" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">60°</text>
      </svg>
    </div>

    <!-- (C) -->
    <div class="p-3 bg-white rounded-xl border border-slate-200 text-center shadow-sm">
      <div class="font-bold text-slate-800 text-sm mb-1">(C)</div>
      <svg viewBox="0 0 100 85" class="w-24 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <polygon points="50,16 18,72 82,72" fill="none" stroke="#0f172a" stroke-width="1.6"/>
        <!-- Top angle arc 60 deg -->
        <path d="M 45,25 A 10 10 0 0 0 55,25" fill="none" stroke="#0f172a" stroke-width="1"/>
        <text x="50" y="36" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">60°</text>
        <!-- Left angle arc 60 deg -->
        <path d="M 27,72 A 10 10 0 0 0 23,63" fill="none" stroke="#0f172a" stroke-width="1"/>
        <text x="34" y="67" font-size="10" font-weight="bold" fill="#0f172a">60°</text>
      </svg>
    </div>

    <!-- (D) -->
    <div class="p-3 bg-white rounded-xl border border-slate-200 text-center shadow-sm">
      <div class="font-bold text-slate-800 text-sm mb-1">(D)</div>
      <svg viewBox="0 0 100 85" class="w-24 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <polygon points="50,16 18,72 82,72" fill="none" stroke="#0f172a" stroke-width="1.6"/>
        <!-- Left angle arc 60 deg -->
        <path d="M 27,72 A 10 10 0 0 0 23,63" fill="none" stroke="#0f172a" stroke-width="1"/>
        <text x="34" y="67" font-size="10" font-weight="bold" fill="#0f172a">60°</text>
        <!-- Right side length 3 with measurement arcs -->
        <path d="M 50,16 Q 64,24 64,30" fill="none" stroke="#475569" stroke-width="1"/>
        <path d="M 82,72 Q 80,60 76,54" fill="none" stroke="#475569" stroke-width="1"/>
        <text x="72" y="44" font-size="12" font-weight="bold" fill="#0f172a">3</text>
      </svg>
    </div>
  </div>
</div>
`;

if (targetQ) {
  targetQ.diagramSvg = svgCode;
  targetQ.options = [
    { text: "(D)", isCorrect: true },
    { text: "(B)", isCorrect: false },
    { text: "(A)", isCorrect: false },
    { text: "(C)", isCorrect: false }
  ];

  targetQ.explanation = `
由各圖形給定的條件判斷是否為正三角形：<br>
- **(A)** 兩腰長皆為 3（等腰三角形）且頂角為 \\(60^\\circ\\)，底角為 \\((180^\\circ - 60^\\circ) \\div 2 = 60^\\circ\\)，三個內角皆為 \\(60^\\circ\\)，**必為正三角形**。<br>
- **(B)** 兩底角皆為 \\(60^\\circ\\)，頂角為 \\(180^\\circ - 60^\\circ - 60^\\circ = 60^\\circ\\)，三個內角皆為 \\(60^\\circ\\)，**必為正三角形**。<br>
- **(C)** 頂角為 \\(60^\\circ\\) 且一底角為 \\(60^\\circ\\)，另一底角亦為 \\(60^\\circ\\)，**必為正三角形**。<br>
- **(D)** 僅給出一底角 \\(60^\\circ\\) 及其對邊長度 3（其餘角度與邊長皆未確定），條件不足，**不一定為正三角形**。<br>
故選 (D)（或選項 [C] 對應的「(D)」）。
`;
}

fs.writeFileSync('./quiz_data/unit14.js', 'module.exports = ' + JSON.stringify(unit14, null, 2) + ';');
console.log('Unit 14 question 14-exam-1 (111會考補考第3題) updated successfully!');
