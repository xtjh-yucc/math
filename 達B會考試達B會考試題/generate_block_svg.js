const fs = require('fs');

function renderCube(x, y, z, X0, Y0) {
  const dx = 22, dy = 11, dz = 24;
  const cx = X0 + (x - y) * dx;
  const cy = Y0 + (x + y) * dy - z * dz;
  
  // Top face (vertices: top, right, bottom, left)
  const top = `${cx},${cy - dz} ${cx + dx},${cy - dz + dy} ${cx},${cy - dz + 2*dy} ${cx - dx},${cy - dz + dy}`;
  // Left face
  const left = `${cx - dx},${cy - dz + dy} ${cx},${cy - dz + 2*dy} ${cx},${cy + 2*dy} ${cx - dx},${cy + dy}`;
  // Right face
  const right = `${cx},${cy - dz + 2*dy} ${cx + dx},${cy - dz + dy} ${cx + dx},${cy + dy} ${cx},${cy + 2*dy}`;
  
  return `
    <polygon points="${top}" fill="#ffffff" stroke="#0f172a" stroke-width="1.3" stroke-linejoin="round"/>
    <polygon points="${left}" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.3" stroke-linejoin="round"/>
    <polygon points="${right}" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.3" stroke-linejoin="round"/>`;
}

// In media_1787807663832.png:
// X0, Y0 setup:
const X0 = 100, Y0 = 100;

// Cubes ordered back to front (y ascending, x ascending, z ascending)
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

// Now add labels with leader lines:
// 甲: at top of (2, 0, 2) -> cx = 100 + 2*22 = 144, cy = 100 + 2*11 - 2*24 = 74
// Pointer goes to top face center (144, 61), text at (185, 35)
// 乙: at top of (2, 1, 1) -> cx = 100 + (2-1)*22 = 122, cy = 100 + (2+1)*11 - 1*24 = 109
// Pointer goes to top face center (122, 96), text at (185, 80)
// 丙: at top of (1, 2, 0) -> cx = 100 + (1-2)*22 = 78, cy = 100 + 3*11 = 133
// Pointer goes to right face/top face (89, 138), text at (170, 160)
// 丁: at front-left face of (0, 2, 0) -> cx = 100 + (0-2)*22 = 56, cy = 100 + 2*11 = 122
// Pointer goes to left face (45, 128), text at (35, 165)

const fullSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(一) 正方體積木立體組合與觀察方向】</div>
  <svg viewBox="0 0 240 200" class="w-60 h-50 mx-auto" xmlns="http://www.w3.org/2000/svg">
    ${svgCubes}

    <!-- Leader line & Label for 甲 -->
    <line x1="144" y1="58" x2="180" y2="35" stroke="#0f172a" stroke-width="1.3"/>
    <text x="186" y="38" font-size="12" font-weight="bold" fill="#0f172a">甲</text>

    <!-- Leader line & Label for 乙 -->
    <line x1="122" y1="93" x2="180" y2="78" stroke="#0f172a" stroke-width="1.3"/>
    <text x="186" y="82" font-size="12" font-weight="bold" fill="#0f172a">乙</text>

    <!-- Leader line & Label for 丙 -->
    <line x1="88" y1="135" x2="165" y2="160" stroke="#0f172a" stroke-width="1.3"/>
    <text x="172" y="165" font-size="12" font-weight="bold" fill="#0f172a">丙</text>

    <!-- Leader line & Label for 丁 -->
    <line x1="45" y1="128" x2="45" y2="165" stroke="#0f172a" stroke-width="1.3"/>
    <text x="40" y="180" font-size="12" font-weight="bold" fill="#0f172a">丁</text>

    <!-- Front viewing arrow (前面 ➔) -->
    <!-- Pointing up-right towards front-left face -->
    <g transform="translate(18, 145)">
      <line x1="0" y1="0" x2="22" y2="-11" stroke="#be123c" stroke-width="2.2"/>
      <polygon points="22,-11 14,-13 17,-5" fill="#be123c"/>
      <text x="-5" y="15" font-size="11" font-weight="bold" fill="#be123c">前面</text>
    </g>
  </svg>
</div>
`;

console.log('SVG successfully generated!');
fs.writeFileSync('./scratch/test_block_svg.html', fullSvg);
