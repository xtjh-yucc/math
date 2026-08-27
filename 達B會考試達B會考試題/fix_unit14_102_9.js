const fs = require('fs');

const unit14 = require('./quiz_data/unit14.js');

// 14-p4-6 (102 基測 第 9 題) in Practice 4
const qIndex = unit14.levels[4].questions.findIndex(q => q.id === "14-p4-6");

if (qIndex !== -1) {
  unit14.levels[4].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【102 基測 第 9 題 圖示】</div>
  <svg viewBox="0 0 240 160" class="w-60 h-40 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Angle A rays: vertex at A(35, 115) -->
    <!-- Top ray: from (35, 115) to (185, 15) -->
    <line x1="35" y1="115" x2="185" y2="15" stroke="#1e293b" stroke-width="2"/>
    <!-- Bottom ray: from (35, 115) to (210, 115) -->
    <line x1="35" y1="115" x2="210" y2="115" stroke="#1e293b" stroke-width="2"/>
    <text x="22" y="118" font-size="12" font-weight="bold" fill="#0f172a">A</text>

    <!-- Line L: from (90, 30) to (155, 140) -->
    <line x1="90" y1="30" x2="155" y2="140" stroke="#1e293b" stroke-width="1.8"/>
    <text x="88" y="24" font-size="11" font-weight="bold" fill="#0f172a">L</text>

    <!-- Line N (parallel to L): from (135, 15) to (200, 125) -->
    <line x1="135" y1="15" x2="200" y2="125" stroke="#1e293b" stroke-width="1.8"/>
    <text x="133" y="12" font-size="11" font-weight="bold" fill="#0f172a">N</text>

    <!-- Angle Labels: 1, 2, 3, 4, 5, 6 -->
    <!-- At intersection of L and top ray (105, 68) -->
    <text x="96" y="80" font-size="10" font-weight="bold" fill="#be123c">1</text>
    <text x="114" y="66" font-size="10" font-weight="bold" fill="#be123c">2</text>

    <!-- At intersection of L and bottom ray (140, 115) -->
    <text x="128" y="110" font-size="10" font-weight="bold" fill="#be123c">3</text>

    <!-- At intersection of N and bottom ray (185, 115) -->
    <text x="172" y="110" font-size="10" font-weight="bold" fill="#be123c">4</text>
    <text x="192" y="110" font-size="10" font-weight="bold" fill="#be123c">5</text>
    <text x="196" y="128" font-size="10" font-weight="bold" fill="#be123c">6</text>
  </svg>
</div>
`;

  unit14.levels[4].questions[qIndex].explanation = `
觀察由頂點 \\(A\\) 與直線 \\(N\\) 所圍成的三角形：<br>
1. 三角形在頂點 \\(A\\) 處的內角為 \\(\\angle A\\)。<br>
2. 因為 \\(L // N\\)，所以三角形在上方交點處的內角為 \\(180^\\circ - \\angle 2\\)。<br>
3. 三角形在下方交點處的內角為 \\(180^\\circ - \\angle 5\\)（同位角 \\(\\angle 5 = \\angle 3\\)）。<br>
由三角形內角和等於 \\(180^\\circ\\) 可得：<br>
\\(\\angle A + (180^\\circ - \\angle 2) + (180^\\circ - \\angle 5) = 180^\\circ\\)<br>
\\(\\angle A + 360^\\circ - (\\angle 2 + \\angle 5) = 180^\\circ \\implies \\angle 2 + \\angle 5 = 180^\\circ + \\angle A\\)。<br>
因為 \\(\\angle A > 0^\\circ\\)，所以 \\(\\angle 2 + \\angle 5 > 180^\\circ\\)。故選 (A)。
`;
}

fs.writeFileSync('./quiz_data/unit14.js', 'module.exports = ' + JSON.stringify(unit14, null, 2) + ';');
console.log('Unit 14 question 14-p4-6 (102基測第9題) updated successfully!');
