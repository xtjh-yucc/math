const fs = require('fs');

const unit14 = require('./quiz_data/unit14.js');

// 14-p1-1 (99 基測 II 第 4 題)
const qIndex = unit14.levels[1].questions.findIndex(q => q.id === "14-p1-1");

if (qIndex !== -1) {
  unit14.levels[1].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【99 基測 II 第 4 題 圖示】</div>
  <svg viewBox="0 0 200 200" class="w-48 h-48 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Triangle ABC: A(100, 20), B(45, 180), C(155, 180) -->
    <polygon points="100,20 45,180 155,180" fill="#fef3c7" stroke="#334155" stroke-width="2"/>
    
    <!-- Transversal line 1: DF -->
    <!-- D on AB around (78, 84), F on AC around (122, 84) -->
    <line x1="78" y1="84" x2="122" y2="76" stroke="#334155" stroke-width="1.8"/>

    <!-- Transversal line 2: EG -->
    <!-- E on AB around (62, 130), G on AC around (138, 134) -->
    <line x1="62" y1="130" x2="138" y2="134" stroke="#334155" stroke-width="1.8"/>

    <!-- Vertex Labels -->
    <text x="100" y="14" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">A</text>
    <text x="35" y="190" font-size="11" font-weight="bold" fill="#0f172a">B</text>
    <text x="160" y="190" font-size="11" font-weight="bold" fill="#0f172a">C</text>
    <text x="65" y="86" font-size="10" font-weight="bold" fill="#0f172a">D</text>
    <text x="50" y="133" font-size="10" font-weight="bold" fill="#0f172a">E</text>
    <text x="127" y="78" font-size="10" font-weight="bold" fill="#0f172a">F</text>
    <text x="144" y="136" font-size="10" font-weight="bold" fill="#0f172a">G</text>

    <!-- Angle Labels and Values -->
    <!-- Angle at D inside triangle ADF: x° -->
    <text x="83" y="79" font-size="9" font-weight="bold" fill="#0f172a">x°</text>
    <!-- Angle at F inside triangle ADF: 85° -->
    <text x="105" y="72" font-size="9" font-weight="bold" fill="#0f172a">85°</text>
    <!-- Angle at E inside triangle DEG: 75° -->
    <text x="68" y="125" font-size="9" font-weight="bold" fill="#0f172a">75°</text>
    <!-- Angle at G inside triangle FEG: y° -->
    <text x="125" y="129" font-size="9" font-weight="bold" fill="#0f172a">y°</text>
    <!-- Angle at B: 65° -->
    <text x="54" y="174" font-size="9" font-weight="bold" fill="#0f172a">65°</text>
    <!-- Angle at C: 75° -->
    <text x="136" y="174" font-size="9" font-weight="bold" fill="#0f172a">75°</text>
  </svg>
</div>
`;

  unit14.levels[1].questions[qIndex].explanation = `
在 \\(\\triangle ABC\\) 中，\\(\\angle A = 180^\\circ - 65^\\circ - 75^\\circ = 40^\\circ\\)。<br>
在 \\(\\triangle ADF\\) 中，\\(x = 180^\\circ - \\angle A - 85^\\circ = 180^\\circ - 40^\\circ - 85^\\circ = 55\\)。<br>
在 \\(\\triangle AEG\\) 中，\\(y = 180^\\circ - \\angle A - 75^\\circ = 180^\\circ - 40^\\circ - 75^\\circ = 65\\)。<br>
因此 \\(x + y = 55 + 65 = 120\\)。故選 (B)。
`;
}

fs.writeFileSync('./quiz_data/unit14.js', 'module.exports = ' + JSON.stringify(unit14, null, 2) + ';');
console.log('Unit 14 question 14-p1-1 (99基測II第4題) updated successfully!');
