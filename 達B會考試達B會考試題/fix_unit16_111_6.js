const fs = require('fs');

const unit16 = require('./quiz_data/unit16.js');

const qIndex = unit16.levels[0].questions.findIndex(q => q.id === "16-exam-2");

if (qIndex !== -1) {
  unit16.levels[0].questions[qIndex].questionText = "圖(二)是底面為直角三角形的直角柱，根據圖中標示的長度，求此直角柱的表面積為多少？";
  
  unit16.levels[0].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 230 260" class="w-48 h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Faces Fill -->
    <!-- Front rectangular face -->
    <polygon points="45,65 185,48 185,158 45,175" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
    <!-- Top base triangle -->
    <polygon points="110,15 45,65 185,48" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Hidden rear lines (dashed) -->
    <!-- Rear vertical edge -->
    <line x1="110" y1="15" x2="110" y2="125" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="3.5,3"/>
    <!-- Bottom left leg (4) -->
    <line x1="110" y1="125" x2="45" y2="175" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="3.5,3"/>
    <!-- Bottom right leg (3) -->
    <line x1="110" y1="125" x2="185" y2="158" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="3.5,3"/>

    <!-- Right-angle mark at rear bottom vertex (110, 125) -->
    <polyline points="102,131 111,135 119,129" fill="none" stroke="#0f172a" stroke-width="1.2"/>

    <!-- Dimension labels & curves -->
    <!-- Left leg 4 -->
    <text x="68" y="146" font-size="14" font-weight="bold" fill="#0f172a">4</text>
    <!-- Right leg 3 -->
    <text x="146" y="138" font-size="14" font-weight="bold" fill="#0f172a">3</text>

    <!-- Bottom edge 5 with dimension curve -->
    <path d="M 45,180 C 80,205 150,195 185,163" fill="none" stroke="#0f172a" stroke-width="1.2"/>
    <text x="115" y="196" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">5</text>

    <!-- Height 4 on right vertical edge with bracket curve -->
    <path d="M 188,52 C 200,90 200,120 188,154" fill="none" stroke="#0f172a" stroke-width="1.2"/>
    <text x="204" y="108" font-size="14" font-weight="bold" fill="#0f172a">4</text>

    <!-- Figure label -->
    <text x="115" y="248" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 二 )</text>
  </svg>
</div>
`;

  unit16.levels[0].questions[qIndex].options = [
    { text: "60", isCorrect: true },
    { text: "54", isCorrect: false },
    { text: "24", isCorrect: false },
    { text: "26", isCorrect: false }
  ];

  unit16.levels[0].questions[qIndex].explanation = `
直角柱的表面積由「兩個全等的直角三角形底面」與「三個矩形側面」組成：<br>
1. **兩底面積總和**：<br>
   底面為兩股長為 3、4 的直角三角形，<br>
   兩底面積 \\(= 2 \\times \\left(\\frac{1}{2} \\times 3 \\times 4\\right) = 12\\)。<br>
2. **側面積（三個矩形面積和）**：<br>
   側面積 \\(= \\text{底面周長} \\times \\text{柱高} = (3 + 4 + 5) \\times 4 = 12 \\times 4 = 48\\)。<br>
3. **總表面積**：<br>
   總表面積 \\(= \\text{側面積} + \\text{兩底面積} = 48 + 12 = 60\\)。<br>
故選 (A)（或「60」）。
`;
}

fs.writeFileSync('./quiz_data/unit16.js', 'module.exports = ' + JSON.stringify(unit16, null, 2) + ';');
console.log('Unit 16 question 16-exam-2 (111會考(補)第六題) updated successfully!');
