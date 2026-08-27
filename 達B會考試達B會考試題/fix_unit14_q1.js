const fs = require('fs');

const unit14 = require('./quiz_data/unit14.js');

// Fix 14-exam-1
unit14.levels[0].questions[0] = {
  id: "14-exam-1",
  source: "111會考(補) 第三題",
  questionText: "已知下列四個三角形中有一個不是正三角形，根據圖中標示的邊長與角度，判斷哪一個不是正三角形？",
  diagramSvg: `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-2">【111會考(補) 第3題 四個三角形標示】</div>
  <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
    <div class="p-2 bg-white rounded-xl border border-amber-200 text-center shadow-sm">
      <div class="font-bold text-amber-900 mb-1">(A)</div>
      <svg viewBox="0 0 100 80" class="w-20 h-16 mx-auto">
        <polygon points="50,15 20,70 80,70" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
        <text x="50" y="32" font-size="8" text-anchor="middle" fill="#78350f">60°</text>
        <text x="28" y="45" font-size="8" fill="#78350f">3</text>
        <text x="68" y="45" font-size="8" fill="#78350f">3</text>
      </svg>
    </div>
    <div class="p-2 bg-white rounded-xl border border-amber-200 text-center shadow-sm">
      <div class="font-bold text-amber-900 mb-1">(B)</div>
      <svg viewBox="0 0 100 80" class="w-20 h-16 mx-auto">
        <polygon points="50,15 20,70 80,70" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
        <text x="35" y="65" font-size="8" fill="#78350f">60°</text>
        <text x="65" y="65" font-size="8" text-anchor="end" fill="#78350f">60°</text>
      </svg>
    </div>
    <div class="p-2 bg-white rounded-xl border border-amber-200 text-center shadow-sm">
      <div class="font-bold text-amber-900 mb-1">(C)</div>
      <svg viewBox="0 0 100 80" class="w-20 h-16 mx-auto">
        <polygon points="50,15 20,70 80,70" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
        <text x="50" y="32" font-size="8" text-anchor="middle" fill="#78350f">60°</text>
        <text x="35" y="65" font-size="8" fill="#78350f">60°</text>
      </svg>
    </div>
    <div class="p-2 bg-white rounded-xl border border-amber-200 text-center shadow-sm">
      <div class="font-bold text-amber-900 mb-1">(D)</div>
      <svg viewBox="0 0 100 80" class="w-20 h-16 mx-auto">
        <polygon points="50,15 20,70 80,70" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
        <text x="35" y="65" font-size="8" fill="#78350f">60°</text>
        <!-- Left leg has NO length label -->
        <text x="68" y="45" font-size="8" fill="#78350f">3</text>
        <text x="50" y="78" font-size="8" text-anchor="middle" fill="#78350f">3</text>
      </svg>
    </div>
  </div>
</div>
`,
  options: [
    { text: "(A)", isCorrect: false },
    { text: "(B)", isCorrect: false },
    { text: "(C)", isCorrect: false },
    { text: "(D)", isCorrect: true }
  ],
  explanation: "由各圖形條件判斷：<br>(A) 兩腰長皆為 3 且頂角 60°，底角為 \\((180^\\circ - 60^\\circ) \\div 2 = 60^\\circ\\)，三內角皆 60°，為正三角形。<br>(B) 兩底角皆為 60°，頂角為 \\(180^\\circ - 60^\\circ - 60^\\circ = 60^\\circ\\)，三內角皆 60°，為正三角形。<br>(C) 頂角 60° 且一底角 60°，另一底角亦為 60°，為正三角形。<br>(D) 僅給出一底角 60°、底邊長 3 及右邊腰長 3（左邊腰長未給定），此為 \\(\\text{SSA}\\) 條件，不能保證為正三角形。故選 (D)。"
};

fs.writeFileSync('./quiz_data/unit14.js', 'module.exports = ' + JSON.stringify(unit14, null, 2) + ';');
console.log('Unit 14 question 14-exam-1 corrected successfully!');
