module.exports = {
  "unitId": "13",
  "unitName": "13-找規律—數列與級數",
  "bookInfo": "第四冊第 1 章",
  "novelTheme": "俠客行 (明代·石破天太玄經·俠客島)",
  "levels": [
    {
      "levelId": "13-exam",
      "levelName": "歷屆會考精選",
      "questions": [
        {
          "id": "13-exam-1",
          "source": "113會考 第五題",
          "questionText": "阿賢利用便利貼拼成一個聖誕樹圖案，聖誕樹圖案共有 10 層，每一層由三列的便利貼拼成，前 3 層如圖(三)所示。若同一層中每一列皆比前一列多 2 張，且每一層第一列皆比前一層第一列多 2 張，則此聖誕樹圖案由多少張便利貼拼成？",
          "options": [
            {
              "text": "360",
              "isCorrect": true
            },
            {
              "text": "354",
              "isCorrect": false
            },
            {
              "text": "384",
              "isCorrect": false
            },
            {
              "text": "390",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **依序計算各層的便利貼張數**：<br>\n   - **第一層**：三列張數為 \\(1、3、5\\)，總張數 \\(= 1 + 3 + 5 = 9\\) 張。<br>\n   - **第二層**：第一列比第一層第一列多 2 張（\\(1 + 2 = 3\\)），三列張數為 \\(3、5、7\\)，總張數 \\(= 3 + 5 + 7 = 15\\) 張。<br>\n   - **第三層**：第一列為 \\(3 + 2 = 5\\)，三列張數為 \\(5、7、9\\)，總張數 \\(= 5 + 7 + 9 = 21\\) 張。<br>\n2. **觀察各層張數形成等差數列**：<br>\n   各層張數為 \\(9, 15, 21, \\dots\\)，首項 \\(a_1 = 9\\)，公差 \\(d = 6\\)。<br>\n   求第 10 層的張數 \\(a_{10}\\)：<br>\n   \\[\n   a_{10} = a_1 + (10 - 1) \\times d = 9 + 9 \\times 6 = 9 + 54 = 63\\text{ 張}\n   \\]\n3. **計算 10 層的總便利貼張數 \\(S_{10}\\)**：<br>\n   \\[\n   S_{10} = \\frac{10 \\times (a_1 + a_{10})}{2} = \\frac{10 \\times (9 + 63)}{2} = 5 \\times 72 = \\mathbf{360}\\text{ 張}\n   \\]\n故選 (B)（或選項 [C] 對應的「360」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 320 215\" class=\"w-full max-w-sm mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- ==================== Tree Rows ==================== -->\n    <!-- Layer 1 -->\n    <rect x=\"168.5\" y=\"12\" width=\"13\" height=\"13\" fill=\"#cbd5e1\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n\n    <rect x=\"154.0\" y=\"26.5\" width=\"13\" height=\"13\" fill=\"#94a3b8\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"168.5\" y=\"26.5\" width=\"13\" height=\"13\" fill=\"#94a3b8\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"183.0\" y=\"26.5\" width=\"13\" height=\"13\" fill=\"#94a3b8\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n\n    <rect x=\"139.5\" y=\"41\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"154.0\" y=\"41\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"168.5\" y=\"41\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"183.0\" y=\"41\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"197.5\" y=\"41\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n\n\n    <!-- Layer 2 -->\n    <rect x=\"154.0\" y=\"59\" width=\"13\" height=\"13\" fill=\"#cbd5e1\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"168.5\" y=\"59\" width=\"13\" height=\"13\" fill=\"#cbd5e1\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"183.0\" y=\"59\" width=\"13\" height=\"13\" fill=\"#cbd5e1\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n\n    <rect x=\"139.5\" y=\"73.5\" width=\"13\" height=\"13\" fill=\"#94a3b8\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"154.0\" y=\"73.5\" width=\"13\" height=\"13\" fill=\"#94a3b8\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"168.5\" y=\"73.5\" width=\"13\" height=\"13\" fill=\"#94a3b8\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"183.0\" y=\"73.5\" width=\"13\" height=\"13\" fill=\"#94a3b8\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"197.5\" y=\"73.5\" width=\"13\" height=\"13\" fill=\"#94a3b8\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n\n    <rect x=\"125.0\" y=\"88\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"139.5\" y=\"88\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"154.0\" y=\"88\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"168.5\" y=\"88\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"183.0\" y=\"88\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"197.5\" y=\"88\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"212.0\" y=\"88\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n\n\n    <!-- Layer 3 -->\n    <rect x=\"139.5\" y=\"106\" width=\"13\" height=\"13\" fill=\"#cbd5e1\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"154.0\" y=\"106\" width=\"13\" height=\"13\" fill=\"#cbd5e1\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"168.5\" y=\"106\" width=\"13\" height=\"13\" fill=\"#cbd5e1\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"183.0\" y=\"106\" width=\"13\" height=\"13\" fill=\"#cbd5e1\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"197.5\" y=\"106\" width=\"13\" height=\"13\" fill=\"#cbd5e1\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n\n    <rect x=\"125.0\" y=\"120.5\" width=\"13\" height=\"13\" fill=\"#94a3b8\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"139.5\" y=\"120.5\" width=\"13\" height=\"13\" fill=\"#94a3b8\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"154.0\" y=\"120.5\" width=\"13\" height=\"13\" fill=\"#94a3b8\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"168.5\" y=\"120.5\" width=\"13\" height=\"13\" fill=\"#94a3b8\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"183.0\" y=\"120.5\" width=\"13\" height=\"13\" fill=\"#94a3b8\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"197.5\" y=\"120.5\" width=\"13\" height=\"13\" fill=\"#94a3b8\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"212.0\" y=\"120.5\" width=\"13\" height=\"13\" fill=\"#94a3b8\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n\n    <rect x=\"110.5\" y=\"135\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"125.0\" y=\"135\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"139.5\" y=\"135\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"154.0\" y=\"135\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"168.5\" y=\"135\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"183.0\" y=\"135\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"197.5\" y=\"135\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"212.0\" y=\"135\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n<rect x=\"226.5\" y=\"135\" width=\"13\" height=\"13\" fill=\"#475569\" stroke=\"#ffffff\" stroke-width=\"0.8\"/>\n\n\n    <!-- ==================== Left Row Annotations ==================== -->\n    <text x=\"35\" y=\"23\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">第一列</text>\n    <line x1=\"75\" y1=\"20\" x2=\"160\" y2=\"20\" stroke=\"#0f172a\" stroke-width=\"1.2\" stroke-dasharray=\"2,2\"/>\n\n    <text x=\"35\" y=\"37\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">第二列</text>\n    <line x1=\"75\" y1=\"34\" x2=\"148\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.2\" stroke-dasharray=\"2,2\"/>\n\n    <text x=\"35\" y=\"51\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">第三列</text>\n    <line x1=\"75\" y1=\"48\" x2=\"132\" y2=\"48\" stroke=\"#0f172a\" stroke-width=\"1.2\" stroke-dasharray=\"2,2\"/>\n\n    <!-- ==================== Right Brackets & Layer Labels ==================== -->\n    <!-- Layer 1 Bracket -->\n    <path d=\"M 252,12 Q 256,12 256,23 Q 256,33 261,33 Q 256,33 256,43 Q 256,54 252,54\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"270\" y=\"37\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">第一層</text>\n\n    <!-- Layer 2 Bracket -->\n    <path d=\"M 252,59 Q 256,59 256,70 Q 256,80 261,80 Q 256,80 256,90 Q 256,101 252,101\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"270\" y=\"84\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">第二層</text>\n\n    <!-- Layer 3 Bracket -->\n    <path d=\"M 252,106 Q 256,106 256,117 Q 256,127 261,127 Q 256,127 256,137 Q 256,148 252,148\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"270\" y=\"131\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">第三層</text>\n\n    <!-- ==================== Bottom Vertical Dots & Caption ==================== -->\n    <circle cx=\"175\" cy=\"156\" r=\"1.5\" fill=\"#0f172a\"/>\n    <circle cx=\"175\" cy=\"162\" r=\"1.5\" fill=\"#0f172a\"/>\n    <circle cx=\"175\" cy=\"168\" r=\"1.5\" fill=\"#0f172a\"/>\n    <circle cx=\"175\" cy=\"174\" r=\"1.5\" fill=\"#0f172a\"/>\n    <circle cx=\"175\" cy=\"180\" r=\"1.5\" fill=\"#0f172a\"/>\n\n    <text x=\"175\" y=\"202\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 ( 三 )</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "13-exam-2",
          "source": "114會考 第九題",
          "questionText": "某園區想將 20 個無障礙停車位設置在出入口附近，為了符合規定，規劃每個停車位的長度為 600 公分，寬度為 200 公分，並且停車位旁需設置寬度為 150 公分的下車區，相鄰的停車位可以共用下車區。若以圖(五)的方式讓這些停車位相鄰，且兩個相鄰的停車位之間皆有下車區，則圖中的停車位及下車區的總寬度是多少公分？",
          "options": [
            {
              "text": "6850",
              "isCorrect": true
            },
            {
              "text": "7000",
              "isCorrect": false
            },
            {
              "text": "7150",
              "isCorrect": false
            },
            {
              "text": "7200",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **分析停車位與下車區的個數關係**：<br>\n   - 共有 **20 個** 停車位，每個寬度為 \\(200\\) 公分。<br>\n   - 由圖 (五) 可知，下車區位於每兩個相鄰停車位之間，故 20 個停車位之間共有 \\(20 - 1 = \\mathbf{19}\\) 個下車區，每個寬度為 \\(150\\) 公分。<br>\n2. **計算總寬度**：<br>\n   \\[\n   \\text{總寬度} = 20 \\times 200 + 19 \\times 150\n   \\]\n   \\[\n   = 4000 + 2850 = \\mathbf{6850}\\text{ 公分}\n   \\]\n故選 (A)（或選項 [D] 對應的「6850」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 380 200\" class=\"w-full max-w-lg mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <pattern id=\"diagonalHatch\" width=\"6\" height=\"6\" patternTransform=\"rotate(45 0 0)\" patternUnits=\"userSpaceOnUse\">\n        <line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"6\" stroke=\"#475569\" stroke-width=\"1.2\"/>\n      </pattern>\n    </defs>\n\n    <!-- Top Unit Caption -->\n    <text x=\"330\" y=\"16\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">單位:公分</text>\n\n    <!-- Dimension Arcs on Top -->\n    <!-- 200 (Bay 1) -->\n    <path d=\"M 20,24 Q 40,16 60,24\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <text x=\"40\" y=\"18\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">200</text>\n\n    <!-- 150 (Drop-off 1) -->\n    <path d=\"M 60,24 Q 75,16 90,24\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <text x=\"75\" y=\"18\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">150</text>\n\n    <!-- 200 (Bay 2) -->\n    <path d=\"M 90,24 Q 110,16 130,24\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <text x=\"110\" y=\"18\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">200</text>\n\n    <!-- 150 (Drop-off 2) -->\n    <path d=\"M 130,24 Q 145,16 160,24\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <text x=\"145\" y=\"18\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">150</text>\n\n    <!-- 150 (Drop-off 19) -->\n    <path d=\"M 250,24 Q 265,16 280,24\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <text x=\"265\" y=\"18\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">150</text>\n\n    <!-- 200 (Bay 20) -->\n    <path d=\"M 280,24 Q 300,16 320,24\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <text x=\"300\" y=\"18\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">200</text>\n\n    <!-- Gray Background Block -->\n    <rect x=\"18\" y=\"26\" width=\"304\" height=\"124\" fill=\"#cbd5e1\"/>\n\n    <!-- Bay 1 (x: 20 -> 60) -->\n    <rect x=\"20\" y=\"28\" width=\"40\" height=\"120\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <text x=\"40\" y=\"55\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">停</text>\n    <text x=\"40\" y=\"69\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">車</text>\n    <text x=\"40\" y=\"83\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">位</text>\n    <text x=\"40\" y=\"99\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">1</text>\n    <!-- Handicap icon -->\n    <g transform=\"translate(32, 122)\">\n      <rect x=\"0\" y=\"0\" width=\"16\" height=\"16\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <circle cx=\"8\" cy=\"4\" r=\"1.5\" fill=\"#0f172a\"/>\n      <path d=\"M 6,7.5 L 8.5,7.5 L 9.5,12 L 12,12 M 6,10.5 A 3 3 0 1 0 9 13.5\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    </g>\n\n    <!-- Drop-off 1 (x: 60 -> 90) -->\n    <rect x=\"60\" y=\"28\" width=\"30\" height=\"120\" fill=\"url(#diagonalHatch)\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <rect x=\"64\" y=\"52\" width=\"22\" height=\"48\" fill=\"#ffffff\" opacity=\"0.85\" rx=\"3\"/>\n    <text x=\"75\" y=\"65\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">下</text>\n    <text x=\"75\" y=\"78\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">車</text>\n    <text x=\"75\" y=\"91\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">區</text>\n\n    <!-- Bay 2 (x: 90 -> 130) -->\n    <rect x=\"90\" y=\"28\" width=\"40\" height=\"120\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <text x=\"110\" y=\"55\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">停</text>\n    <text x=\"110\" y=\"69\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">車</text>\n    <text x=\"110\" y=\"83\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">位</text>\n    <text x=\"110\" y=\"99\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">2</text>\n    <g transform=\"translate(102, 122)\">\n      <rect x=\"0\" y=\"0\" width=\"16\" height=\"16\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <circle cx=\"8\" cy=\"4\" r=\"1.5\" fill=\"#0f172a\"/>\n      <path d=\"M 6,7.5 L 8.5,7.5 L 9.5,12 L 12,12 M 6,10.5 A 3 3 0 1 0 9 13.5\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    </g>\n\n    <!-- Drop-off 2 (x: 130 -> 160) -->\n    <rect x=\"130\" y=\"28\" width=\"30\" height=\"120\" fill=\"url(#diagonalHatch)\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <rect x=\"134\" y=\"52\" width=\"22\" height=\"48\" fill=\"#ffffff\" opacity=\"0.85\" rx=\"3\"/>\n    <text x=\"145\" y=\"65\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">下</text>\n    <text x=\"145\" y=\"78\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">車</text>\n    <text x=\"145\" y=\"91\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">區</text>\n\n    <!-- Middle Ellipsis -->\n    <text x=\"205\" y=\"92\" font-size=\"18\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\" letter-spacing=\"3\">......</text>\n\n    <!-- Drop-off 19 (x: 250 -> 280) -->\n    <rect x=\"250\" y=\"28\" width=\"30\" height=\"120\" fill=\"url(#diagonalHatch)\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <rect x=\"254\" y=\"52\" width=\"22\" height=\"48\" fill=\"#ffffff\" opacity=\"0.85\" rx=\"3\"/>\n    <text x=\"265\" y=\"65\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">下</text>\n    <text x=\"265\" y=\"78\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">車</text>\n    <text x=\"265\" y=\"91\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">區</text>\n\n    <!-- Bay 20 (x: 280 -> 320) -->\n    <rect x=\"280\" y=\"28\" width=\"40\" height=\"120\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <text x=\"300\" y=\"55\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">停</text>\n    <text x=\"300\" y=\"69\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">車</text>\n    <text x=\"300\" y=\"83\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">位</text>\n    <text x=\"300\" y=\"99\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">20</text>\n    <g transform=\"translate(292, 122)\">\n      <rect x=\"0\" y=\"0\" width=\"16\" height=\"16\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <circle cx=\"8\" cy=\"4\" r=\"1.5\" fill=\"#0f172a\"/>\n      <path d=\"M 6,7.5 L 8.5,7.5 L 9.5,12 L 12,12 M 6,10.5 A 3 3 0 1 0 9 13.5\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    </g>\n\n    <!-- Right Bracket 600 -->\n    <path d=\"M 324,28 Q 329,28 329,58 Q 329,88 334,88 Q 329,88 329,118 Q 329,148 324,148\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <text x=\"340\" y=\"93\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">600</text>\n\n    <!-- Bottom Bracket 總寬度 -->\n    <path d=\"M 20,152 Q 20,158 95,158 Q 170,158 170,164 Q 170,158 245,158 Q 320,158 320,152\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <text x=\"170\" y=\"178\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">總寬度</text>\n\n    <!-- Caption -->\n    <text x=\"170\" y=\"196\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 ( 五 )</text>\n  </svg>\n</div>\n"
        }
      ]
    },
    {
      "levelId": "13-practice-1",
      "levelName": "練功房 1：數列",
      "questions": [
        {
          "id": "13-p1-1",
          "source": "96 基測 I 第 16 題",
          "questionText": "將 \\(\\frac{19}{27}\\) 化成小數，則小數點後第 122 位數為何？",
          "options": [
            {
              "text": "0",
              "isCorrect": true
            },
            {
              "text": "3",
              "isCorrect": false
            },
            {
              "text": "7",
              "isCorrect": false
            },
            {
              "text": "9",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\frac{19}{27} = 0.\\overline{703}\\)，循環節為「7, 0, 3」長度為 3。\\(122 \\div 3 = 40 \\dots 2\\)，故第 122 位數字與第 2 位相同，為 0。故選 (A)。"
        },
        {
          "id": "13-p1-2",
          "source": "94 基測 I 第 21 題",
          "questionText": "某客運公司每天早上 5：30 發第一班車，已知早上 7：00～9：00 時段每 5 分鐘發一班車，其他時段每 15 分鐘發一班車。請問早上 7：34～9：34 該公司共發了幾班車？",
          "options": [
            {
              "text": "16",
              "isCorrect": false
            },
            {
              "text": "18",
              "isCorrect": false
            },
            {
              "text": "20",
              "isCorrect": true
            },
            {
              "text": "24",
              "isCorrect": false
            }
          ],
          "explanation": "7:35~9:00 每 5 分鐘一班：\\(\\frac{9:00 - 7:35}{5} + 1 = 18\\) 班。9:00~9:34 每 15 分鐘一班：9:15、9:30 共 2 班。合計 \\(18 + 2 = 20\\) 班。故選 (C)。"
        },
        {
          "id": "13-p1-3",
          "source": "94 基測 II 第 17 題",
          "questionText": "如圖(一)，\\(P\\) 點在 \\(O\\) 點正北方。一機器狗從 \\(P\\) 點依逆時針方向繞著 \\(O\\) 點作等速率圓周運動，經過 1 分鐘，其位置如圖(二)所示。若經過 101 分鐘，則機器狗的位置可用下列哪一個圖形表示？",
          "options": [
            {
              "text": "(C)",
              "isCorrect": true
            },
            {
              "text": "(A)",
              "isCorrect": false
            },
            {
              "text": "(D)",
              "isCorrect": false
            },
            {
              "text": "(B)",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **分析機器狗的圓周運動週期**：<br>\n   - 機器狗每 1 分鐘依逆時針方向旋轉 \\(45^\\circ\\)。<br>\n   - 繞圓周一圈 \\(360^\\circ\\) 共需：<br>\n     \\[\n     360^\\circ \\div 45^\\circ = 8\\text{ 分鐘}\n     \\]\n2. **計算經過 101 分鐘後的旋轉角度**：<br>\n   \\[\n   101 \\div 8 = 12\\text{ 圈} \\dots \\text{餘 } 5\\text{ 分鐘}\n   \\]\n   經過 101 分鐘相當於轉了 12 圈後，再逆時針旋轉 \\(5\\) 個 \\(45^\\circ\\)：<br>\n   \\[\n   5 \\times 45^\\circ = 225^\\circ\n   \\]\n3. **判斷最終位置**：<br>\n   - 從正北 \\(P\\) 點開始逆時針旋轉 \\(225^\\circ\\)：<br>\n     - 轉 \\(90^\\circ \\to\\) 正西方<br>\n     - 轉 \\(180^\\circ \\to\\) 正南方<br>\n     - 轉 \\(225^\\circ \\to\\) **西南方**（南偏西 \\(45^\\circ\\)）<br>\n   對應選項 **(C)** 的圖形。\n故選 (C)（或選項 [A] 對應的「(C)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 460 250\" class=\"w-full max-w-xl mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- ==================== Top Row: 圖(一) & 圖(二) ==================== -->\n    <!-- 圖(一) (cx: 145, cy: 55) -->\n    <g>\n      \n    <!-- Axes -->\n    <line x1=\"101\" y1=\"55\" x2=\"187\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <polygon points=\"193,55 185,51.5 185,58.5\" fill=\"#0f172a\"/>\n    <text x=\"197\" y=\"59\" font-size=\"11\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">E</text>\n\n    <line x1=\"145\" y1=\"99\" x2=\"145\" y2=\"13\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <polygon points=\"145,7 141.5,15 148.5,15\" fill=\"#0f172a\"/>\n    <text x=\"145\" y=\"3\" font-size=\"11\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">N</text>\n\n    <!-- Origin O -->\n    <circle cx=\"145\" cy=\"55\" r=\"2\" fill=\"#0f172a\"/>\n    <text x=\"139\" y=\"65\" font-size=\"10\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">O</text>\n\n    <!-- Dashed Orbit -->\n    <circle cx=\"145\" cy=\"55\" r=\"28\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n  \n      <!-- Point P at North -->\n      <circle cx=\"145\" cy=\"27\" r=\"3\" fill=\"#0f172a\"/>\n      <text x=\"153\" y=\"24\" font-size=\"12\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">P</text>\n      <!-- CCW curved arrow from P -->\n      <path d=\"M 141,27 Q 128,30 120,40\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n      <polygon points=\"117,43 124,37 126,44\" fill=\"#0f172a\"/>\n      <!-- Caption -->\n      <text x=\"145\" y=\"108\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 ( 一 )</text>\n    </g>\n\n    <!-- 圖(二) (cx: 315, cy: 55) -->\n    <g>\n      \n    <!-- Axes -->\n    <line x1=\"271\" y1=\"55\" x2=\"357\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <polygon points=\"363,55 355,51.5 355,58.5\" fill=\"#0f172a\"/>\n    <text x=\"367\" y=\"59\" font-size=\"11\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">E</text>\n\n    <line x1=\"315\" y1=\"99\" x2=\"315\" y2=\"13\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <polygon points=\"315,7 311.5,15 318.5,15\" fill=\"#0f172a\"/>\n    <text x=\"315\" y=\"3\" font-size=\"11\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">N</text>\n\n    <!-- Origin O -->\n    <circle cx=\"315\" cy=\"55\" r=\"2\" fill=\"#0f172a\"/>\n    <text x=\"309\" y=\"65\" font-size=\"10\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">O</text>\n\n    <!-- Dashed Orbit -->\n    <circle cx=\"315\" cy=\"55\" r=\"28\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n  \n      <!-- Radial line to NW (-45 deg) -->\n      <line x1=\"315\" y1=\"55\" x2=\"295.2\" y2=\"35.2\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <!-- 45 deg arc -->\n      <path d=\"M 315,40 A 15 15 0 0 0 304.4,44.4\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <text x=\"310\" y=\"38\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">45°</text>\n      <!-- Point & Dog at NW (x: 295.2, y: 35.2) -->\n      <circle cx=\"295.2\" cy=\"35.2\" r=\"3\" fill=\"#0f172a\"/>\n      \n    <g transform=\"translate(286, 28) rotate(-45) scale(0.65)\">\n      <!-- Head / Body -->\n      <path d=\"M -10,-4 C -10,-10 2,-10 8,-4 C 11,-1 9,8 2,9 C -5,10 -10,6 -10,-4 Z\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <!-- Ear -->\n      <path d=\"M -7,-5 C -12,-11 -11,-1 -6,-1\" fill=\"#334155\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <!-- Eye -->\n      <circle cx=\"1\" cy=\"-2\" r=\"1.4\" fill=\"#0f172a\"/>\n      <!-- Snout / Nose -->\n      <circle cx=\"8\" cy=\"-1\" r=\"1.4\" fill=\"#0f172a\"/>\n      <!-- Tail / Legs hint -->\n      <path d=\"M -8,5 L -11,8\" stroke=\"#0f172a\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n      <path d=\"M -4,9 L -4,12\" stroke=\"#0f172a\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n      <path d=\"M 3,9 L 3,12\" stroke=\"#0f172a\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n    </g>\n  \n      <!-- Caption -->\n      <text x=\"315\" y=\"108\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 ( 二 )</text>\n    </g>\n\n    <!-- ==================== Bottom Row: Options (A), (B), (C), (D) ==================== -->\n    <!-- (A) NW (cx: 60, cy: 175) -->\n    <g>\n      <text x=\"15\" y=\"180\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">( A )</text>\n      \n    <!-- Axes -->\n    <line x1=\"18\" y1=\"175\" x2=\"100\" y2=\"175\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <polygon points=\"106,175 98,171.5 98,178.5\" fill=\"#0f172a\"/>\n    <text x=\"110\" y=\"179\" font-size=\"11\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">E</text>\n\n    <line x1=\"60\" y1=\"217\" x2=\"60\" y2=\"135\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <polygon points=\"60,129 56.5,137 63.5,137\" fill=\"#0f172a\"/>\n    <text x=\"60\" y=\"125\" font-size=\"11\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">N</text>\n\n    <!-- Origin O -->\n    <circle cx=\"60\" cy=\"175\" r=\"2\" fill=\"#0f172a\"/>\n    <text x=\"54\" y=\"185\" font-size=\"10\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">O</text>\n\n    <!-- Dashed Orbit -->\n    <circle cx=\"60\" cy=\"175\" r=\"26\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n  \n      <!-- Dog at NW (60 - 26*0.707, 175 - 26*0.707) = (41.6, 156.6) -->\n      <circle cx=\"41.6\" cy=\"156.6\" r=\"3\" fill=\"#0f172a\"/>\n      \n    <g transform=\"translate(34, 150) rotate(-45) scale(0.65)\">\n      <!-- Head / Body -->\n      <path d=\"M -10,-4 C -10,-10 2,-10 8,-4 C 11,-1 9,8 2,9 C -5,10 -10,6 -10,-4 Z\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <!-- Ear -->\n      <path d=\"M -7,-5 C -12,-11 -11,-1 -6,-1\" fill=\"#334155\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <!-- Eye -->\n      <circle cx=\"1\" cy=\"-2\" r=\"1.4\" fill=\"#0f172a\"/>\n      <!-- Snout / Nose -->\n      <circle cx=\"8\" cy=\"-1\" r=\"1.4\" fill=\"#0f172a\"/>\n      <!-- Tail / Legs hint -->\n      <path d=\"M -8,5 L -11,8\" stroke=\"#0f172a\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n      <path d=\"M -4,9 L -4,12\" stroke=\"#0f172a\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n      <path d=\"M 3,9 L 3,12\" stroke=\"#0f172a\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n    </g>\n  \n    </g>\n\n    <!-- (B) West (cx: 175, cy: 175) -->\n    <g>\n      <text x=\"130\" y=\"180\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">( B )</text>\n      \n    <!-- Axes -->\n    <line x1=\"133\" y1=\"175\" x2=\"215\" y2=\"175\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <polygon points=\"221,175 213,171.5 213,178.5\" fill=\"#0f172a\"/>\n    <text x=\"225\" y=\"179\" font-size=\"11\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">E</text>\n\n    <line x1=\"175\" y1=\"217\" x2=\"175\" y2=\"135\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <polygon points=\"175,129 171.5,137 178.5,137\" fill=\"#0f172a\"/>\n    <text x=\"175\" y=\"125\" font-size=\"11\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">N</text>\n\n    <!-- Origin O -->\n    <circle cx=\"175\" cy=\"175\" r=\"2\" fill=\"#0f172a\"/>\n    <text x=\"169\" y=\"185\" font-size=\"10\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">O</text>\n\n    <!-- Dashed Orbit -->\n    <circle cx=\"175\" cy=\"175\" r=\"26\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n  \n      <!-- Dog at West (149, 175) -->\n      <circle cx=\"149\" cy=\"175\" r=\"3\" fill=\"#0f172a\"/>\n      \n    <g transform=\"translate(139, 175) rotate(-90) scale(0.65)\">\n      <!-- Head / Body -->\n      <path d=\"M -10,-4 C -10,-10 2,-10 8,-4 C 11,-1 9,8 2,9 C -5,10 -10,6 -10,-4 Z\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <!-- Ear -->\n      <path d=\"M -7,-5 C -12,-11 -11,-1 -6,-1\" fill=\"#334155\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <!-- Eye -->\n      <circle cx=\"1\" cy=\"-2\" r=\"1.4\" fill=\"#0f172a\"/>\n      <!-- Snout / Nose -->\n      <circle cx=\"8\" cy=\"-1\" r=\"1.4\" fill=\"#0f172a\"/>\n      <!-- Tail / Legs hint -->\n      <path d=\"M -8,5 L -11,8\" stroke=\"#0f172a\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n      <path d=\"M -4,9 L -4,12\" stroke=\"#0f172a\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n      <path d=\"M 3,9 L 3,12\" stroke=\"#0f172a\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n    </g>\n  \n    </g>\n\n    <!-- (C) SW (cx: 290, cy: 175) -->\n    <g>\n      <text x=\"245\" y=\"180\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">( C )</text>\n      \n    <!-- Axes -->\n    <line x1=\"248\" y1=\"175\" x2=\"330\" y2=\"175\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <polygon points=\"336,175 328,171.5 328,178.5\" fill=\"#0f172a\"/>\n    <text x=\"340\" y=\"179\" font-size=\"11\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">E</text>\n\n    <line x1=\"290\" y1=\"217\" x2=\"290\" y2=\"135\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <polygon points=\"290,129 286.5,137 293.5,137\" fill=\"#0f172a\"/>\n    <text x=\"290\" y=\"125\" font-size=\"11\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">N</text>\n\n    <!-- Origin O -->\n    <circle cx=\"290\" cy=\"175\" r=\"2\" fill=\"#0f172a\"/>\n    <text x=\"284\" y=\"185\" font-size=\"10\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">O</text>\n\n    <!-- Dashed Orbit -->\n    <circle cx=\"290\" cy=\"175\" r=\"26\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n  \n      <!-- Dog at SW (290 - 26*0.707, 175 + 26*0.707) = (271.6, 193.4) -->\n      <circle cx=\"271.6\" cy=\"193.4\" r=\"3\" fill=\"#0f172a\"/>\n      \n    <g transform=\"translate(264, 202) rotate(-135) scale(0.65)\">\n      <!-- Head / Body -->\n      <path d=\"M -10,-4 C -10,-10 2,-10 8,-4 C 11,-1 9,8 2,9 C -5,10 -10,6 -10,-4 Z\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <!-- Ear -->\n      <path d=\"M -7,-5 C -12,-11 -11,-1 -6,-1\" fill=\"#334155\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <!-- Eye -->\n      <circle cx=\"1\" cy=\"-2\" r=\"1.4\" fill=\"#0f172a\"/>\n      <!-- Snout / Nose -->\n      <circle cx=\"8\" cy=\"-1\" r=\"1.4\" fill=\"#0f172a\"/>\n      <!-- Tail / Legs hint -->\n      <path d=\"M -8,5 L -11,8\" stroke=\"#0f172a\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n      <path d=\"M -4,9 L -4,12\" stroke=\"#0f172a\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n      <path d=\"M 3,9 L 3,12\" stroke=\"#0f172a\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n    </g>\n  \n    </g>\n\n    <!-- (D) SE (cx: 405, cy: 175) -->\n    <g>\n      <text x=\"360\" y=\"180\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">( D )</text>\n      \n    <!-- Axes -->\n    <line x1=\"363\" y1=\"175\" x2=\"445\" y2=\"175\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <polygon points=\"451,175 443,171.5 443,178.5\" fill=\"#0f172a\"/>\n    <text x=\"455\" y=\"179\" font-size=\"11\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">E</text>\n\n    <line x1=\"405\" y1=\"217\" x2=\"405\" y2=\"135\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <polygon points=\"405,129 401.5,137 408.5,137\" fill=\"#0f172a\"/>\n    <text x=\"405\" y=\"125\" font-size=\"11\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">N</text>\n\n    <!-- Origin O -->\n    <circle cx=\"405\" cy=\"175\" r=\"2\" fill=\"#0f172a\"/>\n    <text x=\"399\" y=\"185\" font-size=\"10\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">O</text>\n\n    <!-- Dashed Orbit -->\n    <circle cx=\"405\" cy=\"175\" r=\"26\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n  \n      <!-- Dog at SE (405 + 26*0.707, 175 + 26*0.707) = (423.4, 193.4) -->\n      <circle cx=\"423.4\" cy=\"193.4\" r=\"3\" fill=\"#0f172a\"/>\n      \n    <g transform=\"translate(431, 202) rotate(135) scale(0.65)\">\n      <!-- Head / Body -->\n      <path d=\"M -10,-4 C -10,-10 2,-10 8,-4 C 11,-1 9,8 2,9 C -5,10 -10,6 -10,-4 Z\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <!-- Ear -->\n      <path d=\"M -7,-5 C -12,-11 -11,-1 -6,-1\" fill=\"#334155\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <!-- Eye -->\n      <circle cx=\"1\" cy=\"-2\" r=\"1.4\" fill=\"#0f172a\"/>\n      <!-- Snout / Nose -->\n      <circle cx=\"8\" cy=\"-1\" r=\"1.4\" fill=\"#0f172a\"/>\n      <!-- Tail / Legs hint -->\n      <path d=\"M -8,5 L -11,8\" stroke=\"#0f172a\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n      <path d=\"M -4,9 L -4,12\" stroke=\"#0f172a\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n      <path d=\"M 3,9 L 3,12\" stroke=\"#0f172a\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>\n    </g>\n  \n    </g>\n  </svg>\n</div>\n"
        },
        {
          "id": "13-p1-4",
          "source": "100 基測 I 第 15 題",
          "questionText": "附圖的坐標平面上有一正五邊形 \\(ABCDE\\)，其中 \\(C、D\\) 兩點坐標分別為 \\((1, 0)、(2, 0)\\)。若在沒有滑動的情況下，將此正五邊形沿著 \\(x\\) 軸向右滾動，則滾動過程中，下列何者會經過點 \\((75, 0)\\)？",
          "options": [
            {
              "text": "B",
              "isCorrect": true
            },
            {
              "text": "C",
              "isCorrect": false
            },
            {
              "text": "A",
              "isCorrect": false
            },
            {
              "text": "D",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **分析正五邊形頂點接觸 \\(x\\) 軸的規律與週期性**：<br>\n   正五邊形邊長為 1。滾動時依序接觸 \\(x\\) 軸上的點：<br>\n   - \\(x = 1 \\implies C\\)<br>\n   - \\(x = 2 \\implies D\\)<br>\n   - \\(x = 3 \\implies E\\)<br>\n   - \\(x = 4 \\implies A\\)<br>\n   - \\(x = 5 \\implies B\\)<br>\n   - \\(x = 6 \\implies C\\)<br>\n   接觸點的頂點順序為 \\(C \\to D \\to E \\to A \\to B\\)，每 **5** 單位為一個完整週期。<br>\n2. **計算坐標 \\((75, 0)\\) 對應的頂點**：<br>\n   \\[\n   75 \\div 5 = 15 \\dots \\text{餘 } 0\n   \\]\n   餘數為 0，對應週期的第 5 個頂點，即為 **\\(B\\)** 點。<br>\n故選 (C)（或選項 [C] 對應的「B」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 460 170\" class=\"w-full max-w-xl mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- ==================== Left Diagram: Initial state & roll 1 ==================== -->\n    <g transform=\"translate(0, 0)\">\n      <!-- X-axis -->\n      <line x1=\"15\" y1=\"130\" x2=\"200\" y2=\"130\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <polygon points=\"206,130 198,126 198,134\" fill=\"#0f172a\"/>\n      <text x=\"210\" y=\"134\" font-size=\"13\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">x</text>\n\n      <!-- Y-axis -->\n      <line x1=\"35\" y1=\"155\" x2=\"35\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <polygon points=\"35,18 31,27 39,27\" fill=\"#0f172a\"/>\n      <text x=\"35\" y=\"12\" font-size=\"13\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n\n      <!-- Origin O -->\n      <text x=\"22\" y=\"146\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">O</text>\n\n      <!-- Dashed next state (rotated 72 deg around D(115, 130)) -->\n      <g transform=\"rotate(72, 115, 130)\">\n        <polygon points=\"75,130 115,130 127.36,91.96 95,68.45 62.64,91.96\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.4\" stroke-dasharray=\"3,3\"/>\n      </g>\n\n      <!-- Solid Pentagon ABCDE -->\n      <polygon points=\"75,130 115,130 127.36,91.96 95,68.45 62.64,91.96\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n      <!-- Curved arrow at top vertex A -->\n      <path d=\"M 98,62 Q 106,58 114,64\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <polygon points=\"117,66 109,61 113,67\" fill=\"#0f172a\"/>\n\n      <!-- Labels -->\n      <text x=\"75\" y=\"148\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">C(1,0)</text>\n      <text x=\"124\" y=\"148\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">D(2,0)</text>\n      <text x=\"52\" y=\"96\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">B</text>\n      <text x=\"86\" y=\"66\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">A</text>\n      <text x=\"136\" y=\"96\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">E</text>\n    </g>\n\n    <!-- ==================== Right Diagram: State after 1st roll ==================== -->\n    <g transform=\"translate(235, 0)\">\n      <!-- X-axis -->\n      <line x1=\"15\" y1=\"130\" x2=\"200\" y2=\"130\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <polygon points=\"206,130 198,126 198,134\" fill=\"#0f172a\"/>\n      <text x=\"210\" y=\"134\" font-size=\"13\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">x</text>\n\n      <!-- Y-axis -->\n      <line x1=\"30\" y1=\"155\" x2=\"30\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <polygon points=\"30,18 26,27 34,27\" fill=\"#0f172a\"/>\n      <text x=\"30\" y=\"12\" font-size=\"13\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n\n      <!-- Origin O -->\n      <text x=\"18\" y=\"146\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">O</text>\n\n      <!-- Solid Pentagon after 1st roll (Base on D(2,0) and E(3,0)) -->\n      <polygon points=\"90,130 130,130 142.36,91.96 110,68.45 77.64,91.96\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n      <!-- Curved arrow next to A -->\n      <path d=\"M 125,74 Q 134,76 138,84\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <polygon points=\"140,88 133,83 138,82\" fill=\"#0f172a\"/>\n\n      <!-- Labels -->\n      <text x=\"82\" y=\"148\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">D(2,0)</text>\n      <text x=\"138\" y=\"148\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">E(3,0)</text>\n      <text x=\"68\" y=\"96\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">C</text>\n      <text x=\"110\" y=\"58\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">B</text>\n      <text x=\"152\" y=\"96\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">A</text>\n    </g>\n  </svg>\n</div>\n"
        },
        {
          "id": "13-p1-5",
          "source": "110 會考補考第 7 題",
          "questionText": "下列選項中的數列，哪一個不是等差數列？",
          "options": [
            {
              "text": "\\(1\\frac{1}{7}、2\\frac{1}{7}、3\\frac{1}{7}、4\\frac{1}{7}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(1\\frac{1}{7}、2\\frac{2}{7}、3\\frac{3}{7}、4\\frac{4}{7}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(1\\frac{3}{7}、2\\frac{4}{7}、4\\frac{5}{7}、5\\frac{6}{7}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(1\\frac{2}{7}、2\\frac{4}{7}、3\\frac{6}{7}、5\\frac{1}{7}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "(C) 項之間差為 \\(1\\frac{1}{7}\\)、\\(2\\frac{1}{7}\\)、\\(1\\frac{1}{7}\\)，公差不固定，不是等差數列。故選 (C)。"
        },
        {
          "id": "13-p1-6",
          "source": "99 基測 I 第 10 題",
          "questionText": "下列四個選項中的數列，哪一個不是等差數列？",
          "options": [
            {
              "text": "\\(\\sqrt{5}, \\sqrt{5}, \\sqrt{5}, \\sqrt{5}, \\sqrt{5}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\sqrt{1}, \\sqrt{4}, \\sqrt{9}, \\sqrt{16}, \\sqrt{25}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\sqrt{5}, 2\\sqrt{5}, 3\\sqrt{5}, 4\\sqrt{5}, 5\\sqrt{5}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\sqrt{1}, 2\\sqrt{2}, 3\\sqrt{3}, 4\\sqrt{4}, 5\\sqrt{5}\\)",
              "isCorrect": true
            }
          ],
          "explanation": "(D) 項數值為 \\(1, 2.828, 5.196, 8, 11.18\\)，相鄰項差不相等，不是等差數列。故選 (D)。"
        },
        {
          "id": "13-p1-7",
          "source": "93 基測 I 第 6 題",
          "questionText": "從 \\(-41、-16、25、66\\) 四個數中刪掉一個數，剩下的三個數由小而大，依序排列為一等差數列。請問刪掉的是哪一個數？",
          "options": [
            {
              "text": "-41",
              "isCorrect": true
            },
            {
              "text": "-16",
              "isCorrect": false
            },
            {
              "text": "25",
              "isCorrect": false
            },
            {
              "text": "66",
              "isCorrect": false
            }
          ],
          "explanation": "若刪掉 \\(-41\\)，剩下 \\(-16, 25, 66\\)，公差 \\(= 25 - (-16) = 41 = 66 - 25\\)，為等差數列。故選 (A)。"
        },
        {
          "id": "13-p1-8",
          "source": "93 基測 II 第 5 題",
          "questionText": "若數列 \\(a、b、c\\) 為等差數列，公差為 2，則下列敘述何者錯誤？",
          "options": [
            {
              "text": "數列 \\(a+5、b+5、c+5\\) 也是等差數列",
              "isCorrect": false
            },
            {
              "text": "數列 \\(5a、5b、5c\\) 也是等差數列",
              "isCorrect": false
            },
            {
              "text": "數列 \\(a-1、b-1、c-1\\) 也是等差數列",
              "isCorrect": false
            },
            {
              "text": "數列 \\(a^2、b^2、c^2\\) 也是等差數列",
              "isCorrect": true
            }
          ],
          "explanation": "例如 \\(1, 3, 5\\) 為等差，平方後 \\(1, 9, 25\\) 不是等差數列。故 (D) 錯誤。故選 (D)。"
        },
        {
          "id": "13-p1-9",
          "source": "92 基測 II 第 11 題",
          "questionText": "數列 \\(a, b, c\\) 為等差數列，公差為 3。若數列 \\(a+5, b+10, c+15\\) 也為等差數列，則公差為何？",
          "options": [
            {
              "text": "3",
              "isCorrect": false
            },
            {
              "text": "5",
              "isCorrect": false
            },
            {
              "text": "8",
              "isCorrect": true
            },
            {
              "text": "15",
              "isCorrect": false
            }
          ],
          "explanation": "新公差 \\(= (b + 10) - (a + 5) = (b - a) + 5 = 3 + 5 = 8\\)。故選 (C)。"
        },
        {
          "id": "13-p1-10",
          "source": "98 基測 II 第 14 題",
          "questionText": "等差數列 \\(a_1, a_2, a_3, \\dots, a_n\\) 中，若 \\(a_3 - a_2 = 6\\)，則 \\(a_{330} - a_{20} = ?\\)",
          "options": [
            {
              "text": "6",
              "isCorrect": false
            },
            {
              "text": "1854",
              "isCorrect": false
            },
            {
              "text": "1860",
              "isCorrect": true
            },
            {
              "text": "1866",
              "isCorrect": false
            }
          ],
          "explanation": "公差 \\(d = 6\\)。\\(a_{330} - a_{20} = (330 - 20)d = 310 \\times 6 = 1860\\)。故選 (C)。"
        },
        {
          "id": "13-p1-11",
          "source": "109 會考補考第 23 題",
          "questionText": "已知甲、乙兩個等差級數的首項皆為 45，公差皆為 \\(-4\\)，且甲比乙少一項。若甲的級數和與乙的級數和相差 7，則甲有多少項？",
          "options": [
            {
              "text": "6.5",
              "isCorrect": true
            },
            {
              "text": "5.75",
              "isCorrect": false
            },
            {
              "text": "5.5",
              "isCorrect": false
            },
            {
              "text": "5.6",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **分析拼圖排列長度的等差關係**：<br>\n   設 1 片拼圖的長度為 \\(a_1\\) 公分，之後每多拼接 1 片，總長度增加 \\(d\\) 公分。<br>\n   - 4 片拼圖長度：\\(a_4 = a_1 + 3d = 23\\)<br>\n   - 10 片拼圖長度：\\(a_{10} = a_1 + 9d = 56\\)<br>\n2. **解聯立方程式求公差 \\(d\\) 與首項 \\(a_1\\)**：<br>\n   兩式相減：<br>\n   \\[\n   (a_1 + 9d) - (a_1 + 3d) = 56 - 23 \\implies 6d = 33 \\implies d = 5.5\\text{ 公分}\n   \\]\n   代回第一式求 1 片拼圖的長度 \\(a_1\\)：<br>\n   \\[\n   a_1 + 3(5.5) = 23 \\implies a_1 + 16.5 = 23 \\implies a_1 = \\mathbf{6.5}\\text{ 公分}\n   \\]\n故選 (D)（或選項 [C] 對應的「6.5」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 360 260\" class=\"w-full max-w-md mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- ==================== Figure 1: 1 Piece ==================== -->\n    <g transform=\"translate(10, 8)\">\n      \n    <path d=\"M 15,6 \n             L 15,16 A 4.5 4.5 0 0 1 15,26 L 15,36 \n             L 26,36 A 4.5 4.5 0 0 1 36,36 L 47,36 \n             L 47,26 A 4.5 4.5 0 0 0 47,16 L 47,6 \n             L 36,6 A 4.5 4.5 0 0 0 26,6 Z\" \n          fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n  \n      <!-- Dashed projection lines -->\n      <line x1=\"15\" y1=\"0\" x2=\"15\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/>\n      <line x1=\"51.5\" y1=\"0\" x2=\"51.5\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/>\n      <!-- Dimension: 長度 -->\n      <line x1=\"15\" y1=\"46\" x2=\"51.5\" y2=\"46\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <polygon points=\"15,46 20,43.5 20,48.5\" fill=\"#0f172a\"/>\n      <polygon points=\"51.5,46 46.5,43.5 46.5,48.5\" fill=\"#0f172a\"/>\n      <text x=\"33\" y=\"44\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">長度</text>\n      <!-- Label: 圖一 -->\n      <text x=\"260\" y=\"24\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">圖 一</text>\n    </g>\n\n    <!-- ==================== Figure 2: 4 Pieces ==================== -->\n    <g transform=\"translate(10, 80)\">\n      <!-- Ground line -->\n      <line x1=\"0\" y1=\"36\" x2=\"250\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <!-- 4 pieces joined (pitch = 32) -->\n      \n    <path d=\"M 15,6 \n             L 15,16 A 4.5 4.5 0 0 1 15,26 L 15,36 \n             L 26,36 A 4.5 4.5 0 0 1 36,36 L 47,36 \n             L 47,26 A 4.5 4.5 0 0 0 47,16 L 47,6 \n             L 36,6 A 4.5 4.5 0 0 0 26,6 Z\" \n          fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n  \n      \n    <path d=\"M 47,6 \n             L 47,16 A 4.5 4.5 0 0 1 47,26 L 47,36 \n             L 58,36 A 4.5 4.5 0 0 1 68,36 L 79,36 \n             L 79,26 A 4.5 4.5 0 0 0 79,16 L 79,6 \n             L 68,6 A 4.5 4.5 0 0 0 58,6 Z\" \n          fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n  \n      \n    <path d=\"M 79,6 \n             L 79,16 A 4.5 4.5 0 0 1 79,26 L 79,36 \n             L 90,36 A 4.5 4.5 0 0 1 100,36 L 111,36 \n             L 111,26 A 4.5 4.5 0 0 0 111,16 L 111,6 \n             L 100,6 A 4.5 4.5 0 0 0 90,6 Z\" \n          fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n  \n      \n    <path d=\"M 111,6 \n             L 111,16 A 4.5 4.5 0 0 1 111,26 L 111,36 \n             L 122,36 A 4.5 4.5 0 0 1 132,36 L 143,36 \n             L 143,26 A 4.5 4.5 0 0 0 143,16 L 143,6 \n             L 132,6 A 4.5 4.5 0 0 0 122,6 Z\" \n          fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n  \n      <!-- Dashed projection lines -->\n      <line x1=\"15\" y1=\"0\" x2=\"15\" y2=\"56\" stroke=\"#0f172a\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/>\n      <line x1=\"147.5\" y1=\"0\" x2=\"147.5\" y2=\"56\" stroke=\"#0f172a\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/>\n      <!-- Dimension: 23公分 -->\n      <line x1=\"15\" y1=\"48\" x2=\"147.5\" y2=\"48\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <polygon points=\"15,48 21,45.5 21,50.5\" fill=\"#0f172a\"/>\n      <polygon points=\"147.5,48 141.5,45.5 141.5,50.5\" fill=\"#0f172a\"/>\n      <text x=\"81\" y=\"45\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">23公分</text>\n      <!-- Label: 圖二 -->\n      <text x=\"260\" y=\"24\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">圖 二</text>\n    </g>\n\n    <!-- ==================== Figure 3: 10 Pieces (with ellipsis) ==================== -->\n    <g transform=\"translate(10, 165)\">\n      <!-- Ground line -->\n      <line x1=\"0\" y1=\"36\" x2=\"340\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <!-- 3 pieces on left -->\n      \n    <path d=\"M 15,6 \n             L 15,16 A 4.5 4.5 0 0 1 15,26 L 15,36 \n             L 26,36 A 4.5 4.5 0 0 1 36,36 L 47,36 \n             L 47,26 A 4.5 4.5 0 0 0 47,16 L 47,6 \n             L 36,6 A 4.5 4.5 0 0 0 26,6 Z\" \n          fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n  \n      \n    <path d=\"M 47,6 \n             L 47,16 A 4.5 4.5 0 0 1 47,26 L 47,36 \n             L 58,36 A 4.5 4.5 0 0 1 68,36 L 79,36 \n             L 79,26 A 4.5 4.5 0 0 0 79,16 L 79,6 \n             L 68,6 A 4.5 4.5 0 0 0 58,6 Z\" \n          fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n  \n      \n    <path d=\"M 79,6 \n             L 79,16 A 4.5 4.5 0 0 1 79,26 L 79,36 \n             L 90,36 A 4.5 4.5 0 0 1 100,36 L 111,36 \n             L 111,26 A 4.5 4.5 0 0 0 111,16 L 111,6 \n             L 100,6 A 4.5 4.5 0 0 0 90,6 Z\" \n          fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n  \n      <!-- Ellipsis -->\n      <text x=\"145\" y=\"24\" font-size=\"16\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\" letter-spacing=\"3\">......</text>\n      <!-- 2 pieces on right -->\n      \n    <path d=\"M 180,6 \n             L 180,16 A 4.5 4.5 0 0 1 180,26 L 180,36 \n             L 191,36 A 4.5 4.5 0 0 1 201,36 L 212,36 \n             L 212,26 A 4.5 4.5 0 0 0 212,16 L 212,6 \n             L 201,6 A 4.5 4.5 0 0 0 191,6 Z\" \n          fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n  \n      \n    <path d=\"M 212,6 \n             L 212,16 A 4.5 4.5 0 0 1 212,26 L 212,36 \n             L 223,36 A 4.5 4.5 0 0 1 233,36 L 244,36 \n             L 244,26 A 4.5 4.5 0 0 0 244,16 L 244,6 \n             L 233,6 A 4.5 4.5 0 0 0 223,6 Z\" \n          fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n  \n      <!-- Dashed projection lines -->\n      <line x1=\"15\" y1=\"0\" x2=\"15\" y2=\"56\" stroke=\"#0f172a\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/>\n      <line x1=\"248.5\" y1=\"0\" x2=\"248.5\" y2=\"56\" stroke=\"#0f172a\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/>\n      <!-- Dimension: 56公分 -->\n      <line x1=\"15\" y1=\"48\" x2=\"248.5\" y2=\"48\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <polygon points=\"15,48 21,45.5 21,50.5\" fill=\"#0f172a\"/>\n      <polygon points=\"248.5,48 242.5,45.5 242.5,50.5\" fill=\"#0f172a\"/>\n      <text x=\"132\" y=\"45\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">56公分</text>\n      <!-- Label: 圖三 -->\n      <text x=\"260\" y=\"24\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">圖 三</text>\n    </g>\n  </svg>\n</div>\n"
        },
        {
          "id": "13-p1-12",
          "source": "97 基測 II 第 16 題",
          "questionText": "將 1～100 的正整數中，除以 4 餘 3 的數由小到大排列。若第 15 個數為 \\(a\\)，第 20 個數為 \\(b\\)，則 \\(b - a = ?\\)",
          "options": [
            {
              "text": "11",
              "isCorrect": false
            },
            {
              "text": "15",
              "isCorrect": false
            },
            {
              "text": "16",
              "isCorrect": false
            },
            {
              "text": "20",
              "isCorrect": true
            }
          ],
          "explanation": "公差 \\(d = 4\\)。\\(b - a = (20 - 15) \\times 4 = 20\\)。故選 (D)。"
        },
        {
          "id": "13-p1-13",
          "source": "99 基測 II 第 10 題",
          "questionText": "右圖數線上的 \\(A、B、C、D\\) 四點所表示的數分別為 \\(a、b、20、d\\)。若 \\(a、b、20、d\\) 為等差數列，且 \\(|a - d| = 12\\)，則 \\(a\\) 值為何？",
          "options": [
            {
              "text": "12",
              "isCorrect": true
            },
            {
              "text": "14",
              "isCorrect": false
            },
            {
              "text": "11",
              "isCorrect": false
            },
            {
              "text": "13",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **設等差數列的公差為 \\(k\\)**：<br>\n   由數線由左至右可知 \\(a < b < 20 < d\\)，故公差 \\(k > 0\\)。<br>\n   數列各項可表示為：<br>\n   - \\(b = a + k\\)<br>\n   - \\(C = 20 = a + 2k\\)<br>\n   - \\(d = a + 3k\\)<br>\n2. **利用 \\(|a - d| = 12\\) 求公差 \\(k\\)**：<br>\n   \\[\n   |a - d| = d - a = (a + 3k) - a = 3k = 12 \\implies k = 4\n   \\]\n3. **求 \\(a\\) 的值**：<br>\n   將 \\(k = 4\\) 代入 \\(a + 2k = 20\\)：<br>\n   \\[\n   a + 2(4) = 20 \\implies a + 8 = 20 \\implies a = \\mathbf{12}\n   \\]\n故選 (D)（或選項 [D] 對應的「12」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 325 65\" class=\"w-full max-w-sm mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Number line with arrow -->\n    <line x1=\"15\" y1=\"28\" x2=\"300\" y2=\"28\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"307,28 298,24 298,32\" fill=\"#0f172a\"/>\n\n    <!-- Point O (0) -->\n    <circle cx=\"45\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"45\" y=\"16\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">O</text>\n    <text x=\"45\" y=\"49\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">0</text>\n\n    <!-- Point A (a) -->\n    <circle cx=\"135\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"135\" y=\"16\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">A</text>\n    <text x=\"135\" y=\"49\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">a</text>\n\n    <!-- Point B (b) -->\n    <circle cx=\"180\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"180\" y=\"16\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">B</text>\n    <text x=\"180\" y=\"49\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">b</text>\n\n    <!-- Point C (20) -->\n    <circle cx=\"225\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"225\" y=\"16\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">C</text>\n    <text x=\"225\" y=\"49\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">20</text>\n\n    <!-- Point D (d) -->\n    <circle cx=\"270\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"270\" y=\"16\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">D</text>\n    <text x=\"270\" y=\"49\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">d</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "13-p1-14",
          "source": "105 會考第 9 題",
          "questionText": "小昱和阿帆均從同一本書的第 1 頁開始寫數。小昱第 1 頁寫 1，之後每頁加 2；阿帆第 1 頁寫 1，之後每頁加 7。若小昱在某頁寫的數為 101，則阿帆在該頁寫的數為何？",
          "options": [
            {
              "text": "350",
              "isCorrect": false
            },
            {
              "text": "351",
              "isCorrect": true
            },
            {
              "text": "356",
              "isCorrect": false
            },
            {
              "text": "358",
              "isCorrect": false
            }
          ],
          "explanation": "小昱：\\(1 + 2(n - 1) = 101 \\implies 2(n - 1) = 100 \\implies n = 51\\) 頁。阿帆在第 51 頁寫 \\(1 + 7(51 - 1) = 1 + 350 = 351\\)。故選 (B)。"
        },
        {
          "id": "13-p1-15",
          "source": "104 會考第 17 題",
          "questionText": "已知 \\(A\\) 地在 \\(B\\) 地西方，道路全長 400 公里。距 \\(A\\) 地 12 公里處設第 1 個看板，之後每 27 公里設一個。若某車從距 \\(A\\) 地 19 公里處出發向東直行 320 公里後停止，則此車停止前經過的最後一個看板距離 \\(A\\) 地多少公里？",
          "options": [
            {
              "text": "336",
              "isCorrect": true
            },
            {
              "text": "316",
              "isCorrect": false
            },
            {
              "text": "309",
              "isCorrect": false
            },
            {
              "text": "339",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **計算車子行駛後停止的位置**：<br>\n   車子從距 \\(A\\) 地 19 公里處出發，向東直行 320 公里後停止：<br>\n   \\[\n   \\text{停止位置} = 19 + 320 = \\mathbf{339}\\text{ 公里}\n   \\]\n2. **分析看板位置形成等差數列**：<br>\n   第 1 個看板距 \\(A\\) 地 12 公里，之後每 27 公里設一個：<br>\n   \\[\n   a_n = 12 + (n - 1) \\times 27\n   \\]\n3. **求停止前經過的最後一個看板**：<br>\n   看板位置必須小於或等於停止位置 339 公里：<br>\n   \\[\n   12 + (n - 1) \\times 27 \\le 339\n   \\]\n   \\[\n   (n - 1) \\times 27 \\le 327 \\implies n - 1 \\le \\frac{327}{27} = 12.11\\dots\n   \\]\n   取整數 \\(n - 1 = 12 \\implies n = 13\\)。<br>\n4. **計算第 13 個看板距 \\(A\\) 地的距離**：<br>\n   \\[\n   a_{13} = 12 + 12 \\times 27 = 12 + 324 = \\mathbf{336}\\text{ 公里}\n   \\]\n故選 (A)（或選項 [A] 對應的「336」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 450 115\" class=\"w-full max-w-lg mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Buildings at A -->\n    <g transform=\"translate(15, 22)\">\n      <rect x=\"10\" y=\"8\" width=\"12\" height=\"42\" fill=\"#94a3b8\" stroke=\"#334155\" stroke-width=\"0.8\"/>\n      <rect x=\"23\" y=\"16\" width=\"10\" height=\"34\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"0.8\"/>\n      <rect x=\"4\" y=\"24\" width=\"8\" height=\"26\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"0.8\"/>\n    </g>\n\n    <!-- Main Road Line -->\n    <line x1=\"45\" y1=\"72\" x2=\"410\" y2=\"72\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Point A (0) -->\n    <line x1=\"45\" y1=\"66\" x2=\"45\" y2=\"78\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"32\" y=\"82\" font-size=\"16\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">A</text>\n    <text x=\"45\" y=\"96\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">0</text>\n\n    <!-- Signboard 1 (12) -->\n    <line x1=\"85\" y1=\"66\" x2=\"85\" y2=\"78\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <line x1=\"85\" y1=\"72\" x2=\"85\" y2=\"46\" stroke=\"#475569\" stroke-width=\"1.6\"/>\n    <rect x=\"74\" y=\"44\" width=\"22\" height=\"15\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <text x=\"85\" y=\"96\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">12</text>\n\n    <!-- Signboard 2 (39) -->\n    <line x1=\"150\" y1=\"66\" x2=\"150\" y2=\"78\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <line x1=\"150\" y1=\"72\" x2=\"150\" y2=\"46\" stroke=\"#475569\" stroke-width=\"1.6\"/>\n    <rect x=\"139\" y=\"44\" width=\"22\" height=\"15\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <text x=\"150\" y=\"96\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">39</text>\n\n    <!-- Signboard 3 (66) -->\n    <line x1=\"215\" y1=\"66\" x2=\"215\" y2=\"78\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <line x1=\"215\" y1=\"72\" x2=\"215\" y2=\"46\" stroke=\"#475569\" stroke-width=\"1.6\"/>\n    <rect x=\"204\" y=\"44\" width=\"22\" height=\"15\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <text x=\"215\" y=\"96\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">66</text>\n\n    <!-- Ellipsis Dots in Middle -->\n    <g fill=\"#0f172a\">\n      <circle cx=\"275\" cy=\"54\" r=\"2\"/>\n      <circle cx=\"290\" cy=\"54\" r=\"2\"/>\n      <circle cx=\"305\" cy=\"54\" r=\"2\"/>\n      <circle cx=\"320\" cy=\"54\" r=\"2\"/>\n      <circle cx=\"335\" cy=\"54\" r=\"2\"/>\n      <circle cx=\"350\" cy=\"54\" r=\"2\"/>\n\n      <circle cx=\"275\" cy=\"94\" r=\"2\"/>\n      <circle cx=\"290\" cy=\"94\" r=\"2\"/>\n      <circle cx=\"305\" cy=\"94\" r=\"2\"/>\n      <circle cx=\"320\" cy=\"94\" r=\"2\"/>\n      <circle cx=\"335\" cy=\"94\" r=\"2\"/>\n      <circle cx=\"350\" cy=\"94\" r=\"2\"/>\n    </g>\n\n    <!-- Scenery & Point B -->\n    <g transform=\"translate(375, 18)\">\n      <!-- Tree 1 -->\n      <circle cx=\"7\" cy=\"38\" r=\"7\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"0.8\"/>\n      <line x1=\"7\" y1=\"45\" x2=\"7\" y2=\"54\" stroke=\"#475569\" stroke-width=\"1.2\"/>\n      <!-- Tall Building -->\n      <rect x=\"15\" y=\"6\" width=\"18\" height=\"48\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1\"/>\n      <line x1=\"15\" y1=\"18\" x2=\"33\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"0.8\"/>\n      <line x1=\"15\" y1=\"30\" x2=\"33\" y2=\"30\" stroke=\"#94a3b8\" stroke-width=\"0.8\"/>\n      <line x1=\"15\" y1=\"42\" x2=\"33\" y2=\"42\" stroke=\"#94a3b8\" stroke-width=\"0.8\"/>\n      <!-- Tree 2 -->\n      <circle cx=\"39\" cy=\"41\" r=\"5.5\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"0.8\"/>\n      <line x1=\"39\" y1=\"46.5\" x2=\"39\" y2=\"54\" stroke=\"#475569\" stroke-width=\"1.2\"/>\n    </g>\n\n    <!-- Point B (410) -->\n    <line x1=\"410\" y1=\"66\" x2=\"410\" y2=\"78\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"420\" y=\"82\" font-size=\"16\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">B</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "13-p1-16",
          "source": "107 會考第 16 題",
          "questionText": "若小舒從 1～50 的整數中挑選 4 個數，使其由小到大排序後形成一等差數列，且 4 個數中最小的是 7，則下列哪一個數不可能出現在小舒挑選的數之中？",
          "options": [
            {
              "text": "20",
              "isCorrect": false
            },
            {
              "text": "25",
              "isCorrect": false
            },
            {
              "text": "30",
              "isCorrect": true
            },
            {
              "text": "35",
              "isCorrect": false
            }
          ],
          "explanation": "數列為 \\(7, 7+d, 7+2d, 7+3d \\le 50 \\implies 3d \\le 43 \\implies d \\le 14\\)。若包含 30：\\(30 - 7 = 23\\) 不是 1、2、3 的倍數，因此 30 無法作為數列的第 2、3 或 4 項。故選 (C)。"
        },
        {
          "id": "13-p1-17",
          "source": "90 基測 II 第 16 題",
          "questionText": "用等長的吸管依次向右排出相連的三角形，請問排第十個圖形需要幾根吸管？",
          "options": [
            {
              "text": "21",
              "isCorrect": true
            },
            {
              "text": "30",
              "isCorrect": false
            },
            {
              "text": "23",
              "isCorrect": false
            },
            {
              "text": "19",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **觀察吸管數量變化規律**：<br>\n   - 第 1 個圖形（1 個三角形）：需要 3 根吸管（\\(a_1 = 3\\)）。<br>\n   - 第 2 個圖形（2 個相連三角形）：共用 1 邊，需要 \\(3 + 2 = 5\\) 根吸管（\\(a_2 = 5\\)）。<br>\n   - 第 3 個圖形（3 個相連三角形）：需要 \\(5 + 2 = 7\\) 根吸管（\\(a_3 = 7\\)）。<br>\n2. **分析等差數列公式**：<br>\n   首項 \\(a_1 = 3\\)，公差 \\(d = 2\\)，第 \\(n\\) 個圖形所需吸管數為：<br>\n   \\[\n   a_n = a_1 + (n - 1) \\times d = 3 + (n - 1) \\times 2 = 2n + 1\n   \\]\n3. **求第十個圖形所需吸管數**：<br>\n   \\[\n   a_{10} = 2(10) + 1 = \\mathbf{21}\\text{ 根}\n   \\]\n故選 (C)（或選項 [C] 對應的「21」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 320 75\" class=\"w-full max-w-sm mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- ==================== Figure 1 (1 Triangle) ==================== -->\n    <polygon points=\"20,40 50,40 35,14\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <text x=\"35\" y=\"60\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">第一個</text>\n\n    <!-- Arrow 1 -->\n    <line x1=\"62\" y1=\"27\" x2=\"78\" y2=\"27\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <polygon points=\"83,27 75,23.5 75,30.5\" fill=\"#0f172a\"/>\n\n    <!-- ==================== Figure 2 (2 Triangles) ==================== -->\n    <polygon points=\"95,40 125,40 140,14 110,14\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <line x1=\"110\" y1=\"14\" x2=\"125\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <text x=\"118\" y=\"60\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">第二個</text>\n\n    <!-- Arrow 2 -->\n    <line x1=\"152\" y1=\"27\" x2=\"168\" y2=\"27\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <polygon points=\"173,27 165,23.5 165,30.5\" fill=\"#0f172a\"/>\n\n    <!-- ==================== Figure 3 (3 Triangles) ==================== -->\n    <polygon points=\"185,40 245,40 230,14 200,14\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <line x1=\"200\" y1=\"14\" x2=\"215\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <line x1=\"230\" y1=\"14\" x2=\"215\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <text x=\"215\" y=\"60\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">第三個</text>\n\n    <!-- Arrow 3 -->\n    <line x1=\"257\" y1=\"27\" x2=\"273\" y2=\"27\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <polygon points=\"278,27 270,23.5 270,30.5\" fill=\"#0f172a\"/>\n\n    <!-- Ellipsis -->\n    <text x=\"295\" y=\"32\" font-size=\"18\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\" letter-spacing=\"2\">...</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "13-p1-18",
          "source": "97 基測 I 第 12 題",
          "questionText": "有一長條型鏈子由正六邊形排列而成，每個黑色六邊形與 6 個白色六邊形相鄰。若鏈子上有 35 個黑色六邊形，則此鏈子共有幾個白色六邊形？",
          "options": [
            {
              "text": "140",
              "isCorrect": false
            },
            {
              "text": "212",
              "isCorrect": false
            },
            {
              "text": "142",
              "isCorrect": true
            },
            {
              "text": "210",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **分析黑色與白色六邊形的等差關係**：<br>\n   - 1 個黑色六邊形周圍有 **6 個** 白色六邊形（\\(a_1 = 6\\)）。<br>\n   - 每向右增加 1 個黑色六邊形，會與前一個共用 2 個白色六邊形，因此只需額外增加 **4 個** 白色六邊形（公差 \\(d = 4\\)）。<br>\n2. **列出等差數列通項公式**：<br>\n   設 \\(n\\) 為黑色六邊形的個數，則白色六邊形個數 \\(a_n\\) 為：<br>\n   \\[\n   a_n = a_1 + (n - 1) \\times d = 6 + (n - 1) \\times 4 = 4n + 2\n   \\]\n3. **計算 35 個黑色六邊形時的白色六邊形數量**：<br>\n   \\[\n   a_{35} = 4(35) + 2 = 140 + 2 = \\mathbf{142}\\text{ 個}\n   \\]\n故選 (B)（或選項 [C] 對應的「142」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 320 90\" class=\"w-full max-w-md mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <polygon points=\"-12.3,33.3 1.3,33.3 8.0,45.0 1.3,56.7 -12.3,56.7 -19.0,45.0\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"8.0,21.6 21.5,21.6 28.3,33.3 21.5,45.0 8.0,45.0 1.3,33.3\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"8.0,45.0 21.5,45.0 28.3,56.7 21.5,68.4 8.0,68.4 1.3,56.7\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"28.3,9.9 41.8,9.9 48.5,21.6 41.8,33.3 28.3,33.3 21.5,21.6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"28.3,56.7 41.8,56.7 48.5,68.4 41.8,80.1 28.3,80.1 21.5,68.4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"48.5,21.6 62.0,21.6 68.8,33.3 62.0,45.0 48.5,45.0 41.8,33.3\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"48.5,45.0 62.0,45.0 68.8,56.7 62.0,68.4 48.5,68.4 41.8,56.7\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"28.3,33.3 41.8,33.3 48.5,45.0 41.8,56.7 28.3,56.7 21.5,45.0\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"68.8,9.9 82.3,9.9 89.0,21.6 82.3,33.3 68.8,33.3 62.0,21.6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"68.8,56.7 82.3,56.7 89.0,68.4 82.3,80.1 68.8,80.1 62.0,68.4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"89.0,21.6 102.5,21.6 109.3,33.3 102.5,45.0 89.0,45.0 82.3,33.3\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"89.0,45.0 102.5,45.0 109.3,56.7 102.5,68.4 89.0,68.4 82.3,56.7\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"68.8,33.3 82.3,33.3 89.0,45.0 82.3,56.7 68.8,56.7 62.0,45.0\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"109.3,9.9 122.8,9.9 129.5,21.6 122.8,33.3 109.3,33.3 102.5,21.6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"109.3,56.7 122.8,56.7 129.5,68.4 122.8,80.1 109.3,80.1 102.5,68.4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"129.5,21.6 143.0,21.6 149.8,33.3 143.0,45.0 129.5,45.0 122.8,33.3\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"129.5,45.0 143.0,45.0 149.8,56.7 143.0,68.4 129.5,68.4 122.8,56.7\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"109.3,33.3 122.8,33.3 129.5,45.0 122.8,56.7 109.3,56.7 102.5,45.0\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"149.8,9.9 163.3,9.9 170.0,21.6 163.3,33.3 149.8,33.3 143.0,21.6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"149.8,56.7 163.3,56.7 170.0,68.4 163.3,80.1 149.8,80.1 143.0,68.4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"170.0,21.6 183.5,21.6 190.3,33.3 183.5,45.0 170.0,45.0 163.3,33.3\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"170.0,45.0 183.5,45.0 190.3,56.7 183.5,68.4 170.0,68.4 163.3,56.7\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"149.8,33.3 163.3,33.3 170.0,45.0 163.3,56.7 149.8,56.7 143.0,45.0\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"190.3,9.9 203.8,9.9 210.5,21.6 203.8,33.3 190.3,33.3 183.5,21.6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"190.3,56.7 203.8,56.7 210.5,68.4 203.8,80.1 190.3,80.1 183.5,68.4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"210.5,21.6 224.0,21.6 230.8,33.3 224.0,45.0 210.5,45.0 203.8,33.3\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"210.5,45.0 224.0,45.0 230.8,56.7 224.0,68.4 210.5,68.4 203.8,56.7\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"190.3,33.3 203.8,33.3 210.5,45.0 203.8,56.7 190.3,56.7 183.5,45.0\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"230.8,9.9 244.3,9.9 251.0,21.6 244.3,33.3 230.8,33.3 224.0,21.6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"230.8,56.7 244.3,56.7 251.0,68.4 244.3,80.1 230.8,80.1 224.0,68.4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"251.0,21.6 264.5,21.6 271.3,33.3 264.5,45.0 251.0,45.0 244.3,33.3\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"251.0,45.0 264.5,45.0 271.3,56.7 264.5,68.4 251.0,68.4 244.3,56.7\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"230.8,33.3 244.3,33.3 251.0,45.0 244.3,56.7 230.8,56.7 224.0,45.0\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<polygon points=\"271.3,33.3 284.8,33.3 291.5,45.0 284.8,56.7 271.3,56.7 264.5,45.0\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n\n  </svg>\n</div>\n"
        },
        {
          "id": "13-p1-19",
          "source": "91 基測 II 第 14 題",
          "questionText": "小玉玩棋子排列遊戲：第 1 次放 1 顆，第 2 次放 9 顆排正方形，第 3 次放 25 顆排正方形... 每次正方形每邊棋子數比前次多 2 顆。請問第十次比第九次多放了幾顆棋子？",
          "options": [
            {
              "text": "19^2 - 17^2",
              "isCorrect": true
            },
            {
              "text": "21^2 - 19^2",
              "isCorrect": false
            },
            {
              "text": "10^2 - 9^2",
              "isCorrect": false
            },
            {
              "text": "11^2 - 9^2",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **分析各次正方形每邊棋子數與總棋子數**：<br>\n   - 第一次（圖一）：每邊 1 顆，總顆數 \\(= 1^2 = 1\\) 顆。<br>\n   - 第二次（圖二）：每邊 3 顆，總顆數 \\(= 3^2 = 9\\) 顆。<br>\n   - 第三次（圖三）：每邊 5 顆，總顆數 \\(= 5^2 = 25\\) 顆。<br>\n   每邊棋子數成等差數列：\\(1, 3, 5, 7, \\dots\\)，第 \\(n\\) 次每邊棋子數為：<br>\n   \\[\n   a_n = 1 + (n - 1) \\times 2 = 2n - 1\\text{ 顆}\n   \\]\n   第 \\(n\\) 次總棋子數為 \\((2n - 1)^2\\) 顆。<br>\n2. **計算第九次與第十次的棋子數**：<br>\n   - 第九次（\\(n = 9\\)）：每邊 \\(2(9) - 1 = 17\\) 顆，總棋子數為 \\(17^2\\) 顆。<br>\n   - 第十次（\\(n = 10\\)）：每邊 \\(2(10) - 1 = 19\\) 顆，總棋子數為 \\(19^2\\) 顆。<br>\n3. **求第十次比第九次多放的棋子數**：<br>\n   \\[\n   \\mathbf{19^2 - 17^2}\n   \\]\n故選 (C)（或選項 [C] 對應的「\\(19^2 - 17^2\\)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 300 95\" class=\"w-full max-w-sm mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- ==================== Figure 1 (1x1) ==================== -->\n    <text x=\"35\" y=\"16\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">第一次</text>\n    <circle cx=\"35\" cy=\"45\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"35\" y=\"82\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 一</text>\n\n    <!-- Arrow 1 -->\n    <line x1=\"55\" y1=\"45\" x2=\"70\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n    <polygon points=\"74,45 67,42 67,48\" fill=\"#0f172a\"/>\n\n    <!-- ==================== Figure 2 (3x3) ==================== -->\n    <text x=\"102\" y=\"16\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">第二次</text>\n    <circle cx=\"93.0\" cy=\"36.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"102.0\" cy=\"36.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"111.0\" cy=\"36.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"93.0\" cy=\"45.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"102.0\" cy=\"45.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"111.0\" cy=\"45.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"93.0\" cy=\"54.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"102.0\" cy=\"54.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"111.0\" cy=\"54.0\" r=\"2.5\" fill=\"#0f172a\"/>\n\n    <text x=\"102\" y=\"82\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 二</text>\n\n    <!-- Arrow 2 -->\n    <line x1=\"126\" y1=\"45\" x2=\"141\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n    <polygon points=\"145,45 138,42 138,48\" fill=\"#0f172a\"/>\n\n    <!-- ==================== Figure 3 (5x5) ==================== -->\n    <text x=\"185\" y=\"16\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">第三次</text>\n    <circle cx=\"168.0\" cy=\"28.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"176.5\" cy=\"28.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"185.0\" cy=\"28.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"193.5\" cy=\"28.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"202.0\" cy=\"28.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"168.0\" cy=\"36.5\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"176.5\" cy=\"36.5\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"185.0\" cy=\"36.5\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"193.5\" cy=\"36.5\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"202.0\" cy=\"36.5\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"168.0\" cy=\"45.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"176.5\" cy=\"45.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"185.0\" cy=\"45.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"193.5\" cy=\"45.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"202.0\" cy=\"45.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"168.0\" cy=\"53.5\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"176.5\" cy=\"53.5\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"185.0\" cy=\"53.5\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"193.5\" cy=\"53.5\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"202.0\" cy=\"53.5\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"168.0\" cy=\"62.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"176.5\" cy=\"62.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"185.0\" cy=\"62.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"193.5\" cy=\"62.0\" r=\"2.5\" fill=\"#0f172a\"/>\n<circle cx=\"202.0\" cy=\"62.0\" r=\"2.5\" fill=\"#0f172a\"/>\n\n    <text x=\"185\" y=\"82\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 三</text>\n\n    <!-- Arrow 3 -->\n    <line x1=\"220\" y1=\"45\" x2=\"235\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n    <polygon points=\"239,45 232,42 232,48\" fill=\"#0f172a\"/>\n\n    <!-- Ellipsis -->\n    <text x=\"256\" y=\"49\" font-size=\"16\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\" letter-spacing=\"2\">...</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "13-p1-20",
          "source": "95 基測 II 第 15 題",
          "questionText": "在坐標平面上，小明從 \\(A(0, -8)\\) 出發，每天皆向右走 1 單位，向上走 3 單位。第一天由 \\(A\\) 走到 \\(A_1\\)，第二天走到 \\(A_2\\)... 求小明第九天會到達下列哪一點？",
          "options": [
            {
              "text": "(9, 19)",
              "isCorrect": true
            },
            {
              "text": "(8, 19)",
              "isCorrect": false
            },
            {
              "text": "(9, 16)",
              "isCorrect": false
            },
            {
              "text": "(8, 16)",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **分析坐標位移的等差規律**：<br>\n   - 起點為 \\(A(0, -8)\\)。<br>\n   - 每天向右走 1 單位（\\(x\\) 坐標每天 \\(+1\\)）。<br>\n   - 每天向上走 3 單位（\\(y\\) 坐標每天 \\(+3\\)）。<br>\n2. **計算每天到達的點坐標**：<br>\n   - 第一天：\\(A_1 = (0 + 1,\\ -8 + 3) = (1, -5)\\)<br>\n   - 第二天：\\(A_2 = (1 + 1,\\ -5 + 3) = (2, -2)\\)<br>\n   - 第三天：\\(A_3 = (2 + 1,\\ -2 + 3) = (3, 1)\\)<br>\n   - 第 \\(n\\) 天：\\(A_n = (0 + n \\times 1,\\ -8 + n \\times 3)\\)<br>\n3. **求第九天到達的點 \\(A_9\\)**：<br>\n   \\[\n   x = 0 + 9 \\times 1 = \\mathbf{9}\n   \\]\n   \\[\n   y = -8 + 9 \\times 3 = -8 + 27 = \\mathbf{19}\n   \\]\n   因此小明第九天會到達 **\\((9, 19)\\)**。\n故選 (D)（或「(9, 19)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 240 210\" class=\"w-56 h-52 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- X-axis -->\n    <line x1=\"25\" y1=\"70\" x2=\"205\" y2=\"70\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"212,70 203,66 203,74\" fill=\"#0f172a\"/>\n    <text x=\"218\" y=\"74\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">x</text>\n\n    <!-- Y-axis -->\n    <line x1=\"90\" y1=\"195\" x2=\"90\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"90,12 86,21 94,21\" fill=\"#0f172a\"/>\n    <text x=\"90\" y=\"8\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n\n    <!-- X-axis Ticks -->\n    <!-- -4 to 7 -->\n    <line x1=\"48\" y1=\"67\" x2=\"48\" y2=\"73\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"62\" y1=\"67\" x2=\"62\" y2=\"73\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"76\" y1=\"67\" x2=\"76\" y2=\"73\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"104\" y1=\"67\" x2=\"104\" y2=\"73\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"118\" y1=\"67\" x2=\"118\" y2=\"73\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"132\" y1=\"67\" x2=\"132\" y2=\"73\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"146\" y1=\"67\" x2=\"146\" y2=\"73\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"160\" y1=\"67\" x2=\"160\" y2=\"73\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"174\" y1=\"67\" x2=\"174\" y2=\"73\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"188\" y1=\"67\" x2=\"188\" y2=\"73\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <!-- Y-axis Ticks -->\n    <line x1=\"87\" y1=\"28\" x2=\"93\" y2=\"28\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"87\" y1=\"42\" x2=\"93\" y2=\"42\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"87\" y1=\"56\" x2=\"93\" y2=\"56\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"87\" y1=\"84\" x2=\"93\" y2=\"84\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"87\" y1=\"98\" x2=\"93\" y2=\"98\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"87\" y1=\"112\" x2=\"93\" y2=\"112\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"87\" y1=\"126\" x2=\"93\" y2=\"126\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"87\" y1=\"140\" x2=\"93\" y2=\"140\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"87\" y1=\"154\" x2=\"93\" y2=\"154\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"87\" y1=\"168\" x2=\"93\" y2=\"168\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"87\" y1=\"182\" x2=\"93\" y2=\"182\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <!-- Axis Labels -->\n    <text x=\"78\" y=\"84\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">O</text>\n    <text x=\"104\" y=\"84\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">1</text>\n    <text x=\"80\" y=\"60\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"end\">1</text>\n\n    <!-- Path of Little Ming -->\n    <polyline points=\"90,182 104,182 104,140 118,140 118,98 132,98 132,56 146,56 146,26\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <!-- Path Arrow at end -->\n    <polygon points=\"146,20 142,29 150,29\" fill=\"#0f172a\"/>\n\n    <!-- Point A(0, -8) -->\n    <circle cx=\"90\" cy=\"182\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"82\" y=\"186\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"end\">A ( 0 , -8 )</text>\n\n    <!-- Point A1(1, -5) -->\n    <circle cx=\"104\" cy=\"140\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"100\" y=\"132\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"end\">A<tspan font-size=\"9\" dy=\"3\">1</tspan></text>\n\n    <!-- Point A2(2, -2) -->\n    <circle cx=\"118\" cy=\"98\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"114\" y=\"90\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"end\">A<tspan font-size=\"9\" dy=\"3\">2</tspan></text>\n\n    <!-- Point A3(3, 1) -->\n    <circle cx=\"132\" cy=\"56\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"130\" y=\"48\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">A<tspan font-size=\"9\" dy=\"3\">3</tspan></text>\n  </svg>\n</div>\n"
        },
        {
          "id": "13-p1-21",
          "source": "108 會考第 9 題",
          "questionText": "公園內有一矩形步道，使用相同的灰色正方形地磚與相同的白色等腰直角三角形地磚排列而成。正方形地磚為連續排列且總共有 40 個。求步道上總共使用多少個三角形地磚？",
          "options": [
            {
              "text": "86",
              "isCorrect": true
            },
            {
              "text": "162",
              "isCorrect": false
            },
            {
              "text": "160",
              "isCorrect": false
            },
            {
              "text": "84",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **分析步道中白色等腰直角三角形地磚的分布規律**：<br>\n   觀察圖形中三角形地磚的排列方式：<br>\n   - **最左端**：由對角線交叉圍成 **4 個** 白色三角形地磚（左邊 1 個、上下各 1 個、右邊 1 個）。<br>\n   - **最右端**：同樣由對角線交叉圍成 **4 個** 白色三角形地磚。<br>\n   - **正方形地磚之間**：每相鄰 2 個灰色正方形地磚之間，上方有 1 個、下方有 1 個，共 **2 個** 白色三角形地磚。<br>\n2. **計算 40 個正方形地磚所需的三角形總數**：<br>\n   40 個正方形地磚相鄰共有 \\(40 - 1 = 39\\) 個間隔：<br>\n   \\[\n   \\text{中間三角形總數} = 39 \\times 2 = 78\\text{ 個}\n   \\]\n   加上左、右兩端的三角形地磚：<br>\n   \\[\n   \\text{總數} = 78 + 4 + 4 = \\mathbf{86}\\text{ 個}\n   \\]\n故選 (B)（或選項 [B] 對應的「86」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 380 75\" class=\"w-full max-w-lg mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Outer rectangle walkway frame -->\n    <!-- Left Section -->\n    <line x1=\"20\" y1=\"15\" x2=\"160\" y2=\"15\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <line x1=\"20\" y1=\"55\" x2=\"160\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <line x1=\"20\" y1=\"15\" x2=\"20\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Left end 'X' -->\n    <line x1=\"20\" y1=\"15\" x2=\"60\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <line x1=\"20\" y1=\"55\" x2=\"60\" y2=\"15\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n\n    <!-- Gray Square 1 -->\n    <polygon points=\"40,35 60,15 80,35 60,55\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n\n    <!-- Top & Bottom triangles between Sq 1 & 2 -->\n    <line x1=\"60\" y1=\"15\" x2=\"100\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <line x1=\"60\" y1=\"55\" x2=\"100\" y2=\"15\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n\n    <!-- Gray Square 2 -->\n    <polygon points=\"80,35 100,15 120,35 100,55\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n\n    <!-- Top & Bottom lines towards break -->\n    <line x1=\"100\" y1=\"15\" x2=\"140\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <line x1=\"100\" y1=\"55\" x2=\"140\" y2=\"15\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n\n    <!-- Gray Square 3 (partial) -->\n    <polygon points=\"120,35 140,15 155,30 148,45 140,55\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <path d=\"M 140,15 Q 160,25 148,45 L 140,55\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n\n    <!-- Middle Ellipsis -->\n    <g fill=\"#0f172a\">\n      <circle cx=\"178\" cy=\"35\" r=\"2\"/>\n      <circle cx=\"190\" cy=\"35\" r=\"2\"/>\n      <circle cx=\"202\" cy=\"35\" r=\"2\"/>\n      <circle cx=\"214\" cy=\"35\" r=\"2\"/>\n      <circle cx=\"226\" cy=\"35\" r=\"2\"/>\n    </g>\n\n    <!-- Right Section -->\n    <line x1=\"240\" y1=\"15\" x2=\"360\" y2=\"15\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <line x1=\"240\" y1=\"55\" x2=\"360\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <line x1=\"360\" y1=\"15\" x2=\"360\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Partial square before Sq 39 -->\n    <path d=\"M 240,15 Q 230,35 240,55\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <line x1=\"240\" y1=\"55\" x2=\"280\" y2=\"15\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <line x1=\"240\" y1=\"15\" x2=\"280\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n\n    <!-- Gray Square 39 -->\n    <polygon points=\"260,35 280,15 300,35 280,55\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n\n    <!-- Top & Bottom lines between Sq 39 & 40 -->\n    <line x1=\"280\" y1=\"15\" x2=\"320\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <line x1=\"280\" y1=\"55\" x2=\"320\" y2=\"15\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n\n    <!-- Gray Square 40 -->\n    <polygon points=\"300,35 320,15 340,35 320,55\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n\n    <!-- Right end 'X' -->\n    <line x1=\"320\" y1=\"15\" x2=\"360\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <line x1=\"320\" y1=\"55\" x2=\"360\" y2=\"15\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n  </svg>\n</div>\n"
        },
        {
          "id": "13-p1-22",
          "source": "109 會考第 23 題",
          "questionText": "已知若干片相同的拼圖依同方向緊密拼成一列，4 片拼圖長度為 23 公分，10 片拼圖長度為 56 公分。求一片拼圖的長度為多少公分？",
          "options": [
            {
              "text": "5.5",
              "isCorrect": false
            },
            {
              "text": "5.6",
              "isCorrect": false
            },
            {
              "text": "5.75",
              "isCorrect": false
            },
            {
              "text": "6.5",
              "isCorrect": true
            }
          ],
          "explanation": "設每片拼圖長度為 \\(x\\)，每多拼 1 片增加 \\(d\\) 公分。\\(x + 3d = 23\\)，\\(x + 9d = 56\\)。兩式相減得 \\(6d = 33 \\implies d = 5.5\\)。\\(x = 23 - 3(5.5) = 23 - 16.5 = 6.5\\) 公分。故選 (D)。"
        }
      ]
    },
    {
      "levelId": "13-practice-2",
      "levelName": "練功房 2：等比數列",
      "questions": [
        {
          "id": "13-p2-1",
          "source": "92 基測 I 第 3 題",
          "questionText": "下列四個數列中，哪一個是等比數列？",
          "options": [
            {
              "text": "\\(1^2, 2^2, 3^2, 4^2, 5^2\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2^1, 2^2, 2^3, 2^4, 2^5\\)",
              "isCorrect": true
            },
            {
              "text": "\\(3, 6, 9, 12, 15\\)",
              "isCorrect": false
            },
            {
              "text": "\\(1, 3, 5, 7, 9\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(2^1, 2^2, 2^3, 2^4, 2^5\\) 相鄰兩項的比值皆為 2，為公比為 2 的等比數列。故選 (B)。"
        },
        {
          "id": "13-p2-2",
          "source": "90 基測 II 第 6 題",
          "questionText": "下列哪一選項中的數列是等差數列也是等比數列？",
          "options": [
            {
              "text": "\\(\\frac{1}{2}, 1, 2, 4, 6, 8, 10\\)",
              "isCorrect": false
            },
            {
              "text": "\\(1, 2, 3, 4, 5, 6, 7, 8\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2, 2, 2, 2, 2, 2, 2, 2\\)",
              "isCorrect": true
            },
            {
              "text": "\\(0, 1, 0, 1, 0, 1, 0, 1\\)",
              "isCorrect": false
            }
          ],
          "explanation": "常數數列 \\(2, 2, 2, \\dots\\) 公差為 0，公比為 1，既是等差數列也是等比數列。故選 (C)。"
        },
        {
          "id": "13-p2-3",
          "source": "等比數列觀念題",
          "questionText": "下列哪些數列為等比數列？",
          "options": [
            {
              "text": "\\(1, 2, 3, 4, 5\\)",
              "isCorrect": false
            },
            {
              "text": "\\(1, 2, 4, 6, 8\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2, -2, 2, -2, 2\\)",
              "isCorrect": true
            },
            {
              "text": "\\(1^2, 2^2, 4^2, 6^2, 8^2\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(2, -2, 2, -2, 2\\) 公比為 \\(-1\\)，為等比數列。故選 (C)。"
        }
      ]
    },
    {
      "levelId": "13-practice-3",
      "levelName": "練功房 3：等差級數",
      "questions": [
        {
          "id": "13-p3-1",
          "source": "93 基測 II 第 18 題",
          "questionText": "求等差級數 \\(4 + 7 + 10 + \\dots + 100\\) 的和為何？",
          "options": [
            {
              "text": "1568",
              "isCorrect": false
            },
            {
              "text": "1664",
              "isCorrect": false
            },
            {
              "text": "1716",
              "isCorrect": true
            },
            {
              "text": "1768",
              "isCorrect": false
            }
          ],
          "explanation": "項數 \\(n = \\frac{100 - 4}{3} + 1 = 33\\)。級數和 \\(= \\frac{(4 + 100) \\times 33}{2} = 52 \\times 33 = 1716\\)。故選 (C)。"
        },
        {
          "id": "13-p3-2",
          "source": "91 基測 I 第 11 題",
          "questionText": "有一樓梯，每一階的長度、寬度與增加的高度都相等。第一階貼了 4 塊磁磚，第二階貼了 8 塊磁磚，……，依此規則貼了 112 塊磁磚後，剛好貼完此樓梯的一側。請問此樓梯總共有多少階？",
          "options": [
            {
              "text": "7",
              "isCorrect": true
            },
            {
              "text": "6",
              "isCorrect": false
            },
            {
              "text": "5",
              "isCorrect": false
            },
            {
              "text": "8",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **分析各階磁磚數量的等差數列規律**：<br>\n   觀察圖中磁磚排列：<br>\n   - 第一階：\\(2 \\times 2 = \\mathbf{4}\\) 塊磁磚（\\(a_1 = 4\\)）。<br>\n   - 第二階：\\(2 \\times 4 = \\mathbf{8}\\) 塊磁磚（\\(a_2 = 8\\)）。<br>\n   - 第三階：\\(2 \\times 6 = \\mathbf{12}\\) 塊磁磚（\\(a_3 = 12\\)）。<br>\n   - 第 \\(k\\) 階：\\(a_k = 4k\\) 塊磁磚。<br>\n   各階磁磚數成等差數列，首項 \\(a_1 = 4\\)，公差 \\(d = 4\\)。<br>\n2. **利用等差級數求樓梯階數 \\(n\\)**：<br>\n   設樓梯共有 \\(n\\) 階，總磁磚數為 112 塊：<br>\n   \\[\n   S_n = \\frac{n(a_1 + a_n)}{2} = \\frac{n(4 + 4n)}{2} = 2n(n + 1) = 112\n   \\]\n   \\[\n   n(n + 1) = 56\n   \\]\n   因 \\(7 \\times 8 = 56\\)，得 \\(n = \\mathbf{7}\\) 階。<br>\n故選 (C)（或選項 [B] 對應的「7」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 190 175\" class=\"w-48 h-44 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <polygon points=\"20,117 48,117 62,105 34,105\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<polygon points=\"48,89 76,89 90,77 62,77\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<polygon points=\"76,61 104,61 118,49 90,49\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<rect x=\"104\" y=\"19\" width=\"30.800000000000004\" height=\"42\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<polygon points=\"104,19 134.79999999999998,19 148.79999999999998,7 118,7\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<rect x=\"140.39999999999998\" y=\"-16\" width=\"28\" height=\"35\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<polygon points=\"140.39999999999998,-16 168.39999999999998,-16 182.39999999999998,-28 154.39999999999998,-28\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"104\" y1=\"131\" x2=\"174\" y2=\"131\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"104\" y1=\"117\" x2=\"174\" y2=\"117\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"104\" y1=\"103\" x2=\"174\" y2=\"103\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"104\" y1=\"89\" x2=\"174\" y2=\"89\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"104\" y1=\"75\" x2=\"174\" y2=\"75\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"104\" y1=\"61\" x2=\"174\" y2=\"61\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"20\" y1=\"145\" x2=\"174\" y2=\"145\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<rect x=\"20\" y=\"131\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"22.5\" y1=\"138\" x2=\"31.5\" y2=\"138\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"27\" y1=\"133.5\" x2=\"27\" y2=\"142.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"23.8\" y1=\"134.8\" x2=\"30.2\" y2=\"141.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"23.8\" y1=\"141.2\" x2=\"30.2\" y2=\"134.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"20\" y=\"117\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"22.5\" y1=\"124\" x2=\"31.5\" y2=\"124\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"27\" y1=\"119.5\" x2=\"27\" y2=\"128.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"23.8\" y1=\"120.8\" x2=\"30.2\" y2=\"127.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"23.8\" y1=\"127.2\" x2=\"30.2\" y2=\"120.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"34\" y=\"131\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"36.5\" y1=\"138\" x2=\"45.5\" y2=\"138\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"41\" y1=\"133.5\" x2=\"41\" y2=\"142.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"37.8\" y1=\"134.8\" x2=\"44.2\" y2=\"141.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"37.8\" y1=\"141.2\" x2=\"44.2\" y2=\"134.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"34\" y=\"117\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"36.5\" y1=\"124\" x2=\"45.5\" y2=\"124\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"41\" y1=\"119.5\" x2=\"41\" y2=\"128.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"37.8\" y1=\"120.8\" x2=\"44.2\" y2=\"127.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"37.8\" y1=\"127.2\" x2=\"44.2\" y2=\"120.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"48\" y=\"131\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"50.5\" y1=\"138\" x2=\"59.5\" y2=\"138\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"55\" y1=\"133.5\" x2=\"55\" y2=\"142.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"51.8\" y1=\"134.8\" x2=\"58.2\" y2=\"141.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"51.8\" y1=\"141.2\" x2=\"58.2\" y2=\"134.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"48\" y=\"117\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"50.5\" y1=\"124\" x2=\"59.5\" y2=\"124\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"55\" y1=\"119.5\" x2=\"55\" y2=\"128.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"51.8\" y1=\"120.8\" x2=\"58.2\" y2=\"127.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"51.8\" y1=\"127.2\" x2=\"58.2\" y2=\"120.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"48\" y=\"103\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"50.5\" y1=\"110\" x2=\"59.5\" y2=\"110\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"55\" y1=\"105.5\" x2=\"55\" y2=\"114.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"51.8\" y1=\"106.8\" x2=\"58.2\" y2=\"113.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"51.8\" y1=\"113.2\" x2=\"58.2\" y2=\"106.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"48\" y=\"89\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"50.5\" y1=\"96\" x2=\"59.5\" y2=\"96\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"55\" y1=\"91.5\" x2=\"55\" y2=\"100.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"51.8\" y1=\"92.8\" x2=\"58.2\" y2=\"99.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"51.8\" y1=\"99.2\" x2=\"58.2\" y2=\"92.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"62\" y=\"131\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"64.5\" y1=\"138\" x2=\"73.5\" y2=\"138\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"69\" y1=\"133.5\" x2=\"69\" y2=\"142.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"65.8\" y1=\"134.8\" x2=\"72.2\" y2=\"141.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"65.8\" y1=\"141.2\" x2=\"72.2\" y2=\"134.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"62\" y=\"117\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"64.5\" y1=\"124\" x2=\"73.5\" y2=\"124\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"69\" y1=\"119.5\" x2=\"69\" y2=\"128.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"65.8\" y1=\"120.8\" x2=\"72.2\" y2=\"127.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"65.8\" y1=\"127.2\" x2=\"72.2\" y2=\"120.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"62\" y=\"103\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"64.5\" y1=\"110\" x2=\"73.5\" y2=\"110\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"69\" y1=\"105.5\" x2=\"69\" y2=\"114.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"65.8\" y1=\"106.8\" x2=\"72.2\" y2=\"113.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"65.8\" y1=\"113.2\" x2=\"72.2\" y2=\"106.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"62\" y=\"89\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"64.5\" y1=\"96\" x2=\"73.5\" y2=\"96\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"69\" y1=\"91.5\" x2=\"69\" y2=\"100.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"65.8\" y1=\"92.8\" x2=\"72.2\" y2=\"99.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"65.8\" y1=\"99.2\" x2=\"72.2\" y2=\"92.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"76\" y=\"131\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"78.5\" y1=\"138\" x2=\"87.5\" y2=\"138\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"83\" y1=\"133.5\" x2=\"83\" y2=\"142.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"79.8\" y1=\"134.8\" x2=\"86.2\" y2=\"141.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"79.8\" y1=\"141.2\" x2=\"86.2\" y2=\"134.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"76\" y=\"117\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"78.5\" y1=\"124\" x2=\"87.5\" y2=\"124\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"83\" y1=\"119.5\" x2=\"83\" y2=\"128.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"79.8\" y1=\"120.8\" x2=\"86.2\" y2=\"127.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"79.8\" y1=\"127.2\" x2=\"86.2\" y2=\"120.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"76\" y=\"103\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"78.5\" y1=\"110\" x2=\"87.5\" y2=\"110\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"83\" y1=\"105.5\" x2=\"83\" y2=\"114.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"79.8\" y1=\"106.8\" x2=\"86.2\" y2=\"113.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"79.8\" y1=\"113.2\" x2=\"86.2\" y2=\"106.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"76\" y=\"89\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"78.5\" y1=\"96\" x2=\"87.5\" y2=\"96\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"83\" y1=\"91.5\" x2=\"83\" y2=\"100.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"79.8\" y1=\"92.8\" x2=\"86.2\" y2=\"99.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"79.8\" y1=\"99.2\" x2=\"86.2\" y2=\"92.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"76\" y=\"75\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"78.5\" y1=\"82\" x2=\"87.5\" y2=\"82\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"83\" y1=\"77.5\" x2=\"83\" y2=\"86.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"79.8\" y1=\"78.8\" x2=\"86.2\" y2=\"85.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"79.8\" y1=\"85.2\" x2=\"86.2\" y2=\"78.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"76\" y=\"61\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"78.5\" y1=\"68\" x2=\"87.5\" y2=\"68\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"83\" y1=\"63.5\" x2=\"83\" y2=\"72.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"79.8\" y1=\"64.8\" x2=\"86.2\" y2=\"71.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"79.8\" y1=\"71.2\" x2=\"86.2\" y2=\"64.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"90\" y=\"131\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"92.5\" y1=\"138\" x2=\"101.5\" y2=\"138\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"97\" y1=\"133.5\" x2=\"97\" y2=\"142.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"93.8\" y1=\"134.8\" x2=\"100.2\" y2=\"141.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"93.8\" y1=\"141.2\" x2=\"100.2\" y2=\"134.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"90\" y=\"117\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"92.5\" y1=\"124\" x2=\"101.5\" y2=\"124\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"97\" y1=\"119.5\" x2=\"97\" y2=\"128.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"93.8\" y1=\"120.8\" x2=\"100.2\" y2=\"127.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"93.8\" y1=\"127.2\" x2=\"100.2\" y2=\"120.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"90\" y=\"103\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"92.5\" y1=\"110\" x2=\"101.5\" y2=\"110\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"97\" y1=\"105.5\" x2=\"97\" y2=\"114.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"93.8\" y1=\"106.8\" x2=\"100.2\" y2=\"113.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"93.8\" y1=\"113.2\" x2=\"100.2\" y2=\"106.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"90\" y=\"89\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"92.5\" y1=\"96\" x2=\"101.5\" y2=\"96\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"97\" y1=\"91.5\" x2=\"97\" y2=\"100.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"93.8\" y1=\"92.8\" x2=\"100.2\" y2=\"99.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"93.8\" y1=\"99.2\" x2=\"100.2\" y2=\"92.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"90\" y=\"75\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"92.5\" y1=\"82\" x2=\"101.5\" y2=\"82\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"97\" y1=\"77.5\" x2=\"97\" y2=\"86.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"93.8\" y1=\"78.8\" x2=\"100.2\" y2=\"85.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"93.8\" y1=\"85.2\" x2=\"100.2\" y2=\"78.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <rect x=\"90\" y=\"61\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <line x1=\"92.5\" y1=\"68\" x2=\"101.5\" y2=\"68\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"97\" y1=\"63.5\" x2=\"97\" y2=\"72.5\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"93.8\" y1=\"64.8\" x2=\"100.2\" y2=\"71.2\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n    <line x1=\"93.8\" y1=\"71.2\" x2=\"100.2\" y2=\"64.8\" stroke=\"#0f172a\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  \n    <path d=\"M 20,149 Q 27,152 34,152 Q 41,152 48,149\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <text x=\"34\" y=\"165\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">第一階</text>\n  \n    <path d=\"M 48,149 Q 55,152 62,152 Q 69,152 76,149\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <text x=\"62\" y=\"165\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">第二階</text>\n  \n    <path d=\"M 76,149 Q 83,152 90,152 Q 97,152 104,149\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <text x=\"90\" y=\"165\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">第三階</text>\n  \n  </svg>\n</div>\n"
        },
        {
          "id": "13-p3-3",
          "source": "92 基測 II 第 18 題",
          "questionText": "如右圖，有若干學生排出正五邊形的隊形，由內而外共排了 6 圈，且學生人數剛好排完。已知最內圈每邊 3 人，往外每圈每邊增加 2 人（即由內向外算起第 2 圈每邊 5 人，第 3 圈每邊 7 人，……）。請問此隊形的學生共有多少人？",
          "options": [
            {
              "text": "210",
              "isCorrect": true
            },
            {
              "text": "240",
              "isCorrect": false
            },
            {
              "text": "285",
              "isCorrect": false
            },
            {
              "text": "630",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **分析各圈人數與等差規律**：<br>\n   正五邊形有 5 條邊與 5 個頂點，每邊 \\(k\\) 人時，扣除 5 個重複計算的頂點，該圈總人數為 \\(5 \\times (k - 1)\\) 人。<br>\n   - 第 1 圈（最內圈）：每邊 3 人 \\(\\implies 5 \\times (3 - 1) = \\mathbf{10}\\) 人（\\(a_1 = 10\\)）。<br>\n   - 第 2 圈：每邊 5 人 \\(\\implies 5 \\times (5 - 1) = \\mathbf{20}\\) 人（\\(a_2 = 20\\)）。<br>\n   - 第 3 圈：每邊 7 人 \\(\\implies 5 \\times (7 - 1) = \\mathbf{30}\\) 人（\\(a_3 = 30\\)）。<br>\n   各圈人數形成等差數列，首項 \\(a_1 = 10\\)，公差 \\(d = 10\\)，項數 \\(n = 6\\)。<br>\n2. **利用等差級數求 6 圈總人數 \\(S_6\\)**：<br>\n   \\[\n   S_6 = \\frac{6 \\times [2(10) + (6 - 1) \\times 10]}{2} = 3 \\times [20 + 50] = 3 \\times 70 = \\mathbf{210}\\text{ 人}\n   \\]\n   （或直接相加：\\(10 + 20 + 30 + 40 + 50 + 60 = 210\\) 人）。\n故選 (A)（或選項 [D] 對應的「210」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 220 230\" class=\"w-56 h-56 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <polygon points=\"110.0,14.0 208.9,85.9 171.1,202.1 48.9,202.1 11.1,85.9\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n<line x1=\"110.0\" y1=\"54.0\" x2=\"110.0\" y2=\"22.0\" stroke=\"#475569\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n<polygon points=\"110.0,16.0 113.5,24.0 106.5,24.0\" fill=\"#475569\"/>\n<line x1=\"170.9\" y1=\"98.2\" x2=\"201.3\" y2=\"88.3\" stroke=\"#475569\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n<polygon points=\"207.0,86.5 200.5,92.3 198.3,85.6\" fill=\"#475569\"/>\n<line x1=\"147.6\" y1=\"169.8\" x2=\"166.4\" y2=\"195.7\" stroke=\"#475569\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n<polygon points=\"170.0,200.5 162.4,196.1 168.1,192.0\" fill=\"#475569\"/>\n<line x1=\"72.4\" y1=\"169.8\" x2=\"53.6\" y2=\"195.7\" stroke=\"#475569\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n<polygon points=\"50.0,200.5 51.9,192.0 57.6,196.1\" fill=\"#475569\"/>\n<line x1=\"49.1\" y1=\"98.2\" x2=\"18.7\" y2=\"88.3\" stroke=\"#475569\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n<polygon points=\"13.0,86.5 21.7,85.6 19.5,92.3\" fill=\"#475569\"/>\n<polygon points=\"110.0,54.0 170.9,98.2 147.6,169.8 72.4,169.8 49.1,98.2\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<circle cx=\"110.0\" cy=\"54.0\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"125.2\" cy=\"65.1\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"140.4\" cy=\"76.1\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"155.7\" cy=\"87.2\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"170.9\" cy=\"98.2\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"165.1\" cy=\"116.1\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"159.2\" cy=\"134.0\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"153.4\" cy=\"151.9\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"147.6\" cy=\"169.8\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"128.8\" cy=\"169.8\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"110.0\" cy=\"169.8\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"91.2\" cy=\"169.8\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"72.4\" cy=\"169.8\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"66.6\" cy=\"151.9\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"60.8\" cy=\"134.0\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"54.9\" cy=\"116.1\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"49.1\" cy=\"98.2\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"64.3\" cy=\"87.2\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"79.6\" cy=\"76.1\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"94.8\" cy=\"65.1\" r=\"2.6\" fill=\"#0f172a\"/>\n<polygon points=\"110.0,82.0 144.2,106.9 131.2,147.1 88.8,147.1 75.8,106.9\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n<circle cx=\"110.0\" cy=\"82.0\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"127.1\" cy=\"94.4\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"144.2\" cy=\"106.9\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"137.7\" cy=\"127.0\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"131.2\" cy=\"147.1\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"110.0\" cy=\"147.1\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"88.8\" cy=\"147.1\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"82.3\" cy=\"127.0\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"75.8\" cy=\"106.9\" r=\"2.6\" fill=\"#0f172a\"/>\n<circle cx=\"92.9\" cy=\"94.4\" r=\"2.6\" fill=\"#0f172a\"/>\n\n  </svg>\n</div>\n"
        },
        {
          "id": "13-p3-4",
          "source": "97 基測 II 第 18 題",
          "questionText": "表演台前共有 15 排座位，第一排有 30 個，且每一排均比前一排多 2 個座位。某校有 1～25 班，每班 20 人，依班級順序排滿前排才排下排。請問哪一班的學生全部都坐在第 8 排？",
          "options": [
            {
              "text": "第 14 班",
              "isCorrect": true
            },
            {
              "text": "第 12 班",
              "isCorrect": false
            },
            {
              "text": "第 13 班",
              "isCorrect": false
            },
            {
              "text": "第 15 班",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **計算第 8 排座位的起訖編號**：<br>\n   - 第一排有 \\(a_1 = 30\\) 個座位，公差 \\(d = 2\\)。<br>\n   - 第 8 排座位數為：\\(a_8 = 30 + (8 - 1) \\times 2 = 30 + 14 = 44\\) 個。<br>\n   - 前 7 排座位總數（前 7 排累積坐滿人數）：<br>\n     \\[\n     S_7 = \\frac{7 \\times [2(30) + (7 - 1) \\times 2]}{2} = \\frac{7 \\times (60 + 12)}{2} = \\frac{7 \\times 72}{2} = \\mathbf{252}\\text{ 個}\n     \\]\n   - 前 8 排座位總數：\\(S_8 = S_7 + a_8 = 252 + 44 = \\mathbf{296}\\text{ 個}\\)。<br>\n   - 因此，**第 8 排容納的學生座號區間為第 253 號 ～ 第 296 號**。<br>\n2. **分析各班學生（每班 20 人）的座號區間**：<br>\n   - 第 13 班（第 241 ～ 260 號）：前 12 人在第 7 排，後 8 人在第 8 排。<br>\n   - **第 14 班（第 261 ～ 280 號）**：全部 20 人都在 253 ～ 296 號之間，**全部坐在第 8 排**！<br>\n   - 第 15 班（第 281 ～ 300 號）：前 16 人在第 8 排，後 4 人在第 9 排。<br>\n故選 (B)（或選項 [B] 對應的「第 14 班」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 260 165\" class=\"w-60 h-44 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Stage Box -->\n    <rect x=\"70\" y=\"8\" width=\"80\" height=\"24\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"110\" y=\"24\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">表演臺</text>\n\n    <!-- Row 1 -->\n    <path d=\"M 60,46 Q 110,64 160,46\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n    <!-- Left 2 seats -->\n    <circle cx=\"68\" cy=\"46\" r=\"4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <circle cx=\"78\" cy=\"51\" r=\"4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <!-- Right 2 seats -->\n    <circle cx=\"142\" cy=\"51\" r=\"4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <circle cx=\"152\" cy=\"46\" r=\"4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <!-- Label -->\n    <text x=\"165\" y=\"47\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">第 1 排</text>\n\n    <!-- Row 2 -->\n    <path d=\"M 48,66 Q 110,88 172,66\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n    <!-- Left 2 seats -->\n    <circle cx=\"56\" cy=\"67\" r=\"4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <circle cx=\"67\" cy=\"73\" r=\"4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <!-- Right 2 seats -->\n    <circle cx=\"153\" cy=\"73\" r=\"4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <circle cx=\"164\" cy=\"67\" r=\"4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <!-- Label -->\n    <text x=\"177\" y=\"68\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">第 2 排</text>\n\n    <!-- Row 3 -->\n    <path d=\"M 38,86 Q 110,112 182,86\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n    <!-- Left 2 seats -->\n    <circle cx=\"45\" cy=\"88\" r=\"4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <circle cx=\"56\" cy=\"95\" r=\"4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <!-- Right 2 seats -->\n    <circle cx=\"164\" cy=\"95\" r=\"4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <circle cx=\"175\" cy=\"88\" r=\"4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <!-- Label -->\n    <text x=\"188\" y=\"89\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">第 3 排</text>\n\n    <!-- Vertical Dotted Line in Center -->\n    <g fill=\"#0f172a\">\n      <circle cx=\"110\" cy=\"115\" r=\"1.3\"/>\n      <circle cx=\"110\" cy=\"122\" r=\"1.3\"/>\n      <circle cx=\"110\" cy=\"129\" r=\"1.3\"/>\n      <circle cx=\"110\" cy=\"136\" r=\"1.3\"/>\n    </g>\n\n    <!-- Row 15 -->\n    <path d=\"M 22,126 Q 110,166 198,126\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n    <!-- Left 3 seats -->\n    <circle cx=\"28\" cy=\"125\" r=\"4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <circle cx=\"38\" cy=\"132\" r=\"4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <circle cx=\"49\" cy=\"140\" r=\"4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <!-- Right 3 seats -->\n    <circle cx=\"171\" cy=\"140\" r=\"4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <circle cx=\"182\" cy=\"132\" r=\"4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <circle cx=\"192\" cy=\"125\" r=\"4\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n    <!-- Label -->\n    <text x=\"204\" y=\"129\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">第 15 排</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "13-p3-5",
          "source": "98 基測 II 第 8 題",
          "questionText": "圓 \\(O\\) 上依序有 \\(A、B、C、D、E\\) 五點，且扇形 \\(OAB、OBC、OCD、ODE、OEA\\) 的面積恰成為一等差數列。若 \\(\\angle AOB = 24^\\circ\\)，則 \\(\\angle DOE = ?\\)",
          "options": [
            {
              "text": "96°",
              "isCorrect": true
            },
            {
              "text": "108°",
              "isCorrect": false
            },
            {
              "text": "72°",
              "isCorrect": false
            },
            {
              "text": "84°",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **分析扇形面積與圓心角的關係**：<br>\n   同圓中，扇形面積與其圓心角成正比。因此 5 個扇形面積成等差數列，代表其對應的圓心角也成等差數列：<br>\n   設 5 個圓心角由小到大依序為：<br>\n   \\[\n   \\theta_1 = 24^\\circ,\\quad \\theta_2 = 24^\\circ + d,\\quad \\theta_3 = 24^\\circ + 2d,\\quad \\theta_4 = 24^\\circ + 3d,\\quad \\theta_5 = 24^\\circ + 4d\n   \\]\n2. **利用圓周角之和為 360° 求公差 \\(d\\)**：<br>\n   \\[\n   S_5 = 5 \\times \\theta_3 = 5 \\times (24^\\circ + 2d) = 360^\\circ\n   \\]\n   \\[\n   24^\\circ + 2d = 72^\\circ \\implies 2d = 48^\\circ \\implies d = 24^\\circ\n   \\]\n3. **計算 \\(\\angle DOE\\)（即第 4 個圓心角 \\(\\theta_4\\)）**：<br>\n   \\[\n   \\angle DOE = \\theta_4 = 24^\\circ + 3d = 24^\\circ + 3(24^\\circ) = 24^\\circ + 72^\\circ = \\mathbf{96^\\circ}\n   \\]\n故選 (A)（或選項 [A] 對應的「96°」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 210 180\" class=\"w-48 h-44 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Circle O -->\n    <circle cx=\"100\" cy=\"90\" r=\"62\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n\n    <!-- Radii lines -->\n    <line x1=\"100\" y1=\"90\" x2=\"162.0\" y2=\"90.0\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <line x1=\"100\" y1=\"90\" x2=\"156.6\" y2=\"64.8\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <line x1=\"100\" y1=\"90\" x2=\"119.2\" y2=\"31.0\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <line x1=\"100\" y1=\"90\" x2=\"49.8\" y2=\"53.6\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <line x1=\"100\" y1=\"90\" x2=\"69.0\" y2=\"143.7\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n\n    <!-- Center Point O -->\n    <circle cx=\"100\" cy=\"90\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"106\" y=\"104\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">O</text>\n\n    <!-- Boundary Points A, B, C, D, E -->\n    <circle cx=\"162.0\" cy=\"90.0\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"170\" y=\"94\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">A</text>\n\n    <circle cx=\"156.6\" cy=\"64.8\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"164.63981837384125\" y=\"66.7823281293004\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">B</text>\n\n    <circle cx=\"119.2\" cy=\"31.0\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"119.15905365124675\" y=\"25.03449598970048\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">C</text>\n\n    <circle cx=\"49.8\" cy=\"53.6\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"39.84094634875326\" y=\"55.55731435786666\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">D</text>\n\n    <circle cx=\"69.0\" cy=\"143.7\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"62.99999999999997\" y=\"157.6935750346352\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">E</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "13-p3-6",
          "source": "102 會考第 9 題",
          "questionText": "已知一等差數列的公差是 2，前 20 項和是 500，求此等差數列的首項為何？",
          "options": [
            {
              "text": "5",
              "isCorrect": false
            },
            {
              "text": "6",
              "isCorrect": true
            },
            {
              "text": "10",
              "isCorrect": false
            },
            {
              "text": "12",
              "isCorrect": false
            }
          ],
          "explanation": "\\(S_{20} = \\frac{20(2a_1 + 19 \\times 2)}{2} = 10(2a_1 + 38) = 500 \\implies 2a_1 + 38 = 50 \\implies 2a_1 = 12 \\implies a_1 = 6\\)。故選 (B)。"
        }
      ]
    }
  ]
};