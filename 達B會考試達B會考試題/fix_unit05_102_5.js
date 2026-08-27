const fs = require('fs');

const unit05 = require('./quiz_data/unit05.js');

let targetQ = null;
for (const lvl of unit05.levels) {
  for (const q of lvl.questions) {
    if (q.id === "05-p2-9" || (q.source && q.source.includes("102") && q.source.includes("5"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.questionText = "右表為服飾店販賣的服飾與原價對照表。某日服飾店舉辦大拍賣，外套依原價打六折出售，襯衫和褲子依原價打八折出售，服飾共賣出 200 件，共得 24000 元。若外套賣出 \\(x\\) 件，則依題意可列出哪一個一元一次方程式？";

  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <div class="inline-block border-2 border-slate-700 rounded-lg overflow-hidden shadow-sm">
    <table class="border-collapse text-center">
      <thead>
        <tr class="bg-slate-100 border-b-2 border-slate-700">
          <th class="py-2 px-6 font-bold text-slate-800 border-r-2 border-slate-700 text-sm">服飾</th>
          <th class="py-2 px-6 font-bold text-slate-800 text-sm">原價（元）</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-300 text-sm font-semibold text-slate-700 bg-white">
        <tr>
          <td class="py-2 px-6 border-r-2 border-slate-700">外套</td>
          <td class="py-2 px-6 font-bold text-amber-900">250</td>
        </tr>
        <tr>
          <td class="py-2 px-6 border-r-2 border-slate-700">襯衫</td>
          <td class="py-2 px-6 font-bold text-amber-900">125</td>
        </tr>
        <tr>
          <td class="py-2 px-6 border-r-2 border-slate-700">褲子</td>
          <td class="py-2 px-6 font-bold text-amber-900">125</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
`;

  targetQ.options = [
    { text: "0.6 × 250x + 0.8 × 125(200 - x) = 24000", isCorrect: true },
    { text: "0.6 × 250x + 0.8 × 125(200 + x) = 24000", isCorrect: false },
    { text: "0.8 × 250x + 0.6 × 250(200 + x) = 24000", isCorrect: false },
    { text: "0.8 × 250x + 0.8 × 125(200 + x) = 24000", isCorrect: false }
  ];

  targetQ.explanation = `
1. **分析各項服飾的折後售價與賣出件數**：<br>
   - **外套**：原價 250 元，打六折售價為 \\(0.6 \\times 250\\) 元；賣出 \\(x\\) 件，收入為 \\(0.6 \\times 250x\\) 元。<br>
   - **襯衫與褲子**：原價皆為 125 元，打八折售價皆為 \\(0.8 \\times 125\\) 元。<br>
     因為總共賣出 200 件服飾，扣除外套 \\(x\\) 件後，襯衫與褲子合計賣出 \\((200 - x)\\) 件，<br>
     襯衫與褲子的總收入為 \\(0.8 \\times 125(200 - x)\\) 元。<br>
2. **列出一元一次方程式**：<br>
   總收入共得 24000 元：<br>
   \\[
   \\mathbf{0.6 \\times 250x + 0.8 \\times 125(200 - x) = 24000}
   \\]
故選 (B)（或「\\(0.6 \\times 250x + 0.8 \\times 125(200 - x) = 24000\\)」）。
`;
}

fs.writeFileSync('./quiz_data/unit05.js', 'module.exports = ' + JSON.stringify(unit05, null, 2) + ';');
console.log('Unit 05 question 05-p2-9 (102基測第5題) updated successfully!');
