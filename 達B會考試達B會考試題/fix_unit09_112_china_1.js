const fs = require('fs');

const unit09 = require('./quiz_data/unit09.js');

const qIndex = unit09.levels[0].questions.findIndex(q => q.id === "09-exam-2");

if (qIndex !== -1) {
  unit09.levels[0].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-2">【112 會考大陸考場 第一題 各選項圖形】</div>
  <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-lg mx-auto">
    <!-- Option A -->
    <div class="border border-amber-300 rounded p-1.5 bg-amber-50/60 shadow-sm flex flex-col items-center">
      <div class="text-xs font-bold text-slate-800 self-start pl-1">(A)</div>
      <svg viewBox="0 0 100 90" class="w-20 h-18 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <!-- Top: Rectangle (left) + Square (right) -->
        <rect x="8" y="15" width="48" height="24" fill="none" stroke="#0f172a" stroke-width="2"/>
        <rect x="62" y="15" width="24" height="24" fill="none" stroke="#0f172a" stroke-width="2"/>
        <!-- Bottom: Square (left) + Rectangle (right) -->
        <rect x="8" y="47" width="24" height="24" fill="none" stroke="#0f172a" stroke-width="2"/>
        <rect x="38" y="47" width="48" height="24" fill="none" stroke="#0f172a" stroke-width="2"/>
      </svg>
    </div>

    <!-- Option B -->
    <div class="border border-amber-300 rounded p-1.5 bg-amber-50/60 shadow-sm flex flex-col items-center">
      <div class="text-xs font-bold text-slate-800 self-start pl-1">(B)</div>
      <svg viewBox="0 0 100 90" class="w-20 h-18 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="10" width="14" height="14" fill="none" stroke="#0f172a" stroke-width="2"/>
        <line x1="26" y1="17" x2="82" y2="17" stroke="#0f172a" stroke-width="2"/>

        <rect x="12" y="28" width="14" height="14" fill="none" stroke="#0f172a" stroke-width="2"/>
        <line x1="26" y1="35" x2="68" y2="35" stroke="#0f172a" stroke-width="2"/>

        <rect x="12" y="46" width="14" height="14" fill="none" stroke="#0f172a" stroke-width="2"/>
        <line x1="26" y1="53" x2="50" y2="53" stroke="#0f172a" stroke-width="2"/>

        <rect x="12" y="64" width="14" height="14" fill="none" stroke="#0f172a" stroke-width="2"/>
        <line x1="26" y1="71" x2="82" y2="71" stroke="#0f172a" stroke-width="2"/>
      </svg>
    </div>

    <!-- Option C -->
    <div class="border border-amber-300 rounded p-1.5 bg-amber-50/60 shadow-sm flex flex-col items-center">
      <div class="text-xs font-bold text-slate-800 self-start pl-1">(C)</div>
      <svg viewBox="0 0 100 90" class="w-20 h-18 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="30" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="4,4"/>
        <line x1="50" y1="20" x2="50" y2="50" stroke="#0f172a" stroke-width="3"/>
        <polygon points="50,56 44,46 56,46" fill="#0f172a"/>
        <line x1="50" y1="50" x2="74" y2="50" stroke="#0f172a" stroke-width="3"/>
        <polygon points="80,50 70,44 70,56" fill="#0f172a"/>
      </svg>
    </div>

    <!-- Option D -->
    <div class="border border-amber-300 rounded p-1.5 bg-amber-50/60 shadow-sm flex flex-col items-center">
      <div class="text-xs font-bold text-slate-800 self-start pl-1">(D)</div>
      <svg viewBox="0 0 100 90" class="w-20 h-18 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <path d="M 20,38 C 20,22 45,12 70,22 C 85,28 92,48 88,68 C 84,82 72,85 70,72 C 68,58 60,46 45,46 C 35,46 30,52 24,52 C 18,52 20,44 20,38 Z" fill="none" stroke="#0f172a" stroke-width="2"/>
        <circle cx="28" cy="38" r="3.5" fill="#0f172a"/>
        <circle cx="48" cy="28" r="3.5" fill="#0f172a"/>
        <circle cx="68" cy="38" r="3.5" fill="#0f172a"/>
        <circle cx="78" cy="55" r="3.5" fill="#0f172a"/>
        <circle cx="75" cy="72" r="3.5" fill="#0f172a"/>
      </svg>
    </div>
  </div>
</div>
`;

  unit09.levels[0].questions[qIndex].options = [
    { text: "(A)", isCorrect: false },
    { text: "(B)", isCorrect: false },
    { text: "(C)", isCorrect: true },
    { text: "(D)", isCorrect: false }
  ];

  unit09.levels[0].questions[qIndex].explanation = `
各選項線對稱分析：<br>
- **(A)**：為中心對稱圖形（旋轉 \\(180^\\circ\\) 重合），但無對稱軸，不是線對稱圖形。<br>
- **(B)**：中間兩條線段長度不相等，無水平對稱軸，不是線對稱圖形。<br>
- **(C)**：虛線圓本身對稱於過圓心的任意直線；圓心處的向下箭頭與向右箭頭夾角為 \\(90^\\circ\\)，以夾角的平分線（斜率為 \\(-1\\) 之直線）作為對稱軸對折，向下箭頭與向右箭頭會完全重合，且圓形兩側亦完全重合。因此 **(C) 是線對稱圖形**。<br>
- **(D)**：為彎曲豆狀圖形，內部點分布不對稱，不是線對稱圖形。<br>
故選 (C)。
`;
}

fs.writeFileSync('./quiz_data/unit09.js', 'module.exports = ' + JSON.stringify(unit09, null, 2) + ';');
console.log('Unit 09 question 09-exam-2 (112會考大陸考場第一題) updated successfully!');
