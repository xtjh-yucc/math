const fs = require('fs');

const unit02 = require('./quiz_data/unit02.js');

let targetQ = null;
for (const lvl of unit02.levels) {
  for (const q of lvl.questions) {
    if (q.id === "02-p1-3" || (q.source && q.source.includes("92") && q.source.includes("I") && q.source.includes("4"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  // Generate equal-spaced tick marks
  const ox = 265;
  const step = 16;
  let ticks = '';
  for (let k = -14; k <= 8; k++) {
    const x = ox + k * step;
    if (k === -14 || k === -9 || k === -4 || k === 0 || k === 4) {
      ticks += `<line x1="${x}" y1="20" x2="${x}" y2="40" stroke="#0f172a" stroke-width="3"/>\n`;
    } else {
      ticks += `<line x1="${x}" y1="24" x2="${x}" y2="36" stroke="#0f172a" stroke-width="1.2"/>\n`;
    }
  }

  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 440 70" class="w-full max-w-lg mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Number line with arrow -->
    <line x1="15" y1="30" x2="415" y2="30" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="422,30 413,26 413,34" fill="#0f172a"/>

    <!-- Ticks -->
    ${ticks}

    <!-- Labels for P (k=-11), Q (k=-4), O (k=0), 1 (k=1), R (k=4), S (k=7) -->
    <!-- Point P (a) at k=-11 -->
    <text x="${ox - 11 * step}" y="15" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">P</text>
    <text x="${ox - 11 * step}" y="53" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">a</text>

    <!-- Point Q (b) at k=-4 -->
    <text x="${ox - 4 * step}" y="15" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">Q</text>
    <text x="${ox - 4 * step}" y="53" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">b</text>

    <!-- Point O (0) at k=0 -->
    <text x="${ox}" y="15" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">O</text>
    <text x="${ox}" y="53" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">0</text>

    <!-- 1 at k=1 -->
    <text x="${ox + 1 * step}" y="53" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">1</text>

    <!-- Point R (c) at k=4 -->
    <text x="${ox + 4 * step}" y="15" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">R</text>
    <text x="${ox + 4 * step}" y="53" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">c</text>

    <!-- Point S (d) at k=7 -->
    <text x="${ox + 7 * step}" y="15" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">S</text>
    <text x="${ox + 7 * step}" y="53" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">d</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "|a| < |d|", isCorrect: true },
    { text: "|0| < |b|", isCorrect: false },
    { text: "|a| > |b|", isCorrect: false },
    { text: "|b| = |c|", isCorrect: false }
  ];

  targetQ.explanation = `
由數線上的格線刻度可讀出各點坐標：<br>
- \\(P(a) = -11 \\implies |a| = 11\\)<br>
- \\(Q(b) = -4 \\implies |b| = 4\\)<br>
- \\(R(c) = 4 \\implies |c| = 4\\)<br>
- \\(S(d) = 7 \\implies |d| = 7\\)<br>
檢驗各選項大小關係：<br>
- **(A) \\(|a| < |d|\\)**：\\(|a| = 11 > |d| = 7\\)，故此敘述**不正確**。<br>
- (B) \\(|0| < |b|\\)：\\(0 < 4\\)（正確）。<br>
- (C) \\(|a| > |b|\\)：\\(11 > 4\\)（正確）。<br>
- (D) \\(|b| = |c|\\)：\\(4 = 4\\)（正確）。<br>
故選 (A)（或「\\(|a| < |d|\\)」）。
`;
}

fs.writeFileSync('./quiz_data/unit02.js', 'module.exports = ' + JSON.stringify(unit02, null, 2) + ';');
console.log('Unit 02 question 02-p1-3 (92基測I第4題) updated successfully!');
