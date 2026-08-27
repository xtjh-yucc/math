const fs = require('fs');

const unit09 = require('./quiz_data/unit09.js');

const qIndex = unit09.levels[1].questions.findIndex(q => q.id === "09-p1-1");

if (qIndex !== -1) {
  unit09.levels[1].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-2">【96 基測 I 第 10 題 題幹圖形與各選項】</div>
  <div class="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">
    
    <!-- 1. Question base diagram -->
    <div class="border border-slate-300 rounded p-2 bg-white shadow-sm flex flex-col items-center">
      <div class="text-xs font-bold text-slate-700 mb-1">【原風箏圖案】</div>
      <svg viewBox="0 0 100 100" class="w-22 h-22" xmlns="http://www.w3.org/2000/svg">
        <!-- Square -->
        <rect x="10" y="10" width="80" height="80" fill="none" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Diagonal line from (10,90) to (90,10) -->
        <line x1="10" y1="90" x2="90" y2="10" stroke="#0f172a" stroke-width="1.5"/>
        <!-- Inverted triangle in upper-left -->
        <polygon points="25,22 55,22 40,52" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      </svg>
    </div>

    <!-- 2. Four Options (A), (B), (C), (D) -->
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
      <!-- Option A -->
      <div class="border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm flex flex-col items-center">
        <div class="text-xs font-bold text-slate-800 self-start pl-1">(A)</div>
        <svg viewBox="0 0 100 100" class="w-18 h-18" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="80" height="80" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="10" y1="90" x2="90" y2="10" stroke="#0f172a" stroke-width="1.5"/>
          <polygon points="25,22 55,22 40,52" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Upright triangle below -->
          <polygon points="48,78 78,78 63,48" fill="none" stroke="#0f172a" stroke-width="1.8"/>
        </svg>
      </div>

      <!-- Option B -->
      <div class="border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm flex flex-col items-center">
        <div class="text-xs font-bold text-slate-800 self-start pl-1">(B)</div>
        <svg viewBox="0 0 100 100" class="w-18 h-18" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="80" height="80" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="10" y1="90" x2="90" y2="10" stroke="#0f172a" stroke-width="1.5"/>
          <polygon points="25,22 55,22 40,52" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Inverted triangle below -->
          <polygon points="48,48 78,48 63,78" fill="none" stroke="#0f172a" stroke-width="1.8"/>
        </svg>
      </div>

      <!-- Option C (Correct) -->
      <div class="border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm flex flex-col items-center">
        <div class="text-xs font-bold text-slate-800 self-start pl-1">(C)</div>
        <svg viewBox="0 0 100 100" class="w-18 h-18" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="80" height="80" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="10" y1="90" x2="90" y2="10" stroke="#0f172a" stroke-width="1.5"/>
          <polygon points="25,22 55,22 40,52" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Reflected left-pointing triangle below -->
          <polygon points="78,45 78,75 48,60" fill="none" stroke="#0f172a" stroke-width="1.8"/>
        </svg>
      </div>

      <!-- Option D -->
      <div class="border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm flex flex-col items-center">
        <div class="text-xs font-bold text-slate-800 self-start pl-1">(D)</div>
        <svg viewBox="0 0 100 100" class="w-18 h-18" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="80" height="80" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="10" y1="90" x2="90" y2="10" stroke="#0f172a" stroke-width="1.5"/>
          <polygon points="25,22 55,22 40,52" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Tilted triangle below -->
          <polygon points="56,76 82,62 66,42" fill="none" stroke="#0f172a" stroke-width="1.8"/>
        </svg>
      </div>
    </div>
  </div>
</div>
`;

  unit09.levels[1].questions[qIndex].options = [
    { text: "(A)", isCorrect: false },
    { text: "(B)", isCorrect: false },
    { text: "(C)", isCorrect: true },
    { text: "(D)", isCorrect: false }
  ];

  unit09.levels[1].questions[qIndex].explanation = `
對稱軸為自「左下角至右上角」的對角線：<br>
1. 上方三角形的**水平頂邊**（平行於正方形頂部）經過對稱軸對折後，會對應到**垂直右側邊**（平行於正方形右側）。<br>
2. 上方三角形的**朝下頂點**經過對稱軸對折後，會對應到**朝左頂點**（指向對角線）。<br>
因此在對角線下方鏡像畫出的三角形，其底邊為鉛直靠右、頂點朝左指向對角線，如選項 **(C)** 所示。<br>
故選 (C)。
`;
}

fs.writeFileSync('./quiz_data/unit09.js', 'module.exports = ' + JSON.stringify(unit09, null, 2) + ';');
console.log('Unit 09 question 09-p1-1 (96基測I第10題) updated successfully!');
