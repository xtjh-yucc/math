const fs = require('fs');

const unit05 = require('./quiz_data/unit05.js');

let targetQ = null;
for (const lvl of unit05.levels) {
  for (const q of lvl.questions) {
    if (q.id === "05-p2-8" || (q.source && q.source.includes("102") && q.source.includes("13"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.questionText = "附圖表示小勳到商店購買 2 個單價相同的布丁和 10 根單價相同的棒棒糖的經過。根據附圖，判斷布丁和棒棒糖的單價相差多少元？";

  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5 max-w-2xl mx-auto">
    <!-- Panel 1 -->
    <div class="border-2 border-slate-700 rounded-lg p-2.5 bg-slate-50 flex flex-col justify-between shadow-sm">
      <div class="bg-white border-2 border-slate-700 rounded-xl p-2 text-xs font-bold text-slate-800 relative mb-3 shadow-sm">
        「我要 2 個布丁<br>和 10 根棒棒糖。」
        <div class="absolute -bottom-2 left-6 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-slate-700"></div>
      </div>
      <div class="py-2">
        <svg viewBox="0 0 100 60" class="w-28 h-16 mx-auto" xmlns="http://www.w3.org/2000/svg">
          <!-- Counter -->
          <rect x="50" y="25" width="45" height="30" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
          <!-- Clerk (right) -->
          <circle cx="75" cy="15" r="7" fill="#fed7aa" stroke="#334155" stroke-width="1.2"/>
          <path d="M 68,12 Q 75,6 82,12" fill="#1e293b"/>
          <path d="M 67,23 L 83,23 L 80,35 L 70,35 Z" fill="#3b82f6" stroke="#334155" stroke-width="1"/>
          <!-- Xiao-Xun (left) -->
          <circle cx="25" cy="20" r="7" fill="#fed7aa" stroke="#334155" stroke-width="1.2"/>
          <path d="M 18,17 Q 25,10 32,17" fill="#1e293b"/>
          <path d="M 18,28 L 32,28 L 30,50 L 20,50 Z" fill="#64748b" stroke="#334155" stroke-width="1"/>
        </svg>
      </div>
      <div class="text-xs font-bold text-slate-500">【購買需求】</div>
    </div>

    <!-- Panel 2 -->
    <div class="border-2 border-slate-700 rounded-lg p-2.5 bg-slate-50 flex flex-col justify-between shadow-sm">
      <div class="bg-white border-2 border-slate-700 rounded-xl p-2 text-xs font-bold text-slate-800 relative mb-3 shadow-sm">
        「謝謝！這是您要的 2 個布丁和 10 根棒棒糖，<span class="text-amber-800 font-extrabold">總共 200 元！</span>」
        <div class="absolute -bottom-2 right-6 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-slate-700"></div>
      </div>
      <div class="py-2">
        <svg viewBox="0 0 100 60" class="w-28 h-16 mx-auto" xmlns="http://www.w3.org/2000/svg">
          <!-- Counter -->
          <rect x="25" y="25" width="50" height="30" fill="#cbd5e1" stroke="#334155" stroke-width="1.5"/>
          <!-- 2 Puddings on counter -->
          <polygon points="35,25 43,25 41,20 37,20" fill="#f59e0b" stroke="#334155" stroke-width="0.8"/>
          <polygon points="45,25 53,25 51,20 47,20" fill="#f59e0b" stroke="#334155" stroke-width="0.8"/>
          <!-- Lollipops on counter -->
          <circle cx="58" cy="20" r="2.5" fill="#ef4444" stroke="#334155" stroke-width="0.7"/>
          <circle cx="64" cy="20" r="2.5" fill="#10b981" stroke="#334155" stroke-width="0.7"/>
          <!-- Clerk (right) -->
          <circle cx="85" cy="15" r="6" fill="#fed7aa" stroke="#334155" stroke-width="1.2"/>
          <path d="M 78,22 L 92,22 L 90,35 L 80,35 Z" fill="#3b82f6" stroke="#334155" stroke-width="1"/>
          <!-- Xiao-Xun (left) -->
          <circle cx="15" cy="20" r="6" fill="#fed7aa" stroke="#334155" stroke-width="1.2"/>
          <path d="M 10,27 L 20,27 L 18,50 L 12,50 Z" fill="#64748b" stroke="#334155" stroke-width="1"/>
        </svg>
      </div>
      <div class="text-xs font-bold text-amber-800">【結帳 200 元】</div>
    </div>

    <!-- Panel 3 -->
    <div class="border-2 border-slate-700 rounded-lg p-2.5 bg-slate-50 flex flex-col justify-between shadow-sm">
      <div class="bg-white border-2 border-slate-700 rounded-xl p-2 text-xs font-bold text-slate-800 relative mb-3 shadow-sm">
        「小朋友，我錢算錯了，<span class="text-rose-600 font-extrabold">我多算 2 根棒棒糖的錢，我退還你 20 元。</span>」
        <div class="absolute -bottom-2 right-6 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-slate-700"></div>
      </div>
      <div class="py-2">
        <svg viewBox="0 0 100 60" class="w-28 h-16 mx-auto" xmlns="http://www.w3.org/2000/svg">
          <!-- Xiao-Xun with bag -->
          <circle cx="28" cy="20" r="6.5" fill="#fed7aa" stroke="#334155" stroke-width="1.2"/>
          <path d="M 22,27 L 34,27 L 32,50 L 24,50 Z" fill="#64748b" stroke="#334155" stroke-width="1"/>
          <rect x="33" y="32" width="7" height="9" rx="1.5" fill="#ffffff" stroke="#334155" stroke-width="1"/>
          <!-- Clerk running to return $20 -->
          <circle cx="70" cy="17" r="6.5" fill="#fed7aa" stroke="#334155" stroke-width="1.2"/>
          <path d="M 64,24 L 78,22 L 82,42 L 72,44 Z" fill="#3b82f6" stroke="#334155" stroke-width="1"/>
          <line x1="64" y1="28" x2="48" y2="28" stroke="#334155" stroke-width="1.5"/>
          <circle cx="45" cy="28" r="3" fill="#fbbf24" stroke="#d97706" stroke-width="0.8"/>
        </svg>
      </div>
      <div class="text-xs font-bold text-rose-600">【多算2根退20元】</div>
    </div>
  </div>
</div>
`;

  targetQ.options = [
    { text: "30 元", isCorrect: true },
    { text: "20 元", isCorrect: false },
    { text: "40 元", isCorrect: false },
    { text: "50 元", isCorrect: false }
  ];

  targetQ.explanation = `
1. **求棒棒糖單價**：<br>
   店員多算了 2 根棒棒糖的錢，退還 20 元：<br>
   \\[
   2 \\times \\text{棒棒糖單價} = 20 \\implies \\text{棒棒糖單價} = 20 \\div 2 = \\mathbf{10}\\text{ 元}
   \\]
2. **求布丁單價**：<br>
   店員原先收 200 元，退還 20 元後，小勳實際應付金額為：<br>
   \\[
   200 - 20 = 180\\text{ 元}
   \\]
   這 180 元包含「2 個布丁 ＋ 10 根棒棒糖」：<br>
   \\[
   2 \\times \\text{布丁單價} + 10 \\times 10 = 180
   \\]
   \\[
   2 \\times \\text{布丁單價} = 180 - 100 = 80 \\implies \\text{布丁單價} = \\mathbf{40}\\text{ 元}
   \\]
3. **計算單價差額**：<br>
   \\[
   40 - 10 = \\mathbf{30}\\text{ 元}
   \\]
故選 (B)（或「30 元」）。
`;
}

fs.writeFileSync('./quiz_data/unit05.js', 'module.exports = ' + JSON.stringify(unit05, null, 2) + ';');
console.log('Unit 05 question 05-p2-8 (102基測第13題) updated successfully!');
