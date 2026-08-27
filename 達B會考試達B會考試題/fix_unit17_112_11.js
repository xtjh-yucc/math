const fs = require('fs');

const unit17 = require('./quiz_data/unit17.js');

let targetQ = null;
for (const lvl of unit17.levels) {
  for (const q of lvl.questions) {
    if (q.id === "17-p2-15" || (q.source && q.source.includes("112") && (q.source.includes("11") || q.source.includes("十一")))) {
      targetQ = q;
      break;
    }
  }
}

const svgCode = `
<div class="p-2 text-center">
  <svg viewBox="0 0 450 140" class="w-full max-w-xl mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- ==================== Table (一) ==================== -->
    <text x="130" y="14" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">表 ( 一 )</text>
    
    <!-- Table 1 Outer Frame -->
    <rect x="10" y="20" width="240" height="110" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
    <!-- Horizontal Dividers -->
    <line x1="10" y1="45" x2="250" y2="45" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="10" y1="67" x2="250" y2="67" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="10" y1="105" x2="250" y2="105" stroke="#0f172a" stroke-width="1.2"/>
    <!-- Vertical Divider -->
    <line x1="100" y1="20" x2="100" y2="130" stroke="#0f172a" stroke-width="1.2"/>

    <!-- Table 1 Header -->
    <text x="55" y="37" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">咖啡因含量標示</text>
    <text x="175" y="37" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">咖啡因含量</text>

    <!-- Table 1 Rows -->
    <text x="55" y="59" font-size="11" font-weight="bold" fill="#be123c" text-anchor="middle">紅色</text>
    <text x="110" y="59" font-size="11" font-weight="bold" fill="#0f172a">超過 200 毫克</text>

    <text x="55" y="89" font-size="11" font-weight="bold" fill="#b45309" text-anchor="middle">黃色</text>
    <text x="110" y="80" font-size="10.5" font-weight="bold" fill="#0f172a">超過 100 毫克，</text>
    <text x="110" y="96" font-size="10.5" font-weight="bold" fill="#0f172a">但不超過 200 毫克</text>

    <text x="55" y="121" font-size="11" font-weight="bold" fill="#15803d" text-anchor="middle">綠色</text>
    <text x="110" y="121" font-size="11" font-weight="bold" fill="#0f172a">不超過 100 毫克</text>

    <!-- ==================== Table (二) ==================== -->
    <text x="352" y="14" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">表 ( 二 )</text>

    <!-- Table 2 Outer Frame -->
    <rect x="265" y="20" width="175" height="72" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
    <!-- Horizontal Dividers -->
    <line x1="265" y1="44" x2="440" y2="44" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="265" y1="68" x2="440" y2="68" stroke="#0f172a" stroke-width="1.2"/>
    <!-- Vertical Dividers -->
    <line x1="298" y1="44" x2="298" y2="92" stroke="#0f172a" stroke-width="1.2"/>
    <line x1="352" y1="20" x2="352" y2="92" stroke="#0f172a" stroke-width="1.2"/>

    <!-- Table 2 Header -->
    <text x="308" y="36" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">容量</text>
    <text x="396" y="36" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">咖啡因含量標示</text>

    <!-- Table 2 Rows -->
    <text x="281" y="60" font-size="10.5" font-weight="bold" fill="#0f172a" text-anchor="middle">中杯</text>
    <text x="325" y="60" font-size="10.5" font-weight="bold" fill="#0f172a" text-anchor="middle">360毫升</text>
    <text x="396" y="60" font-size="11" font-weight="bold" fill="#b45309" text-anchor="middle">黃色</text>

    <text x="281" y="84" font-size="10.5" font-weight="bold" fill="#0f172a" text-anchor="middle">大杯</text>
    <text x="325" y="84" font-size="10.5" font-weight="bold" fill="#0f172a" text-anchor="middle">480毫升</text>
    <text x="396" y="84" font-size="11" font-weight="bold" fill="#be123c" text-anchor="middle">紅色</text>
  </svg>
</div>
`;

if (targetQ) {
  targetQ.questionText = "業者販售含咖啡因飲料時通常會以紅、黃、綠三色來標示每杯飲料的咖啡因含量，各顏色的意義如表(一)所示。我國建議每位成人一日的咖啡因攝取量不超過 300 毫克，歐盟則建議一日不超過 400 毫克。表(二)為某商店美式咖啡的容量及咖啡因含量標示，已知該店美式咖啡每毫升的咖啡因含量相同，判斷一位成人一日喝 2 杯該店中杯的美式咖啡，其咖啡因攝取量是否符合我國或歐盟的建議？";

  targetQ.diagramSvg = svgCode;

  targetQ.options = [
    { text: "不符合我國，符合歐盟", isCorrect: true },
    { text: "符合我國也符合歐盟", isCorrect: false },
    { text: "不符合我國也不符合歐盟", isCorrect: false },
    { text: "符合我國，不符合歐盟", isCorrect: false }
  ];

  targetQ.explanation = `
1. **依表(一)與表(二)建立咖啡因含量不等式**：<br>
   設每毫升美式咖啡含咖啡因 \\(x\\) 毫克。<br>
   - 中杯（360 毫升）標示黃色：\\(100 < 360x \\le 200 \\implies \\frac{5}{18} < x \\le \\frac{5}{9}\\)<br>
   - 大杯（480 毫升）標示紅色：\\(480x > 200 \\implies x > \\frac{200}{480} = \\frac{5}{12}\\)<br>
   綜合兩式可得：\\(\\frac{5}{12} < x \\le \\frac{5}{9}\\)。<br>
2. **計算一日喝 2 杯中杯（共 \\(2 \\times 360 = 720\\) 毫升）的咖啡因攝取量**：<br>
   \\[
   720 \\times \\frac{5}{12} < 720x \\le 720 \\times \\frac{5}{9}
   \\]
   \\[
   \\mathbf{300 < 720x \\le 400}\\text{ 毫克}
   \\]
3. **判斷是否符合攝取建議**：<br>
   - **我國建議（\\(\\le 300\\) 毫克）**：因為攝取量 \\(> 300\\) 毫克，所以 **不符合我國建議**。<br>
   - **歐盟建議（\\(\\le 400\\) 毫克）**：因為攝取量 \\(\\le 400\\) 毫克，所以 **符合歐盟建議**。<br>
故選 (D)（或選項 [B] 對應的「不符合我國，符合歐盟」）。
`;
}

fs.writeFileSync('./quiz_data/unit17.js', 'module.exports = ' + JSON.stringify(unit17, null, 2) + ';');
console.log('Unit 17 question 17-p2-15 (112會考第11題) updated successfully!');
