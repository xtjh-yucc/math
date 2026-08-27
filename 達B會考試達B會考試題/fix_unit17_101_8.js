const fs = require('fs');

const unit17 = require('./quiz_data/unit17.js');

let targetQ = null;
for (const lvl of unit17.levels) {
  for (const q of lvl.questions) {
    if (q.id === "17-p1-7" || (q.source && q.source.includes("101") && q.source.includes("8"))) {
      targetQ = q;
      break;
    }
  }
}

const svgCode = `
<div class="p-2 text-center">
  <svg viewBox="0 0 300 120" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Card Frame -->
    <rect x="8" y="6" width="284" height="108" fill="#ffffff" stroke="#0f172a" stroke-width="1.6" rx="4"/>

    <!-- Text content on the left -->
    <text x="18" y="24" font-size="12" font-weight="bold" fill="#0f172a">果凍 ( 一人份 )</text>
    <text x="18" y="41" font-size="11" font-weight="bold" fill="#0f172a">果凍粉<tspan letter-spacing="1">……</tspan>30 克</text>
    <text x="18" y="57" font-size="11" font-weight="bold" fill="#0f172a">砂糖<tspan letter-spacing="1">………</tspan>20 克</text>
    <text x="18" y="73" font-size="11" font-weight="bold" fill="#0f172a">咖啡粉<tspan letter-spacing="1">……</tspan>70 克</text>
    <text x="18" y="90" font-size="11" font-weight="bold" fill="#0f172a">註：砂糖 20 克</text>
    <text x="40" y="104" font-size="11" font-weight="bold" fill="#0f172a">可換成糖漿 6 小匙</text>

    <!-- Dessert Jelly Illustration on the right -->
    <g transform="translate(20, 0)">
      <!-- Outer Plate shadow / rim -->
      <ellipse cx="218" cy="74" rx="42" ry="14" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.3"/>
      <ellipse cx="218" cy="74" rx="34" ry="10" fill="#f8fafc" stroke="#0f172a" stroke-width="1"/>

      <!-- Jelly Body -->
      <path d="M 203,34 L 194,68 A 24 8 0 0 0 242,68 L 233,34 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      
      <!-- Top Cream / Caramel Drip -->
      <path d="M 203,34 Q 218,39 233,34 Q 235,46 231,50 Q 225,42 220,54 Q 214,44 208,48 Q 202,42 203,34 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.2"/>

      <!-- Top Flat Ellipse -->
      <ellipse cx="218" cy="34" rx="15" ry="5.5" fill="#f8fafc" stroke="#0f172a" stroke-width="1.2"/>

      <!-- Cherry / Mint Topping -->
      <circle cx="215" cy="27" r="2.8" fill="#475569" stroke="#0f172a" stroke-width="0.8"/>
      <circle cx="221" cy="28" r="2.8" fill="#475569" stroke="#0f172a" stroke-width="0.8"/>
      <path d="M 218,27 Q 219,20 223,17" fill="none" stroke="#0f172a" stroke-width="1"/>
    </g>
  </svg>
</div>
`;

if (targetQ) {
  targetQ.questionText = "右圖為製作果凍的食譜，傅媽媽想依此食譜內容製作六人份的果凍。若她加入 50 克砂糖後，不足砂糖可依比例換成糖漿，則她需再加幾小匙糖漿？";

  targetQ.diagramSvg = svgCode;

  targetQ.options = [
    { text: "21", isCorrect: true },
    { text: "15", isCorrect: false },
    { text: "18", isCorrect: false },
    { text: "24", isCorrect: false }
  ];

  targetQ.explanation = `
1. **計算製作六人份果凍所需的砂糖總量**：<br>
   根據食譜，1 人份需砂糖 20 克，因此 6 人份需：<br>
   \\[
   20 \\times 6 = \\mathbf{120}\\text{ 克}
   \\]
2. **計算不足的砂糖克數**：<br>
   傅媽媽已加入 50 克砂糖，不足：<br>
   \\[
   120 - 50 = \\mathbf{70}\\text{ 克}
   \\]
3. **依比例換算需添加的糖漿小匙數**：<br>
   由食譜備註可知「砂糖 20 克可換成糖漿 6 小匙」：<br>
   \\[
   70 \\times \\frac{6}{20} = 70 \\times \\frac{3}{10} = \\mathbf{21}\\text{ 小匙}
   \\]
故選 (C)（或選項 [D] 對應的「21」）。
`;
}

fs.writeFileSync('./quiz_data/unit17.js', 'module.exports = ' + JSON.stringify(unit17, null, 2) + ';');
console.log('Unit 17 question 17-p1-7 (101基測第8題) updated successfully!');
