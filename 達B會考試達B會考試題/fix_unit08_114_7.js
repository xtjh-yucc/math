const fs = require('fs');

const unit08 = require('./quiz_data/unit08.js');

const qIndex = unit08.levels[0].questions.findIndex(q => q.id === "08-exam-2");

if (qIndex !== -1) {
  unit08.levels[0].questions[qIndex].questionText = "圖(四)為某國預估 50 年後的人口變動數直方圖，各組的數值若為正數表示該組人口 50 年後會增加，若為負數表示該組人口 50 年後會減少。根據此圖預估該國 60 歲以上的人口，50 年後會增加或減少多少人？";
  
  unit08.levels[0].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 460 225" class="w-full max-w-lg mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- Outer frame -->
    <rect x="65" y="10" width="355" height="175" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>

    <!-- Horizontal grid lines -->
    <!-- y = 30 (200) -->
    <line x1="65" y1="30" x2="420" y2="30" stroke="#cbd5e1" stroke-width="1"/>
    <!-- y = 65 (100) -->
    <line x1="65" y1="65" x2="420" y2="65" stroke="#cbd5e1" stroke-width="1"/>
    <!-- y = 100 (0 baseline) -->
    <line x1="65" y1="100" x2="420" y2="100" stroke="#0f172a" stroke-width="1.8"/>
    <!-- y = 135 (-100) -->
    <line x1="65" y1="135" x2="420" y2="135" stroke="#cbd5e1" stroke-width="1"/>
    <!-- y = 170 (-200) -->
    <line x1="65" y1="170" x2="420" y2="170" stroke="#cbd5e1" stroke-width="1"/>

    <!-- Y-axis value labels -->
    <text x="58" y="34" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="end">200</text>
    <text x="58" y="69" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="end">100</text>
    <text x="58" y="104" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="end">0</text>
    <text x="58" y="139" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="end">−100</text>
    <text x="58" y="174" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="end">−200</text>

    <!-- Y-axis Title -->
    <g transform="translate(18, 100) rotate(-90)">
      <text x="0" y="0" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">人口變動數(萬人)</text>
    </g>

    <!-- BARS -->
    <!-- 0~10: -109 -->
    <rect x="65" y="100" width="38.5" height="38" fill="#9ca3af" stroke="#0f172a" stroke-width="1.2"/>
    <text x="84" y="152" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">−109</text>

    <!-- 10~20: -108 -->
    <rect x="103.5" y="100" width="38.5" height="37.8" fill="#9ca3af" stroke="#0f172a" stroke-width="1.2"/>
    <text x="122.7" y="152" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">−108</text>

    <!-- 20~30: -186 -->
    <rect x="142" y="100" width="38.5" height="65" fill="#9ca3af" stroke="#0f172a" stroke-width="1.2"/>
    <text x="161.2" y="178" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">−186</text>

    <!-- 30~40: -202 -->
    <rect x="180.5" y="100" width="38.5" height="70.7" fill="#9ca3af" stroke="#0f172a" stroke-width="1.2"/>
    <text x="199.7" y="184" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">−202</text>

    <!-- 40~50: -215 -->
    <rect x="219" y="100" width="38.5" height="75.2" fill="#9ca3af" stroke="#0f172a" stroke-width="1.2"/>
    <text x="238.2" y="187" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">−215</text>

    <!-- 50~60: -162 -->
    <rect x="257.5" y="100" width="38.5" height="56.7" fill="#9ca3af" stroke="#0f172a" stroke-width="1.2"/>
    <text x="276.7" y="170" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">−162</text>

    <!-- 60~70: -109 -->
    <rect x="296" y="100" width="38.5" height="38" fill="#9ca3af" stroke="#0f172a" stroke-width="1.2"/>
    <text x="315.2" y="152" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">−109</text>

    <!-- 70~80: +112 -->
    <rect x="334.5" y="60.8" width="38.5" height="39.2" fill="#9ca3af" stroke="#0f172a" stroke-width="1.2"/>
    <text x="353.7" y="54" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">112</text>

    <!-- 80~90+: +204 -->
    <rect x="373" y="28.6" width="38.5" height="71.4" fill="#9ca3af" stroke="#0f172a" stroke-width="1.2"/>
    <text x="392.2" y="22" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">204</text>

    <!-- X-axis tick labels -->
    <text x="65" y="93" font-size="11" font-weight="bold" fill="#0f172a">0</text>
    <text x="103.5" y="93" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">10</text>
    <text x="142" y="93" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">20</text>
    <text x="180.5" y="93" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">30</text>
    <text x="219" y="93" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">40</text>
    <text x="257.5" y="93" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">50</text>
    <text x="296" y="93" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">60</text>
    <text x="334.5" y="114" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">70</text>
    <text x="373" y="114" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">80</text>
    <text x="411.5" y="114" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">90+</text>

    <text x="426" y="104" font-size="11" font-weight="bold" fill="#0f172a">年齡(歲)</text>

    <!-- Note & Figure label -->
    <text x="350" y="199" font-size="9" font-weight="bold" fill="#334155" text-anchor="middle">註：80～90+為年齡80歲以上的人口</text>
    <text x="240" y="217" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">圖 ( 四 )</text>
  </svg>
</div>
`;

  unit08.levels[0].questions[qIndex].options = [
    { text: "增加 207 萬人", isCorrect: true },
    { text: "增加 425 萬人", isCorrect: false },
    { text: "減少 109 萬人", isCorrect: false },
    { text: "減少 271 萬人", isCorrect: false }
  ];

  unit08.levels[0].questions[qIndex].explanation = `
由直方圖可知 60 歲以上各年齡組的人口變動數如下：<br>
- \\(60 \\sim 70\\) 歲：\\(-109\\) 萬人（減少 109 萬人）<br>
- \\(70 \\sim 80\\) 歲：\\(+112\\) 萬人（增加 112 萬人）<br>
- \\(80 \\sim 90+\\) 歲：\\(+204\\) 萬人（增加 204 萬人）<br>
將 60 歲以上各組變動數相加：<br>
\\((-109) + 112 + 204 = 207\\) 萬人。<br>
因為計算結果為正數，表示 50 年後 60 歲以上人口會 **增加 207 萬人**。<br>
故選 (A)（或「增加 207 萬人」）。
`;
}

fs.writeFileSync('./quiz_data/unit08.js', 'module.exports = ' + JSON.stringify(unit08, null, 2) + ';');
console.log('Unit 08 question 08-exam-2 (114會考第七題) updated successfully!');
