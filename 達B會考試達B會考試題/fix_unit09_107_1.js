const fs = require('fs');

const unit09 = require('./quiz_data/unit09.js');

const qIndex = unit09.levels[1].questions.findIndex(q => q.id === "09-p1-5");

if (qIndex !== -1) {
  unit09.levels[1].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-2">【107 會考 第 1 題 各選項圖形】</div>
  <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-lg mx-auto">
    <!-- Option A: Aquarius (wavy lines) -->
    <div class="border border-amber-300 rounded p-1.5 bg-amber-50/60 shadow-sm flex flex-col items-center">
      <div class="text-xs font-bold text-slate-800 self-start pl-1">(A)</div>
      <svg viewBox="0 0 100 90" class="w-20 h-18 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <path d="M 20,36 C 30,22 40,22 50,36 C 60,50 70,50 80,36" fill="none" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/>
        <path d="M 20,56 C 30,42 40,42 50,56 C 60,70 70,70 80,56" fill="none" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/>
      </svg>
    </div>

    <!-- Option B: Cancer (69) -->
    <div class="border border-amber-300 rounded p-1.5 bg-amber-50/60 shadow-sm flex flex-col items-center">
      <div class="text-xs font-bold text-slate-800 self-start pl-1">(B)</div>
      <svg viewBox="0 0 100 90" class="w-20 h-18 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <!-- 6 part -->
        <circle cx="35" cy="50" r="10" fill="none" stroke="#0f172a" stroke-width="6"/>
        <path d="M 25,50 C 25,28 50,18 70,22" fill="none" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
        <!-- 9 part -->
        <circle cx="65" cy="40" r="10" fill="none" stroke="#0f172a" stroke-width="6"/>
        <path d="M 75,40 C 75,62 50,72 30,68" fill="none" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
      </svg>
    </div>

    <!-- Option C: Scorpio (m with arrow) -->
    <div class="border border-amber-300 rounded p-1.5 bg-amber-50/60 shadow-sm flex flex-col items-center">
      <div class="text-xs font-bold text-slate-800 self-start pl-1">(C)</div>
      <svg viewBox="0 0 100 90" class="w-20 h-18 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <path d="M 18,65 L 18,35 C 18,22 32,22 32,35 L 32,65" fill="none" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
        <path d="M 32,35 C 32,22 46,22 46,35 L 46,65" fill="none" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
        <path d="M 46,35 C 46,22 60,22 60,35 L 60,60 C 60,72 72,70 76,55 L 82,42" fill="none" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
        <!-- Arrow head -->
        <polygon points="85,36 72,40 82,50" fill="#0f172a"/>
      </svg>
    </div>

    <!-- Option D: Pisces (symmetric ♓) -->
    <div class="border border-amber-300 rounded p-1.5 bg-amber-50/60 shadow-sm flex flex-col items-center">
      <div class="text-xs font-bold text-slate-800 self-start pl-1">(D)</div>
      <svg viewBox="0 0 100 90" class="w-20 h-18 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <!-- Left curved arc -->
        <path d="M 38,18 Q 24,45 38,72" fill="none" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/>
        <!-- Right curved arc -->
        <path d="M 62,18 Q 76,45 62,72" fill="none" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/>
        <!-- Middle horizontal line -->
        <line x1="20" y1="45" x2="80" y2="45" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/>
      </svg>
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
各星座符號線對稱性分析：<br>
- **(A) 水瓶座符號**：為兩條平行的波浪線，具有中心對稱性（旋轉 \\(180^\\circ\\) 重合），但沿任何直線對折均無法重合，故不是線對稱圖形。<br>
- **(B) 巨蟹座符號**：具有中心對稱性（旋轉 \\(180^\\circ\\) 重合），但無對稱軸，不是線對稱圖形。<br>
- **(C) 天蠍座符號**：右側帶有箭頭尾巴，左右與上下均不對稱，不是線對稱圖形。<br>
- **(D) 雙魚座符號**：由左右對稱的兩條弧線及中央一條水平橫線組成，具有**水平對稱軸**與**鉛直對稱軸**兩條對稱軸，沿對稱軸對折兩側完全重合，**是線對稱圖形**。<br>
故選 (D)。
`;
}

fs.writeFileSync('./quiz_data/unit09.js', 'module.exports = ' + JSON.stringify(unit09, null, 2) + ';');
console.log('Unit 09 question 09-p1-5 (107會考第1題) updated successfully!');
