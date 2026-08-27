const fs = require('fs');

const unit13 = require('./quiz_data/unit13.js');

let targetQ = null;
for (const lvl of unit13.levels) {
  for (const q of lvl.questions) {
    if (q.id === "13-p3-2" || (q.source && q.source.includes("91") && q.source.includes("I") && q.source.includes("11"))) {
      targetQ = q;
      break;
    }
  }
}

function starSymbol(cx, cy) {
  return `
    <line x1="${cx - 4.5}" y1="${cy}" x2="${cx + 4.5}" y2="${cy}" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>
    <line x1="${cx}" y1="${cy - 4.5}" x2="${cx}" y2="${cy + 4.5}" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>
    <line x1="${cx - 3.2}" y1="${cy - 3.2}" x2="${cx + 3.2}" y2="${cy + 3.2}" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>
    <line x1="${cx - 3.2}" y1="${cy + 3.2}" x2="${cx + 3.2}" y2="${cy - 3.2}" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>
  `;
}

function generateStaircaseSvg() {
  const tw = 14;
  const th = 14;
  const baseX = 20;
  const baseY = 145;

  let svg = '';

  // 1. Oblique Step tops (treads) and upper un-tiled steps
  // Perspective offset: dx = +14, dy = -12
  const dx = 14;
  const dy = -12;

  // Step 1 tread
  svg += `<polygon points="${baseX},${baseY - 2 * th} ${baseX + 2 * tw},${baseY - 2 * th} ${baseX + 2 * tw + dx},${baseY - 2 * th + dy} ${baseX + dx},${baseY - 2 * th + dy}" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>\n`;

  // Step 2 tread
  svg += `<polygon points="${baseX + 2 * tw},${baseY - 4 * th} ${baseX + 4 * tw},${baseY - 4 * th} ${baseX + 4 * tw + dx},${baseY - 4 * th + dy} ${baseX + 2 * tw + dx},${baseY - 4 * th + dy}" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>\n`;

  // Step 3 tread
  svg += `<polygon points="${baseX + 4 * tw},${baseY - 6 * th} ${baseX + 6 * tw},${baseY - 6 * th} ${baseX + 6 * tw + dx},${baseY - 6 * th + dy} ${baseX + 4 * tw + dx},${baseY - 6 * th + dy}" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>\n`;

  // Step 4 (Riser & Tread)
  svg += `<rect x="${baseX + 6 * tw}" y="${baseY - 9 * th}" width="${2.2 * tw}" height="${3 * th}" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>\n`;
  svg += `<polygon points="${baseX + 6 * tw},${baseY - 9 * th} ${baseX + 8.2 * tw},${baseY - 9 * th} ${baseX + 8.2 * tw + dx},${baseY - 9 * th + dy} ${baseX + 6 * tw + dx},${baseY - 9 * th + dy}" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>\n`;

  // Step 5 (Riser & Tread)
  svg += `<rect x="${baseX + 8.2 * tw + dx * 0.4}" y="${baseY - 11.5 * th}" width="${2 * tw}" height="${2.5 * th}" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>\n`;
  svg += `<polygon points="${baseX + 8.2 * tw + dx * 0.4},${baseY - 11.5 * th} ${baseX + 10.2 * tw + dx * 0.4},${baseY - 11.5 * th} ${baseX + 10.2 * tw + dx * 1.4},${baseY - 11.5 * th + dy} ${baseX + 8.2 * tw + dx * 1.4},${baseY - 11.5 * th + dy}" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>\n`;

  // Horizontal lines on the right side of step 3
  for (let r = 1; r <= 6; r++) {
    const y = baseY - r * th;
    svg += `<line x1="${baseX + 6 * tw}" y1="${y}" x2="${baseX + 11 * tw}" y2="${y}" stroke="#0f172a" stroke-width="1.2"/>\n`;
  }
  svg += `<line x1="${baseX}" y1="${baseY}" x2="${baseX + 11 * tw}" y2="${baseY}" stroke="#0f172a" stroke-width="1.2"/>\n`;

  // 2. Tile grid (Columns 0..5)
  // Col 0, 1: 2 tiles high
  for (let c = 0; c < 2; c++) {
    for (let r = 0; r < 2; r++) {
      const x = baseX + c * tw;
      const y = baseY - (r + 1) * th;
      svg += `<rect x="${x}" y="${y}" width="${tw}" height="${th}" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>\n`;
      svg += starSymbol(x + tw / 2, y + th / 2);
    }
  }

  // Col 2, 3: 4 tiles high
  for (let c = 2; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      const x = baseX + c * tw;
      const y = baseY - (r + 1) * th;
      svg += `<rect x="${x}" y="${y}" width="${tw}" height="${th}" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>\n`;
      svg += starSymbol(x + tw / 2, y + th / 2);
    }
  }

  // Col 4, 5: 6 tiles high
  for (let c = 4; c < 6; c++) {
    for (let r = 0; r < 6; r++) {
      const x = baseX + c * tw;
      const y = baseY - (r + 1) * th;
      svg += `<rect x="${x}" y="${y}" width="${tw}" height="${th}" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>\n`;
      svg += starSymbol(x + tw / 2, y + th / 2);
    }
  }

  // 3. Bottom curly brackets & labels
  // Step 1: baseX to baseX + 2*tw
  svg += `
    <path d="M ${baseX},149 Q ${baseX + tw/2},152 ${baseX + tw},152 Q ${baseX + 1.5*tw},152 ${baseX + 2*tw},149" fill="none" stroke="#0f172a" stroke-width="1.1"/>
    <text x="${baseX + tw}" y="${165}" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">第一階</text>
  `;

  // Step 2: baseX + 2*tw to baseX + 4*tw
  svg += `
    <path d="M ${baseX + 2*tw},149 Q ${baseX + 2.5*tw},152 ${baseX + 3*tw},152 Q ${baseX + 3.5*tw},152 ${baseX + 4*tw},149" fill="none" stroke="#0f172a" stroke-width="1.1"/>
    <text x="${baseX + 3*tw}" y="${165}" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">第二階</text>
  `;

  // Step 3: baseX + 4*tw to baseX + 6*tw
  svg += `
    <path d="M ${baseX + 4*tw},149 Q ${baseX + 4.5*tw},152 ${baseX + 5*tw},152 Q ${baseX + 5.5*tw},152 ${baseX + 6*tw},149" fill="none" stroke="#0f172a" stroke-width="1.1"/>
    <text x="${baseX + 5*tw}" y="${165}" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">第三階</text>
  `;

  return svg;
}

const svgCode = `
<div class="p-2 text-center">
  <svg viewBox="0 0 190 175" class="w-48 h-44 mx-auto" xmlns="http://www.w3.org/2000/svg">
    ${generateStaircaseSvg()}
  </svg>
</div>
`;

if (targetQ) {
  targetQ.diagramSvg = svgCode;
  targetQ.options = [
    { text: "7", isCorrect: true },
    { text: "6", isCorrect: false },
    { text: "5", isCorrect: false },
    { text: "8", isCorrect: false }
  ];

  targetQ.explanation = `
1. **分析各階磁磚數量的等差數列規律**：<br>
   觀察圖中磁磚排列：<br>
   - 第一階：\\(2 \\times 2 = \\mathbf{4}\\) 塊磁磚（\\(a_1 = 4\\)）。<br>
   - 第二階：\\(2 \\times 4 = \\mathbf{8}\\) 塊磁磚（\\(a_2 = 8\\)）。<br>
   - 第三階：\\(2 \\times 6 = \\mathbf{12}\\) 塊磁磚（\\(a_3 = 12\\)）。<br>
   - 第 \\(k\\) 階：\\(a_k = 4k\\) 塊磁磚。<br>
   各階磁磚數成等差數列，首項 \\(a_1 = 4\\)，公差 \\(d = 4\\)。<br>
2. **利用等差級數求樓梯階數 \\(n\\)**：<br>
   設樓梯共有 \\(n\\) 階，總磁磚數為 112 塊：<br>
   \\[
   S_n = \\frac{n(a_1 + a_n)}{2} = \\frac{n(4 + 4n)}{2} = 2n(n + 1) = 112
   \\]
   \\[
   n(n + 1) = 56
   \\]
   因 \\(7 \\times 8 = 56\\)，得 \\(n = \\mathbf{7}\\) 階。<br>
故選 (C)（或選項 [B] 對應的「7」）。
`;
}

fs.writeFileSync('./quiz_data/unit13.js', 'module.exports = ' + JSON.stringify(unit13, null, 2) + ';');
console.log('Unit 13 question 13-p3-2 (91基測I第11題) updated successfully!');
