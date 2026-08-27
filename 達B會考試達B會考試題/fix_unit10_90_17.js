const fs = require('fs');

const unit10 = require('./quiz_data/unit10.js');

let targetQ = null;
for (const lvl of unit10.levels) {
  for (const q of lvl.questions) {
    if (q.id === "10-p1-14" || (q.source && q.source.includes("90") && q.source.includes("II") && q.source.includes("17"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 210 195" class="w-52 h-48 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Top Dimension 3a -->
    <path d="M 40,32 Q 95,20 150,32" fill="none" stroke="#0f172a" stroke-width="1.2"/>
    <text x="95" y="24" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">3a</text>

    <!-- Left Dimension 3a -->
    <path d="M 32,40 Q 20,95 32,150" fill="none" stroke="#0f172a" stroke-width="1.2"/>
    <text x="18" y="99" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">3a</text>

    <!-- Main Square (3a x 3a) -->
    <rect x="40" y="40" width="110" height="110" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Vertical dashed line -->
    <line x1="118" y1="40" x2="118" y2="150" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="3,3"/>

    <!-- Horizontal dashed line -->
    <line x1="40" y1="118" x2="150" y2="118" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="3,3"/>

    <!-- Dimension 2b (right side of small square) -->
    <path d="M 154,118 Q 160,134 154,150" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="166" y="139" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="start">2b</text>

    <!-- Dimension 2b (bottom side of small square) -->
    <path d="M 118,154 Q 134,160 150,154" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="134" y="169" font-size="13" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">2b</text>

    <!-- Horizontal Scissors icon -->
    <g transform="translate(162, 118)">
      <circle cx="8" cy="-4.5" r="3" fill="none" stroke="#0f172a" stroke-width="1.1"/>
      <circle cx="8" cy="4.5" r="3" fill="none" stroke="#0f172a" stroke-width="1.1"/>
      <line x1="6" y1="-3" x2="-6" y2="4" stroke="#0f172a" stroke-width="1.3"/>
      <line x1="6" y1="3" x2="-6" y2="-4" stroke="#0f172a" stroke-width="1.3"/>
    </g>

    <!-- Vertical Scissors icon -->
    <g transform="translate(118, 162) rotate(90)">
      <circle cx="8" cy="-4.5" r="3" fill="none" stroke="#0f172a" stroke-width="1.1"/>
      <circle cx="8" cy="4.5" r="3" fill="none" stroke="#0f172a" stroke-width="1.1"/>
      <line x1="6" y1="-3" x2="-6" y2="4" stroke="#0f172a" stroke-width="1.3"/>
      <line x1="6" y1="3" x2="-6" y2="-4" stroke="#0f172a" stroke-width="1.3"/>
    </g>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "3a + 2b", isCorrect: true },
    { text: "3a + 4b", isCorrect: false },
    { text: "6a + 2b", isCorrect: false },
    { text: "6a + 4b", isCorrect: false }
  ];

  targetQ.explanation = `
1. **分析剩下的三塊紙板面積**：<br>
   原大正方形面積為 \\((3a)^2\\)，拿掉的小正方形面積為 \\((2b)^2\\)，<br>
   剩下三塊紙板的總面積為：<br>
   \\[
   (3a)^2 - (2b)^2
   \\]
2. **利用平方差公式因式分解**：<br>
   \\[
   (3a)^2 - (2b)^2 = (3a + 2b)(3a - 2b)
   \\]
3. **拼成矩形的邊長**：<br>
   將剩下的三塊拼成一塊長方形，其長與寬分別為 \\((3a + 2b)\\) 與 \\((3a - 2b)\\)。<br>
   因此此矩形較長的邊長為 **\\(3a + 2b\\)**。
故選 (D)（或「\\(3a + 2b\\)」）。
`;
}

fs.writeFileSync('./quiz_data/unit10.js', 'module.exports = ' + JSON.stringify(unit10, null, 2) + ';');
console.log('Unit 10 question 10-p1-14 (90基測II第17題) updated successfully!');
