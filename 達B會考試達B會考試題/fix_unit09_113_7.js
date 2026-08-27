const fs = require('fs');

// Pattern A tile SVG definition:
// Tile size: 60 x 60
function getTileA() {
  return `
    <g class="tile-a">
      <!-- Base gray square -->
      <rect x="0" y="0" width="60" height="60" fill="#94a3b8"/>
      
      <!-- Four curved white petals radiating from (30, 30) -->
      <!-- Top-left petal to (0,0) -->
      <path d="M 30,30 Q 10,25 0,0 Q 25,10 30,30 Z" fill="#ffffff"/>
      <!-- Top-right petal to (60,0) -->
      <path d="M 30,30 Q 35,10 60,0 Q 50,25 30,30 Z" fill="#ffffff"/>
      <!-- Bottom-right petal to (60,60) -->
      <path d="M 30,30 Q 50,35 60,60 Q 35,50 30,30 Z" fill="#ffffff"/>
      <!-- Bottom-left petal to (0,60) -->
      <path d="M 30,30 Q 25,50 0,60 Q 10,35 30,30 Z" fill="#ffffff"/>

      <!-- Dark gray markings -->
      <!-- Top chevron/rhombus -->
      <polygon points="30,5 40,15 32,23 22,13" fill="#334155"/>
      <!-- Bottom chevron/rhombus -->
      <polygon points="30,55 40,45 32,37 22,47" fill="#334155"/>
      <!-- Left rectangle -->
      <polygon points="0,32 12,44 6,50 0,44" fill="#334155"/>
      <!-- Right rectangle -->
      <polygon points="60,28 48,16 54,10 60,16" fill="#334155"/>

      <!-- Outer border -->
      <rect x="0" y="0" width="60" height="60" fill="none" stroke="#cbd5e1" stroke-width="1"/>
    </g>
  `;
}

// Pattern B: vertically flipped A
function getTileB() {
  return `
    <g class="tile-b" transform="translate(0, 60) scale(1, -1)">
      ${getTileA()}
    </g>
  `;
}

const unit09 = require('./quiz_data/unit09.js');
const qIndex = unit09.levels[0].questions.findIndex(q => q.id === "09-exam-3");

if (qIndex !== -1) {
  unit09.levels[0].questions[qIndex].diagramSvg = `
<div class="p-2 text-center">
  <div class="text-xs font-bold text-amber-900 mb-2">【圖(四)、圖(五)、圖(六) 圖案排列】</div>
  <svg viewBox="0 0 420 160" class="w-full max-w-lg mx-auto" xmlns="http://www.w3.org/2000/svg">
    <!-- DEFINITIONS -->
    <defs>
      <g id="tileA">${getTileA()}</g>
      <g id="tileB">${getTileB()}</g>
    </defs>

    <!-- 1. 圖(四) (A and B vertically stacked) -->
    <!-- Pattern A -->
    <text x="15" y="42" font-size="14" font-weight="bold" fill="#0f172a">A</text>
    <g transform="translate(30, 10) scale(0.8)">
      <use href="#tileA"/>
    </g>

    <!-- Pattern B -->
    <text x="15" y="102" font-size="14" font-weight="bold" fill="#0f172a">B</text>
    <g transform="translate(30, 68) scale(0.8)">
      <use href="#tileB"/>
    </g>
    <text x="54" y="138" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a">圖 ( 四 )</text>

    <!-- 2. 圖(五) (4 of A: [A, A; A, A]) -->
    <g transform="translate(115, 12)">
      <!-- Top-left -->
      <g transform="translate(0, 0)"><use href="#tileA"/></g>
      <!-- Top-right -->
      <g transform="translate(60, 0)"><use href="#tileA"/></g>
      <!-- Bottom-left -->
      <g transform="translate(0, 60)"><use href="#tileA"/></g>
      <!-- Bottom-right -->
      <g transform="translate(60, 60)"><use href="#tileA"/></g>
      <rect x="0" y="0" width="120" height="120" fill="none" stroke="#0f172a" stroke-width="1.5"/>
    </g>
    <text x="175" y="148" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a">圖 ( 五 )</text>

    <!-- 3. 圖(六) (2 of A on top, 2 of B on bottom: [A, A; B, B]) -->
    <g transform="translate(265, 12)">
      <!-- Top-left A -->
      <g transform="translate(0, 0)"><use href="#tileA"/></g>
      <!-- Top-right A -->
      <g transform="translate(60, 0)"><use href="#tileA"/></g>
      <!-- Bottom-left B -->
      <g transform="translate(0, 60)"><use href="#tileB"/></g>
      <!-- Bottom-right B -->
      <g transform="translate(60, 60)"><use href="#tileB"/></g>
      <rect x="0" y="0" width="120" height="120" fill="none" stroke="#0f172a" stroke-width="1.5"/>
    </g>
    <text x="325" y="148" font-size="12" font-weight="bold" text-anchor="middle" fill="#0f172a">圖 ( 六 )</text>
  </svg>
</div>
`;

  unit09.levels[0].questions[qIndex].options = [
    { text: "圖(五)不是，圖(六)是", isCorrect: true },
    { text: "圖(五)是，圖(六)不是", isCorrect: false },
    { text: "圖(五)、圖(六)皆是", isCorrect: false },
    { text: "圖(五)、圖(六)皆不是", isCorrect: false }
  ];

  unit09.levels[0].questions[qIndex].explanation = `
1. **圖(五)**：由 4 個相同的 \\(A\\) 圖組成。\\(A\\) 本身不具線對稱性，當對折時（無論水平、鉛直或對角線），均無法與自身重合，故 **圖(五)不是線對稱圖形**。<br>
2. **圖(六)**：上半部由兩個 \\(A\\) 圖組成，下半部由兩個 \\(B\\) 圖組成。因為 \\(B\\) 圖是 \\(A\\) 圖經過「上下翻轉（以水平線為對稱軸對折）」而得，所以若以圖(六)中央的水平直線為對稱軸對折，上半部的兩個 \\(A\\) 圖恰好會與下半部的兩個 \\(B\\) 圖完全重合。<br>
因此 **圖(六)具有一條水平對稱軸，是線對稱圖形**。<br>
綜合上述，**圖(五)不是，圖(六)是**。故選 (A)（或「圖(五)不是，圖(六)是」）。
`;
}

fs.writeFileSync('./quiz_data/unit09.js', 'module.exports = ' + JSON.stringify(unit09, null, 2) + ';');
console.log('Unit 09 question 09-exam-3 (113會考第七題) updated successfully!');
