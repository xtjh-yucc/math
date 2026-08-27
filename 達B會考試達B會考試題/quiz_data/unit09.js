module.exports = {
  "unitId": "09",
  "unitName": "09-線對稱與三視圖",
  "bookInfo": "第二冊第 6 章",
  "novelTheme": "飛狐外傳 (清乾隆·胡斐胡家刀法·飛狐凌霄)",
  "levels": [
    {
      "levelId": "09-exam",
      "levelName": "歷屆會考精選",
      "questions": [
        {
          "id": "09-exam-1",
          "source": "112會考 第三題",
          "questionText": "圖(一)的立體圖形由相同大小的正方體積木堆疊而成。判斷拿走圖(一)的哪一個積木後，此圖形前視圖的形狀會改變？",
          "options": [
            {
              "text": "甲",
              "isCorrect": true
            },
            {
              "text": "乙",
              "isCorrect": false
            },
            {
              "text": "丙",
              "isCorrect": false
            },
            {
              "text": "丁",
              "isCorrect": false
            }
          ],
          "explanation": "\n觀察立體圖形由「前面」投影的前視圖（三行各行的最高高度）：<br>\n- **左行**：前面有丁（高度 1），但其後方有高達 3 層的積木柱，故左行前視圖高度為 3。<br>\n- **中行**：各排高度均為 1（包含丙），故中行前視圖高度為 1。<br>\n- **右行**：前排乙高度為 2，後排甲高度為 3，故右行前視圖高度為 3。<br>\n原圖形的前視圖由左至右的高度分別為 **3、1、3**。<br>\n- 若拿走「乙」，右行後方仍有甲（高度 3），前視圖仍為 3、1、3 不變。<br>\n- 若拿走「丙」，中行後方仍有高度 1 的積木，前視圖仍為 3、1、3 不變。<br>\n- 若拿走「丁」，左行後方仍有高度 3 的積木柱，前視圖仍為 3、1、3 不變。<br>\n- 若拿走「甲」，右行最高高度由 3 下降為 2（剩下乙的高度的 2），前視圖變為 **3、1、2**，形狀發生改變。<br>\n因此拿走積木「甲」後前視圖形狀會改變。故選 (A) 甲。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【圖(一) 立體積木堆疊與觀察方向】</div>\n  <svg viewBox=\"0 0 240 190\" class=\"w-60 h-48 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    \n    <polygon points=\"105,71 127,82 105,93 83,82\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"83,82 105,93 105,117 83,106\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"105,93 127,82 127,106 105,117\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"105,47 127,58 105,69 83,58\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"83,58 105,69 105,93 83,82\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"105,69 127,58 127,82 105,93\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"105,23 127,34 105,45 83,34\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"83,34 105,45 105,69 83,58\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"105,45 127,34 127,58 105,69\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"127,82 149,93 127,104 105,93\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"105,93 127,104 127,128 105,117\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"127,104 149,93 149,117 127,128\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"149,93 171,104 149,115 127,104\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"127,104 149,115 149,139 127,128\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"149,115 171,104 171,128 149,139\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"149,69 171,80 149,91 127,80\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"127,80 149,91 149,115 127,104\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"149,91 171,80 171,104 149,115\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"149,45 171,56 149,67 127,56\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"127,56 149,67 149,91 127,80\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"149,67 171,56 171,80 149,91\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"105,93 127,104 105,115 83,104\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"83,104 105,115 105,139 83,128\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"105,115 127,104 127,128 105,139\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"127,104 149,115 127,126 105,115\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"105,115 127,126 127,150 105,139\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"127,126 149,115 149,139 127,150\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"127,80 149,91 127,102 105,91\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"105,91 127,102 127,126 105,115\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"127,102 149,91 149,115 127,126\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"61,93 83,104 61,115 39,104\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"39,104 61,115 61,139 39,128\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"61,115 83,104 83,128 61,139\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"83,104 105,115 83,126 61,115\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"61,115 83,126 83,150 61,139\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n    <polygon points=\"83,126 105,115 105,139 83,150\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/>\n\n    <!-- Leader line & Label for 甲 -->\n    <line x1=\"149\" y1=\"53\" x2=\"185\" y2=\"30\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <text x=\"190\" y=\"34\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">甲</text>\n\n    <!-- Leader line & Label for 乙 -->\n    <line x1=\"127\" y1=\"88\" x2=\"185\" y2=\"73\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <text x=\"190\" y=\"77\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">乙</text>\n\n    <!-- Leader line & Label for 丙 -->\n    <line x1=\"93\" y1=\"130\" x2=\"170\" y2=\"155\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <text x=\"176\" y=\"160\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">丙</text>\n\n    <!-- Leader line & Label for 丁 -->\n    <line x1=\"50\" y1=\"123\" x2=\"50\" y2=\"158\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <text x=\"45\" y=\"173\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">丁</text>\n\n    <!-- Front viewing arrow (前面 ➔) -->\n    <g transform=\"translate(18, 142)\">\n      <line x1=\"0\" y1=\"0\" x2=\"20\" y2=\"-10\" stroke=\"#be123c\" stroke-width=\"2.2\"/>\n      <polygon points=\"20,-10 13,-12 15,-4\" fill=\"#be123c\"/>\n      <text x=\"-5\" y=\"15\" font-size=\"11\" font-weight=\"bold\" fill=\"#be123c\">前面</text>\n    </g>\n  </svg>\n</div>\n"
        },
        {
          "id": "09-exam-2",
          "source": "112會考大陸考場 第一題",
          "questionText": "下列選項中的圖形有一個為線對稱圖形，判斷此圖形為何？",
          "options": [
            {
              "text": "(A)",
              "isCorrect": false
            },
            {
              "text": "(B)",
              "isCorrect": false
            },
            {
              "text": "(C)",
              "isCorrect": true
            },
            {
              "text": "(D)",
              "isCorrect": false
            }
          ],
          "explanation": "\n各選項線對稱分析：<br>\n- **(A)**：為中心對稱圖形（旋轉 \\(180^\\circ\\) 重合），但無對稱軸，不是線對稱圖形。<br>\n- **(B)**：中間兩條線段長度不相等，無水平對稱軸，不是線對稱圖形。<br>\n- **(C)**：虛線圓本身對稱於過圓心的任意直線；圓心處的向下箭頭與向右箭頭夾角為 \\(90^\\circ\\)，以夾角的平分線（斜率為 \\(-1\\) 之直線）作為對稱軸對折，向下箭頭與向右箭頭會完全重合，且圓形兩側亦完全重合。因此 **(C) 是線對稱圖形**。<br>\n- **(D)**：為彎曲豆狀圖形，內部點分布不對稱，不是線對稱圖形。<br>\n故選 (C)。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-2\">【112 會考大陸考場 第一題 各選項圖形】</div>\n  <div class=\"grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-lg mx-auto\">\n    <!-- Option A -->\n    <div class=\"border border-amber-300 rounded p-1.5 bg-amber-50/60 shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(A)</div>\n      <svg viewBox=\"0 0 100 90\" class=\"w-20 h-18 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- Top: Rectangle (left) + Square (right) -->\n        <rect x=\"8\" y=\"15\" width=\"48\" height=\"24\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n        <rect x=\"62\" y=\"15\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n        <!-- Bottom: Square (left) + Rectangle (right) -->\n        <rect x=\"8\" y=\"47\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n        <rect x=\"38\" y=\"47\" width=\"48\" height=\"24\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n      </svg>\n    </div>\n\n    <!-- Option B -->\n    <div class=\"border border-amber-300 rounded p-1.5 bg-amber-50/60 shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(B)</div>\n      <svg viewBox=\"0 0 100 90\" class=\"w-20 h-18 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <rect x=\"12\" y=\"10\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n        <line x1=\"26\" y1=\"17\" x2=\"82\" y2=\"17\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n\n        <rect x=\"12\" y=\"28\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n        <line x1=\"26\" y1=\"35\" x2=\"68\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n\n        <rect x=\"12\" y=\"46\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n        <line x1=\"26\" y1=\"53\" x2=\"50\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n\n        <rect x=\"12\" y=\"64\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n        <line x1=\"26\" y1=\"71\" x2=\"82\" y2=\"71\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n      </svg>\n    </div>\n\n    <!-- Option C -->\n    <div class=\"border border-amber-300 rounded p-1.5 bg-amber-50/60 shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(C)</div>\n      <svg viewBox=\"0 0 100 90\" class=\"w-20 h-18 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <circle cx=\"50\" cy=\"50\" r=\"30\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-dasharray=\"4,4\"/>\n        <line x1=\"50\" y1=\"20\" x2=\"50\" y2=\"50\" stroke=\"#0f172a\" stroke-width=\"3\"/>\n        <polygon points=\"50,56 44,46 56,46\" fill=\"#0f172a\"/>\n        <line x1=\"50\" y1=\"50\" x2=\"74\" y2=\"50\" stroke=\"#0f172a\" stroke-width=\"3\"/>\n        <polygon points=\"80,50 70,44 70,56\" fill=\"#0f172a\"/>\n      </svg>\n    </div>\n\n    <!-- Option D -->\n    <div class=\"border border-amber-300 rounded p-1.5 bg-amber-50/60 shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(D)</div>\n      <svg viewBox=\"0 0 100 90\" class=\"w-20 h-18 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <path d=\"M 20,38 C 20,22 45,12 70,22 C 85,28 92,48 88,68 C 84,82 72,85 70,72 C 68,58 60,46 45,46 C 35,46 30,52 24,52 C 18,52 20,44 20,38 Z\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n        <circle cx=\"28\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/>\n        <circle cx=\"48\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/>\n        <circle cx=\"68\" cy=\"38\" r=\"3.5\" fill=\"#0f172a\"/>\n        <circle cx=\"78\" cy=\"55\" r=\"3.5\" fill=\"#0f172a\"/>\n        <circle cx=\"75\" cy=\"72\" r=\"3.5\" fill=\"#0f172a\"/>\n      </svg>\n    </div>\n  </div>\n</div>\n"
        },
        {
          "id": "09-exam-3",
          "source": "113會考 第七題",
          "questionText": "圖(四)有 \\(A、B\\) 兩種圖案，其中 \\(A\\) 經過上下翻轉後與 \\(B\\) 相同，且圖案的外圍是正方形。圖(五)是將四個 \\(A\\) 圖以緊密且不重疊的方式排列成大正方形，圖(六)是將兩個 \\(A\\) 圖與兩個 \\(B\\) 圖以緊密且不重疊的方式排列成大正方形。判斷圖(五)、圖(六)是否為線對稱圖形？",
          "options": [
            {
              "text": "圖(五)不是，圖(六)是",
              "isCorrect": true
            },
            {
              "text": "圖(五)是，圖(六)不是",
              "isCorrect": false
            },
            {
              "text": "圖(五)、圖(六)皆是",
              "isCorrect": false
            },
            {
              "text": "圖(五)、圖(六)皆不是",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **圖(五)**：由 4 個相同的 \\(A\\) 圖組成。\\(A\\) 本身不具線對稱性，當對折時（無論水平、鉛直或對角線），均無法與自身重合，故 **圖(五)不是線對稱圖形**。<br>\n2. **圖(六)**：上半部由兩個 \\(A\\) 圖組成，下半部由兩個 \\(B\\) 圖組成。因為 \\(B\\) 圖是 \\(A\\) 圖經過「上下翻轉（以水平線為對稱軸對折）」而得，所以若以圖(六)中央的水平直線為對稱軸對折，上半部的兩個 \\(A\\) 圖恰好會與下半部的兩個 \\(B\\) 圖完全重合。<br>\n因此 **圖(六)具有一條水平對稱軸，是線對稱圖形**。<br>\n綜合上述，**圖(五)不是，圖(六)是**。故選 (A)（或「圖(五)不是，圖(六)是」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-2\">【圖(四)、圖(五)、圖(六) 圖案排列】</div>\n  <svg viewBox=\"0 0 420 160\" class=\"w-full max-w-lg mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- DEFINITIONS -->\n    <defs>\n      <g id=\"tileA\">\n    <g class=\"tile-a\">\n      <!-- Base gray square -->\n      <rect x=\"0\" y=\"0\" width=\"60\" height=\"60\" fill=\"#94a3b8\"/>\n      \n      <!-- Four curved white petals radiating from (30, 30) -->\n      <!-- Top-left petal to (0,0) -->\n      <path d=\"M 30,30 Q 10,25 0,0 Q 25,10 30,30 Z\" fill=\"#ffffff\"/>\n      <!-- Top-right petal to (60,0) -->\n      <path d=\"M 30,30 Q 35,10 60,0 Q 50,25 30,30 Z\" fill=\"#ffffff\"/>\n      <!-- Bottom-right petal to (60,60) -->\n      <path d=\"M 30,30 Q 50,35 60,60 Q 35,50 30,30 Z\" fill=\"#ffffff\"/>\n      <!-- Bottom-left petal to (0,60) -->\n      <path d=\"M 30,30 Q 25,50 0,60 Q 10,35 30,30 Z\" fill=\"#ffffff\"/>\n\n      <!-- Dark gray markings -->\n      <!-- Top chevron/rhombus -->\n      <polygon points=\"30,5 40,15 32,23 22,13\" fill=\"#334155\"/>\n      <!-- Bottom chevron/rhombus -->\n      <polygon points=\"30,55 40,45 32,37 22,47\" fill=\"#334155\"/>\n      <!-- Left rectangle -->\n      <polygon points=\"0,32 12,44 6,50 0,44\" fill=\"#334155\"/>\n      <!-- Right rectangle -->\n      <polygon points=\"60,28 48,16 54,10 60,16\" fill=\"#334155\"/>\n\n      <!-- Outer border -->\n      <rect x=\"0\" y=\"0\" width=\"60\" height=\"60\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n    </g>\n  </g>\n      <g id=\"tileB\">\n    <g class=\"tile-b\" transform=\"translate(0, 60) scale(1, -1)\">\n      \n    <g class=\"tile-a\">\n      <!-- Base gray square -->\n      <rect x=\"0\" y=\"0\" width=\"60\" height=\"60\" fill=\"#94a3b8\"/>\n      \n      <!-- Four curved white petals radiating from (30, 30) -->\n      <!-- Top-left petal to (0,0) -->\n      <path d=\"M 30,30 Q 10,25 0,0 Q 25,10 30,30 Z\" fill=\"#ffffff\"/>\n      <!-- Top-right petal to (60,0) -->\n      <path d=\"M 30,30 Q 35,10 60,0 Q 50,25 30,30 Z\" fill=\"#ffffff\"/>\n      <!-- Bottom-right petal to (60,60) -->\n      <path d=\"M 30,30 Q 50,35 60,60 Q 35,50 30,30 Z\" fill=\"#ffffff\"/>\n      <!-- Bottom-left petal to (0,60) -->\n      <path d=\"M 30,30 Q 25,50 0,60 Q 10,35 30,30 Z\" fill=\"#ffffff\"/>\n\n      <!-- Dark gray markings -->\n      <!-- Top chevron/rhombus -->\n      <polygon points=\"30,5 40,15 32,23 22,13\" fill=\"#334155\"/>\n      <!-- Bottom chevron/rhombus -->\n      <polygon points=\"30,55 40,45 32,37 22,47\" fill=\"#334155\"/>\n      <!-- Left rectangle -->\n      <polygon points=\"0,32 12,44 6,50 0,44\" fill=\"#334155\"/>\n      <!-- Right rectangle -->\n      <polygon points=\"60,28 48,16 54,10 60,16\" fill=\"#334155\"/>\n\n      <!-- Outer border -->\n      <rect x=\"0\" y=\"0\" width=\"60\" height=\"60\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n    </g>\n  \n    </g>\n  </g>\n    </defs>\n\n    <!-- 1. 圖(四) (A and B vertically stacked) -->\n    <!-- Pattern A -->\n    <text x=\"15\" y=\"42\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">A</text>\n    <g transform=\"translate(30, 10) scale(0.8)\">\n      <use href=\"#tileA\"/>\n    </g>\n\n    <!-- Pattern B -->\n    <text x=\"15\" y=\"102\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">B</text>\n    <g transform=\"translate(30, 68) scale(0.8)\">\n      <use href=\"#tileB\"/>\n    </g>\n    <text x=\"54\" y=\"138\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">圖 ( 四 )</text>\n\n    <!-- 2. 圖(五) (4 of A: [A, A; A, A]) -->\n    <g transform=\"translate(115, 12)\">\n      <!-- Top-left -->\n      <g transform=\"translate(0, 0)\"><use href=\"#tileA\"/></g>\n      <!-- Top-right -->\n      <g transform=\"translate(60, 0)\"><use href=\"#tileA\"/></g>\n      <!-- Bottom-left -->\n      <g transform=\"translate(0, 60)\"><use href=\"#tileA\"/></g>\n      <!-- Bottom-right -->\n      <g transform=\"translate(60, 60)\"><use href=\"#tileA\"/></g>\n      <rect x=\"0\" y=\"0\" width=\"120\" height=\"120\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n    </g>\n    <text x=\"175\" y=\"148\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">圖 ( 五 )</text>\n\n    <!-- 3. 圖(六) (2 of A on top, 2 of B on bottom: [A, A; B, B]) -->\n    <g transform=\"translate(265, 12)\">\n      <!-- Top-left A -->\n      <g transform=\"translate(0, 0)\"><use href=\"#tileA\"/></g>\n      <!-- Top-right A -->\n      <g transform=\"translate(60, 0)\"><use href=\"#tileA\"/></g>\n      <!-- Bottom-left B -->\n      <g transform=\"translate(0, 60)\"><use href=\"#tileB\"/></g>\n      <!-- Bottom-right B -->\n      <g transform=\"translate(60, 60)\"><use href=\"#tileB\"/></g>\n      <rect x=\"0\" y=\"0\" width=\"120\" height=\"120\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n    </g>\n    <text x=\"325\" y=\"148\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">圖 ( 六 )</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "09-exam-4",
          "source": "114會考 第三題",
          "questionText": "圖(一)方格紙格線上的八條等長線段形成一個線對稱圖形。圖中有四條線段標示上號碼 ①、②、③、④，判斷擦去下列哪個選項中的兩條線段後，剩下的圖形不是線對稱圖形？",
          "options": [
            {
              "text": "① 和 ②",
              "isCorrect": false
            },
            {
              "text": "② 和 ③",
              "isCorrect": true
            },
            {
              "text": "② 和 ④",
              "isCorrect": false
            },
            {
              "text": "① 和 ③",
              "isCorrect": false
            }
          ],
          "explanation": "\n原圖形的對稱軸為通過左上頂點至右下方向的對角線：<br>\n- 擦去「① 和 ②」：剛好擦去互為對稱的一組線段，剩下的 6 條線段仍對稱於原對角線，**仍為線對稱圖形**。<br>\n- 擦去「② 和 ④」：剩下的圖形以中間的水平格線為對稱軸，上下完全重合，**仍為線對稱圖形**。<br>\n- 擦去「① 和 ③」：剩下的圖形以中間的鉛直格線為對稱軸，左右完全重合，**仍為線對稱圖形**。<br>\n- 擦去「② 和 ③」：圖形同時失去左側及下方的線段，無法找到任何水平、鉛直或對角線對稱軸，**不是線對稱圖形**。<br>\n因此擦去「② 和 ③」後剩下的圖形不是線對稱圖形。故選 (B)（或「② 和 ③」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【圖(一) 方格紙上的八條等長線段】</div>\n  <svg viewBox=\"0 0 220 210\" class=\"w-56 h-52 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Grid dashed lines -->\n    <!-- Vertical grid lines: x=45, 105, 165 -->\n    <line x1=\"45\" y1=\"25\" x2=\"45\" y2=\"180\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/>\n    <line x1=\"105\" y1=\"25\" x2=\"105\" y2=\"180\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/>\n    <line x1=\"165\" y1=\"25\" x2=\"165\" y2=\"180\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/>\n\n    <!-- Horizontal grid lines: y=45, 105, 165 -->\n    <line x1=\"25\" y1=\"45\" x2=\"185\" y2=\"45\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/>\n    <line x1=\"25\" y1=\"105\" x2=\"185\" y2=\"105\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/>\n    <line x1=\"25\" y1=\"165\" x2=\"185\" y2=\"165\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/>\n\n    <!-- 8 solid black line segments -->\n    <!-- 1. Top segment ①: (45,45) to (105,45) -->\n    <line x1=\"45\" y1=\"45\" x2=\"105\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n    \n    <!-- 2. Left segment ②: (45,45) to (45,105) -->\n    <line x1=\"45\" y1=\"45\" x2=\"45\" y2=\"105\" stroke=\"#0f172a\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n\n    <!-- 3. Middle-top vertical: (105,45) to (105,105) -->\n    <line x1=\"105\" y1=\"45\" x2=\"105\" y2=\"105\" stroke=\"#0f172a\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n\n    <!-- 4. Middle-left horizontal: (45,105) to (105,105) -->\n    <line x1=\"45\" y1=\"105\" x2=\"105\" y2=\"105\" stroke=\"#0f172a\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n\n    <!-- 5. Middle-right horizontal: (105,105) to (165,105) -->\n    <line x1=\"105\" y1=\"105\" x2=\"165\" y2=\"105\" stroke=\"#0f172a\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n\n    <!-- 6. Right vertical segment ④: (165,105) to (165,45) -->\n    <line x1=\"165\" y1=\"105\" x2=\"165\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n\n    <!-- 7. Middle-bottom vertical: (105,105) to (105,165) -->\n    <line x1=\"105\" y1=\"105\" x2=\"105\" y2=\"165\" stroke=\"#0f172a\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n\n    <!-- 8. Bottom-left horizontal segment ③: (45,165) to (105,165) -->\n    <line x1=\"45\" y1=\"165\" x2=\"105\" y2=\"165\" stroke=\"#0f172a\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n\n    <!-- Segment number circles & labels -->\n    <!-- ① on top -->\n    <text x=\"75\" y=\"36\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#be123c\">①</text>\n\n    <!-- ② on left -->\n    <text x=\"28\" y=\"80\" font-size=\"14\" font-weight=\"bold\" fill=\"#be123c\">②</text>\n\n    <!-- ③ on bottom -->\n    <text x=\"75\" y=\"186\" font-size=\"14\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#be123c\">③</text>\n\n    <!-- ④ on right -->\n    <text x=\"178\" y=\"80\" font-size=\"14\" font-weight=\"bold\" fill=\"#be123c\">④</text>\n  </svg>\n</div>\n"
        }
      ]
    },
    {
      "levelId": "09-practice-1",
      "levelName": "練功房 1--平面圖形與線對稱",
      "questions": [
        {
          "id": "09-p1-1",
          "source": "96 基測 I 第 10 題",
          "questionText": "右圖是小方畫的正方形風箏圖案，且他以圖中的對角線為對稱軸，在對角線的下方畫一個三角形，使得新的風箏圖案成為一對稱圖形。若下列有一圖形為此對稱圖形，則此圖為何？",
          "options": [
            {
              "text": "(A)",
              "isCorrect": false
            },
            {
              "text": "(B)",
              "isCorrect": false
            },
            {
              "text": "(C)",
              "isCorrect": true
            },
            {
              "text": "(D)",
              "isCorrect": false
            }
          ],
          "explanation": "\n對稱軸為自「左下角至右上角」的對角線：<br>\n1. 上方三角形的**水平頂邊**（平行於正方形頂部）經過對稱軸對折後，會對應到**垂直右側邊**（平行於正方形右側）。<br>\n2. 上方三角形的**朝下頂點**經過對稱軸對折後，會對應到**朝左頂點**（指向對角線）。<br>\n因此在對角線下方鏡像畫出的三角形，其底邊為鉛直靠右、頂點朝左指向對角線，如選項 **(C)** 所示。<br>\n故選 (C)。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-2\">【96 基測 I 第 10 題 題幹圖形與各選項】</div>\n  <div class=\"flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto\">\n    \n    <!-- 1. Question base diagram -->\n    <div class=\"border border-slate-300 rounded p-2 bg-white shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-slate-700 mb-1\">【原風箏圖案】</div>\n      <svg viewBox=\"0 0 100 100\" class=\"w-22 h-22\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- Square -->\n        <rect x=\"10\" y=\"10\" width=\"80\" height=\"80\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <!-- Diagonal line from (10,90) to (90,10) -->\n        <line x1=\"10\" y1=\"90\" x2=\"90\" y2=\"10\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n        <!-- Inverted triangle in upper-left -->\n        <polygon points=\"25,22 55,22 40,52\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      </svg>\n    </div>\n\n    <!-- 2. Four Options (A), (B), (C), (D) -->\n    <div class=\"grid grid-cols-2 sm:grid-cols-4 gap-2\">\n      <!-- Option A -->\n      <div class=\"border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm flex flex-col items-center\">\n        <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(A)</div>\n        <svg viewBox=\"0 0 100 100\" class=\"w-18 h-18\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"10\" y=\"10\" width=\"80\" height=\"80\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n          <line x1=\"10\" y1=\"90\" x2=\"90\" y2=\"10\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <polygon points=\"25,22 55,22 40,52\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n          <!-- Upright triangle below -->\n          <polygon points=\"48,78 78,78 63,48\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        </svg>\n      </div>\n\n      <!-- Option B -->\n      <div class=\"border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm flex flex-col items-center\">\n        <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(B)</div>\n        <svg viewBox=\"0 0 100 100\" class=\"w-18 h-18\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"10\" y=\"10\" width=\"80\" height=\"80\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n          <line x1=\"10\" y1=\"90\" x2=\"90\" y2=\"10\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <polygon points=\"25,22 55,22 40,52\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n          <!-- Inverted triangle below -->\n          <polygon points=\"48,48 78,48 63,78\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        </svg>\n      </div>\n\n      <!-- Option C (Correct) -->\n      <div class=\"border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm flex flex-col items-center\">\n        <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(C)</div>\n        <svg viewBox=\"0 0 100 100\" class=\"w-18 h-18\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"10\" y=\"10\" width=\"80\" height=\"80\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n          <line x1=\"10\" y1=\"90\" x2=\"90\" y2=\"10\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <polygon points=\"25,22 55,22 40,52\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n          <!-- Reflected left-pointing triangle below -->\n          <polygon points=\"78,45 78,75 48,60\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        </svg>\n      </div>\n\n      <!-- Option D -->\n      <div class=\"border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm flex flex-col items-center\">\n        <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(D)</div>\n        <svg viewBox=\"0 0 100 100\" class=\"w-18 h-18\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"10\" y=\"10\" width=\"80\" height=\"80\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n          <line x1=\"10\" y1=\"90\" x2=\"90\" y2=\"10\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <polygon points=\"25,22 55,22 40,52\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n          <!-- Tilted triangle below -->\n          <polygon points=\"56,76 82,62 66,42\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        </svg>\n      </div>\n    </div>\n  </div>\n</div>\n"
        },
        {
          "id": "09-p1-2",
          "source": "101 基測第 10 題",
          "questionText": "小明將一正方形紙片畫分成 16 個全等的小正方形，且右圖為他將其中四個小正方形塗成灰色的情形。若小明想再將一小正方形塗成灰色，使此紙片上的灰色區域成為線對稱圖形，則此小正方形的位置為何？",
          "options": [
            {
              "text": "第二列第一行",
              "isCorrect": true
            },
            {
              "text": "第四列第一行",
              "isCorrect": false
            },
            {
              "text": "第三列第三行",
              "isCorrect": false
            },
            {
              "text": "第一列第四行",
              "isCorrect": false
            }
          ],
          "explanation": "\n觀察已塗成灰色的四個格子：(第一列第三行)、(第二列第四行)、(第三列第二行)、(第四列第三行)。<br>\n若以「右上角至左下角的對角線」為對稱軸：<br>\n- (第一列第三行) 與 (第二列第四行) 互為對稱點。<br>\n- (第三列第二行) 剛好位在此對角線上（自身對稱）。<br>\n- (第四列第三行) 的對稱點為 **(第二列第一行)**。<br>\n因此將「**第二列第一行**」塗成灰色後，整張紙片的灰色區域即成為以該對角線為對稱軸的線對稱圖形。<br>\n故選 (A)（或「第二列第一行」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【101 基測 第 10 題 圖示】</div>\n  <svg viewBox=\"0 0 280 230\" class=\"w-64 h-52 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Column Headers -->\n    <text x=\"114\" y=\"22\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">第一行</text>\n    <text x=\"114\" y=\"44\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">↓</text>\n\n    <text x=\"152\" y=\"22\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">第二行</text>\n    <text x=\"152\" y=\"44\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">↓</text>\n\n    <text x=\"190\" y=\"22\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">第三行</text>\n    <text x=\"190\" y=\"44\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">↓</text>\n\n    <text x=\"228\" y=\"22\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">第四行</text>\n    <text x=\"228\" y=\"44\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">↓</text>\n\n    <!-- Row Headers -->\n    <text x=\"86\" y=\"82\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"end\">第一列 →</text>\n    <text x=\"86\" y=\"120\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"end\">第二列 →</text>\n    <text x=\"86\" y=\"158\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"end\">第三列 →</text>\n    <text x=\"86\" y=\"196\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"end\">第四列 →</text>\n\n    <!-- 4x4 Grid Cells (X0=95, Y0=56, size=38) -->\n    <!-- Row 1 -->\n    <rect x=\"95\" y=\"56\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <rect x=\"133\" y=\"56\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <rect x=\"171\" y=\"56\" width=\"38\" height=\"38\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <rect x=\"209\" y=\"56\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <!-- Row 2 -->\n    <rect x=\"95\" y=\"94\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <rect x=\"133\" y=\"94\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <rect x=\"171\" y=\"94\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <rect x=\"209\" y=\"94\" width=\"38\" height=\"38\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <!-- Row 3 -->\n    <rect x=\"95\" y=\"132\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <rect x=\"133\" y=\"132\" width=\"38\" height=\"38\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <rect x=\"171\" y=\"132\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <rect x=\"209\" y=\"132\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <!-- Row 4 -->\n    <rect x=\"95\" y=\"170\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <rect x=\"133\" y=\"170\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <rect x=\"171\" y=\"170\" width=\"38\" height=\"38\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <rect x=\"209\" y=\"170\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <!-- Grid outer border -->\n    <rect x=\"95\" y=\"56\" width=\"152\" height=\"152\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n  </svg>\n</div>\n"
        },
        {
          "id": "09-p1-3",
          "source": "103 會考第 8 題",
          "questionText": "下列選項中有一張紙片會與右圖緊密拼湊成正方形紙片，且正方形上的黑色區域會形成一個線對稱圖形，則此紙片為何？",
          "options": [
            {
              "text": "(A)",
              "isCorrect": false
            },
            {
              "text": "(B)",
              "isCorrect": false
            },
            {
              "text": "(C)",
              "isCorrect": false
            },
            {
              "text": "(D)",
              "isCorrect": true
            }
          ],
          "explanation": "\n1. **凹凸嵌合分析**：<br>\n   缺口位於大正方形的右上角。其左邊界為凸出的半圓弧，故選取的紙片左側必須有**凹進去的半圓弧**；其下邊界為凹進去的半圓弧，故選取的紙片底部必須有**凸出的半圓弧**（四個選項外形均吻合）。<br>\n2. **黑色區域線對稱分析**：<br>\n   - 大正方形左下與右下的兩圓均為白色圓圈，中央交界處有一個黑色半圓（位於鉛直中軸上，自身左右對稱）。<br>\n   - 左上角為實心黑色圓圈，為了使整個大正方形上的黑色區域對稱於中央的**鉛直對稱軸**，右上角（選取的紙片中央）必須為**實心黑色圓圈**（排除 (A)、(C)）。<br>\n   - 若紙片下方的凸出半圓為黑色（如選項 (B)），拼上後會在右上與右下交界處多出一個黑色半圓，破壞了鉛直對稱性；因此紙片下方的凸出半圓必須為**白色**（無黑色塗色）。<br>\n綜合上述，正確拼片為 **(D)**。故選 (D)。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-2\">【103 會考 第 8 題 題幹圖形與各選項】</div>\n  <div class=\"flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto\">\n    \n    <!-- 1. Question base puzzle piece -->\n    <div class=\"border border-slate-300 rounded p-2 bg-white shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-slate-700 mb-1\">【原拼圖題目】</div>\n      <svg viewBox=\"0 0 110 110\" class=\"w-24 h-24\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- Top-left square (0,0) to (50,50) -->\n        <!-- Outer top line -->\n        <line x1=\"5\" y1=\"5\" x2=\"55\" y2=\"5\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n        <!-- Outer left line -->\n        <line x1=\"5\" y1=\"5\" x2=\"5\" y2=\"105\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n        \n        <!-- Right edge of (0,0): tab protruding right -->\n        <path d=\"M 55,5 L 55,22 A 8 8 0 0 1 55,38 L 55,55\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n        \n        <!-- Bottom line of bottom row -->\n        <line x1=\"5\" y1=\"105\" x2=\"105\" y2=\"105\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n        <!-- Right line of bottom-right square -->\n        <line x1=\"105\" y1=\"105\" x2=\"105\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n\n        <!-- Top edge of (1,1): indentation inward -->\n        <path d=\"M 105,55 L 88,55 A 8 8 0 0 1 72,55 L 55,55\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n\n        <!-- Internal boundary between (0,0) and (0,1) -->\n        <path d=\"M 5,55 L 22,55 A 8 8 0 0 0 38,55 L 55,55\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n        <!-- Internal boundary between (0,1) and (1,1) with black semicircle -->\n        <line x1=\"55\" y1=\"55\" x2=\"55\" y2=\"72\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        <path d=\"M 55,72 A 8 8 0 0 1 55,88 Z\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        <line x1=\"55\" y1=\"88\" x2=\"55\" y2=\"105\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n        <!-- Black solid circle at (0,0) -->\n        <circle cx=\"30\" cy=\"30\" r=\"7.5\" fill=\"#0f172a\"/>\n\n        <!-- White hollow circle at (0,1) -->\n        <circle cx=\"30\" cy=\"80\" r=\"7.5\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n\n        <!-- White hollow circle at (1,1) -->\n        <circle cx=\"80\" cy=\"80\" r=\"7.5\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n      </svg>\n    </div>\n\n    <!-- 2. Four Options (A), (B), (C), (D) -->\n    <div class=\"grid grid-cols-2 sm:grid-cols-4 gap-2\">\n      <!-- Option A -->\n      <div class=\"border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm flex flex-col items-center\">\n        <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(A)</div>\n        <svg viewBox=\"0 0 70 75\" class=\"w-16 h-18\" xmlns=\"http://www.w3.org/2000/svg\">\n          <!-- Square with left indent and bottom tab -->\n          <path d=\"M 10,5 L 60,5 L 60,55 L 43,55 A 8 8 0 0 1 27,55 L 10,55 L 10,38 A 8 8 0 0 1 10,22 L 10,5 Z\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <!-- Black bottom tab -->\n          <path d=\"M 27,55 A 8 8 0 0 0 43,55 Z\" fill=\"#0f172a\"/>\n          <!-- Hollow center circle -->\n          <circle cx=\"35\" cy=\"30\" r=\"7.5\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n        </svg>\n      </div>\n\n      <!-- Option B -->\n      <div class=\"border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm flex flex-col items-center\">\n        <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(B)</div>\n        <svg viewBox=\"0 0 70 75\" class=\"w-16 h-18\" xmlns=\"http://www.w3.org/2000/svg\">\n          <!-- Square with left indent and bottom tab -->\n          <path d=\"M 10,5 L 60,5 L 60,55 L 43,55 A 8 8 0 0 1 27,55 L 10,55 L 10,38 A 8 8 0 0 1 10,22 L 10,5 Z\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <!-- Black bottom tab -->\n          <path d=\"M 27,55 A 8 8 0 0 0 43,55 Z\" fill=\"#0f172a\"/>\n          <!-- Black solid center circle -->\n          <circle cx=\"35\" cy=\"30\" r=\"7.5\" fill=\"#0f172a\"/>\n        </svg>\n      </div>\n\n      <!-- Option C -->\n      <div class=\"border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm flex flex-col items-center\">\n        <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(C)</div>\n        <svg viewBox=\"0 0 70 75\" class=\"w-16 h-18\" xmlns=\"http://www.w3.org/2000/svg\">\n          <!-- Square with left indent and bottom tab -->\n          <path d=\"M 10,5 L 60,5 L 60,55 L 43,55 A 8 8 0 0 1 27,55 L 10,55 L 10,38 A 8 8 0 0 1 10,22 L 10,5 Z\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <!-- White bottom tab (hollow) -->\n          <path d=\"M 27,55 A 8 8 0 0 0 43,55\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <!-- Hollow center circle -->\n          <circle cx=\"35\" cy=\"30\" r=\"7.5\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n        </svg>\n      </div>\n\n      <!-- Option D -->\n      <div class=\"border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm flex flex-col items-center\">\n        <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(D)</div>\n        <svg viewBox=\"0 0 70 75\" class=\"w-16 h-18\" xmlns=\"http://www.w3.org/2000/svg\">\n          <!-- Square with left indent and bottom tab -->\n          <path d=\"M 10,5 L 60,5 L 60,55 L 43,55 A 8 8 0 0 1 27,55 L 10,55 L 10,38 A 8 8 0 0 1 10,22 L 10,5 Z\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <!-- White bottom tab (hollow) -->\n          <path d=\"M 27,55 A 8 8 0 0 0 43,55\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <!-- Black solid center circle -->\n          <circle cx=\"35\" cy=\"30\" r=\"7.5\" fill=\"#0f172a\"/>\n        </svg>\n      </div>\n    </div>\n  </div>\n</div>\n"
        },
        {
          "id": "09-p1-4",
          "source": "105 會考第 12 題",
          "questionText": "如圖，\\(\\triangle ABC\\) 中，\\(D、E\\) 兩點分別在 \\(\\overline{AC}、\\overline{BC}\\) 上，\\(\\overline{DE}\\) 為 \\(\\overline{BC}\\) 的中垂線，\\(\\overline{BD}\\) 為 \\(\\angle ADE\\) 的角平分線。若 \\(\\angle A = 58^\\circ\\)，則 \\(\\angle ABD\\) 的度數為何？",
          "options": [
            {
              "text": "58°",
              "isCorrect": false
            },
            {
              "text": "59°",
              "isCorrect": false
            },
            {
              "text": "61°",
              "isCorrect": false
            },
            {
              "text": "62°",
              "isCorrect": true
            }
          ],
          "explanation": "\n因為 \\(\\overline{DE}\\) 為 \\(\\overline{BC}\\) 的中垂線，所以 \\(\\overline{DB} = \\overline{DC}\\) 且 \\(\\angle BDE = \\angle CDE\\)。<br>\n又 \\(\\overline{BD}\\) 為 \\(\\angle ADE\\) 的角平分線，故 \\(\\angle ADB = \\angle BDE\\)。<br>\n因此 \\(\\angle ADB = \\angle BDE = \\angle CDE = 180^\\circ \\div 3 = 60^\\circ\\)。<br>\n在 \\(\\triangle ABD\\) 中：\\(\\angle A = 58^\\circ\\)，\\(\\angle ADB = 60^\\circ\\)。<br>\n求得 \\(\\angle ABD = 180^\\circ - 58^\\circ - 60^\\circ = 62^\\circ\\)。故選 (B)（或 62°）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【105 會考 第 12 題 圖示】</div>\n  <svg viewBox=\"0 0 220 160\" class=\"w-56 h-40 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Triangle ABC: A(50, 25), B(50, 130), C(185, 130) -->\n    <polygon points=\"50,25 50,130 185,130\" fill=\"#fef3c7\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n\n    <!-- Point E(117, 130), Point D(117, 78) -->\n    <!-- Perpendicular bisector DE -->\n    <line x1=\"117\" y1=\"78\" x2=\"117\" y2=\"130\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n\n    <!-- Angle bisector BD -->\n    <line x1=\"50\" y1=\"130\" x2=\"117\" y2=\"78\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n\n    <!-- Right angle symbol at E -->\n    <path d=\"M 117,120 L 127,120 L 127,130\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.2\"/>\n\n    <!-- Vertex Labels -->\n    <text x=\"50\" y=\"16\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">A</text>\n    <text x=\"38\" y=\"142\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">B</text>\n    <text x=\"190\" y=\"142\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">C</text>\n    <text x=\"117\" y=\"70\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">D</text>\n    <text x=\"117\" y=\"146\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">E</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "09-p1-5",
          "source": "107 會考第 1 題",
          "questionText": "下列選項中的圖形有一個為線對稱圖形，判斷此圖形為何？",
          "options": [
            {
              "text": "(A)",
              "isCorrect": false
            },
            {
              "text": "(B)",
              "isCorrect": false
            },
            {
              "text": "(C)",
              "isCorrect": false
            },
            {
              "text": "(D)",
              "isCorrect": true
            }
          ],
          "explanation": "\n各星座符號線對稱性分析：<br>\n- **(A) 水瓶座符號**：為兩條平行的波浪線，具有中心對稱性（旋轉 \\(180^\\circ\\) 重合），但沿任何直線對折均無法重合，故不是線對稱圖形。<br>\n- **(B) 巨蟹座符號**：具有中心對稱性（旋轉 \\(180^\\circ\\) 重合），但無對稱軸，不是線對稱圖形。<br>\n- **(C) 天蠍座符號**：右側帶有箭頭尾巴，左右與上下均不對稱，不是線對稱圖形。<br>\n- **(D) 雙魚座符號**：由左右對稱的兩條弧線及中央一條水平橫線組成，具有**水平對稱軸**與**鉛直對稱軸**兩條對稱軸，沿對稱軸對折兩側完全重合，**是線對稱圖形**。<br>\n故選 (D)。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-2\">【107 會考 第 1 題 各選項圖形】</div>\n  <div class=\"grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-lg mx-auto\">\n    <!-- Option A: Aquarius (wavy lines) -->\n    <div class=\"border border-amber-300 rounded p-1.5 bg-amber-50/60 shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(A)</div>\n      <svg viewBox=\"0 0 100 90\" class=\"w-20 h-18 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <path d=\"M 20,36 C 30,22 40,22 50,36 C 60,50 70,50 80,36\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n        <path d=\"M 20,56 C 30,42 40,42 50,56 C 60,70 70,70 80,56\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n      </svg>\n    </div>\n\n    <!-- Option B: Cancer (69) -->\n    <div class=\"border border-amber-300 rounded p-1.5 bg-amber-50/60 shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(B)</div>\n      <svg viewBox=\"0 0 100 90\" class=\"w-20 h-18 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- 6 part -->\n        <circle cx=\"35\" cy=\"50\" r=\"10\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"6\"/>\n        <path d=\"M 25,50 C 25,28 50,18 70,22\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n        <!-- 9 part -->\n        <circle cx=\"65\" cy=\"40\" r=\"10\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"6\"/>\n        <path d=\"M 75,40 C 75,62 50,72 30,68\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n      </svg>\n    </div>\n\n    <!-- Option C: Scorpio (m with arrow) -->\n    <div class=\"border border-amber-300 rounded p-1.5 bg-amber-50/60 shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(C)</div>\n      <svg viewBox=\"0 0 100 90\" class=\"w-20 h-18 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <path d=\"M 18,65 L 18,35 C 18,22 32,22 32,35 L 32,65\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n        <path d=\"M 32,35 C 32,22 46,22 46,35 L 46,65\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n        <path d=\"M 46,35 C 46,22 60,22 60,35 L 60,60 C 60,72 72,70 76,55 L 82,42\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n        <!-- Arrow head -->\n        <polygon points=\"85,36 72,40 82,50\" fill=\"#0f172a\"/>\n      </svg>\n    </div>\n\n    <!-- Option D: Pisces (symmetric ♓) -->\n    <div class=\"border border-amber-300 rounded p-1.5 bg-amber-50/60 shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(D)</div>\n      <svg viewBox=\"0 0 100 90\" class=\"w-20 h-18 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- Left curved arc -->\n        <path d=\"M 38,18 Q 24,45 38,72\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n        <!-- Right curved arc -->\n        <path d=\"M 62,18 Q 76,45 62,72\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n        <!-- Middle horizontal line -->\n        <line x1=\"20\" y1=\"45\" x2=\"80\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n      </svg>\n    </div>\n  </div>\n</div>\n"
        },
        {
          "id": "09-p1-6",
          "source": "108 會考第 13 題",
          "questionText": "如圖，\\(\\triangle ABC\\) 中，\\(D\\) 點在 \\(\\overline{BC}\\) 上，將 \\(D\\) 點分別以 \\(\\overline{AB}、\\overline{AC}\\) 為對稱軸，畫出對稱點 \\(E、F\\)，並連接 \\(\\overline{AE}、\\overline{AF}\\)。根據圖中標示的角度（\\(\\angle B = 62^\\circ, \\angle C = 51^\\circ\\)），求 \\(\\angle EAF\\) 的度數為何？",
          "options": [
            {
              "text": "113°",
              "isCorrect": false
            },
            {
              "text": "124°",
              "isCorrect": false
            },
            {
              "text": "129°",
              "isCorrect": false
            },
            {
              "text": "134°",
              "isCorrect": true
            }
          ],
          "explanation": "\n在 \\(\\triangle ABC\\) 中：\\(\\angle BAC = 180^\\circ - 62^\\circ - 51^\\circ = 67^\\circ\\)。<br>\n因為 \\(E\\) 為 \\(D\\) 以 \\(\\overline{AB}\\) 為對稱軸的對稱點，所以 \\(\\angle EAB = \\angle BAD\\)。<br>\n因為 \\(F\\) 為 \\(D\\) 以 \\(\\overline{AC}\\) 為對稱軸的對稱點，所以 \\(\\angle FAC = \\angle DAC\\)。<br>\n因此：<br>\n\\(\\angle EAF = \\angle EAB + \\angle BAD + \\angle DAC + \\angle FAC\\)<br>\n\\(= 2 \\times \\angle BAD + 2 \\times \\angle DAC = 2 \\times (\\angle BAD + \\angle DAC) = 2 \\times \\angle BAC\\)<br>\n\\(= 2 \\times 67^\\circ = 134^\\circ\\)。<br>\n故選 (C)（或 134°）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【108 會考 第 13 題 圖示】</div>\n  <svg viewBox=\"0 0 260 170\" class=\"w-64 h-44 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Triangle ABC: B(70, 135), C(205, 135), A(124, 34) -->\n    <polygon points=\"70,135 205,135 124,34\" fill=\"#fef3c7\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n\n    <!-- Segment AD: from A(124, 34) to D(140, 135) -->\n    <line x1=\"124\" y1=\"34\" x2=\"140\" y2=\"135\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n\n    <!-- Segment AE: from A(124, 34) to E(32, 78) -->\n    <line x1=\"124\" y1=\"34\" x2=\"32\" y2=\"78\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n\n    <!-- Segment AF: from A(124, 34) to F(220, 72) -->\n    <line x1=\"124\" y1=\"34\" x2=\"220\" y2=\"72\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n\n    <!-- Points D, E, F -->\n    <circle cx=\"140\" cy=\"135\" r=\"2.8\" fill=\"#0f172a\"/>\n    <circle cx=\"32\" cy=\"78\" r=\"2.8\" fill=\"#0f172a\"/>\n    <circle cx=\"220\" cy=\"72\" r=\"2.8\" fill=\"#0f172a\"/>\n\n    <!-- Angle arcs -->\n    <!-- Angle B = 62° -->\n    <path d=\"M 85,135 A 15 15 0 0 0 78,118\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.3\"/>\n    <text x=\"86\" y=\"126\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">62°</text>\n\n    <!-- Angle C = 51° -->\n    <path d=\"M 190,135 A 15 15 0 0 1 195,122\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.3\"/>\n    <text x=\"160\" y=\"126\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">51°</text>\n\n    <!-- Vertex Labels -->\n    <text x=\"124\" y=\"24\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">A</text>\n    <text x=\"54\" y=\"150\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">B</text>\n    <text x=\"210\" y=\"150\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">C</text>\n    <text x=\"135\" y=\"152\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">D</text>\n    <text x=\"24\" y=\"70\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">E</text>\n    <text x=\"225\" y=\"66\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">F</text>\n  </svg>\n</div>\n"
        }
      ]
    }
  ]
};