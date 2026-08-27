const fs = require('fs');

const unit14 = require('./quiz_data/unit14.js');

// 14-p2-2 (93 基測 II 第 10 題) in Practice 2
const qIndex = unit14.levels[2].questions.findIndex(q => q.id === "14-p2-2");

if (qIndex !== -1) {
  unit14.levels[2].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【93 基測 II 第 10 題 圖示】</div>
  <svg viewBox="0 0 240 180" class="w-60 h-44 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Pentagon ABCDE base polygon -->
    <!-- A(170, 35), B(55, 75), C(95, 140), D(175, 140), E(200, 85) -->
    
    <!-- Edges & Extensions -->
    <!-- Segment AB -->
    <line x1="170" y1="35" x2="55" y2="75" stroke="#1e293b" stroke-width="2"/>
    <!-- AB extended past B -->
    <line x1="55" y1="75" x2="30" y2="84" stroke="#1e293b" stroke-width="1.5"/>

    <!-- Segment BC -->
    <line x1="55" y1="75" x2="95" y2="140" stroke="#1e293b" stroke-width="2"/>
    <!-- BC extended past C -->
    <line x1="95" y1="140" x2="105" y2="158" stroke="#1e293b" stroke-width="1.5"/>

    <!-- Segment CD -->
    <line x1="95" y1="140" x2="175" y2="140" stroke="#1e293b" stroke-width="2"/>
    <!-- CD extended past D -->
    <line x1="175" y1="140" x2="205" y2="140" stroke="#1e293b" stroke-width="1.5"/>

    <!-- Segment DE -->
    <line x1="175" y1="140" x2="200" y2="85" stroke="#1e293b" stroke-width="2"/>
    <!-- ED extended past D -->
    <line x1="175" y1="140" x2="165" y2="160" stroke="#1e293b" stroke-width="1.5"/>

    <!-- Segment EA -->
    <line x1="200" y1="85" x2="170" y2="35" stroke="#1e293b" stroke-width="2"/>
    <!-- EA extended past A -->
    <line x1="170" y1="35" x2="155" y2="12" stroke="#1e293b" stroke-width="1.5"/>

    <!-- Vertex dots -->
    <circle cx="170" cy="35" r="2.5" fill="#0f172a"/>
    <circle cx="55" cy="75" r="2.5" fill="#0f172a"/>
    <circle cx="95" cy="140" r="2.5" fill="#0f172a"/>
    <circle cx="175" cy="140" r="2.5" fill="#0f172a"/>
    <circle cx="200" cy="85" r="2.5" fill="#0f172a"/>

    <!-- Vertex Labels -->
    <text x="180" y="38" font-size="11" font-weight="bold" fill="#0f172a">A</text>
    <text x="42" y="70" font-size="11" font-weight="bold" fill="#0f172a">B</text>
    <text x="82" y="150" font-size="11" font-weight="bold" fill="#0f172a">C</text>
    <text x="175" y="158" font-size="11" font-weight="bold" fill="#0f172a">D</text>
    <text x="210" y="90" font-size="11" font-weight="bold" fill="#0f172a">E</text>

    <!-- Angle Labels: 1, 2, 3, 4 (exterior) -->
    <text x="156" y="30" font-size="9" font-weight="bold" fill="#be123c">1</text>
    <text x="44" y="92" font-size="9" font-weight="bold" fill="#be123c">2</text>
    <text x="106" y="152" font-size="9" font-weight="bold" fill="#be123c">3</text>
    <text x="186" y="132" font-size="9" font-weight="bold" fill="#be123c">4</text>

    <!-- Interior Angle values -->
    <text x="105" y="132" font-size="8" font-weight="bold" fill="#0f172a">110°</text>
    <text x="155" y="132" font-size="8" font-weight="bold" fill="#0f172a">120°</text>
    <text x="175" y="90" font-size="8" font-weight="bold" fill="#0f172a">130°</text>
  </svg>
</div>
`;

  unit14.levels[2].questions[qIndex].explanation = `
多邊形外角和定理：任意凸多邊形的外角和為 \\(360^\\circ\\)。<br>
頂點 \\(E\\) 的外角為 \\(180^\\circ - 130^\\circ = 50^\\circ\\)。<br>
五個頂點的外角和 \\(= \\angle 1 + \\angle 2 + \\angle 3 + \\angle 4 + 50^\\circ = 360^\\circ\\)。<br>
因此 \\(\\angle 1 + \\angle 2 + \\angle 3 + \\angle 4 = 360^\\circ - 50^\\circ = 310^\\circ\\)。故選 (B)。
`;
}

fs.writeFileSync('./quiz_data/unit14.js', 'module.exports = ' + JSON.stringify(unit14, null, 2) + ';');
console.log('Unit 14 question 14-p2-2 (93基測II第10題) updated successfully!');
