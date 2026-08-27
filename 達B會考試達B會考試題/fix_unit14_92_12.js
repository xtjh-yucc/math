const fs = require('fs');

const unit14 = require('./quiz_data/unit14.js');

// 14-p4-2 (92 基測 I 第 12 題) in Practice 4
const qIndex = unit14.levels[4].questions.findIndex(q => q.id === "14-p4-2");

if (qIndex !== -1) {
  unit14.levels[4].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-2">【92 基測 I 第 12 題 圖示與各選項】</div>
  <div class="grid grid-cols-2 gap-3 max-w-sm mx-auto">
    <!-- Option A -->
    <div class="border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm">
      <div class="text-xs font-bold text-slate-800 text-left pl-1">(A)</div>
      <svg viewBox="0 0 120 80" class="w-28 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <line x1="15" y1="25" x2="95" y2="25" stroke="#1e293b" stroke-width="1.5"/>
        <text x="98" y="28" font-size="8" font-weight="bold" fill="#0f172a">L₁</text>
        <line x1="15" y1="60" x2="95" y2="50" stroke="#1e293b" stroke-width="1.5"/>
        <text x="98" y="53" font-size="8" font-weight="bold" fill="#0f172a">L₂</text>
        <line x1="45" y1="12" x2="80" y2="72" stroke="#1e293b" stroke-width="1.5"/>
        <text x="82" y="75" font-size="8" font-weight="bold" fill="#0f172a">L</text>
        <text x="44" y="34" font-size="8" font-weight="bold" fill="#be123c">2</text>
        <text x="74" y="48" font-size="8" font-weight="bold" fill="#be123c">1</text>
        <text x="76" y="62" font-size="8" font-weight="bold" fill="#be123c">3</text>
      </svg>
    </div>

    <!-- Option B -->
    <div class="border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm">
      <div class="text-xs font-bold text-slate-800 text-left pl-1">(B)</div>
      <svg viewBox="0 0 120 80" class="w-28 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <line x1="15" y1="25" x2="95" y2="25" stroke="#1e293b" stroke-width="1.5"/>
        <text x="98" y="28" font-size="8" font-weight="bold" fill="#0f172a">L₁</text>
        <line x1="15" y1="60" x2="95" y2="50" stroke="#1e293b" stroke-width="1.5"/>
        <text x="98" y="53" font-size="8" font-weight="bold" fill="#0f172a">L₂</text>
        <line x1="45" y1="12" x2="80" y2="72" stroke="#1e293b" stroke-width="1.5"/>
        <text x="82" y="75" font-size="8" font-weight="bold" fill="#0f172a">L</text>
        <text x="58" y="20" font-size="8" font-weight="bold" fill="#be123c">2</text>
        <text x="58" y="34" font-size="8" font-weight="bold" fill="#be123c">3</text>
        <text x="74" y="48" font-size="8" font-weight="bold" fill="#be123c">1</text>
      </svg>
    </div>

    <!-- Option C -->
    <div class="border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm">
      <div class="text-xs font-bold text-slate-800 text-left pl-1">(C)</div>
      <svg viewBox="0 0 120 80" class="w-28 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <line x1="15" y1="25" x2="95" y2="25" stroke="#1e293b" stroke-width="1.5"/>
        <text x="98" y="28" font-size="8" font-weight="bold" fill="#0f172a">L₁</text>
        <line x1="15" y1="60" x2="95" y2="50" stroke="#1e293b" stroke-width="1.5"/>
        <text x="98" y="53" font-size="8" font-weight="bold" fill="#0f172a">L₂</text>
        <line x1="45" y1="12" x2="80" y2="72" stroke="#1e293b" stroke-width="1.5"/>
        <text x="82" y="75" font-size="8" font-weight="bold" fill="#0f172a">L</text>
        <text x="44" y="34" font-size="8" font-weight="bold" fill="#be123c">2</text>
        <text x="58" y="34" font-size="8" font-weight="bold" fill="#be123c">3</text>
        <text x="74" y="48" font-size="8" font-weight="bold" fill="#be123c">1</text>
      </svg>
    </div>

    <!-- Option D -->
    <div class="border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm">
      <div class="text-xs font-bold text-slate-800 text-left pl-1">(D)</div>
      <svg viewBox="0 0 120 80" class="w-28 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <line x1="15" y1="25" x2="95" y2="25" stroke="#1e293b" stroke-width="1.5"/>
        <text x="98" y="28" font-size="8" font-weight="bold" fill="#0f172a">L₁</text>
        <line x1="15" y1="60" x2="95" y2="50" stroke="#1e293b" stroke-width="1.5"/>
        <text x="98" y="53" font-size="8" font-weight="bold" fill="#0f172a">L₂</text>
        <line x1="45" y1="12" x2="80" y2="72" stroke="#1e293b" stroke-width="1.5"/>
        <text x="82" y="75" font-size="8" font-weight="bold" fill="#0f172a">L</text>
        <text x="58" y="20" font-size="8" font-weight="bold" fill="#be123c">2</text>
        <text x="44" y="34" font-size="8" font-weight="bold" fill="#be123c">3</text>
        <text x="74" y="48" font-size="8" font-weight="bold" fill="#be123c">1</text>
      </svg>
    </div>
  </div>
</div>
`;

  unit14.levels[4].questions[qIndex].explanation = `
1. **同位角**：位在截線 \\(L\\) 同側且在被截直線 \\(L_1、L_2\\) 同側的角。因為 \\(\\angle 1\\) 位於 \\(L_2\\) 上方的右上側，所以 \\(\\angle 1\\) 的同位角 \\(\\angle 2\\) 必須位於 \\(L_1\\) 上方的右上側。<br>
2. **同側內角**：位在兩直線 \\(L_1、L_2\\) 內部且在截線 \\(L\\) 同一側的角。因為 \\(\\angle 1\\) 在截線 \\(L\\) 的右側且在內部，所以 \\(\\angle 1\\) 的同側內角 \\(\\angle 3\\) 必須位於 \\(L_1\\) 下方的右側（兩直線內部）。<br>
綜合上述，正確標示圖為 (B)。故選 (B)。
`;
}

fs.writeFileSync('./quiz_data/unit14.js', 'module.exports = ' + JSON.stringify(unit14, null, 2) + ';');
console.log('Unit 14 question 14-p4-2 (92基測I第12題) updated successfully!');
