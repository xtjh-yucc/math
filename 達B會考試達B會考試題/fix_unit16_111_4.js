const fs = require('fs');

const unit16 = require('./quiz_data/unit16.js');

const qIndex = unit16.levels[0].questions.findIndex(q => q.id === "16-exam-1");

if (qIndex !== -1) {
  unit16.levels[0].questions[qIndex].questionText = "圖(二)為一個長方體的展開圖，且長方體的底面為正方形。根據圖中標示的長度，求此長方體的體積為何？";
  
  unit16.levels[0].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 250 260" class="w-48 h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- 4 lateral faces in horizontal row (each width 40, height 140, y=55 to 195) -->
    <!-- Lateral Face 1 (x=60..100) -->
    <rect x="60" y="55" width="40" height="140" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
    <!-- Lateral Face 2 (x=100..140) -->
    <rect x="100" y="55" width="40" height="140" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
    <!-- Lateral Face 3 (x=140..180) -->
    <rect x="140" y="55" width="40" height="140" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
    <!-- Lateral Face 4 (x=180..220) -->
    <rect x="180" y="55" width="40" height="140" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Top Base Square (x=60..100, y=15..55) -->
    <rect x="60" y="15" width="40" height="40" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Bottom Base Square (x=60..100, y=195..235) -->
    <rect x="60" y="195" width="40" height="40" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Dimension 12 above the 3 right rectangles (from x=100 to x=220) -->
    <path d="M 102,52 C 125,40 195,40 218,52" fill="none" stroke="#0f172a" stroke-width="1.2"/>
    <text x="160" y="38" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">12</text>

    <!-- Dimension 22 along the left side of the left column (from y=15 to y=235) -->
    <path d="M 58,18 C 42,70 42,180 58,232" fill="none" stroke="#0f172a" stroke-width="1.2"/>
    <text x="32" y="130" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">22</text>

    <!-- Figure label -->
    <text x="100" y="254" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 二 )</text>
  </svg>
</div>
`;

  unit16.levels[0].questions[qIndex].options = [
    { text: "224", isCorrect: true },
    { text: "144", isCorrect: false },
    { text: "264", isCorrect: false },
    { text: "300", isCorrect: false }
  ];

  unit16.levels[0].questions[qIndex].explanation = `
1. **求正方形底面的邊長**：<br>
   因為長方體的底面為正方形，所以展開圖中側面 4 個矩形的寬度皆相等（均等於底面正方形的邊長 \\(x\\)）。<br>
   由圖可知右邊 3 個矩形寬度總和為 12，故底面邊長 \\(x = 12 \\div 3 = 4\\)。<br>
2. **求長方體的柱高 \\(h\\)**：<br>
   展開圖最左邊一欄包含：上方正方形底面（邊長 4）＋ 中間側面矩形（高 \\(h\\)）＋ 下方正方形底面（邊長 4）。<br>
   總長度為 22 $\\implies 4 + h + 4 = 22 \\implies h = 22 - 8 = 14$。<br>
3. **求長方體的體積**：<br>
   體積 \\(= \\text{底面積} \\times \\text{高} = (4 \\times 4) \\times 14 = 16 \\times 14 = 224\\)。<br>
故選 (A)（或「224」）。
`;
}

fs.writeFileSync('./quiz_data/unit16.js', 'module.exports = ' + JSON.stringify(unit16, null, 2) + ';');
console.log('Unit 16 question 16-exam-1 (111會考第四題) updated successfully!');
