const fs = require('fs');

const unit14 = require('./quiz_data/unit14.js');

// ==========================================
// 1. UPDATE 14-p1-3 (93 基測 I 第 13 題)
// ==========================================
const q3Index = unit14.levels[1].questions.findIndex(q => q.id === "14-p1-3");
if (q3Index !== -1) {
  unit14.levels[1].questions[q3Index].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【93 基測 I 第 13 題 圖示】</div>
  <svg viewBox="0 0 220 140" class="w-56 h-36 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Triangle ABC: Right angle at C(150, 115), A(150, 20), B(95, 115) -->
    <!-- Hypotenuse AB connects (95, 115) to (150, 20) -->
    <!-- Point E on AB around (120, 68) -->
    <!-- Triangle BDE: Right angle at B(95, 115) between BD and BE(along AB) -->
    <!-- D is at (45, 90) -->
    
    <!-- Triangle ABC edges -->
    <line x1="150" y1="20" x2="150" y2="115" stroke="#1e293b" stroke-width="2"/>
    <line x1="95" y1="115" x2="150" y2="115" stroke="#1e293b" stroke-width="2"/>
    <line x1="150" y1="20" x2="95" y2="115" stroke="#1e293b" stroke-width="2"/>

    <!-- Triangle BDE edges -->
    <line x1="95" y1="115" x2="45" y2="90" stroke="#1e293b" stroke-width="2"/>
    <line x1="45" y1="90" x2="120" y2="68" stroke="#1e293b" stroke-width="2"/>

    <!-- Dashed line EC -->
    <line x1="120" y1="68" x2="150" y2="115" stroke="#be123c" stroke-width="1.8" stroke-dasharray="3,3"/>

    <!-- Right angle symbols -->
    <!-- At C -->
    <path d="M 142,115 L 142,107 L 150,107" fill="none" stroke="#1e293b" stroke-width="1.2"/>
    <!-- At B -->
    <path d="M 88,103 L 95,90 L 102,102" fill="none" stroke="#1e293b" stroke-width="1.2"/>

    <!-- Vertex Labels -->
    <text x="150" y="14" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">A</text>
    <text x="157" y="122" font-size="11" font-weight="bold" fill="#0f172a">C</text>
    <text x="92" y="130" font-size="11" font-weight="bold" fill="#0f172a">B</text>
    <text x="108" y="65" font-size="11" font-weight="bold" fill="#0f172a">E</text>
    <text x="32" y="93" font-size="11" font-weight="bold" fill="#0f172a">D</text>

    <!-- Angle Labels -->
    <!-- Angle A = 30° -->
    <path d="M 150,38 A 18 18 0 0 1 141,35" fill="none" stroke="#334155" stroke-width="1.2"/>
    <text x="135" y="42" font-size="8" font-weight="bold" fill="#0f172a">30°</text>

    <!-- Angle D = 45° -->
    <path d="M 60,95 A 16 16 0 0 0 60,86" fill="none" stroke="#334155" stroke-width="1.2"/>
    <text x="63" y="93" font-size="8" font-weight="bold" fill="#0f172a">45°</text>
  </svg>
</div>
`;

  unit14.levels[1].questions[q3Index].explanation = `
在 \\(\\triangle ABC\\) 中：\\(\\angle C = 90^\\circ, \\angle A = 30^\\circ \\implies \\angle ABC = 60^\\circ\\)。<br>
在等腰直角 \\(\\triangle BDE\\) 中：\\(\\angle DBE = 90^\\circ, BD = BE \\implies \\angle BED = 45^\\circ\\)。<br>
因為 \\(\\overline{BE} = \\overline{BD} = \\overline{BC}\\)，且 \\(\\angle EBC = 60^\\circ\\)，所以 \\(\\triangle BCE\\) 為正三角形 \\(\\implies \\angle BEC = 60^\\circ\\)。<br>
因此 \\(\\angle DEC = \\angle BED + \\angle BEC = 45^\\circ + 60^\\circ = 105^\\circ\\)。故選 (B)。
`;
}

// ==========================================
// 2. UPDATE 14-p1-5 (102 試辦會考 II 第 5 題)
// ==========================================
const q5Index = unit14.levels[1].questions.findIndex(q => q.id === "14-p1-5");
if (q5Index !== -1) {
  unit14.levels[1].questions[q5Index].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(二) 銳角三角形 \\(ABC\\) 與外角】</div>
  <svg viewBox="0 0 220 150" class="w-56 h-38 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Lines extending past vertices -->
    <!-- Line 1: AB extended -->
    <line x1="20" y1="135" x2="135" y2="10" stroke="#334155" stroke-width="1.8"/>
    <!-- Line 2: AC extended -->
    <line x1="80" y1="10" x2="185" y2="135" stroke="#334155" stroke-width="1.8"/>
    <!-- Line 3: BC extended -->
    <line x1="15" y1="110" x2="205" y2="110" stroke="#334155" stroke-width="1.8"/>

    <!-- Vertices -->
    <text x="108" y="24" font-size="11" font-weight="bold" fill="#0f172a">A</text>
    <text x="35" y="118" font-size="11" font-weight="bold" fill="#0f172a">B</text>
    <text x="165" y="118" font-size="11" font-weight="bold" fill="#0f172a">C</text>

    <!-- Angle Labels -->
    <!-- Angle 1: at A, exterior between extension of BA and AC -->
    <text x="126" y="22" font-size="10" font-weight="bold" fill="#be123c">∠1</text>
    <!-- Angle 2: at A, exterior between extension of CA and AB -->
    <text x="76" y="22" font-size="10" font-weight="bold" fill="#be123c">∠2</text>
    <!-- Angle 3: at B, exterior to the left -->
    <text x="24" y="98" font-size="10" font-weight="bold" fill="#be123c">∠3</text>
    <!-- Angle 4: at B, exterior below -->
    <text x="32" y="132" font-size="10" font-weight="bold" fill="#be123c">∠4</text>
    <!-- Angle 5: at C, exterior to the right -->
    <text x="180" y="98" font-size="10" font-weight="bold" fill="#be123c">∠5</text>
  </svg>
</div>
`;

  unit14.levels[1].questions[q5Index].explanation = `
銳角三角形 \\(ABC\\) 的三個內角 \\(\\angle A、\\angle B、\\angle C\\) 均小於 \\(90^\\circ\\)。<br>
外角 \\(\\angle 1 = 180^\\circ - \\angle A > 90^\\circ\\)，外角 \\(\\angle 3 = 180^\\circ - \\angle B > 90^\\circ\\)。<br>
兩者相加 \\(\\angle 1 + \\angle 3 > 90^\\circ + 90^\\circ = 180^\\circ > 90^\\circ\\)，故關係式 \\(\\angle 1 + \\angle 3 > 90^\\circ\\) 恆成立。故選 (A)。
`;
}

fs.writeFileSync('./quiz_data/unit14.js', 'module.exports = ' + JSON.stringify(unit14, null, 2) + ';');
console.log('Unit 14 questions 14-p1-3 and 14-p1-5 updated successfully!');
