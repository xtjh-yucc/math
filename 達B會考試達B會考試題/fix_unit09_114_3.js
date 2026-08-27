const fs = require('fs');

const unit09 = require('./quiz_data/unit09.js');

const qIndex = unit09.levels[0].questions.findIndex(q => q.id === "09-exam-4");

if (qIndex !== -1) {
  unit09.levels[0].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【圖(一) 方格紙上的八條等長線段】</div>
  <svg viewBox="0 0 220 210" class="w-56 h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Grid dashed lines -->
    <!-- Vertical grid lines: x=45, 105, 165 -->
    <line x1="45" y1="25" x2="45" y2="180" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
    <line x1="105" y1="25" x2="105" y2="180" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
    <line x1="165" y1="25" x2="165" y2="180" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>

    <!-- Horizontal grid lines: y=45, 105, 165 -->
    <line x1="25" y1="45" x2="185" y2="45" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
    <line x1="25" y1="105" x2="185" y2="105" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
    <line x1="25" y1="165" x2="185" y2="165" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>

    <!-- 8 solid black line segments -->
    <!-- 1. Top segment ①: (45,45) to (105,45) -->
    <line x1="45" y1="45" x2="105" y2="45" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
    
    <!-- 2. Left segment ②: (45,45) to (45,105) -->
    <line x1="45" y1="45" x2="45" y2="105" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>

    <!-- 3. Middle-top vertical: (105,45) to (105,105) -->
    <line x1="105" y1="45" x2="105" y2="105" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>

    <!-- 4. Middle-left horizontal: (45,105) to (105,105) -->
    <line x1="45" y1="105" x2="105" y2="105" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>

    <!-- 5. Middle-right horizontal: (105,105) to (165,105) -->
    <line x1="105" y1="105" x2="165" y2="105" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>

    <!-- 6. Right vertical segment ④: (165,105) to (165,45) -->
    <line x1="165" y1="105" x2="165" y2="45" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>

    <!-- 7. Middle-bottom vertical: (105,105) to (105,165) -->
    <line x1="105" y1="105" x2="105" y2="165" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>

    <!-- 8. Bottom-left horizontal segment ③: (45,165) to (105,165) -->
    <line x1="45" y1="165" x2="105" y2="165" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>

    <!-- Segment number circles & labels -->
    <!-- ① on top -->
    <text x="75" y="36" font-size="14" font-weight="bold" text-anchor="middle" fill="#be123c">①</text>

    <!-- ② on left -->
    <text x="28" y="80" font-size="14" font-weight="bold" fill="#be123c">②</text>

    <!-- ③ on bottom -->
    <text x="75" y="186" font-size="14" font-weight="bold" text-anchor="middle" fill="#be123c">③</text>

    <!-- ④ on right -->
    <text x="178" y="80" font-size="14" font-weight="bold" fill="#be123c">④</text>
  </svg>
</div>
`;

  unit09.levels[0].questions[qIndex].options = [
    { text: "① 和 ②", isCorrect: false },
    { text: "② 和 ③", isCorrect: true },
    { text: "② 和 ④", isCorrect: false },
    { text: "① 和 ③", isCorrect: false }
  ];

  unit09.levels[0].questions[qIndex].explanation = `
原圖形的對稱軸為通過左上頂點至右下方向的對角線：<br>
- 擦去「① 和 ②」：剛好擦去互為對稱的一組線段，剩下的 6 條線段仍對稱於原對角線，**仍為線對稱圖形**。<br>
- 擦去「② 和 ④」：剩下的圖形以中間的水平格線為對稱軸，上下完全重合，**仍為線對稱圖形**。<br>
- 擦去「① 和 ③」：剩下的圖形以中間的鉛直格線為對稱軸，左右完全重合，**仍為線對稱圖形**。<br>
- 擦去「② 和 ③」：圖形同時失去左側及下方的線段，無法找到任何水平、鉛直或對角線對稱軸，**不是線對稱圖形**。<br>
因此擦去「② 和 ③」後剩下的圖形不是線對稱圖形。故選 (B)（或「② 和 ③」）。
`;
}

fs.writeFileSync('./quiz_data/unit09.js', 'module.exports = ' + JSON.stringify(unit09, null, 2) + ';');
console.log('Unit 09 question 09-exam-4 (114會考第三題) updated successfully!');
