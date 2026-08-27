const fs = require('fs');

const unit13 = require('./quiz_data/unit13.js');

let targetQ = null;
for (const lvl of unit13.levels) {
  for (const q of lvl.questions) {
    if (q.id === "13-exam-1" || (q.source && q.source.includes("113") && (q.source.includes("5") || q.source.includes("五")))) {
      targetQ = q;
      break;
    }
  }
}

function generateRowSquares(centerX, y, count, fill) {
  const sqSize = 13;
  const pitch = 14.5;
  const startX = centerX - ((count - 1) / 2) * pitch - sqSize / 2;
  let res = '';
  for (let i = 0; i < count; i++) {
    const x = startX + i * pitch;
    res += `<rect x="${x.toFixed(1)}" y="${y}" width="${sqSize}" height="${sqSize}" fill="${fill}" stroke="#ffffff" stroke-width="0.8"/>\n`;
  }
  return res;
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 320 215" class="w-full max-w-sm mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- ==================== Tree Rows ==================== -->
    <!-- Layer 1 -->
    ${generateRowSquares(175, 12, 1, '#cbd5e1')}
    ${generateRowSquares(175, 26.5, 3, '#94a3b8')}
    ${generateRowSquares(175, 41, 5, '#475569')}

    <!-- Layer 2 -->
    ${generateRowSquares(175, 59, 3, '#cbd5e1')}
    ${generateRowSquares(175, 73.5, 5, '#94a3b8')}
    ${generateRowSquares(175, 88, 7, '#475569')}

    <!-- Layer 3 -->
    ${generateRowSquares(175, 106, 5, '#cbd5e1')}
    ${generateRowSquares(175, 120.5, 7, '#94a3b8')}
    ${generateRowSquares(175, 135, 9, '#475569')}

    <!-- ==================== Left Row Annotations ==================== -->
    <text x="35" y="23" font-size="12" font-weight="bold" fill="#0f172a">第一列</text>
    <line x1="75" y1="20" x2="160" y2="20" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="2,2"/>

    <text x="35" y="37" font-size="12" font-weight="bold" fill="#0f172a">第二列</text>
    <line x1="75" y1="34" x2="148" y2="34" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="2,2"/>

    <text x="35" y="51" font-size="12" font-weight="bold" fill="#0f172a">第三列</text>
    <line x1="75" y1="48" x2="132" y2="48" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="2,2"/>

    <!-- ==================== Right Brackets & Layer Labels ==================== -->
    <!-- Layer 1 Bracket -->
    <path d="M 252,12 Q 256,12 256,23 Q 256,33 261,33 Q 256,33 256,43 Q 256,54 252,54" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <text x="270" y="37" font-size="13" font-weight="bold" fill="#0f172a">第一層</text>

    <!-- Layer 2 Bracket -->
    <path d="M 252,59 Q 256,59 256,70 Q 256,80 261,80 Q 256,80 256,90 Q 256,101 252,101" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <text x="270" y="84" font-size="13" font-weight="bold" fill="#0f172a">第二層</text>

    <!-- Layer 3 Bracket -->
    <path d="M 252,106 Q 256,106 256,117 Q 256,127 261,127 Q 256,127 256,137 Q 256,148 252,148" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <text x="270" y="131" font-size="13" font-weight="bold" fill="#0f172a">第三層</text>

    <!-- ==================== Bottom Vertical Dots & Caption ==================== -->
    <circle cx="175" cy="156" r="1.5" fill="#0f172a"/>
    <circle cx="175" cy="162" r="1.5" fill="#0f172a"/>
    <circle cx="175" cy="168" r="1.5" fill="#0f172a"/>
    <circle cx="175" cy="174" r="1.5" fill="#0f172a"/>
    <circle cx="175" cy="180" r="1.5" fill="#0f172a"/>

    <text x="175" y="202" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 三 )</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "360", isCorrect: true },
    { text: "354", isCorrect: false },
    { text: "384", isCorrect: false },
    { text: "390", isCorrect: false }
  ];

  targetQ.explanation = `
1. **依序計算各層的便利貼張數**：<br>
   - **第一層**：三列張數為 \\(1、3、5\\)，總張數 \\(= 1 + 3 + 5 = 9\\) 張。<br>
   - **第二層**：第一列比第一層第一列多 2 張（\\(1 + 2 = 3\\)），三列張數為 \\(3、5、7\\)，總張數 \\(= 3 + 5 + 7 = 15\\) 張。<br>
   - **第三層**：第一列為 \\(3 + 2 = 5\\)，三列張數為 \\(5、7、9\\)，總張數 \\(= 5 + 7 + 9 = 21\\) 張。<br>
2. **觀察各層張數形成等差數列**：<br>
   各層張數為 \\(9, 15, 21, \\dots\\)，首項 \\(a_1 = 9\\)，公差 \\(d = 6\\)。<br>
   求第 10 層的張數 \\(a_{10}\\)：<br>
   \\[
   a_{10} = a_1 + (10 - 1) \\times d = 9 + 9 \\times 6 = 9 + 54 = 63\\text{ 張}
   \\]
3. **計算 10 層的總便利貼張數 \\(S_{10}\\)**：<br>
   \\[
   S_{10} = \\frac{10 \\times (a_1 + a_{10})}{2} = \\frac{10 \\times (9 + 63)}{2} = 5 \\times 72 = \\mathbf{360}\\text{ 張}
   \\]
故選 (B)（或選項 [C] 對應的「360」）。
`;
}

fs.writeFileSync('./quiz_data/unit13.js', 'module.exports = ' + JSON.stringify(unit13, null, 2) + ';');
console.log('Unit 13 question 13-exam-1 (113會考第五題) updated successfully!');
