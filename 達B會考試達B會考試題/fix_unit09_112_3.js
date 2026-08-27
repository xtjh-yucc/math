const fs = require('fs');

const unit09 = require('./quiz_data/unit09.js');

function renderCube(x, y, z, X0, Y0) {
  const dx = 22, dy = 11, dz = 24;
  const cx = X0 + (x - y) * dx;
  const cy = Y0 + (x + y) * dy - z * dz;
  
  // Top face
  const top = `${cx},${cy - dz} ${cx + dx},${cy - dz + dy} ${cx},${cy - dz + 2*dy} ${cx - dx},${cy - dz + dy}`;
  // Left face
  const left = `${cx - dx},${cy - dz + dy} ${cx},${cy - dz + 2*dy} ${cx},${cy + 2*dy} ${cx - dx},${cy + dy}`;
  // Right face
  const right = `${cx},${cy - dz + 2*dy} ${cx + dx},${cy - dz + dy} ${cx + dx},${cy + dy} ${cx},${cy + 2*dy}`;
  
  return `
    <polygon points="${top}" fill="#ffffff" stroke="#0f172a" stroke-width="1.3" stroke-linejoin="round"/>
    <polygon points="${left}" fill="#f8fafc" stroke="#0f172a" stroke-width="1.3" stroke-linejoin="round"/>
    <polygon points="${right}" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.3" stroke-linejoin="round"/>`;
}

const X0 = 105, Y0 = 95;

const cubes = [
  // y = 0
  {x: 0, y: 0, z: 0},
  {x: 0, y: 0, z: 1},
  {x: 0, y: 0, z: 2}, // Left tower of 3
  {x: 1, y: 0, z: 0},
  {x: 2, y: 0, z: 0},
  {x: 2, y: 0, z: 1},
  {x: 2, y: 0, z: 2}, // Right tower top cube (甲)
  
  // y = 1
  {x: 1, y: 1, z: 0},
  {x: 2, y: 1, z: 0},
  {x: 2, y: 1, z: 1}, // Front of right tower (乙)
  
  // y = 2
  {x: 0, y: 2, z: 0}, // Front left (丁)
  {x: 1, y: 2, z: 0}  // Front middle (丙)
];

let svgCubes = '';
cubes.forEach(c => {
  svgCubes += renderCube(c.x, c.y, c.z, X0, Y0);
});

const qIndex = unit09.levels[0].questions.findIndex(q => q.id === "09-exam-1");

if (qIndex !== -1) {
  unit09.levels[0].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(一) 立體積木堆疊與觀察方向】</div>
  <svg viewBox="0 0 240 190" class="w-60 h-48 mx-auto" xmlns="http://www.w3.org/2000/svg">
    ${svgCubes}

    <!-- Leader line & Label for 甲 -->
    <line x1="149" y1="53" x2="185" y2="30" stroke="#0f172a" stroke-width="1.3"/>
    <text x="190" y="34" font-size="12" font-weight="bold" fill="#0f172a">甲</text>

    <!-- Leader line & Label for 乙 -->
    <line x1="127" y1="88" x2="185" y2="73" stroke="#0f172a" stroke-width="1.3"/>
    <text x="190" y="77" font-size="12" font-weight="bold" fill="#0f172a">乙</text>

    <!-- Leader line & Label for 丙 -->
    <line x1="93" y1="130" x2="170" y2="155" stroke="#0f172a" stroke-width="1.3"/>
    <text x="176" y="160" font-size="12" font-weight="bold" fill="#0f172a">丙</text>

    <!-- Leader line & Label for 丁 -->
    <line x1="50" y1="123" x2="50" y2="158" stroke="#0f172a" stroke-width="1.3"/>
    <text x="45" y="173" font-size="12" font-weight="bold" fill="#0f172a">丁</text>

    <!-- Front viewing arrow (前面 ➔) -->
    <g transform="translate(18, 142)">
      <line x1="0" y1="0" x2="20" y2="-10" stroke="#be123c" stroke-width="2.2"/>
      <polygon points="20,-10 13,-12 15,-4" fill="#be123c"/>
      <text x="-5" y="15" font-size="11" font-weight="bold" fill="#be123c">前面</text>
    </g>
  </svg>
</div>
`;

  unit09.levels[0].questions[qIndex].options = [
    { text: "甲", isCorrect: true },
    { text: "乙", isCorrect: false },
    { text: "丙", isCorrect: false },
    { text: "丁", isCorrect: false }
  ];

  unit09.levels[0].questions[qIndex].explanation = `
觀察立體圖形由「前面」投影的前視圖（三行各行的最高高度）：<br>
- **左行**：前面有丁（高度 1），但其後方有高達 3 層的積木柱，故左行前視圖高度為 3。<br>
- **中行**：各排高度均為 1（包含丙），故中行前視圖高度為 1。<br>
- **右行**：前排乙高度為 2，後排甲高度為 3，故右行前視圖高度為 3。<br>
原圖形的前視圖由左至右的高度分別為 **3、1、3**。<br>
- 若拿走「乙」，右行後方仍有甲（高度 3），前視圖仍為 3、1、3 不變。<br>
- 若拿走「丙」，中行後方仍有高度 1 的積木，前視圖仍為 3、1、3 不變。<br>
- 若拿走「丁」，左行後方仍有高度 3 的積木柱，前視圖仍為 3、1、3 不變。<br>
- 若拿走「甲」，右行最高高度由 3 下降為 2（剩下乙的高度的 2），前視圖變為 **3、1、2**，形狀發生改變。<br>
因此拿走積木「甲」後前視圖形狀會改變。故選 (A) 甲。
`;
}

fs.writeFileSync('./quiz_data/unit09.js', 'module.exports = ' + JSON.stringify(unit09, null, 2) + ';');
console.log('Unit 09 question 09-exam-1 (112會考第三題) updated successfully!');
