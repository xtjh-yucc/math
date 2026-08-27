const fs = require('fs');

const unit14 = require('./quiz_data/unit14.js');

const qIndex = unit14.levels[1].questions.findIndex(q => q.id === "14-p1-5");

if (qIndex !== -1) {
  unit14.levels[1].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(二) 銳角三角形 \\(ABC\\) 與角 1、2、3、4、5】</div>
  <svg viewBox="0 0 220 160" class="w-56 h-40 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Extended line AB: from (25, 150) to (115, 10) -->
    <line x1="25" y1="150" x2="115" y2="10" stroke="#1e293b" stroke-width="2"/>
    
    <!-- Extended line AC: from (75, 10) to (175, 150) -->
    <line x1="75" y1="10" x2="175" y2="150" stroke="#1e293b" stroke-width="2"/>

    <!-- Extended line BC: from (15, 118) to (195, 118) -->
    <line x1="15" y1="118" x2="195" y2="118" stroke="#1e293b" stroke-width="2"/>

    <!-- Vertices -->
    <!-- A at (95, 41) -->
    <text x="82" y="38" font-size="12" font-weight="bold" fill="#0f172a">A</text>
    <!-- B at (51, 118) -->
    <text x="54" y="136" font-size="12" font-weight="bold" fill="#0f172a">B</text>
    <!-- C at (152, 118) -->
    <text x="160" y="112" font-size="12" font-weight="bold" fill="#0f172a">C</text>

    <!-- Angle Labels -->
    <!-- Angle 1: Interior angle at A -->
    <text x="92" y="58" font-size="10" font-weight="bold" fill="#0f172a">1</text>

    <!-- Angle 2: Interior angle at B -->
    <text x="63" y="113" font-size="10" font-weight="bold" fill="#0f172a">2</text>

    <!-- Angle 3: Interior angle at C -->
    <text x="140" y="113" font-size="10" font-weight="bold" fill="#0f172a">3</text>

    <!-- Angle 4: Exterior angle at B (upper left) -->
    <text x="36" y="110" font-size="10" font-weight="bold" fill="#0f172a">4</text>

    <!-- Angle 5: Exterior angle at B (lower left) -->
    <text x="28" y="134" font-size="10" font-weight="bold" fill="#0f172a">5</text>
  </svg>
</div>
`;

  unit14.levels[1].questions[qIndex].explanation = `
\\(\\triangle ABC\\) 為銳角三角形，三內角均小於 \\(90^\\circ\\)，即 \\(\\angle 1 < 90^\\circ, \\angle 2 < 90^\\circ, \\angle 3 < 90^\\circ\\)。<br>
因為三角形內角和為 \\(180^\\circ\\)，所以 \\(\\angle 1 + \\angle 2 + \\angle 3 = 180^\\circ \\implies \\angle 1 + \\angle 3 = 180^\\circ - \\angle 2\\)。<br>
已知 \\(\\angle 2 < 90^\\circ\\)，故 \\(\\angle 1 + \\angle 3 = 180^\\circ - \\angle 2 > 180^\\circ - 90^\\circ = 90^\\circ\\)。<br>
因此關係式 \\(\\angle 1 + \\angle 3 > 90^\\circ\\) 正確。故選 (A)。
`;
}

fs.writeFileSync('./quiz_data/unit14.js', 'module.exports = ' + JSON.stringify(unit14, null, 2) + ';');
console.log('Unit 14 question 14-p1-5 (102試辦會考II第5題) updated to match original diagram!');
