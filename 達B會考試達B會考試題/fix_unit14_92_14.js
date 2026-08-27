const fs = require('fs');

const unit14 = require('./quiz_data/unit14.js');

// 14-p3-1 (92 基測 II 第 14 題) in Practice 3
const qIndex = unit14.levels[3].questions.findIndex(q => q.id === "14-p3-1");

if (qIndex !== -1) {
  unit14.levels[3].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【92 基測 II 第 14 題 圖示】</div>
  <svg viewBox="0 0 240 160" class="w-60 h-40 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Triangle ASH: A(50, 40), S(50, 120), H(185, 40) -->
    <polygon points="50,40 50,120 185,40" fill="#fef3c7" stroke="#1e293b" stroke-width="2"/>

    <!-- Right angle square at A(50, 40) -->
    <path d="M 50,52 L 62,52 L 62,40" fill="none" stroke="#1e293b" stroke-width="1.2"/>

    <!-- Perpendicular bisector L: passing through R(90, 40) and midpoint M(117, 80) -->
    <!-- Extended from (78, 18) to (135, 115) -->
    <line x1="78" y1="18" x2="135" y2="115" stroke="#1e293b" stroke-width="1.8"/>

    <!-- Right angle mark at M on hypotenuse SH -->
    <path d="M 112,71 L 119,67 L 124,75" fill="none" stroke="#1e293b" stroke-width="1.2"/>

    <!-- Vertex Labels -->
    <text x="35" y="44" font-size="11" font-weight="bold" fill="#0f172a">A</text>
    <text x="35" y="125" font-size="11" font-weight="bold" fill="#0f172a">S</text>
    <text x="190" y="38" font-size="11" font-weight="bold" fill="#0f172a">H</text>
    <text x="90" y="32" font-size="11" font-weight="bold" fill="#0f172a">R</text>
    <text x="140" y="122" font-size="11" font-weight="bold" fill="#0f172a">L</text>

    <!-- Dimension labels -->
    <text x="38" y="85" font-size="10" font-weight="bold" fill="#0f172a">3</text>
    <text x="110" y="98" font-size="10" font-weight="bold" fill="#0f172a">5</text>
  </svg>
</div>
`;

  unit14.levels[3].questions[qIndex].explanation = `
在直角 \\(\\triangle ASH\\) 中：\\(\\overline{AH} = \\sqrt{5^2 - 3^2} = 4\\)。<br>
設 \\(\\overline{RH} = x\\)，因為點 \\(R\\) 在 \\(\\overline{SH}\\) 的中垂線上，所以 \\(\\overline{RS} = \\overline{RH} = x\\)，\\(\\overline{AR} = 4 - x\\)。<br>
在直角 \\(\\triangle ASR\\) 中利用畢氏定理：<br>
\\(\\overline{AS}^2 + \\overline{AR}^2 = \\overline{RS}^2 \\implies 3^2 + (4 - x)^2 = x^2\\)<br>
\\(9 + 16 - 8x + x^2 = x^2 \\implies 8x = 25 \\implies x = \\frac{25}{8}\\)。故選 (C)。
`;
}

fs.writeFileSync('./quiz_data/unit14.js', 'module.exports = ' + JSON.stringify(unit14, null, 2) + ';');
console.log('Unit 14 question 14-p3-1 (92基測II第14題) updated successfully!');
