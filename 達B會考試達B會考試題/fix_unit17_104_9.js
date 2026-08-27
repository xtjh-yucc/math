const fs = require('fs');

const unit17 = require('./quiz_data/unit17.js');

let targetQ = null;
for (const lvl of unit17.levels) {
  for (const q of lvl.questions) {
    if (q.id === "17-p2-11" || (q.source && q.source.includes("104") && q.source.includes("9"))) {
      targetQ = q;
      break;
    }
  }
}

const menuItems = [
  { name: "吻仔魚養生粥", price: "60元" },
  { name: "蕃茄蛋炒飯", price: "70元" },
  { name: "鳳梨蛋炒飯", price: "70元" },
  { name: "酥炸排骨飯", price: "80元" },
  { name: "和風燒肉飯", price: "80元" },
  { name: "蔬菜海鮮麵", price: "90元" },
  { name: "香脆炸雞飯", price: "90元" },
  { name: "清蒸鱈魚飯", price: "100元" },
  { name: "香烤鯛魚飯", price: "100元" },
  { name: "紅燒牛腩飯", price: "110元" },
  { name: "橙汁雞丁飯", price: "120元" },
  { name: "白酒蛤蜊麵", price: "120元" },
  { name: "海鮮墨魚麵", price: "140元" },
  { name: "嫩烤豬腳飯", price: "150元" }
];

function generateMenuBoardSvg() {
  const slatW = 23;
  const slatH = 150;
  const startX = 10;
  const startY = 8;

  let svg = '';

  menuItems.forEach((item, idx) => {
    const x = startX + idx * (slatW + 2);
    // Slat body
    svg += `<rect x="${x}" y="${startY}" width="${slatW}" height="${slatH}" rx="3" fill="#cbd5e1" stroke="#334155" stroke-width="1.1"/>\n`;
    // Top peg dot
    svg += `<circle cx="${x + slatW/2}" cy="${startY + 6}" r="1.5" fill="#475569"/>\n`;
    
    // Vertical name characters
    const chars = item.name.split('');
    const charSpacing = 13.5;
    chars.forEach((ch, cidx) => {
      svg += `<text x="${x + slatW/2}" y="${startY + 21 + cidx * charSpacing}" font-size="10.5" font-weight="bold" fill="#0f172a" text-anchor="middle">${ch}</text>\n`;
    });

    // Price at bottom
    svg += `<text x="${x + slatW/2}" y="${startY + slatH - 18}" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">${item.price.replace('元', '')}</text>\n`;
    svg += `<text x="${x + slatW/2}" y="${startY + slatH - 6}" font-size="9" font-weight="bold" fill="#0f172a" text-anchor="middle">元</text>\n`;
  });

  return svg;
}

const svgCode = `
<div class="p-2 text-center">
  <svg viewBox="0 0 370 165" class="w-full max-w-lg mx-auto" xmlns="http://www.w3.org/2000/svg">
    ${generateMenuBoardSvg()}
  </svg>
</div>
`;

if (targetQ) {
  targetQ.questionText = "右圖為某餐廳的價目表，今日每份餐點價格均為價目表價格的九折。若恂恂今日在此餐廳點了橙汁雞丁飯後想再點第二份餐點，且兩份餐點的總花費不超過 200 元，則她的第二份餐點最多有幾種選擇？";

  targetQ.diagramSvg = svgCode;

  targetQ.options = [
    { text: "9", isCorrect: true },
    { text: "7", isCorrect: false },
    { text: "5", isCorrect: false },
    { text: "11", isCorrect: false }
  ];

  targetQ.explanation = `
1. **分析兩份餐點原價與折後總花費的不等式關係**：<br>
   - 第一份餐點：橙汁雞丁飯（原價 120 元）。<br>
   - 設第二份餐點原價為 \\(x\\) 元。<br>
   - 兩份餐點打九折後總花費不超過 200 元：<br>
     \\[
     (120 + x) \\times 0.9 \\le 200
     \\]
     \\[
     120 + x \\le \\frac{200}{0.9} = \\frac{2000}{9} = 222.\\overline{2}
     \\]
     \\[
     x \\le 222.\\overline{2} - 120 = \\mathbf{102.\\overline{2}}\\text{ 元}
     \\]
2. **對照價目表統計原價不超過 102.2 元的餐點**：<br>
   - 60 元：吻仔魚養生粥（1種）<br>
   - 70 元：蕃茄蛋炒飯、鳳梨蛋炒飯（2種）<br>
   - 80 元：酥炸排骨飯、和風燒肉飯（2種）<br>
   - 90 元：蔬菜海鮮麵、香脆炸雞飯（2種）<br>
   - 100 元：清蒸鱈魚飯、香烤鯛魚飯（2種）<br>
   - 110 元以上：皆大於 102.2 元（不符合）<br>
   合乎條件的餐點共有 \\(1 + 2 + 2 + 2 + 2 = \\mathbf{9}\\) 種選擇。
故選 (C)（或選項 [C] 對應的「9」）。
`;
}

fs.writeFileSync('./quiz_data/unit17.js', 'module.exports = ' + JSON.stringify(unit17, null, 2) + ';');
console.log('Unit 17 question 17-p2-11 (104會考第9題) updated successfully!');
