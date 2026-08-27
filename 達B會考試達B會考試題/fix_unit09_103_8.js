const fs = require('fs');

const unit09 = require('./quiz_data/unit09.js');

const qIndex = unit09.levels[1].questions.findIndex(q => q.id === "09-p1-3");

if (qIndex !== -1) {
  unit09.levels[1].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-2">【103 會考 第 8 題 題幹圖形與各選項】</div>
  <div class="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
    
    <!-- 1. Question base puzzle piece -->
    <div class="border border-slate-300 rounded p-2 bg-white shadow-sm flex flex-col items-center">
      <div class="text-xs font-bold text-slate-700 mb-1">【原拼圖題目】</div>
      <svg viewBox="0 0 110 110" class="w-24 h-24" xmlns="http://www.w3.org/2000/svg">
        <!-- Top-left square (0,0) to (50,50) -->
        <!-- Outer top line -->
        <line x1="5" y1="5" x2="55" y2="5" stroke="#0f172a" stroke-width="1.5"/>
        <!-- Outer left line -->
        <line x1="5" y1="5" x2="5" y2="105" stroke="#0f172a" stroke-width="1.5"/>
        
        <!-- Right edge of (0,0): tab protruding right -->
        <path d="M 55,5 L 55,22 A 8 8 0 0 1 55,38 L 55,55" fill="none" stroke="#0f172a" stroke-width="1.5"/>
        
        <!-- Bottom line of bottom row -->
        <line x1="5" y1="105" x2="105" y2="105" stroke="#0f172a" stroke-width="1.5"/>
        <!-- Right line of bottom-right square -->
        <line x1="105" y1="105" x2="105" y2="55" stroke="#0f172a" stroke-width="1.5"/>

        <!-- Top edge of (1,1): indentation inward -->
        <path d="M 105,55 L 88,55 A 8 8 0 0 1 72,55 L 55,55" fill="none" stroke="#0f172a" stroke-width="1.5"/>

        <!-- Internal boundary between (0,0) and (0,1) -->
        <path d="M 5,55 L 22,55 A 8 8 0 0 0 38,55 L 55,55" fill="none" stroke="#0f172a" stroke-width="1.2"/>

        <!-- Internal boundary between (0,1) and (1,1) with black semicircle -->
        <line x1="55" y1="55" x2="55" y2="72" stroke="#0f172a" stroke-width="1.2"/>
        <path d="M 55,72 A 8 8 0 0 1 55,88 Z" fill="#0f172a" stroke="#0f172a" stroke-width="1.2"/>
        <line x1="55" y1="88" x2="55" y2="105" stroke="#0f172a" stroke-width="1.2"/>

        <!-- Black solid circle at (0,0) -->
        <circle cx="30" cy="30" r="7.5" fill="#0f172a"/>

        <!-- White hollow circle at (0,1) -->
        <circle cx="30" cy="80" r="7.5" fill="none" stroke="#0f172a" stroke-width="1.5"/>

        <!-- White hollow circle at (1,1) -->
        <circle cx="80" cy="80" r="7.5" fill="none" stroke="#0f172a" stroke-width="1.5"/>
      </svg>
    </div>

    <!-- 2. Four Options (A), (B), (C), (D) -->
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
      <!-- Option A -->
      <div class="border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm flex flex-col items-center">
        <div class="text-xs font-bold text-slate-800 self-start pl-1">(A)</div>
        <svg viewBox="0 0 70 75" class="w-16 h-18" xmlns="http://www.w3.org/2000/svg">
          <!-- Square with left indent and bottom tab -->
          <path d="M 10,5 L 60,5 L 60,55 L 43,55 A 8 8 0 0 1 27,55 L 10,55 L 10,38 A 8 8 0 0 1 10,22 L 10,5 Z" fill="none" stroke="#0f172a" stroke-width="1.5"/>
          <!-- Black bottom tab -->
          <path d="M 27,55 A 8 8 0 0 0 43,55 Z" fill="#0f172a"/>
          <!-- Hollow center circle -->
          <circle cx="35" cy="30" r="7.5" fill="none" stroke="#0f172a" stroke-width="1.5"/>
        </svg>
      </div>

      <!-- Option B -->
      <div class="border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm flex flex-col items-center">
        <div class="text-xs font-bold text-slate-800 self-start pl-1">(B)</div>
        <svg viewBox="0 0 70 75" class="w-16 h-18" xmlns="http://www.w3.org/2000/svg">
          <!-- Square with left indent and bottom tab -->
          <path d="M 10,5 L 60,5 L 60,55 L 43,55 A 8 8 0 0 1 27,55 L 10,55 L 10,38 A 8 8 0 0 1 10,22 L 10,5 Z" fill="none" stroke="#0f172a" stroke-width="1.5"/>
          <!-- Black bottom tab -->
          <path d="M 27,55 A 8 8 0 0 0 43,55 Z" fill="#0f172a"/>
          <!-- Black solid center circle -->
          <circle cx="35" cy="30" r="7.5" fill="#0f172a"/>
        </svg>
      </div>

      <!-- Option C -->
      <div class="border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm flex flex-col items-center">
        <div class="text-xs font-bold text-slate-800 self-start pl-1">(C)</div>
        <svg viewBox="0 0 70 75" class="w-16 h-18" xmlns="http://www.w3.org/2000/svg">
          <!-- Square with left indent and bottom tab -->
          <path d="M 10,5 L 60,5 L 60,55 L 43,55 A 8 8 0 0 1 27,55 L 10,55 L 10,38 A 8 8 0 0 1 10,22 L 10,5 Z" fill="none" stroke="#0f172a" stroke-width="1.5"/>
          <!-- White bottom tab (hollow) -->
          <path d="M 27,55 A 8 8 0 0 0 43,55" fill="none" stroke="#0f172a" stroke-width="1.5"/>
          <!-- Hollow center circle -->
          <circle cx="35" cy="30" r="7.5" fill="none" stroke="#0f172a" stroke-width="1.5"/>
        </svg>
      </div>

      <!-- Option D -->
      <div class="border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm flex flex-col items-center">
        <div class="text-xs font-bold text-slate-800 self-start pl-1">(D)</div>
        <svg viewBox="0 0 70 75" class="w-16 h-18" xmlns="http://www.w3.org/2000/svg">
          <!-- Square with left indent and bottom tab -->
          <path d="M 10,5 L 60,5 L 60,55 L 43,55 A 8 8 0 0 1 27,55 L 10,55 L 10,38 A 8 8 0 0 1 10,22 L 10,5 Z" fill="none" stroke="#0f172a" stroke-width="1.5"/>
          <!-- White bottom tab (hollow) -->
          <path d="M 27,55 A 8 8 0 0 0 43,55" fill="none" stroke="#0f172a" stroke-width="1.5"/>
          <!-- Black solid center circle -->
          <circle cx="35" cy="30" r="7.5" fill="#0f172a"/>
        </svg>
      </div>
    </div>
  </div>
</div>
`;

  unit09.levels[1].questions[qIndex].options = [
    { text: "(A)", isCorrect: false },
    { text: "(B)", isCorrect: false },
    { text: "(C)", isCorrect: false },
    { text: "(D)", isCorrect: true }
  ];

  unit09.levels[1].questions[qIndex].explanation = `
1. **凹凸嵌合分析**：<br>
   缺口位於大正方形的右上角。其左邊界為凸出的半圓弧，故選取的紙片左側必須有**凹進去的半圓弧**；其下邊界為凹進去的半圓弧，故選取的紙片底部必須有**凸出的半圓弧**（四個選項外形均吻合）。<br>
2. **黑色區域線對稱分析**：<br>
   - 大正方形左下與右下的兩圓均為白色圓圈，中央交界處有一個黑色半圓（位於鉛直中軸上，自身左右對稱）。<br>
   - 左上角為實心黑色圓圈，為了使整個大正方形上的黑色區域對稱於中央的**鉛直對稱軸**，右上角（選取的紙片中央）必須為**實心黑色圓圈**（排除 (A)、(C)）。<br>
   - 若紙片下方的凸出半圓為黑色（如選項 (B)），拼上後會在右上與右下交界處多出一個黑色半圓，破壞了鉛直對稱性；因此紙片下方的凸出半圓必須為**白色**（無黑色塗色）。<br>
綜合上述，正確拼片為 **(D)**。故選 (D)。
`;
}

fs.writeFileSync('./quiz_data/unit09.js', 'module.exports = ' + JSON.stringify(unit09, null, 2) + ';');
console.log('Unit 09 question 09-p1-3 (103會考第8題) updated successfully!');
