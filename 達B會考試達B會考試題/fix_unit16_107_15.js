const fs = require('fs');

const unit16 = require('./quiz_data/unit16.js');

const qIndex = unit16.levels[1].questions.findIndex(q => q.id === "16-p1-3");

if (qIndex !== -1) {
  unit16.levels[1].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-2">【107 會考 第 15 題 題幹圖形與各選項】</div>
  <div class="flex flex-col md:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">
    
    <!-- Left: Four options (A), (B), (C), (D) -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
      
      <!-- Option (A) -->
      <div class="border border-slate-300 rounded p-1.5 bg-white shadow-sm flex flex-col items-center">
        <div class="text-xs font-bold text-slate-800 self-start pl-1">(A)</div>
        <svg viewBox="0 0 140 105" class="w-36 h-28 mx-auto" xmlns="http://www.w3.org/2000/svg">
          <!-- 3 Lateral Rectangles (x=15..55..73..121, y=32..72) -->
          <rect x="15" y="32" width="40" height="40" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <rect x="55" y="32" width="18" height="40" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <rect x="73" y="32" width="48" height="40" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <!-- Width text -->
          <text x="35" y="42" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">12</text>
          <text x="64" y="42" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">5</text>
          <text x="97" y="42" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">13</text>
          <!-- Top triangle on (A) -->
          <polygon points="73,32 121,32 60,10" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <polyline points="60,10 65,13 62,17" fill="none" stroke="#0f172a" stroke-width="0.9"/>
          <text x="56" y="24" font-size="8" font-weight="bold" fill="#0f172a">5</text>
          <!-- Bottom triangle on (A) -->
          <polygon points="15,72 55,72 50,95" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <polyline points="50,95 47,90 52,88" fill="none" stroke="#0f172a" stroke-width="0.9"/>
          <text x="53" y="90" font-size="8" font-weight="bold" fill="#0f172a">5</text>
        </svg>
      </div>

      <!-- Option (B) -->
      <div class="border border-slate-300 rounded p-1.5 bg-white shadow-sm flex flex-col items-center">
        <div class="text-xs font-bold text-slate-800 self-start pl-1">(B)</div>
        <svg viewBox="0 0 140 105" class="w-36 h-28 mx-auto" xmlns="http://www.w3.org/2000/svg">
          <!-- 3 Lateral Rectangles -->
          <rect x="15" y="32" width="40" height="40" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <rect x="55" y="32" width="18" height="40" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <rect x="73" y="32" width="48" height="40" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <text x="35" y="42" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">12</text>
          <text x="64" y="42" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">5</text>
          <text x="97" y="42" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">13</text>
          <!-- Top triangle on (B) -->
          <polygon points="73,32 121,32 128,12" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <polyline points="121,32 121,26 127,26" fill="none" stroke="#0f172a" stroke-width="0.9"/>
          <text x="127" y="24" font-size="8" font-weight="bold" fill="#0f172a">5</text>
          <!-- Bottom triangle on (B) -->
          <polygon points="73,72 121,72 128,92" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <polyline points="121,72 121,78 127,78" fill="none" stroke="#0f172a" stroke-width="0.9"/>
          <text x="127" y="88" font-size="8" font-weight="bold" fill="#0f172a">5</text>
        </svg>
      </div>

      <!-- Option (C) -->
      <div class="border border-slate-300 rounded p-1.5 bg-white shadow-sm flex flex-col items-center">
        <div class="text-xs font-bold text-slate-800 self-start pl-1">(C)</div>
        <svg viewBox="0 0 140 105" class="w-36 h-28 mx-auto" xmlns="http://www.w3.org/2000/svg">
          <!-- 3 Lateral Rectangles -->
          <rect x="15" y="32" width="40" height="40" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <rect x="55" y="32" width="18" height="40" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <rect x="73" y="32" width="48" height="40" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <text x="35" y="42" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">12</text>
          <text x="64" y="42" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">5</text>
          <text x="97" y="42" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">13</text>
          <!-- Top triangle on (C) -->
          <polygon points="15,32 55,32 55,12" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <polyline points="55,32 50,32 50,27 55,27" fill="none" stroke="#0f172a" stroke-width="0.9"/>
          <text x="60" y="24" font-size="8" font-weight="bold" fill="#0f172a">5</text>
          <!-- Bottom triangle on (C) -->
          <polygon points="73,72 121,72 118,94" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <polyline points="121,72 116,74 118,79" fill="none" stroke="#0f172a" stroke-width="0.9"/>
          <text x="124" y="88" font-size="8" font-weight="bold" fill="#0f172a">5</text>
        </svg>
      </div>

      <!-- Option (D) (Correct) -->
      <div class="border-2 border-emerald-500 rounded p-1.5 bg-emerald-50/40 shadow-sm flex flex-col items-center">
        <div class="text-xs font-bold text-emerald-800 self-start pl-1">(D) ★ 正確展開圖</div>
        <svg viewBox="0 0 140 105" class="w-36 h-28 mx-auto" xmlns="http://www.w3.org/2000/svg">
          <!-- 3 Lateral Rectangles -->
          <rect x="15" y="32" width="40" height="40" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <rect x="55" y="32" width="18" height="40" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <rect x="73" y="32" width="48" height="40" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <text x="35" y="42" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">12</text>
          <text x="64" y="42" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">5</text>
          <text x="97" y="42" font-size="8" font-weight="bold" fill="#0f172a" text-anchor="middle">13</text>
          <!-- Top triangle on (D): attached to 12, vertical leg 5 at boundary -->
          <polygon points="15,32 55,32 55,12" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <polyline points="55,32 50,32 50,27 55,27" fill="none" stroke="#0f172a" stroke-width="0.9"/>
          <text x="60" y="24" font-size="8" font-weight="bold" fill="#0f172a">5</text>
          <!-- Bottom triangle on (D): attached to 13, vertical leg 5 at boundary -->
          <polygon points="73,72 121,72 79,94" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <polyline points="79,94 76,89 81,87" fill="none" stroke="#0f172a" stroke-width="0.9"/>
          <text x="67" y="90" font-size="8" font-weight="bold" fill="#0f172a">5</text>
        </svg>
      </div>

    </div>

    <!-- Right: 圖(七) 3D Right triangular prism -->
    <div class="border border-slate-300 rounded p-3 bg-white shadow-sm flex flex-col items-center">
      <svg viewBox="0 0 150 180" class="w-32 h-40" xmlns="http://www.w3.org/2000/svg">
        <!-- Top base right triangle (15,35)-(70,62)-(120,38) -->
        <polygon points="15,35 70,62 120,38" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Right angle mark on top base -->
        <polyline points="63,58 66,52 73,56" fill="none" stroke="#0f172a" stroke-width="1.2"/>
        
        <!-- Lateral rectangles -->
        <polygon points="15,35 70,62 70,142 15,115" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
        <polygon points="70,62 120,38 120,118 70,142" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
        
        <!-- Dimension arcs & labels -->
        <!-- 12 -->
        <path d="M 15,40 C 35,60 55,68 70,64" fill="none" stroke="#0f172a" stroke-width="1.1"/>
        <text x="40" y="60" font-size="11" font-weight="bold" fill="#0f172a">12</text>
        <!-- 5 -->
        <path d="M 70,64 C 90,58 110,48 120,40" fill="none" stroke="#0f172a" stroke-width="1.1"/>
        <text x="100" y="58" font-size="11" font-weight="bold" fill="#0f172a">5</text>
        <!-- 13 -->
        <path d="M 15,32 C 60,18 90,20 120,35" fill="none" stroke="#0f172a" stroke-width="1.1"/>
        <text x="70" y="24" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">13</text>

        <text x="68" y="168" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 七 )</text>
      </svg>
    </div>
  </div>
</div>
`;

  unit16.levels[1].questions[qIndex].options = [
    { text: "(D)", isCorrect: true },
    { text: "(A)", isCorrect: false },
    { text: "(B)", isCorrect: false },
    { text: "(C)", isCorrect: false }
  ];

  unit16.levels[1].questions[qIndex].explanation = `
直角柱的展開圖由 3 個側面矩形（寬度分別為 12、5、13）與 2 個直角三角形底面（兩股為 5、12，斜邊為 13）組成。<br>
摺疊時：<br>
1. **上方直角三角形**：以邊長 12 的股接在寬度 12 的矩形上方，鉛直邊長 5 的股剛好對齊並貼合寬度 5 的矩形頂邊，斜邊 13 貼合寬度 13 的矩形頂邊。<br>
2. **下方直角三角形**：以斜邊 13 接在寬度 13 的矩形下方，邊長 5 的股剛好貼合寬度 5 的矩形底邊，邊長 12 的股貼合寬度 12 的矩形底邊。<br>
此完全貼合且直角記號正確的展開圖為選項 **(D)**。<br>
故選 (D)。
`;
}

fs.writeFileSync('./quiz_data/unit16.js', 'module.exports = ' + JSON.stringify(unit16, null, 2) + ';');
console.log('Unit 16 question 16-p1-3 (107會考第15題) updated successfully!');
