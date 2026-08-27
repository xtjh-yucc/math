const fs = require('fs');

const unit13 = require('./quiz_data/unit13.js');

let targetQ = null;
for (const lvl of unit13.levels) {
  for (const q of lvl.questions) {
    if (q.id === "13-p3-3" || (q.source && q.source.includes("92") && q.source.includes("II") && q.source.includes("18"))) {
      targetQ = q;
      break;
    }
  }
}

function generatePentagonDiagram() {
  const cx = 110;
  const cy = 118;
  const angles = [-90, -18, 54, 126, 198].map(deg => deg * Math.PI / 180);

  function getVertices(r) {
    return angles.map(a => ({
      x: cx + r * Math.cos(a),
      y: cy + r * Math.sin(a)
    }));
  }

  const v1 = getVertices(36); // Ring 1
  const v2 = getVertices(64); // Ring 2
  const v6 = getVertices(104); // Outermost Ring 6

  let svg = '';

  // Outermost Pentagon (Ring 6)
  const poly6 = v6.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  svg += `<polygon points="${poly6}" fill="none" stroke="#0f172a" stroke-width="1.6"/>\n`;

  // Dashed arrows from Ring 2 to Ring 6
  for (let i = 0; i < 5; i++) {
    const pStart = v2[i];
    const pEnd = v6[i];
    // intermediate arrow line
    const ax = cx + 96 * Math.cos(angles[i]);
    const ay = cy + 96 * Math.sin(angles[i]);
    svg += `<line x1="${pStart.x.toFixed(1)}" y1="${pStart.y.toFixed(1)}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="#475569" stroke-width="1.2" stroke-dasharray="3,3"/>\n`;
    
    // Arrow head pointing outwards
    const ux = Math.cos(angles[i]);
    const uy = Math.sin(angles[i]);
    const perpX = -uy;
    const perpY = ux;
    const pTip = `${(ax + ux * 6).toFixed(1)},${(ay + uy * 6).toFixed(1)}`;
    const pL = `${(ax - ux * 2 + perpX * 3.5).toFixed(1)},${(ay - uy * 2 + perpY * 3.5).toFixed(1)}`;
    const pR = `${(ax - ux * 2 - perpX * 3.5).toFixed(1)},${(ay - uy * 2 - perpY * 3.5).toFixed(1)}`;
    svg += `<polygon points="${pTip} ${pL} ${pR}" fill="#475569"/>\n`;
  }

  // Ring 2 Pentagon line
  const poly2 = v2.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  svg += `<polygon points="${poly2}" fill="none" stroke="#0f172a" stroke-width="1.3"/>\n`;

  // Ring 2 Dots (5 vertices + 3 dots per edge = 20 dots)
  for (let i = 0; i < 5; i++) {
    const pA = v2[i];
    const pB = v2[(i + 1) % 5];
    for (let j = 0; j < 4; j++) {
      const frac = j / 4;
      const x = pA.x + (pB.x - pA.x) * frac;
      const y = pA.y + (pB.y - pA.y) * frac;
      svg += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="#0f172a"/>\n`;
    }
  }

  // Ring 1 Pentagon line
  const poly1 = v1.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  svg += `<polygon points="${poly1}" fill="none" stroke="#0f172a" stroke-width="1.3"/>\n`;

  // Ring 1 Dots (5 vertices + 1 dot per edge = 10 dots)
  for (let i = 0; i < 5; i++) {
    const pA = v1[i];
    const pB = v1[(i + 1) % 5];
    for (let j = 0; j < 2; j++) {
      const frac = j / 2;
      const x = pA.x + (pB.x - pA.x) * frac;
      const y = pA.y + (pB.y - pA.y) * frac;
      svg += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="#0f172a"/>\n`;
    }
  }

  return svg;
}

const svgCode = `
<div class="p-2 text-center">
  <svg viewBox="0 0 220 230" class="w-56 h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
    ${generatePentagonDiagram()}
  </svg>
</div>
`;

if (targetQ) {
  targetQ.questionText = "如右圖，有若干學生排出正五邊形的隊形，由內而外共排了 6 圈，且學生人數剛好排完。已知最內圈每邊 3 人，往外每圈每邊增加 2 人（即由內向外算起第 2 圈每邊 5 人，第 3 圈每邊 7 人，……）。請問此隊形的學生共有多少人？";

  targetQ.diagramSvg = svgCode;

  targetQ.options = [
    { text: "210", isCorrect: true },
    { text: "240", isCorrect: false },
    { text: "285", isCorrect: false },
    { text: "630", isCorrect: false }
  ];

  targetQ.explanation = `
1. **分析各圈人數與等差規律**：<br>
   正五邊形有 5 條邊與 5 個頂點，每邊 \\(k\\) 人時，扣除 5 個重複計算的頂點，該圈總人數為 \\(5 \\times (k - 1)\\) 人。<br>
   - 第 1 圈（最內圈）：每邊 3 人 \\(\\implies 5 \\times (3 - 1) = \\mathbf{10}\\) 人（\\(a_1 = 10\\)）。<br>
   - 第 2 圈：每邊 5 人 \\(\\implies 5 \\times (5 - 1) = \\mathbf{20}\\) 人（\\(a_2 = 20\\)）。<br>
   - 第 3 圈：每邊 7 人 \\(\\implies 5 \\times (7 - 1) = \\mathbf{30}\\) 人（\\(a_3 = 30\\)）。<br>
   各圈人數形成等差數列，首項 \\(a_1 = 10\\)，公差 \\(d = 10\\)，項數 \\(n = 6\\)。<br>
2. **利用等差級數求 6 圈總人數 \\(S_6\\)**：<br>
   \\[
   S_6 = \\frac{6 \\times [2(10) + (6 - 1) \\times 10]}{2} = 3 \\times [20 + 50] = 3 \\times 70 = \\mathbf{210}\\text{ 人}
   \\]
   （或直接相加：\\(10 + 20 + 30 + 40 + 50 + 60 = 210\\) 人）。
故選 (A)（或選項 [D] 對應的「210」）。
`;
}

fs.writeFileSync('./quiz_data/unit13.js', 'module.exports = ' + JSON.stringify(unit13, null, 2) + ';');
console.log('Unit 13 question 13-p3-3 (92基測II第18題) updated successfully!');
