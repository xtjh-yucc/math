const fs = require('fs');

const unit07 = require('./quiz_data/unit07.js');

let targetQ = null;
for (const lvl of unit07.levels) {
  for (const q of lvl.questions) {
    if (q.id === "07-p1-8" || (q.source && q.source.includes("103") && q.source.includes("13"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.questionText = "右圖為小杰使用手機內的通訊軟體與小智對話的記錄。根據圖中兩人的對話記錄，若下列有一種走法能從郵局出發走到小杰家，則此走法為何？";

  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <div class="max-w-md mx-auto border-4 border-slate-700 bg-slate-800 rounded-2xl p-2.5 shadow-md text-left">
    <!-- Chat Header -->
    <div class="flex justify-between items-center px-2 py-1 bg-slate-700 rounded-t-lg mb-2 text-white">
      <span class="text-xs font-bold tracking-wider">LINE 對話紀錄</span>
      <span class="text-xs font-bold text-amber-300">小杰</span>
    </div>

    <!-- Chat Body -->
    <div class="space-y-2.5 bg-slate-100 p-2.5 rounded-lg border border-slate-300">
      
      <!-- Bubble 1: 小杰 (Right) -->
      <div class="flex flex-col items-end">
        <span class="text-[10px] text-slate-500 font-bold mr-1">小杰</span>
        <div class="flex items-end gap-1 max-w-[85%]">
          <span class="text-[9px] text-slate-400">09:51</span>
          <div class="bg-emerald-100 text-slate-800 text-xs p-2 rounded-2xl rounded-tr-none border border-emerald-300 font-medium leading-relaxed shadow-sm">
            小智，你下公車之後，往正前方直走 400 公尺後，右轉再直走 300 公尺就到我家了。
          </div>
        </div>
      </div>

      <!-- Bubble 2: 小智 (Left) -->
      <div class="flex flex-col items-start">
        <span class="text-[10px] text-slate-500 font-bold ml-1">小智</span>
        <div class="flex items-end gap-1 max-w-[85%]">
          <div class="bg-white text-slate-800 text-xs p-2 rounded-2xl rounded-tl-none border border-slate-300 font-medium leading-relaxed shadow-sm">
            我依你講的走法走到郵局，不是你家。
          </div>
          <span class="text-[9px] text-slate-400">10:15</span>
        </div>
      </div>

      <!-- Bubble 3: 小杰 (Right) -->
      <div class="flex flex-col items-end">
        <span class="text-[10px] text-slate-500 font-bold mr-1">小杰</span>
        <div class="flex items-end gap-1 max-w-[85%]">
          <span class="text-[9px] text-slate-400">10:16</span>
          <div class="bg-emerald-100 text-slate-800 text-xs p-2 rounded-2xl rounded-tr-none border border-emerald-300 font-medium leading-relaxed shadow-sm">
            你會走到郵局是因為你下公車後朝向東方，要朝向北方才能走到我家。
          </div>
        </div>
      </div>

    </div>

    <!-- Chat Bottom Bar -->
    <div class="flex items-center gap-2 mt-2 px-1">
      <div class="bg-slate-700 text-slate-300 text-xs px-2 py-1 rounded font-bold">+</div>
      <div class="flex-1 bg-white rounded px-2 py-1 text-xs text-slate-400">輸入訊息...</div>
      <div class="bg-emerald-600 text-white text-xs px-2.5 py-1 rounded font-bold">傳送</div>
    </div>
  </div>
</div>
`;

  targetQ.options = [
    { text: "向北直走 700 公尺，再向西直走 100 公尺", isCorrect: true },
    { text: "向北直走 100 公尺，再向東直走 700 公尺", isCorrect: false },
    { text: "向北直走 300 公尺，再向西直走 400 公尺", isCorrect: false },
    { text: "向北直走 400 公尺，再向東直走 300 公尺", isCorrect: false }
  ];

  targetQ.explanation = `
以公車站牌為坐標原點 \\(O(0, 0)\\)，東方為 \\(x\\) 軸正向，北方為 \\(y\\) 軸正向：<br>
1. **求郵局坐標**：<br>
   小智下車後朝東方直走 400 公尺，再右轉（南方）直走 300 公尺抵達郵局：<br>
   \\[
   \\text{郵局坐標} = (400,\\ -300)
   \\]
2. **求小杰家坐標**：<br>
   正確走法是下車後朝北方直走 400 公尺，再右轉（東方）直走 300 公尺抵達小杰家：<br>
   \\[
   \\text{小杰家坐標} = (300,\\ 400)
   \\]
3. **從郵局出發走到小杰家**：<br>
   - \\(x\\) 方向位移：\\(300 - 400 = \\mathbf{-100}\\)（表示**向西直走 100 公尺**）<br>
   - \\(y\\) 方向位移：\\(400 - (-300) = \\mathbf{+700}\\)（表示**向北直走 700 公尺**）<br>
   因此走法為「**向北直走 700 公尺，再向西直走 100 公尺**」。<br>
故選 (A)（或「向北直走 700 公尺，再向西直走 100 公尺」）。
`;
}

fs.writeFileSync('./quiz_data/unit07.js', 'module.exports = ' + JSON.stringify(unit07, null, 2) + ';');
console.log('Unit 07 question 07-p1-8 (103會考第13題) updated successfully!');
