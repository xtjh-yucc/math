const fs = require('fs');

const unit09 = require('./quiz_data/unit09.js');

const qIndex = unit09.levels[1].questions.findIndex(q => q.id === "09-p1-2");

if (qIndex !== -1) {
  unit09.levels[1].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-1">【101 基測 第 10 題 圖示】</div>
  <svg viewBox="0 0 280 230" class="w-64 h-52 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Column Headers -->
    <text x="114" y="22" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">第一行</text>
    <text x="114" y="44" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">↓</text>

    <text x="152" y="22" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">第二行</text>
    <text x="152" y="44" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">↓</text>

    <text x="190" y="22" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">第三行</text>
    <text x="190" y="44" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">↓</text>

    <text x="228" y="22" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">第四行</text>
    <text x="228" y="44" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">↓</text>

    <!-- Row Headers -->
    <text x="86" y="82" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">第一列 →</text>
    <text x="86" y="120" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">第二列 →</text>
    <text x="86" y="158" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">第三列 →</text>
    <text x="86" y="196" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="end">第四列 →</text>

    <!-- 4x4 Grid Cells (X0=95, Y0=56, size=38) -->
    <!-- Row 1 -->
    <rect x="95" y="56" width="38" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
    <rect x="133" y="56" width="38" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
    <rect x="171" y="56" width="38" height="38" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.2"/>
    <rect x="209" y="56" width="38" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>

    <!-- Row 2 -->
    <rect x="95" y="94" width="38" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
    <rect x="133" y="94" width="38" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
    <rect x="171" y="94" width="38" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
    <rect x="209" y="94" width="38" height="38" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.2"/>

    <!-- Row 3 -->
    <rect x="95" y="132" width="38" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
    <rect x="133" y="132" width="38" height="38" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.2"/>
    <rect x="171" y="132" width="38" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
    <rect x="209" y="132" width="38" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>

    <!-- Row 4 -->
    <rect x="95" y="170" width="38" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
    <rect x="133" y="170" width="38" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
    <rect x="171" y="170" width="38" height="38" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.2"/>
    <rect x="209" y="170" width="38" height="38" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>

    <!-- Grid outer border -->
    <rect x="95" y="56" width="152" height="152" fill="none" stroke="#0f172a" stroke-width="2"/>
  </svg>
</div>
`;

  unit09.levels[1].questions[qIndex].options = [
    { text: "第二列第一行", isCorrect: true },
    { text: "第四列第一行", isCorrect: false },
    { text: "第三列第三行", isCorrect: false },
    { text: "第一列第四行", isCorrect: false }
  ];

  unit09.levels[1].questions[qIndex].explanation = `
觀察已塗成灰色的四個格子：(第一列第三行)、(第二列第四行)、(第三列第二行)、(第四列第三行)。<br>
若以「右上角至左下角的對角線」為對稱軸：<br>
- (第一列第三行) 與 (第二列第四行) 互為對稱點。<br>
- (第三列第二行) 剛好位在此對角線上（自身對稱）。<br>
- (第四列第三行) 的對稱點為 **(第二列第一行)**。<br>
因此將「**第二列第一行**」塗成灰色後，整張紙片的灰色區域即成為以該對角線為對稱軸的線對稱圖形。<br>
故選 (A)（或「第二列第一行」）。
`;
}

fs.writeFileSync('./quiz_data/unit09.js', 'module.exports = ' + JSON.stringify(unit09, null, 2) + ';');
console.log('Unit 09 question 09-p1-2 (101基測第10題) updated successfully!');
