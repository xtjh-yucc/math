const fs = require('fs');

const unit12 = require('./quiz_data/unit12.js');

let targetQ = null;
for (const lvl of unit12.levels) {
  for (const q of lvl.questions) {
    if (q.id === "12-p1-3" || (q.source && q.source.includes("90") && q.source.includes("I") && q.source.includes("23"))) {
      targetQ = q;
      break;
    }
  }
}

if (targetQ) {
  targetQ.questionText = "如右圖，有甲、乙、丙、丁四種不相似的矩形，已知邊長均為正整數，其中有 2 個甲，1 個乙，2 個丙，1 個丁，今將這 6 個圖形，拼成一個大的矩形，則其兩鄰邊的邊長分別為多少？";

  targetQ.diagramSvg = `
<div class="p-2 text-center">
  <svg viewBox="0 0 160 225" class="w-44 h-56 mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- ==================== Row 1: 甲 (2 pieces) ==================== -->
    <!-- 甲 1 -->
    <path d="M 20,10 Q 38,3 56,10" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="38" y="7" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">x</text>
    <path d="M 16,14 Q 9,32 16,50" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="7" y="35" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">x</text>
    <rect x="20" y="14" width="36" height="36" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
    <text x="38" y="37" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">甲</text>

    <!-- 甲 2 -->
    <path d="M 100,10 Q 118,3 136,10" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="118" y="7" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">x</text>
    <path d="M 96,14 Q 89,32 96,50" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="87" y="35" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">x</text>
    <rect x="100" y="14" width="36" height="36" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
    <text x="118" y="37" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">甲</text>

    <!-- ==================== Row 2: 乙 (1 piece) ==================== -->
    <path d="M 20,68 Q 50,61 80,68" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="50" y="65" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">b</text>
    <path d="M 16,72 Q 9,90 16,108" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="7" y="93" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">x</text>
    <rect x="20" y="72" width="60" height="36" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
    <text x="50" y="95" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">乙</text>

    <!-- ==================== Row 3: 丙 (2 pieces) ==================== -->
    <!-- 丙 1 -->
    <path d="M 20,126 Q 38,119 56,126" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="38" y="123" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">x</text>
    <path d="M 16,130 Q 10,140 16,150" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="8" y="143" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">1</text>
    <rect x="20" y="130" width="36" height="20" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
    <text x="38" y="145" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">丙</text>

    <!-- 丙 2 -->
    <path d="M 100,126 Q 118,119 136,126" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="118" y="123" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">x</text>
    <path d="M 96,130 Q 90,140 96,150" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="88" y="143" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">1</text>
    <rect x="100" y="130" width="36" height="20" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
    <text x="118" y="145" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">丙</text>

    <!-- ==================== Row 4: 丁 (1 piece) ==================== -->
    <path d="M 20,172 Q 50,165 80,172" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="50" y="169" font-size="12" font-weight="bold" font-style="italic" fill="#0f172a" text-anchor="middle">b</text>
    <path d="M 16,176 Q 10,186 16,196" fill="none" stroke="#0f172a" stroke-width="1"/>
    <text x="8" y="189" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">1</text>
    <rect x="20" y="176" width="60" height="20" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
    <text x="50" y="191" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">丁</text>
  </svg>
</div>
`;

  targetQ.options = [
    { text: "2x + 1\\ ,\\ x + 6", isCorrect: false },
    { text: "2x + b\\ ,\\ x + 1", isCorrect: true },
    { text: "x + 2b\\ ,\\ 2x + 1", isCorrect: false },
    { text: "x + 1\\ ,\\ 2x + 2b", isCorrect: false }
  ];

  targetQ.explanation = `
1. **計算 6 個圖形的總面積**：<br>
   - 2 個甲：\\(2 \\times (x \\cdot x) = 2x^2\\)<br>
   - 1 個乙：\\(1 \\times (b \\cdot x) = bx\\)<br>
   - 2 個丙：\\(2 \\times (x \\cdot 1) = 2x\\)<br>
   - 1 個丁：\\(1 \\times (b \\cdot 1) = b\\)<br>
   \\[
   \\text{總面積} = 2x^2 + bx + 2x + b
   \\]
2. **利用分組提公因式進行因式分解**：<br>
   \\[
   2x^2 + bx + 2x + b = (2x^2 + 2x) + (bx + b)
   \\]
   \\[
   = 2x(x + 1) + b(x + 1) = \\mathbf{(2x + b)(x + 1)}
   \\]
因此拼成的大矩形兩鄰邊長分別為 **\\(2x + b\\)** 與 **\\(x + 1\\)**。<br>
故選 (B)（或選項 [D] 對應的「\\(2x + b\\ ,\\ x + 1\\)」）。
`;
}

fs.writeFileSync('./quiz_data/unit12.js', 'module.exports = ' + JSON.stringify(unit12, null, 2) + ';');
console.log('Unit 12 question 12-p1-3 (90基測I第23題) updated successfully!');
