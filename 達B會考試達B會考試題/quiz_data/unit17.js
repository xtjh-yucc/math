module.exports = {
  "unitId": "17",
  "unitName": "17-比例與不等式",
  "bookInfo": "第二冊第 3、4 章",
  "novelTheme": "射鵰神鵰·華山論劍 (南宋·天下五絕·獨孤求敗)",
  "levels": [
    {
      "levelId": "17-exam",
      "levelName": "歷屆會考精選",
      "questions": [
        {
          "id": "17-exam-1",
          "source": "115會考 第十題",
          "questionText": "某書店舉辦優惠活動，購買的書原價合計滿 1100 元折扣 200 元。兄妹兩人的對話如下：<br>哥哥說：「我要買的書原價只有 720 元，沒辦法折扣。」<br>妹妹說：「我要買的書原價也不到 1100 元。我們一起買的話，就能折扣 200 元。」<br>哥哥說：「那就一起買吧！依我們要買的書原價的比，來分攤折扣後的總金額。」<br>妹妹說：「這樣的話，哥哥你要分攤 600 元。」<br>根據圖中的對話計算，妹妹要買的書原價為多少元？",
          "options": [
            {
              "text": "360 元",
              "isCorrect": false
            },
            {
              "text": "380 元",
              "isCorrect": false
            },
            {
              "text": "460 元",
              "isCorrect": false
            },
            {
              "text": "480 元",
              "isCorrect": true
            }
          ],
          "explanation": "哥哥分攤金額 600 元，享有折扣 \\(720 - 600 = 120\\) 元。總折扣 200 元中妹妹享有 \\(200 - 120 = 80\\) 元。依原價比等於折扣比：\\(720 : x = 120 : 80 = 3 : 2 \\implies 3x = 1440 \\implies x = 480\\) 元。故選 (D)。"
        }
      ]
    },
    {
      "levelId": "17-practice-1",
      "levelName": "練功房 1--比與比例式",
      "questions": [
        {
          "id": "17-p1-1",
          "source": "93 基測 II 第 2 題",
          "questionText": "下列哪一個選項，其比值與 5：8 的比值相等？",
          "options": [
            {
              "text": "(5 + 3) : (8 + 3)",
              "isCorrect": false
            },
            {
              "text": "(1 ÷ 5) : (1 ÷ 8)",
              "isCorrect": false
            },
            {
              "text": "(5 - 1) : (8 - 1)",
              "isCorrect": false
            },
            {
              "text": "(5 × 3) : (8 × 3)",
              "isCorrect": true
            }
          ],
          "explanation": "比的前項與後項同乘以不為 0 的數，比值不變：\\((5 \\times 3) : (8 \\times 3) = 15 : 24 = 5 : 8\\)。故選 (D)。"
        },
        {
          "id": "17-p1-2",
          "source": "96 基測 II 第 3 題",
          "questionText": "附圖為甲、乙兩個長方體，依圖中所給的邊長長度（甲: \\(6 \\times 3 \\times 4\\)，乙: \\(2 \\times 3 \\times 8\\)），計算甲體積與乙體積的比值為何？",
          "options": [
            {
              "text": "1",
              "isCorrect": false
            },
            {
              "text": "1.5",
              "isCorrect": true
            },
            {
              "text": "2",
              "isCorrect": false
            },
            {
              "text": "2.5",
              "isCorrect": false
            }
          ],
          "explanation": "甲體積 \\(= 6 \\times 3 \\times 4 = 72\\)；乙體積 \\(= 2 \\times 3 \\times 8 = 48\\)。比值 \\(= \\frac{72}{48} = 1.5\\)。故選 (B)。",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"flex justify-center items-center gap-6\">\n    <div class=\"text-center\">\n      <div class=\"text-xs font-bold text-amber-900 mb-1\">甲 (6 × 3 × 4)</div>\n      <svg viewBox=\"0 0 90 70\" class=\"w-20 h-16 mx-auto\">\n        <polygon points=\"10,25 55,25 75,10 30,10\" fill=\"#fed7aa\" stroke=\"#ea580c\" stroke-width=\"1.2\"/>\n        <rect x=\"10\" y=\"25\" width=\"45\" height=\"35\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.2\"/>\n        <polygon points=\"55,25 75,10 75,45 55,60\" fill=\"#fdba74\" stroke=\"#ea580c\" stroke-width=\"1.2\"/>\n      </svg>\n    </div>\n    <div class=\"text-center\">\n      <div class=\"text-xs font-bold text-amber-900 mb-1\">乙 (2 × 3 × 8)</div>\n      <svg viewBox=\"0 0 70 70\" class=\"w-16 h-16 mx-auto\">\n        <polygon points=\"10,20 30,20 45,10 25,10\" fill=\"#fed7aa\" stroke=\"#ea580c\" stroke-width=\"1.2\"/>\n        <rect x=\"10\" y=\"20\" width=\"20\" height=\"48\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"1.2\"/>\n        <polygon points=\"30,20 45,10 45,58 30,68\" fill=\"#fdba74\" stroke=\"#ea580c\" stroke-width=\"1.2\"/>\n      </svg>\n    </div>\n  </div>\n</div>\n"
        },
        {
          "id": "17-p1-3",
          "source": "97 基測 I 第 6 題",
          "questionText": "二年級學生共有 540 人，某次露營有 81 人沒有參加，則沒參加露營人數和全部二年級學生人數的比值為何？",
          "options": [
            {
              "text": "\\(\\frac{3}{20}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\frac{20}{17}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{17}{20}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{3}{17}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "比值 \\(= \\frac{81}{540} = \\frac{9}{60} = \\frac{3}{20}\\)。故選 (A)。"
        },
        {
          "id": "17-p1-4",
          "source": "99 基測 II 第 6 題",
          "questionText": "若 \\(a : b = 5 : 3\\)，則下列 \\(a\\) 與 \\(b\\) 關係的敘述，哪一個是正確的？",
          "options": [
            {
              "text": "a 為 b 的 5/3 倍",
              "isCorrect": true
            },
            {
              "text": "a 為 b 的 3/5 倍",
              "isCorrect": false
            },
            {
              "text": "a 為 b 的 5/8 倍",
              "isCorrect": false
            },
            {
              "text": "a 為 b 的 8/5 倍",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\frac{a}{b} = \\frac{5}{3} \\implies a = \\frac{5}{3}b\\)。故選 (A)。"
        },
        {
          "id": "17-p1-5",
          "source": "100 基測 I 第 10 題",
          "questionText": "若 \\((a - 1) : 7 = 4 : 5\\)，則 \\(10a + 8\\) 之值為何？",
          "options": [
            {
              "text": "54",
              "isCorrect": false
            },
            {
              "text": "66",
              "isCorrect": false
            },
            {
              "text": "74",
              "isCorrect": true
            },
            {
              "text": "80",
              "isCorrect": false
            }
          ],
          "explanation": "\\(5(a - 1) = 28 \\implies 5a - 5 = 28 \\implies 5a = 33 \\implies 10a = 66\\)。\\(10a + 8 = 66 + 8 = 74\\)。故選 (C)。"
        },
        {
          "id": "17-p1-6",
          "source": "98 基測 II 第 6 題",
          "questionText": "有甲、乙、丙三數，其中甲 \\(\\times\\) 乙 \\(= 108\\)，甲 \\(\\times\\) 丙 \\(= 270\\)。求 \\(2 \\times \\text{乙} : 5 \\times \\text{丙} = ?\\)",
          "options": [
            {
              "text": "2：3",
              "isCorrect": false
            },
            {
              "text": "3：5",
              "isCorrect": false
            },
            {
              "text": "5：3",
              "isCorrect": false
            },
            {
              "text": "4：25",
              "isCorrect": true
            }
          ],
          "explanation": "\\(\\frac{\\text{乙}}{\\text{丙}} = \\frac{108}{270} = \\frac{2}{5}\\)。\\(\\frac{2\\text{乙}}{5\\text{丙}} = \\frac{2}{5} \\times \\frac{\\text{乙}}{\\text{丙}} = \\frac{2}{5} \\times \\frac{2}{5} = \\frac{4}{25}\\)。故選 (D)。"
        },
        {
          "id": "17-p1-7",
          "source": "101 基測第 8 題",
          "questionText": "右圖為製作果凍的食譜，傅媽媽想依此食譜內容製作六人份的果凍。若她加入 50 克砂糖後，不足砂糖可依比例換成糖漿，則她需再加幾小匙糖漿？",
          "options": [
            {
              "text": "21",
              "isCorrect": true
            },
            {
              "text": "15",
              "isCorrect": false
            },
            {
              "text": "18",
              "isCorrect": false
            },
            {
              "text": "24",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **計算製作六人份果凍所需的砂糖總量**：<br>\n   根據食譜，1 人份需砂糖 20 克，因此 6 人份需：<br>\n   \\[\n   20 \\times 6 = \\mathbf{120}\\text{ 克}\n   \\]\n2. **計算不足的砂糖克數**：<br>\n   傅媽媽已加入 50 克砂糖，不足：<br>\n   \\[\n   120 - 50 = \\mathbf{70}\\text{ 克}\n   \\]\n3. **依比例換算需添加的糖漿小匙數**：<br>\n   由食譜備註可知「砂糖 20 克可換成糖漿 6 小匙」：<br>\n   \\[\n   70 \\times \\frac{6}{20} = 70 \\times \\frac{3}{10} = \\mathbf{21}\\text{ 小匙}\n   \\]\n故選 (C)（或選項 [D] 對應的「21」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 300 120\" class=\"w-full max-w-sm mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Card Frame -->\n    <rect x=\"8\" y=\"6\" width=\"284\" height=\"108\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\" rx=\"4\"/>\n\n    <!-- Text content on the left -->\n    <text x=\"18\" y=\"24\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">果凍 ( 一人份 )</text>\n    <text x=\"18\" y=\"41\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">果凍粉<tspan letter-spacing=\"1\">……</tspan>30 克</text>\n    <text x=\"18\" y=\"57\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">砂糖<tspan letter-spacing=\"1\">………</tspan>20 克</text>\n    <text x=\"18\" y=\"73\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">咖啡粉<tspan letter-spacing=\"1\">……</tspan>70 克</text>\n    <text x=\"18\" y=\"90\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">註：砂糖 20 克</text>\n    <text x=\"40\" y=\"104\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">可換成糖漿 6 小匙</text>\n\n    <!-- Dessert Jelly Illustration on the right -->\n    <g transform=\"translate(20, 0)\">\n      <!-- Outer Plate shadow / rim -->\n      <ellipse cx=\"218\" cy=\"74\" rx=\"42\" ry=\"14\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n      <ellipse cx=\"218\" cy=\"74\" rx=\"34\" ry=\"10\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n\n      <!-- Jelly Body -->\n      <path d=\"M 203,34 L 194,68 A 24 8 0 0 0 242,68 L 233,34 Z\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      \n      <!-- Top Cream / Caramel Drip -->\n      <path d=\"M 203,34 Q 218,39 233,34 Q 235,46 231,50 Q 225,42 220,54 Q 214,44 208,48 Q 202,42 203,34 Z\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n      <!-- Top Flat Ellipse -->\n      <ellipse cx=\"218\" cy=\"34\" rx=\"15\" ry=\"5.5\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n      <!-- Cherry / Mint Topping -->\n      <circle cx=\"215\" cy=\"27\" r=\"2.8\" fill=\"#475569\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <circle cx=\"221\" cy=\"28\" r=\"2.8\" fill=\"#475569\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <path d=\"M 218,27 Q 219,20 223,17\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n    </g>\n  </svg>\n</div>\n"
        },
        {
          "id": "17-p1-8",
          "source": "104 會考第 13 題",
          "questionText": "耀軒將兩把直尺緊貼，刻度 0 對準後，甲尺刻度 36 對準乙尺刻度 48。若將甲尺向右平移使得甲尺刻度 0 對準乙尺刻度 4，則此時甲尺刻度 21 會對準乙尺的哪一個刻度？",
          "options": [
            {
              "text": "32",
              "isCorrect": true
            },
            {
              "text": "31",
              "isCorrect": false
            },
            {
              "text": "24",
              "isCorrect": false
            },
            {
              "text": "28",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **分析甲、乙兩尺刻度的比例關係**：<br>\n   由圖一可知，兩尺刻度 0 對齊時，甲尺刻度 36 對準乙尺刻度 48。<br>\n   這表示甲尺每 1 個刻度長度相當於乙尺的：<br>\n   \\[\n   \\frac{48}{36} = \\frac{4}{3}\\text{ 個刻度長}\n   \\]\n2. **計算平移後甲尺刻度 21 對應的乙尺刻度**：<br>\n   將甲尺向右平移使得甲尺刻度 0 對準乙尺刻度 4。<br>\n   甲尺刻度 21 距離其刻度 0 有 21 個甲尺單位長，換算成乙尺單位長為：<br>\n   \\[\n   21 \\times \\frac{4}{3} = 28\\text{ 個刻度長}\n   \\]\n   因此對齊的乙尺刻度為：<br>\n   \\[\n   4 + 28 = \\mathbf{32}\n   \\]\n故選 (D)（或選項 [C] 對應的「32」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 320 220\" class=\"w-full max-w-sm mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- ==================== Top Diagram: 圖一 ==================== -->\n    <!-- Top Ruler (甲尺) -->\n    <rect x=\"25\" y=\"8\" width=\"270\" height=\"38\" rx=\"6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"160\" y=\"30\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">甲 尺</text>\n    \n    <!-- Ticks: Top Ruler -->\n    <line x1=\"38\" y1=\"36\" x2=\"38\" y2=\"46\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"38\" y=\"27\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">0</text>\n    <line x1=\"45\" y1=\"40\" x2=\"45\" y2=\"46\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"52\" y1=\"40\" x2=\"52\" y2=\"46\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"59\" y1=\"40\" x2=\"59\" y2=\"46\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n\n    <line x1=\"64\" y1=\"43\" x2=\"230\" y2=\"43\" stroke=\"#0f172a\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/>\n\n    <line x1=\"235\" y1=\"40\" x2=\"235\" y2=\"46\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"242\" y1=\"40\" x2=\"242\" y2=\"46\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"249\" y1=\"36\" x2=\"249\" y2=\"46\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"249\" y=\"27\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">36</text>\n    <line x1=\"256\" y1=\"40\" x2=\"256\" y2=\"46\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"263\" y1=\"40\" x2=\"263\" y2=\"46\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n\n    <!-- Bottom Ruler (乙尺) -->\n    <rect x=\"25\" y=\"46\" width=\"270\" height=\"38\" rx=\"6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"160\" y=\"72\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">乙 尺</text>\n\n    <!-- Ticks: Bottom Ruler -->\n    <line x1=\"38\" y1=\"46\" x2=\"38\" y2=\"56\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"38\" y=\"74\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">0</text>\n    <line x1=\"45\" y1=\"46\" x2=\"45\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"52\" y1=\"46\" x2=\"52\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"59\" y1=\"46\" x2=\"59\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n\n    <line x1=\"64\" y1=\"49\" x2=\"230\" y2=\"49\" stroke=\"#0f172a\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/>\n\n    <line x1=\"235\" y1=\"46\" x2=\"235\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"242\" y1=\"46\" x2=\"242\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"249\" y1=\"46\" x2=\"249\" y2=\"56\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"249\" y=\"74\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">48</text>\n    <line x1=\"256\" y1=\"46\" x2=\"256\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"263\" y1=\"46\" x2=\"263\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n\n    <!-- Middle Caption: 圖一 -->\n    <text x=\"160\" y=\"104\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 一</text>\n\n    <!-- ==================== Bottom Diagram: 平移後 ==================== -->\n    <!-- Top Ruler (甲尺, Shifted Right) -->\n    <rect x=\"42\" y=\"118\" width=\"250\" height=\"38\" rx=\"6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"135\" y=\"140\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">甲 尺</text>\n\n    <line x1=\"55\" y1=\"146\" x2=\"55\" y2=\"156\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"55\" y=\"137\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">0</text>\n    <line x1=\"62\" y1=\"150\" x2=\"62\" y2=\"156\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"69\" y1=\"150\" x2=\"69\" y2=\"156\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"76\" y1=\"150\" x2=\"76\" y2=\"156\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n\n    <line x1=\"81\" y1=\"153\" x2=\"175\" y2=\"153\" stroke=\"#0f172a\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/>\n\n    <line x1=\"180\" y1=\"150\" x2=\"180\" y2=\"156\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"187\" y1=\"150\" x2=\"187\" y2=\"156\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"194\" y1=\"146\" x2=\"194\" y2=\"156\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"194\" y=\"137\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">21</text>\n    <line x1=\"201\" y1=\"150\" x2=\"201\" y2=\"156\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"208\" y1=\"150\" x2=\"208\" y2=\"156\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"213\" y1=\"153\" x2=\"280\" y2=\"153\" stroke=\"#0f172a\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/>\n\n    <!-- Bottom Ruler (乙尺) -->\n    <rect x=\"22\" y=\"156\" width=\"255\" height=\"38\" rx=\"6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"135\" y=\"182\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">乙 尺</text>\n\n    <line x1=\"27\" y1=\"159\" x2=\"49\" y2=\"159\" stroke=\"#0f172a\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/>\n    <line x1=\"43\" y1=\"156\" x2=\"43\" y2=\"162\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"49\" y1=\"156\" x2=\"49\" y2=\"162\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"55\" y1=\"156\" x2=\"55\" y2=\"166\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"55\" y=\"184\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">4</text>\n    <line x1=\"62\" y1=\"156\" x2=\"62\" y2=\"162\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"69\" y1=\"156\" x2=\"69\" y2=\"162\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n\n    <line x1=\"76\" y1=\"159\" x2=\"175\" y2=\"159\" stroke=\"#0f172a\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/>\n\n    <line x1=\"180\" y1=\"156\" x2=\"180\" y2=\"162\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"187\" y1=\"156\" x2=\"187\" y2=\"162\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"194\" y1=\"156\" x2=\"194\" y2=\"166\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"194\" y=\"185\" font-size=\"16\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">？</text>\n    <line x1=\"201\" y1=\"156\" x2=\"201\" y2=\"162\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"208\" y1=\"156\" x2=\"208\" y2=\"162\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n    <line x1=\"213\" y1=\"159\" x2=\"265\" y2=\"159\" stroke=\"#0f172a\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/>\n  </svg>\n</div>\n"
        }
      ]
    },
    {
      "levelId": "17-practice-2",
      "levelName": "練功房 2--一元一次不等式",
      "questions": [
        {
          "id": "17-p2-1",
          "source": "95 基測 1 第 14 題",
          "questionText": "\\(x = -3\\) 可為下列哪一個不等式的解？",
          "options": [
            {
              "text": "\\(5 \\le 4 - 2x\\)",
              "isCorrect": true
            },
            {
              "text": "\\(3x + 5 \\ge -1\\)",
              "isCorrect": false
            },
            {
              "text": "\\(-2x - 3 \\ge 4\\)",
              "isCorrect": false
            },
            {
              "text": "\\(-3 \\le -x - 8\\)",
              "isCorrect": false
            }
          ],
          "explanation": "將 \\(x = -3\\) 代入 (A)：\\(4 - 2(-3) = 10 \\ge 5\\)，不等式成立。故選 (A)。"
        },
        {
          "id": "17-p2-2",
          "source": "96 基測 1 第 14 題",
          "questionText": "\\(x = -1\\) 不是下列哪一個不等式的解？",
          "options": [
            {
              "text": "\\(2x + 1 \\le -3\\)",
              "isCorrect": true
            },
            {
              "text": "\\(2x - 1 \\ge -3\\)",
              "isCorrect": false
            },
            {
              "text": "\\(-2x + 1 \\ge 3\\)",
              "isCorrect": false
            },
            {
              "text": "\\(-2x - 1 \\le 3\\)",
              "isCorrect": false
            }
          ],
          "explanation": "將 \\(x = -1\\) 代入 (A)：\\(2(-1) + 1 = -1 > -3\\)，不符合 \\(\\le -3\\)。故選 (A)。"
        },
        {
          "id": "17-p2-3",
          "source": "96 基測 2 第 15 題",
          "questionText": "下列何者為不等式 \\(7 - \\frac{x}{3} > 2\\) 的解？",
          "options": [
            {
              "text": "x > 15",
              "isCorrect": false
            },
            {
              "text": "x < 15",
              "isCorrect": true
            },
            {
              "text": "x > 27",
              "isCorrect": false
            },
            {
              "text": "x < 27",
              "isCorrect": false
            }
          ],
          "explanation": "\\(-\\frac{x}{3} > -5 \\implies x < 15\\)。故選 (B)。"
        },
        {
          "id": "17-p2-4",
          "source": "100 基測 1 第 13 題",
          "questionText": "解不等式 \\(-\\frac{1}{5}x - 3 > 2\\)，得其解的範圍為何？",
          "options": [
            {
              "text": "x < -25",
              "isCorrect": true
            },
            {
              "text": "x > -25",
              "isCorrect": false
            },
            {
              "text": "x < 5",
              "isCorrect": false
            },
            {
              "text": "x > 5",
              "isCorrect": false
            }
          ],
          "explanation": "\\(-\\frac{1}{5}x > 5 \\implies x < -25\\)。故選 (A)。"
        },
        {
          "id": "17-p2-5",
          "source": "100 基測 2 第 10 題",
          "questionText": "解不等式 \\(2 - (3 + 3x) < 5 - (2 - x)\\)，得其解的範圍為何？",
          "options": [
            {
              "text": "x > 1",
              "isCorrect": false
            },
            {
              "text": "x < 1",
              "isCorrect": false
            },
            {
              "text": "x > -1",
              "isCorrect": true
            },
            {
              "text": "x < -1",
              "isCorrect": false
            }
          ],
          "explanation": "\\(-1 - 3x < 3 + x \\implies -4x < 4 \\implies x > -1\\)。故選 (C)。"
        },
        {
          "id": "17-p2-6",
          "source": "99 基測 2 第 5 題",
          "questionText": "解一元一次不等式 \\(-(x + 4) + 15 \\ge 3x - 9\\)，得其解的範圍為何？",
          "options": [
            {
              "text": "\\(x \\ge 5\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x \\le 5\\)",
              "isCorrect": true
            },
            {
              "text": "\\(x \\ge 7\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x \\le 7\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(-x + 11 \\ge 3x - 9 \\implies 20 \\ge 4x \\implies x \\le 5\\)。故選 (B)。"
        },
        {
          "id": "17-p2-7",
          "source": "102 基測 2 第 12 題",
          "questionText": "解一元一次不等式 \\(12 - (2x - 5) \\ge 7x - 3\\)，得其解的範圍為何？",
          "options": [
            {
              "text": "\\(x \\ge \\frac{10}{9}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x \\ge \\frac{20}{9}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x \\le \\frac{10}{9}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x \\le \\frac{20}{9}\\)",
              "isCorrect": true
            }
          ],
          "explanation": "\\(17 - 2x \\ge 7x - 3 \\implies 20 \\ge 9x \\implies x \\le \\frac{20}{9}\\)。故選 (D)。"
        },
        {
          "id": "17-p2-8",
          "source": "98 基測 1 第 12 題",
          "questionText": "附圖表示數線上不等式 \\(x - 1 < 0\\) 解的範圍，則下列選項中，何者可表示數線上不等式 \\(3x + 15 > 5x - 9\\) 解的範圍？",
          "options": [
            {
              "text": "(B)",
              "isCorrect": true
            },
            {
              "text": "(A)",
              "isCorrect": false
            },
            {
              "text": "(C)",
              "isCorrect": false
            },
            {
              "text": "(D)",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **解一元一次不等式**：<br>\n   \\[\n   3x + 15 > 5x - 9\n   \\]\n   \\[\n   15 + 9 > 5x - 3x \\implies 24 > 2x \\implies x < 12\n   \\]\n2. **數線圖示表示法**：<br>\n   - 不等式為 \\(x < 12\\)（不包含 12），因此在數線的 \\(12\\) 處畫**空心圓圈**。\n   - 小於 \\(12\\) 的數位於 \\(12\\) 的左邊，故箭頭/粗線向**左方延伸**。\n   - 對照各選項，選項 **(B)** 正確呈現 \\(12\\) 處空心圓圈並向左延伸。\n故選 (B)（或選項 [D] 對應的 (B)）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【題幹附圖：\\(x - 1 < 0\\) 解的範圍】</div>\n  <svg viewBox=\"0 0 480 165\" class=\"w-full max-w-xl mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- ==================== Top: Prompt Diagram ==================== -->\n    <g transform=\"translate(160, 5)\">\n      <!-- Number line -->\n      <line x1=\"10\" y1=\"28\" x2=\"150\" y2=\"28\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n      <polygon points=\"155,28 147,24 147,32\" fill=\"#0f172a\"/>\n      <!-- Ticks 0 and 1 -->\n      <line x1=\"60\" y1=\"24\" x2=\"60\" y2=\"32\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <text x=\"60\" y=\"44\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">0</text>\n      <line x1=\"95\" y1=\"24\" x2=\"95\" y2=\"32\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <text x=\"95\" y=\"44\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">1</text>\n      <!-- Ray x < 1 (open circle at 95, 14, ray to left 20) -->\n      <line x1=\"20\" y1=\"14\" x2=\"90\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n      <circle cx=\"95\" cy=\"14\" r=\"3.5\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    </g>\n\n    <!-- Divider line -->\n    <line x1=\"30\" y1=\"58\" x2=\"450\" y2=\"58\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n\n    <!-- ==================== Bottom: 4 Options ==================== -->\n    <!-- (A): x < 3 -->\n    <g transform=\"translate(10, 65)\">\n      <line x1=\"10\" y1=\"40\" x2=\"105\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <polygon points=\"108,40 102,37 102,43\" fill=\"#0f172a\"/>\n      <line x1=\"45\" y1=\"36\" x2=\"45\" y2=\"44\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <text x=\"45\" y=\"55\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">0</text>\n      <line x1=\"75\" y1=\"36\" x2=\"75\" y2=\"44\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <text x=\"75\" y=\"55\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">3</text>\n      <!-- Ray to left -->\n      <line x1=\"20\" y1=\"26\" x2=\"71\" y2=\"26\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <circle cx=\"75\" cy=\"26\" r=\"3\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <text x=\"60\" y=\"78\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">(A)</text>\n    </g>\n\n    <!-- (B): x < 12 (Correct) -->\n    <g transform=\"translate(130, 65)\">\n      <line x1=\"10\" y1=\"40\" x2=\"105\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <polygon points=\"108,40 102,37 102,43\" fill=\"#0f172a\"/>\n      <line x1=\"35\" y1=\"36\" x2=\"35\" y2=\"44\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <text x=\"35\" y=\"55\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">0</text>\n      <line x1=\"85\" y1=\"36\" x2=\"85\" y2=\"44\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <text x=\"85\" y=\"55\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">12</text>\n      <!-- Ray to left -->\n      <line x1=\"15\" y1=\"26\" x2=\"81\" y2=\"26\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <circle cx=\"85\" cy=\"26\" r=\"3\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <text x=\"60\" y=\"78\" font-size=\"12\" font-weight=\"bold\" fill=\"#16a34a\" text-anchor=\"middle\">(B) ★</text>\n    </g>\n\n    <!-- (C): x > 3 -->\n    <g transform=\"translate(250, 65)\">\n      <line x1=\"10\" y1=\"40\" x2=\"105\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <polygon points=\"108,40 102,37 102,43\" fill=\"#0f172a\"/>\n      <line x1=\"45\" y1=\"36\" x2=\"45\" y2=\"44\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <text x=\"45\" y=\"55\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">0</text>\n      <line x1=\"75\" y1=\"36\" x2=\"75\" y2=\"44\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <text x=\"75\" y=\"55\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">3</text>\n      <!-- Ray to right -->\n      <line x1=\"79\" y1=\"26\" x2=\"105\" y2=\"26\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <circle cx=\"75\" cy=\"26\" r=\"3\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <text x=\"60\" y=\"78\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">(C)</text>\n    </g>\n\n    <!-- (D): x > 12 -->\n    <g transform=\"translate(370, 65)\">\n      <line x1=\"10\" y1=\"40\" x2=\"105\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <polygon points=\"108,40 102,37 102,43\" fill=\"#0f172a\"/>\n      <line x1=\"35\" y1=\"36\" x2=\"35\" y2=\"44\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <text x=\"35\" y=\"55\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">0</text>\n      <line x1=\"85\" y1=\"36\" x2=\"85\" y2=\"44\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <text x=\"85\" y=\"55\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">12</text>\n      <!-- Ray to right -->\n      <line x1=\"89\" y1=\"26\" x2=\"105\" y2=\"26\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <circle cx=\"85\" cy=\"26\" r=\"3\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <text x=\"60\" y=\"78\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">(D)</text>\n    </g>\n  </svg>\n</div>\n"
        },
        {
          "id": "17-p2-9",
          "source": "94 基測 1 第 9 題",
          "questionText": "附圖是將積木放在等臂天平上的三種情形。若球形、方形、錐形積木重量分別以 \\(x、y、z\\) 表示，則 \\(x、y、z\\) 的大小關係為何？",
          "options": [
            {
              "text": "y ＞ z ＞ x",
              "isCorrect": true
            },
            {
              "text": "x ＞ y ＞ z",
              "isCorrect": false
            },
            {
              "text": "y ＞ x ＞ z",
              "isCorrect": false
            },
            {
              "text": "z ＞ y ＞ x",
              "isCorrect": false
            }
          ],
          "explanation": "\n觀察三組等臂天平的傾斜情形（左盤皆下沉，表示左盤總重量大於右盤）：<br>\n1. **第一個天平**：<br>\n   左盤：\\(2y + z\\)，右盤：\\(y + 2z\\)<br>\n   \\(2y + z > y + 2z \\implies \\mathbf{y > z}\\)。<br>\n2. **第二個天平**：<br>\n   左盤：\\(3y + z\\)，右盤：\\(2y + z + x\\)<br>\n   \\(3y + z > 2y + z + x \\implies \\mathbf{y > x}\\)。<br>\n3. **第三個天平**：<br>\n   左盤：\\(y + 2z + x\\)，右盤：\\(y + z + 2x\\)<br>\n   \\(y + 2z + x > y + z + 2x \\implies \\mathbf{z > x}\\)。<br>\n綜合 \\(y > z\\) 與 \\(z > x\\)，可得三者重量大小關係為：<br>\n\\[\n\\mathbf{y > z > x}\n\\]\n故選 (B)（或「y ＞ z ＞ x」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 500 125\" class=\"w-full max-w-xl mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Style definitions for block types -->\n    <!-- y = square (12x12), z = cone (triangle w14 h14), x = sphere (circle r6) -->\n\n    <!-- ==================== Scale 1 (Left) ==================== -->\n    <g transform=\"translate(10, 10)\">\n      <!-- Fulcrum (Triangle at 75, 75) -->\n      <polygon points=\"75,65 68,78 82,78\" fill=\"#64748b\"/>\n      <!-- Lever arm (tilted down on left) -->\n      <line x1=\"25\" y1=\"72\" x2=\"125\" y2=\"58\" stroke=\"#64748b\" stroke-width=\"2.5\"/>\n\n      <!-- Left Pan (at 25, 72) -->\n      <path d=\"M 12,65 L 12,74 L 38,74 L 38,65\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <!-- Left Blocks: 2 y (bottom) + 1 z (top) -->\n      <rect x=\"13\" y=\"62\" width=\"12\" height=\"12\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"19\" y=\"71\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n      <rect x=\"25\" y=\"62\" width=\"12\" height=\"12\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"31\" y=\"71\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n      <polygon points=\"25,48 18,62 32,62\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"25\" y=\"59\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">z</text>\n\n      <!-- Right Pan (at 125, 58) -->\n      <path d=\"M 110,51 L 110,60 L 140,60 L 140,51\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <!-- Right Blocks: 1 y + 2 z -->\n      <rect x=\"111\" y=\"48\" width=\"12\" height=\"12\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"117\" y=\"57\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n      <polygon points=\"129,46 123,60 135,60\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"129\" y=\"57\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">z</text>\n      <polygon points=\"139,46 133,60 145,60\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"139\" y=\"57\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">z</text>\n    </g>\n\n    <!-- ==================== Scale 2 (Middle) ==================== -->\n    <g transform=\"translate(175, 10)\">\n      <!-- Fulcrum -->\n      <polygon points=\"75,65 68,78 82,78\" fill=\"#64748b\"/>\n      <!-- Lever arm -->\n      <line x1=\"25\" y1=\"72\" x2=\"125\" y2=\"58\" stroke=\"#64748b\" stroke-width=\"2.5\"/>\n\n      <!-- Left Pan (at 25, 72) -->\n      <path d=\"M 12,65 L 12,74 L 38,74 L 38,65\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <!-- Left Blocks: 2 y (bottom) + 1 y (top left) + 1 z (top right) -->\n      <rect x=\"13\" y=\"62\" width=\"12\" height=\"12\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"19\" y=\"71\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n      <rect x=\"25\" y=\"62\" width=\"12\" height=\"12\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"31\" y=\"71\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n      <rect x=\"13\" y=\"50\" width=\"12\" height=\"12\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"19\" y=\"59\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n      <polygon points=\"31,48 25,62 37,62\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"31\" y=\"59\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">z</text>\n\n      <!-- Right Pan (at 125, 58) -->\n      <path d=\"M 112,51 L 112,60 L 138,60 L 138,51\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <!-- Right Blocks: 2 y (bottom) + 1 z (top left) + 1 x (top right) -->\n      <rect x=\"113\" y=\"48\" width=\"12\" height=\"12\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"119\" y=\"57\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n      <rect x=\"125\" y=\"48\" width=\"12\" height=\"12\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"131\" y=\"57\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n      <polygon points=\"119,34 113,48 125,48\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"119\" y=\"45\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">z</text>\n      <circle cx=\"131\" cy=\"42\" r=\"6\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"131\" y=\"45\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">x</text>\n    </g>\n\n    <!-- ==================== Scale 3 (Right) ==================== -->\n    <g transform=\"translate(340, 10)\">\n      <!-- Fulcrum -->\n      <polygon points=\"75,65 68,78 82,78\" fill=\"#64748b\"/>\n      <!-- Lever arm -->\n      <line x1=\"25\" y1=\"72\" x2=\"125\" y2=\"58\" stroke=\"#64748b\" stroke-width=\"2.5\"/>\n\n      <!-- Left Pan (at 25, 72) -->\n      <path d=\"M 12,65 L 12,74 L 38,74 L 38,65\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <!-- Left Blocks: 1 y + 1 z (bottom) + 1 z + 1 x (top) -->\n      <rect x=\"13\" y=\"62\" width=\"12\" height=\"12\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"19\" y=\"71\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n      <polygon points=\"31,60 25,74 37,74\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"31\" y=\"71\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">z</text>\n      <polygon points=\"19,48 13,62 25,62\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"19\" y=\"59\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">z</text>\n      <circle cx=\"31\" cy=\"56\" r=\"6\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"31\" y=\"59\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">x</text>\n\n      <!-- Right Pan (at 125, 58) -->\n      <path d=\"M 112,51 L 112,60 L 138,60 L 138,51\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <!-- Right Blocks: 1 y + 1 x (bottom) + 1 z + 1 x (top) -->\n      <rect x=\"113\" y=\"48\" width=\"12\" height=\"12\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"119\" y=\"57\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n      <circle cx=\"131\" cy=\"54\" r=\"6\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"131\" y=\"57\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">x</text>\n      <polygon points=\"119,34 113,48 125,48\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"119\" y=\"45\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">z</text>\n      <circle cx=\"131\" cy=\"42\" r=\"6\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n      <text x=\"131\" y=\"45\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">x</text>\n    </g>\n  </svg>\n</div>\n"
        },
        {
          "id": "17-p2-10",
          "source": "99 基測 1 第 9 題",
          "questionText": "有數顆等重的糖果和數個大、小砝碼（大砝碼 5 克、小砝碼 1 克），附圖是將糖果與砝碼放在等臂天平上的兩種情形。判斷下列哪一種情形是正確的？",
          "options": [
            {
              "text": "(D)",
              "isCorrect": true
            },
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
            }
          ],
          "explanation": "\n設每顆糖果重 \\(x\\) 克：<br>\n1. **分析題幹兩座天平**：<br>\n   - 附圖(一)：左盤下沉 $\\implies x > 5$ 克。<br>\n   - 附圖(二)：右盤下沉 $\\implies 3x < 3 \\times 5 + 1 = 16 \\implies x < \\frac{16}{3} = 5\\frac{1}{3}$ 克。<br>\n   - 綜合可知糖果重量範圍為：\\(5 < x < 5\\frac{1}{3}\\)（約 \\(5 < x < 5.33\\) 克）。<br>\n2. **檢驗各選項**：<br>\n   - **(A)**：左盤下沉表示 \\(x > 5 + 1 = 6\\)，與 \\(x < 5\\frac{1}{3}\\) 矛盾。<br>\n   - **(B)**：左盤下沉表示 \\(2x > 2 \\times 5 + 3 = 13 \\implies x > 6.5\\)，與 \\(x < 5\\frac{1}{3}\\) 矛盾。<br>\n   - **(C)**：右盤下沉表示 \\(3x < 3 \\times 5 = 15 \\implies x < 5\\)，與 \\(x > 5\\) 矛盾。<br>\n   - **(D)**：右盤下沉表示 \\(4x < 4 \\times 5 + 2 = 22 \\implies x < 5.5\\)。<br>\n     因為 \\(x < 5\\frac{1}{3} \\approx 5.33 < 5.5\\)，故 \\(4x < 22\\) **必定成立**！<br>\n故選 (C)（或選項 [C] 對應的 (D)）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-2\">【99 基測 1 第 9 題 題幹附圖與各選項】</div>\n  <div class=\"flex flex-col md:flex-row items-center justify-center gap-4 max-w-3xl mx-auto\">\n    \n    <!-- Left: 4 Option Scales (A, B, C, D) -->\n    <div class=\"grid grid-cols-2 gap-2 flex-1\">\n      <!-- (A): 1 candy vs 1 big (5) + 1 small (1) (left down -> x > 6) -->\n      \n    <div class=\"border border-slate-300 bg-white rounded p-1.5 shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-slate-800 self-start pl-1 mb-0.5\">(A)</div>\n      <svg viewBox=\"0 0 135 60\" class=\"w-32 h-16 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- Base ground table -->\n        <rect x=\"5\" y=\"52\" width=\"125\" height=\"5\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"0.8\"/>\n        <!-- Fulcrum (triangle at 67.5, 52) -->\n        <polygon points=\"67.5,43 61,52 74,52\" fill=\"#64748b\"/>\n        <!-- Lever arm -->\n        <line x1=\"25\" y1=\"44\" x2=\"110\" y2=\"30\" stroke=\"#64748b\" stroke-width=\"2\"/>\n\n        <!-- Left Pan (at x=25, y=ly) -->\n        <path d=\"M 10,36 L 10,44 L 40,44 L 40,36\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        <line x1=\"25\" y1=\"44\" x2=\"25\" y2=\"48\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        \n    <g>\n      <ellipse cx=\"25\" cy=\"39\" rx=\"6\" ry=\"3.2\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <polygon points=\"19.5,39 16,36 16,42\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <polygon points=\"30.5,39 34,36 34,42\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n    </g>\n  \n\n        <!-- Right Pan (at x=110, y=ry) -->\n        <path d=\"M 95,22 L 95,30 L 125,30 L 125,22\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        <line x1=\"110\" y1=\"30\" x2=\"110\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        \n    <g>\n      <rect x=\"100\" y=\"18\" width=\"10\" height=\"11\" rx=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <circle cx=\"105\" cy=\"16.5\" r=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <text x=\"105\" y=\"26.5\" font-size=\"7.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5</text>\n    </g>\n  \n    <g>\n      <rect x=\"112.5\" y=\"20.5\" width=\"7\" height=\"8.5\" rx=\"1\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n      <circle cx=\"116\" cy=\"19.5\" r=\"1.2\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"0.7\"/>\n      <text x=\"116\" y=\"27\" font-size=\"6\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">1</text>\n    </g>\n  \n      </svg>\n    </div>\n    \n\n      <!-- (B): 2 candies vs 2 big (5) + 3 small (1) (left down -> 2x > 13) -->\n      \n    <div class=\"border border-slate-300 bg-white rounded p-1.5 shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-slate-800 self-start pl-1 mb-0.5\">(B)</div>\n      <svg viewBox=\"0 0 135 60\" class=\"w-32 h-16 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- Base ground table -->\n        <rect x=\"5\" y=\"52\" width=\"125\" height=\"5\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"0.8\"/>\n        <!-- Fulcrum (triangle at 67.5, 52) -->\n        <polygon points=\"67.5,43 61,52 74,52\" fill=\"#64748b\"/>\n        <!-- Lever arm -->\n        <line x1=\"25\" y1=\"44\" x2=\"110\" y2=\"30\" stroke=\"#64748b\" stroke-width=\"2\"/>\n\n        <!-- Left Pan (at x=25, y=ly) -->\n        <path d=\"M 10,36 L 10,44 L 40,44 L 40,36\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        <line x1=\"25\" y1=\"44\" x2=\"25\" y2=\"48\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        \n    <g>\n      <ellipse cx=\"19\" cy=\"39\" rx=\"6\" ry=\"3.2\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <polygon points=\"13.5,39 10,36 10,42\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <polygon points=\"24.5,39 28,36 28,42\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n    </g>\n  \n    <g>\n      <ellipse cx=\"31\" cy=\"39\" rx=\"6\" ry=\"3.2\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <polygon points=\"25.5,39 22,36 22,42\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <polygon points=\"36.5,39 40,36 40,42\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n    </g>\n  \n\n        <!-- Right Pan (at x=110, y=ry) -->\n        <path d=\"M 95,22 L 95,30 L 125,30 L 125,22\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        <line x1=\"110\" y1=\"30\" x2=\"110\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        \n    <g>\n      <rect x=\"96\" y=\"18\" width=\"10\" height=\"11\" rx=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <circle cx=\"101\" cy=\"16.5\" r=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <text x=\"101\" y=\"26.5\" font-size=\"7.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5</text>\n    </g>\n  \n    <g>\n      <rect x=\"106\" y=\"18\" width=\"10\" height=\"11\" rx=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <circle cx=\"111\" cy=\"16.5\" r=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <text x=\"111\" y=\"26.5\" font-size=\"7.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5</text>\n    </g>\n  \n    <g>\n      <rect x=\"114.5\" y=\"20.5\" width=\"7\" height=\"8.5\" rx=\"1\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n      <circle cx=\"118\" cy=\"19.5\" r=\"1.2\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"0.7\"/>\n      <text x=\"118\" y=\"27\" font-size=\"6\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">1</text>\n    </g>\n  \n    <g>\n      <rect x=\"120.5\" y=\"20.5\" width=\"7\" height=\"8.5\" rx=\"1\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n      <circle cx=\"124\" cy=\"19.5\" r=\"1.2\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"0.7\"/>\n      <text x=\"124\" y=\"27\" font-size=\"6\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">1</text>\n    </g>\n  \n      </svg>\n    </div>\n    \n\n      <!-- (C): 3 candies vs 3 big (5) (right down -> 3x < 15) -->\n      \n    <div class=\"border border-slate-300 bg-white rounded p-1.5 shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-slate-800 self-start pl-1 mb-0.5\">(C)</div>\n      <svg viewBox=\"0 0 135 60\" class=\"w-32 h-16 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- Base ground table -->\n        <rect x=\"5\" y=\"52\" width=\"125\" height=\"5\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"0.8\"/>\n        <!-- Fulcrum (triangle at 67.5, 52) -->\n        <polygon points=\"67.5,43 61,52 74,52\" fill=\"#64748b\"/>\n        <!-- Lever arm -->\n        <line x1=\"25\" y1=\"30\" x2=\"110\" y2=\"44\" stroke=\"#64748b\" stroke-width=\"2\"/>\n\n        <!-- Left Pan (at x=25, y=ly) -->\n        <path d=\"M 10,22 L 10,30 L 40,30 L 40,22\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        <line x1=\"25\" y1=\"30\" x2=\"25\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        \n    <g>\n      <ellipse cx=\"18\" cy=\"25\" rx=\"6\" ry=\"3.2\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <polygon points=\"12.5,25 9,22 9,28\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <polygon points=\"23.5,25 27,22 27,28\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n    </g>\n  \n    <g>\n      <ellipse cx=\"32\" cy=\"25\" rx=\"6\" ry=\"3.2\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <polygon points=\"26.5,25 23,22 23,28\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <polygon points=\"37.5,25 41,22 41,28\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n    </g>\n  \n    <g>\n      <ellipse cx=\"25\" cy=\"19\" rx=\"6\" ry=\"3.2\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <polygon points=\"19.5,19 16,16 16,22\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <polygon points=\"30.5,19 34,16 34,22\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n    </g>\n  \n\n        <!-- Right Pan (at x=110, y=ry) -->\n        <path d=\"M 95,36 L 95,44 L 125,44 L 125,36\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        <line x1=\"110\" y1=\"44\" x2=\"110\" y2=\"48\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        \n    <g>\n      <rect x=\"95\" y=\"32\" width=\"10\" height=\"11\" rx=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <circle cx=\"100\" cy=\"30.5\" r=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <text x=\"100\" y=\"40.5\" font-size=\"7.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5</text>\n    </g>\n  \n    <g>\n      <rect x=\"105\" y=\"32\" width=\"10\" height=\"11\" rx=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <circle cx=\"110\" cy=\"30.5\" r=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <text x=\"110\" y=\"40.5\" font-size=\"7.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5</text>\n    </g>\n  \n    <g>\n      <rect x=\"115\" y=\"32\" width=\"10\" height=\"11\" rx=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <circle cx=\"120\" cy=\"30.5\" r=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <text x=\"120\" y=\"40.5\" font-size=\"7.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5</text>\n    </g>\n  \n      </svg>\n    </div>\n    \n\n      <!-- (D): 4 candies vs 4 big (5) + 2 small (1) (right down -> 4x < 22) (Correct!) -->\n      \n    <div class=\"border border-2 border-emerald-500 bg-emerald-50/30 rounded p-1.5 shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-emerald-800 self-start pl-1 mb-0.5\">(D) ★ 正確情形</div>\n      <svg viewBox=\"0 0 135 60\" class=\"w-32 h-16 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- Base ground table -->\n        <rect x=\"5\" y=\"52\" width=\"125\" height=\"5\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"0.8\"/>\n        <!-- Fulcrum (triangle at 67.5, 52) -->\n        <polygon points=\"67.5,43 61,52 74,52\" fill=\"#64748b\"/>\n        <!-- Lever arm -->\n        <line x1=\"25\" y1=\"30\" x2=\"110\" y2=\"44\" stroke=\"#64748b\" stroke-width=\"2\"/>\n\n        <!-- Left Pan (at x=25, y=ly) -->\n        <path d=\"M 10,22 L 10,30 L 40,30 L 40,22\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        <line x1=\"25\" y1=\"30\" x2=\"25\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        \n    <g>\n      <ellipse cx=\"18\" cy=\"25\" rx=\"6\" ry=\"3.2\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <polygon points=\"12.5,25 9,22 9,28\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <polygon points=\"23.5,25 27,22 27,28\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n    </g>\n  \n    <g>\n      <ellipse cx=\"32\" cy=\"25\" rx=\"6\" ry=\"3.2\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <polygon points=\"26.5,25 23,22 23,28\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <polygon points=\"37.5,25 41,22 41,28\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n    </g>\n  \n    <g>\n      <ellipse cx=\"18\" cy=\"19\" rx=\"6\" ry=\"3.2\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <polygon points=\"12.5,19 9,16 9,22\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <polygon points=\"23.5,19 27,16 27,22\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n    </g>\n  \n    <g>\n      <ellipse cx=\"32\" cy=\"19\" rx=\"6\" ry=\"3.2\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <polygon points=\"26.5,19 23,16 23,22\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <polygon points=\"37.5,19 41,16 41,22\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n    </g>\n  \n\n        <!-- Right Pan (at x=110, y=ry) -->\n        <path d=\"M 95,36 L 95,44 L 125,44 L 125,36\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        <line x1=\"110\" y1=\"44\" x2=\"110\" y2=\"48\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        \n    <g>\n      <rect x=\"93\" y=\"32\" width=\"10\" height=\"11\" rx=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <circle cx=\"98\" cy=\"30.5\" r=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <text x=\"98\" y=\"40.5\" font-size=\"7.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5</text>\n    </g>\n  \n    <g>\n      <rect x=\"102\" y=\"32\" width=\"10\" height=\"11\" rx=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <circle cx=\"107\" cy=\"30.5\" r=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <text x=\"107\" y=\"40.5\" font-size=\"7.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5</text>\n    </g>\n  \n    <g>\n      <rect x=\"111\" y=\"32\" width=\"10\" height=\"11\" rx=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <circle cx=\"116\" cy=\"30.5\" r=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <text x=\"116\" y=\"40.5\" font-size=\"7.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5</text>\n    </g>\n  \n    <g>\n      <rect x=\"118.5\" y=\"34.5\" width=\"7\" height=\"8.5\" rx=\"1\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n      <circle cx=\"122\" cy=\"33.5\" r=\"1.2\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"0.7\"/>\n      <text x=\"122\" y=\"41\" font-size=\"6\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">1</text>\n    </g>\n  \n      </svg>\n    </div>\n    \n    </div>\n\n    <!-- Right: 2 Prompt Scales (題幹附圖) -->\n    <div class=\"border border-slate-300 rounded p-2 bg-slate-50/50 shadow-sm flex flex-col gap-2\">\n      <div class=\"text-xs font-bold text-slate-700\">【題幹附圖】</div>\n      <!-- Prompt Scale 1: 1 candy > 1 big weight (5) -->\n      \n    <div class=\"border border-slate-300 bg-white rounded p-1.5 shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-slate-800 self-start pl-1 mb-0.5\">附圖(一)：x ＞ 5</div>\n      <svg viewBox=\"0 0 135 60\" class=\"w-32 h-16 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- Base ground table -->\n        <rect x=\"5\" y=\"52\" width=\"125\" height=\"5\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"0.8\"/>\n        <!-- Fulcrum (triangle at 67.5, 52) -->\n        <polygon points=\"67.5,43 61,52 74,52\" fill=\"#64748b\"/>\n        <!-- Lever arm -->\n        <line x1=\"25\" y1=\"44\" x2=\"110\" y2=\"30\" stroke=\"#64748b\" stroke-width=\"2\"/>\n\n        <!-- Left Pan (at x=25, y=ly) -->\n        <path d=\"M 10,36 L 10,44 L 40,44 L 40,36\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        <line x1=\"25\" y1=\"44\" x2=\"25\" y2=\"48\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        \n    <g>\n      <ellipse cx=\"25\" cy=\"39\" rx=\"6\" ry=\"3.2\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <polygon points=\"19.5,39 16,36 16,42\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <polygon points=\"30.5,39 34,36 34,42\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n    </g>\n  \n\n        <!-- Right Pan (at x=110, y=ry) -->\n        <path d=\"M 95,22 L 95,30 L 125,30 L 125,22\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        <line x1=\"110\" y1=\"30\" x2=\"110\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        \n    <g>\n      <rect x=\"105\" y=\"18\" width=\"10\" height=\"11\" rx=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <circle cx=\"110\" cy=\"16.5\" r=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <text x=\"110\" y=\"26.5\" font-size=\"7.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5</text>\n    </g>\n  \n      </svg>\n    </div>\n    \n      <!-- Prompt Scale 2: 3 candies < 3 big (5) + 1 small (1) (16g) -->\n      \n    <div class=\"border border-slate-300 bg-white rounded p-1.5 shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-slate-800 self-start pl-1 mb-0.5\">附圖(二)：3x ＜ 16</div>\n      <svg viewBox=\"0 0 135 60\" class=\"w-32 h-16 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- Base ground table -->\n        <rect x=\"5\" y=\"52\" width=\"125\" height=\"5\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"0.8\"/>\n        <!-- Fulcrum (triangle at 67.5, 52) -->\n        <polygon points=\"67.5,43 61,52 74,52\" fill=\"#64748b\"/>\n        <!-- Lever arm -->\n        <line x1=\"25\" y1=\"30\" x2=\"110\" y2=\"44\" stroke=\"#64748b\" stroke-width=\"2\"/>\n\n        <!-- Left Pan (at x=25, y=ly) -->\n        <path d=\"M 10,22 L 10,30 L 40,30 L 40,22\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        <line x1=\"25\" y1=\"30\" x2=\"25\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        \n    <g>\n      <ellipse cx=\"18\" cy=\"25\" rx=\"6\" ry=\"3.2\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <polygon points=\"12.5,25 9,22 9,28\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <polygon points=\"23.5,25 27,22 27,28\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n    </g>\n  \n    <g>\n      <ellipse cx=\"32\" cy=\"25\" rx=\"6\" ry=\"3.2\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <polygon points=\"26.5,25 23,22 23,28\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <polygon points=\"37.5,25 41,22 41,28\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n    </g>\n  \n    <g>\n      <ellipse cx=\"25\" cy=\"19\" rx=\"6\" ry=\"3.2\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <polygon points=\"19.5,19 16,16 16,22\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <polygon points=\"30.5,19 34,16 34,22\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n    </g>\n  \n\n        <!-- Right Pan (at x=110, y=ry) -->\n        <path d=\"M 95,36 L 95,44 L 125,44 L 125,36\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        <line x1=\"110\" y1=\"44\" x2=\"110\" y2=\"48\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        \n    <g>\n      <rect x=\"95\" y=\"32\" width=\"10\" height=\"11\" rx=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <circle cx=\"100\" cy=\"30.5\" r=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <text x=\"100\" y=\"40.5\" font-size=\"7.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5</text>\n    </g>\n  \n    <g>\n      <rect x=\"105\" y=\"32\" width=\"10\" height=\"11\" rx=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <circle cx=\"110\" cy=\"30.5\" r=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <text x=\"110\" y=\"40.5\" font-size=\"7.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5</text>\n    </g>\n  \n    <g>\n      <rect x=\"115\" y=\"32\" width=\"10\" height=\"11\" rx=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <circle cx=\"120\" cy=\"30.5\" r=\"1.5\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <text x=\"120\" y=\"40.5\" font-size=\"7.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5</text>\n    </g>\n  \n    <g>\n      <rect x=\"121.5\" y=\"34.5\" width=\"7\" height=\"8.5\" rx=\"1\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n      <circle cx=\"125\" cy=\"33.5\" r=\"1.2\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"0.7\"/>\n      <text x=\"125\" y=\"41\" font-size=\"6\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">1</text>\n    </g>\n  \n      </svg>\n    </div>\n    \n    </div>\n\n  </div>\n</div>\n"
        },
        {
          "id": "17-p2-11",
          "source": "104 會考第 9 題",
          "questionText": "右圖為某餐廳的價目表，今日每份餐點價格均為價目表價格的九折。若恂恂今日在此餐廳點了橙汁雞丁飯後想再點第二份餐點，且兩份餐點的總花費不超過 200 元，則她的第二份餐點最多有幾種選擇？",
          "options": [
            {
              "text": "9",
              "isCorrect": true
            },
            {
              "text": "7",
              "isCorrect": false
            },
            {
              "text": "5",
              "isCorrect": false
            },
            {
              "text": "11",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **分析兩份餐點原價與折後總花費的不等式關係**：<br>\n   - 第一份餐點：橙汁雞丁飯（原價 120 元）。<br>\n   - 設第二份餐點原價為 \\(x\\) 元。<br>\n   - 兩份餐點打九折後總花費不超過 200 元：<br>\n     \\[\n     (120 + x) \\times 0.9 \\le 200\n     \\]\n     \\[\n     120 + x \\le \\frac{200}{0.9} = \\frac{2000}{9} = 222.\\overline{2}\n     \\]\n     \\[\n     x \\le 222.\\overline{2} - 120 = \\mathbf{102.\\overline{2}}\\text{ 元}\n     \\]\n2. **對照價目表統計原價不超過 102.2 元的餐點**：<br>\n   - 60 元：吻仔魚養生粥（1種）<br>\n   - 70 元：蕃茄蛋炒飯、鳳梨蛋炒飯（2種）<br>\n   - 80 元：酥炸排骨飯、和風燒肉飯（2種）<br>\n   - 90 元：蔬菜海鮮麵、香脆炸雞飯（2種）<br>\n   - 100 元：清蒸鱈魚飯、香烤鯛魚飯（2種）<br>\n   - 110 元以上：皆大於 102.2 元（不符合）<br>\n   合乎條件的餐點共有 \\(1 + 2 + 2 + 2 + 2 = \\mathbf{9}\\) 種選擇。\n故選 (C)（或選項 [C] 對應的「9」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 370 165\" class=\"w-full max-w-lg mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <rect x=\"10\" y=\"8\" width=\"23\" height=\"150\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.1\"/>\n<circle cx=\"21.5\" cy=\"14\" r=\"1.5\" fill=\"#475569\"/>\n<text x=\"21.5\" y=\"29\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">吻</text>\n<text x=\"21.5\" y=\"42.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">仔</text>\n<text x=\"21.5\" y=\"56\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">魚</text>\n<text x=\"21.5\" y=\"69.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">養</text>\n<text x=\"21.5\" y=\"83\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">生</text>\n<text x=\"21.5\" y=\"96.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">粥</text>\n<text x=\"21.5\" y=\"140\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">60</text>\n<text x=\"21.5\" y=\"152\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">元</text>\n<rect x=\"35\" y=\"8\" width=\"23\" height=\"150\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.1\"/>\n<circle cx=\"46.5\" cy=\"14\" r=\"1.5\" fill=\"#475569\"/>\n<text x=\"46.5\" y=\"29\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">蕃</text>\n<text x=\"46.5\" y=\"42.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">茄</text>\n<text x=\"46.5\" y=\"56\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">蛋</text>\n<text x=\"46.5\" y=\"69.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">炒</text>\n<text x=\"46.5\" y=\"83\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">飯</text>\n<text x=\"46.5\" y=\"140\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">70</text>\n<text x=\"46.5\" y=\"152\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">元</text>\n<rect x=\"60\" y=\"8\" width=\"23\" height=\"150\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.1\"/>\n<circle cx=\"71.5\" cy=\"14\" r=\"1.5\" fill=\"#475569\"/>\n<text x=\"71.5\" y=\"29\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">鳳</text>\n<text x=\"71.5\" y=\"42.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">梨</text>\n<text x=\"71.5\" y=\"56\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">蛋</text>\n<text x=\"71.5\" y=\"69.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">炒</text>\n<text x=\"71.5\" y=\"83\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">飯</text>\n<text x=\"71.5\" y=\"140\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">70</text>\n<text x=\"71.5\" y=\"152\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">元</text>\n<rect x=\"85\" y=\"8\" width=\"23\" height=\"150\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.1\"/>\n<circle cx=\"96.5\" cy=\"14\" r=\"1.5\" fill=\"#475569\"/>\n<text x=\"96.5\" y=\"29\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">酥</text>\n<text x=\"96.5\" y=\"42.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">炸</text>\n<text x=\"96.5\" y=\"56\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">排</text>\n<text x=\"96.5\" y=\"69.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">骨</text>\n<text x=\"96.5\" y=\"83\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">飯</text>\n<text x=\"96.5\" y=\"140\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">80</text>\n<text x=\"96.5\" y=\"152\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">元</text>\n<rect x=\"110\" y=\"8\" width=\"23\" height=\"150\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.1\"/>\n<circle cx=\"121.5\" cy=\"14\" r=\"1.5\" fill=\"#475569\"/>\n<text x=\"121.5\" y=\"29\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">和</text>\n<text x=\"121.5\" y=\"42.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">風</text>\n<text x=\"121.5\" y=\"56\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">燒</text>\n<text x=\"121.5\" y=\"69.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">肉</text>\n<text x=\"121.5\" y=\"83\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">飯</text>\n<text x=\"121.5\" y=\"140\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">80</text>\n<text x=\"121.5\" y=\"152\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">元</text>\n<rect x=\"135\" y=\"8\" width=\"23\" height=\"150\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.1\"/>\n<circle cx=\"146.5\" cy=\"14\" r=\"1.5\" fill=\"#475569\"/>\n<text x=\"146.5\" y=\"29\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">蔬</text>\n<text x=\"146.5\" y=\"42.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">菜</text>\n<text x=\"146.5\" y=\"56\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">海</text>\n<text x=\"146.5\" y=\"69.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">鮮</text>\n<text x=\"146.5\" y=\"83\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">麵</text>\n<text x=\"146.5\" y=\"140\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">90</text>\n<text x=\"146.5\" y=\"152\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">元</text>\n<rect x=\"160\" y=\"8\" width=\"23\" height=\"150\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.1\"/>\n<circle cx=\"171.5\" cy=\"14\" r=\"1.5\" fill=\"#475569\"/>\n<text x=\"171.5\" y=\"29\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">香</text>\n<text x=\"171.5\" y=\"42.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">脆</text>\n<text x=\"171.5\" y=\"56\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">炸</text>\n<text x=\"171.5\" y=\"69.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">雞</text>\n<text x=\"171.5\" y=\"83\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">飯</text>\n<text x=\"171.5\" y=\"140\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">90</text>\n<text x=\"171.5\" y=\"152\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">元</text>\n<rect x=\"185\" y=\"8\" width=\"23\" height=\"150\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.1\"/>\n<circle cx=\"196.5\" cy=\"14\" r=\"1.5\" fill=\"#475569\"/>\n<text x=\"196.5\" y=\"29\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">清</text>\n<text x=\"196.5\" y=\"42.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">蒸</text>\n<text x=\"196.5\" y=\"56\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">鱈</text>\n<text x=\"196.5\" y=\"69.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">魚</text>\n<text x=\"196.5\" y=\"83\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">飯</text>\n<text x=\"196.5\" y=\"140\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">100</text>\n<text x=\"196.5\" y=\"152\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">元</text>\n<rect x=\"210\" y=\"8\" width=\"23\" height=\"150\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.1\"/>\n<circle cx=\"221.5\" cy=\"14\" r=\"1.5\" fill=\"#475569\"/>\n<text x=\"221.5\" y=\"29\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">香</text>\n<text x=\"221.5\" y=\"42.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">烤</text>\n<text x=\"221.5\" y=\"56\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">鯛</text>\n<text x=\"221.5\" y=\"69.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">魚</text>\n<text x=\"221.5\" y=\"83\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">飯</text>\n<text x=\"221.5\" y=\"140\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">100</text>\n<text x=\"221.5\" y=\"152\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">元</text>\n<rect x=\"235\" y=\"8\" width=\"23\" height=\"150\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.1\"/>\n<circle cx=\"246.5\" cy=\"14\" r=\"1.5\" fill=\"#475569\"/>\n<text x=\"246.5\" y=\"29\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">紅</text>\n<text x=\"246.5\" y=\"42.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">燒</text>\n<text x=\"246.5\" y=\"56\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">牛</text>\n<text x=\"246.5\" y=\"69.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">腩</text>\n<text x=\"246.5\" y=\"83\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">飯</text>\n<text x=\"246.5\" y=\"140\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">110</text>\n<text x=\"246.5\" y=\"152\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">元</text>\n<rect x=\"260\" y=\"8\" width=\"23\" height=\"150\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.1\"/>\n<circle cx=\"271.5\" cy=\"14\" r=\"1.5\" fill=\"#475569\"/>\n<text x=\"271.5\" y=\"29\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">橙</text>\n<text x=\"271.5\" y=\"42.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">汁</text>\n<text x=\"271.5\" y=\"56\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">雞</text>\n<text x=\"271.5\" y=\"69.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">丁</text>\n<text x=\"271.5\" y=\"83\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">飯</text>\n<text x=\"271.5\" y=\"140\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">120</text>\n<text x=\"271.5\" y=\"152\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">元</text>\n<rect x=\"285\" y=\"8\" width=\"23\" height=\"150\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.1\"/>\n<circle cx=\"296.5\" cy=\"14\" r=\"1.5\" fill=\"#475569\"/>\n<text x=\"296.5\" y=\"29\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">白</text>\n<text x=\"296.5\" y=\"42.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">酒</text>\n<text x=\"296.5\" y=\"56\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">蛤</text>\n<text x=\"296.5\" y=\"69.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">蜊</text>\n<text x=\"296.5\" y=\"83\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">麵</text>\n<text x=\"296.5\" y=\"140\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">120</text>\n<text x=\"296.5\" y=\"152\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">元</text>\n<rect x=\"310\" y=\"8\" width=\"23\" height=\"150\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.1\"/>\n<circle cx=\"321.5\" cy=\"14\" r=\"1.5\" fill=\"#475569\"/>\n<text x=\"321.5\" y=\"29\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">海</text>\n<text x=\"321.5\" y=\"42.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">鮮</text>\n<text x=\"321.5\" y=\"56\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">墨</text>\n<text x=\"321.5\" y=\"69.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">魚</text>\n<text x=\"321.5\" y=\"83\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">麵</text>\n<text x=\"321.5\" y=\"140\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">140</text>\n<text x=\"321.5\" y=\"152\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">元</text>\n<rect x=\"335\" y=\"8\" width=\"23\" height=\"150\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.1\"/>\n<circle cx=\"346.5\" cy=\"14\" r=\"1.5\" fill=\"#475569\"/>\n<text x=\"346.5\" y=\"29\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">嫩</text>\n<text x=\"346.5\" y=\"42.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">烤</text>\n<text x=\"346.5\" y=\"56\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">豬</text>\n<text x=\"346.5\" y=\"69.5\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">腳</text>\n<text x=\"346.5\" y=\"83\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">飯</text>\n<text x=\"346.5\" y=\"140\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">150</text>\n<text x=\"346.5\" y=\"152\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">元</text>\n\n  </svg>\n</div>\n"
        },
        {
          "id": "17-p2-12",
          "source": "106 會考第 10 題",
          "questionText": "已知在卡樂芙超市內購物總金額超過 190 元時，購物總金額有打八折的優惠。安妮帶 200 元到卡樂芙超市買棒棒糖，若棒棒糖每根 9 元，則她最多可買多少根棒棒糖？",
          "options": [
            {
              "text": "22",
              "isCorrect": false
            },
            {
              "text": "23",
              "isCorrect": false
            },
            {
              "text": "27",
              "isCorrect": true
            },
            {
              "text": "28",
              "isCorrect": false
            }
          ],
          "explanation": "若買 \\(x\\) 根棒棒糖（\\(9x > 190\\)）：\\(9x \\times 0.8 \\le 200 \\implies 7.2x \\le 200 \\implies x \\le 27.77\\)。故最多可買 27 根。故選 (C)。"
        },
        {
          "id": "17-p2-13",
          "source": "107 會考第 13 題",
          "questionText": "右圖的宣傳單為萊克印刷公司設計與印刷卡片計價方式的說明，妮娜打算請此印刷公司設計一款母親節卡片並印刷，她再將卡片以每張 15 元的價格販售。若利潤等於收入扣掉成本，且成本只考慮設計費與印刷費，則她至少需印多少張卡片，才可使得卡片全數售出後的利潤超過成本的 2 成？",
          "options": [
            {
              "text": "134",
              "isCorrect": true
            },
            {
              "text": "143",
              "isCorrect": false
            },
            {
              "text": "121",
              "isCorrect": false
            },
            {
              "text": "112",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **依宣傳單列出成本與收入函數**：<br>\n   - 設計費：固定 \\(1000\\) 元。<br>\n   - 印刷費：每張 \\(5\\) 元。<br>\n   設印製並售出 \\(x\\) 張卡片：<br>\n   - **總成本** \\(= 1000 + 5x\\)<br>\n   - **總收入** \\(= 15x\\)<br>\n   - **總利潤** \\(= \\text{收入} - \\text{成本} = 15x - (1000 + 5x) = 10x - 1000\\)<br>\n2. **依「利潤超過成本的 2 成（即 \\(> 0.2 \\times \\text{成本}\\)）」列不等式**：<br>\n   \\[\n   10x - 1000 > 0.2 \\times (1000 + 5x)\n   \\]\n   \\[\n   10x - 1000 > 200 + x\n   \\]\n   \\[\n   9x > 1200 \\implies x > \\frac{1200}{9} = \\frac{400}{3} = 133.\\overline{3}\n   \\]\n3. **求最小整數張數**：<br>\n   因為 \\(x > 133.\\overline{3}\\) 且張數必須為正整數，故妮娜至少需印 **\\(134\\)** 張卡片。\n故選 (C)（或選項 [A] 對應的「134」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 200 230\" class=\"w-48 h-56 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Flyer Dark Slate Background with wavy bottom -->\n    <path d=\"M 12,10 L 188,10 L 188,212 Q 170,206 150,215 Q 130,222 110,212 Q 90,204 70,215 Q 50,224 30,212 Q 20,206 12,212 Z\" fill=\"#334155\"/>\n\n    <!-- Header Logo & Title -->\n    <g transform=\"translate(18, 16)\">\n      <!-- Logo icon (card printer sheet) -->\n      <rect x=\"2\" y=\"2\" width=\"22\" height=\"22\" fill=\"#ffffff\" rx=\"2\"/>\n      <path d=\"M 6,6 L 20,6 L 20,18 L 6,18 Z\" fill=\"#334155\"/>\n      <line x1=\"8\" y1=\"10\" x2=\"18\" y2=\"10\" stroke=\"#ffffff\" stroke-width=\"1.2\"/>\n      <line x1=\"8\" y1=\"14\" x2=\"15\" y2=\"14\" stroke=\"#ffffff\" stroke-width=\"1.2\"/>\n\n      <!-- Company Name -->\n      <text x=\"36\" y=\"20\" font-size=\"18\" font-weight=\"900\" fill=\"#ffffff\" letter-spacing=\"1\">萊克</text>\n      <text x=\"82\" y=\"12\" font-size=\"9\" font-weight=\"bold\" fill=\"#ffffff\">印刷</text>\n      <text x=\"82\" y=\"22\" font-size=\"9\" font-weight=\"bold\" fill=\"#ffffff\">公司</text>\n    </g>\n\n    <!-- White Inner Board -->\n    <path d=\"M 22,48 L 178,48 L 178,202 Q 150,195 120,204 Q 90,196 60,204 Q 40,198 22,202 Z\" fill=\"#ffffff\"/>\n\n    <!-- Section 1: 設計費 -->\n    <g transform=\"translate(26, 56)\">\n      <circle cx=\"6\" cy=\"11\" r=\"3\" fill=\"#0f172a\"/>\n      <!-- Badge: 設計費 -->\n      <rect x=\"14\" y=\"2\" width=\"46\" height=\"18\" rx=\"4\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <text x=\"37\" y=\"15\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">設計費</text>\n      <!-- 每款 -->\n      <rect x=\"64\" y=\"4\" width=\"24\" height=\"14\" rx=\"3\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"0.8\"/>\n      <text x=\"76\" y=\"14.5\" font-size=\"9\" font-weight=\"bold\" fill=\"#334155\" text-anchor=\"middle\">每款</text>\n      \n      <!-- Price 1000元 -->\n      <text x=\"74\" y=\"42\" font-size=\"22\" font-weight=\"900\" fill=\"#0f172a\" text-anchor=\"middle\">1000<tspan font-size=\"13\" font-weight=\"bold\" dx=\"2\">元</tspan></text>\n    </g>\n\n    <!-- Thin Divider -->\n    <line x1=\"28\" y1=\"114\" x2=\"172\" y2=\"114\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n\n    <!-- Section 2: 印刷費 -->\n    <g transform=\"translate(26, 122)\">\n      <circle cx=\"6\" cy=\"11\" r=\"3\" fill=\"#0f172a\"/>\n      <!-- Badge: 印刷費 -->\n      <rect x=\"14\" y=\"2\" width=\"46\" height=\"18\" rx=\"4\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n      <text x=\"37\" y=\"15\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">印刷費</text>\n      <!-- 每張 -->\n      <rect x=\"64\" y=\"4\" width=\"24\" height=\"14\" rx=\"3\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"0.8\"/>\n      <text x=\"76\" y=\"14.5\" font-size=\"9\" font-weight=\"bold\" fill=\"#334155\" text-anchor=\"middle\">每張</text>\n\n      <!-- Price 5元 -->\n      <text x=\"36\" y=\"52\" font-size=\"26\" font-weight=\"900\" fill=\"#0f172a\" text-anchor=\"middle\">5<tspan font-size=\"14\" font-weight=\"bold\" dx=\"3\">元</tspan></text>\n\n      <!-- Sample Cards Graphic on the right -->\n      <g transform=\"translate(90, 8)\">\n        <!-- Back Card -->\n        <rect x=\"10\" y=\"0\" width=\"34\" height=\"26\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"0.9\" transform=\"rotate(12 27 13)\"/>\n        <!-- Front Card 1 -->\n        <rect x=\"4\" y=\"10\" width=\"38\" height=\"28\" rx=\"2\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.1\" transform=\"rotate(-8 23 24)\"/>\n        <!-- Pattern on front card -->\n        <circle cx=\"16\" cy=\"24\" r=\"5\" fill=\"#94a3b8\"/>\n        <circle cx=\"28\" cy=\"28\" r=\"4\" fill=\"#64748b\"/>\n        <circle cx=\"24\" cy=\"18\" r=\"3\" fill=\"#cbd5e1\"/>\n      </g>\n    </g>\n  </svg>\n</div>\n"
        },
        {
          "id": "17-p2-14",
          "source": "108 會考第 12 題",
          "questionText": "阿慧在店內購買兩種蛋糕當伴手禮，右圖為蛋糕的價目表。已知阿慧購買 10 盒蛋糕，花費的金額不超過 2500 元。若他將蛋糕分給 75 位同事，每人至少能拿到一個蛋糕，則阿慧花多少元購買蛋糕？",
          "options": [
            {
              "text": "2450",
              "isCorrect": true
            },
            {
              "text": "2350",
              "isCorrect": false
            },
            {
              "text": "2250",
              "isCorrect": false
            },
            {
              "text": "2150",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **設未知數並建立不等式組**：<br>\n   設購買桂圓蛋糕 \\(x\\) 盒，則購買金棗蛋糕 \\((10 - x)\\) 盒（\\(x\\) 為整數且 \\(0 \\le x \\le 10\\)）。<br>\n   - **蛋糕總個數條件（至少 75 個）**：<br>\n     \\[\n     12x + 6(10 - x) \\ge 75 \\implies 12x + 60 - 6x \\ge 75 \\implies 6x \\ge 15 \\implies x \\ge 2.5\n     \\]\n   - **總花費金額條件（不超過 2500 元）**：<br>\n     \\[\n     350x + 200(10 - x) \\le 2500 \\implies 350x + 2000 - 200x \\le 2500 \\implies 150x \\le 500 \\implies x \\le 3.\\overline{3}\n     \\]\n2. **求解整數盒數 \\(x\\)**：<br>\n   由 \\(2.5 \\le x \\le 3.\\overline{3}\\) 且 \\(x\\) 為整數，可得唯一整數解：<br>\n   \\[\n   x = \\mathbf{3}\\text{ 盒}\n   \\]\n   因此阿慧買了桂圓蛋糕 3 盒、金棗蛋糕 \\(10 - 3 = 7\\) 盒。<br>\n3. **計算總花費**：<br>\n   \\[\n   3 \\times 350 + 7 \\times 200 = 1050 + 1400 = \\mathbf{2450}\\text{ 元}\n   \\]\n故選 (D)（或選項 [D] 對應的「2450」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 320 175\" class=\"w-full max-w-sm mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Outer Frame -->\n    <rect x=\"8\" y=\"6\" width=\"304\" height=\"162\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\" rx=\"4\"/>\n    <!-- Vertical Divider -->\n    <line x1=\"160\" y1=\"6\" x2=\"160\" y2=\"168\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n\n    <!-- ==================== Left Column: 桂圓蛋糕 ==================== -->\n    <text x=\"84\" y=\"26\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">桂圓蛋糕</text>\n\n    <!-- Gift Box Graphic (Left) -->\n    <g transform=\"translate(18, 32)\">\n      <!-- Main Box -->\n      <polygon points=\"10,25 90,12 122,24 42,38\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <polygon points=\"10,25 42,38 42,68 10,54\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <polygon points=\"42,38 122,24 122,54 42,68\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <!-- Open Lid Arcs -->\n      <path d=\"M 10,25 Q 40,-6 90,12\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <path d=\"M 42,38 Q 72,8 122,24\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <!-- Window cutouts on front of box -->\n      <rect x=\"18\" y=\"38\" width=\"10\" height=\"10\" rx=\"2\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <rect x=\"28\" y=\"42\" width=\"10\" height=\"10\" rx=\"2\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <!-- Cupcakes in front of box -->\n      \n    <g transform=\"translate(96, 68) scale(0.75)\">\n      <!-- Cup base with ridges -->\n      <polygon points=\"-9,0 9,0 7,14 -7,14\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <line x1=\"-4\" y1=\"0\" x2=\"-3\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n      <line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n      <line x1=\"4\" y1=\"0\" x2=\"3\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n      <!-- Muffin top dome -->\n      <path d=\"M -11,0 C -13,-12 13,-12 11,0 Z\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n      <!-- Nut / chocolate chips -->\n      <circle cx=\"-4\" cy=\"-5\" r=\"1\" fill=\"#0f172a\"/>\n      <circle cx=\"3\" cy=\"-6\" r=\"1\" fill=\"#0f172a\"/>\n      <circle cx=\"0\" cy=\"-2\" r=\"1\" fill=\"#0f172a\"/>\n      <circle cx=\"-2\" cy=\"-8\" r=\"1\" fill=\"#0f172a\"/>\n    </g>\n  \n      \n    <g transform=\"translate(116, 64) scale(0.75)\">\n      <!-- Cup base with ridges -->\n      <polygon points=\"-9,0 9,0 7,14 -7,14\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <line x1=\"-4\" y1=\"0\" x2=\"-3\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n      <line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n      <line x1=\"4\" y1=\"0\" x2=\"3\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n      <!-- Muffin top dome -->\n      <path d=\"M -11,0 C -13,-12 13,-12 11,0 Z\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n      <!-- Nut / chocolate chips -->\n      <circle cx=\"-4\" cy=\"-5\" r=\"1\" fill=\"#0f172a\"/>\n      <circle cx=\"3\" cy=\"-6\" r=\"1\" fill=\"#0f172a\"/>\n      <circle cx=\"0\" cy=\"-2\" r=\"1\" fill=\"#0f172a\"/>\n      <circle cx=\"-2\" cy=\"-8\" r=\"1\" fill=\"#0f172a\"/>\n    </g>\n  \n    </g>\n\n    <!-- Pricing (Left) -->\n    <text x=\"84\" y=\"132\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">一盒 <tspan font-size=\"14\" font-weight=\"900\">12</tspan> 個</text>\n    <text x=\"84\" y=\"152\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">售價 <tspan font-size=\"14\" font-weight=\"900\">350</tspan> 元</text>\n\n    <!-- ==================== Right Column: 金棗蛋糕 ==================== -->\n    <text x=\"240\" y=\"26\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">金棗蛋糕</text>\n\n    <!-- Gift Box Graphic (Right) -->\n    <g transform=\"translate(174, 32)\">\n      <!-- Main Box -->\n      <polygon points=\"10,26 82,14 114,24 42,38\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <polygon points=\"10,26 42,38 42,66 10,53\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <polygon points=\"42,38 114,24 114,52 42,66\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <!-- Handle -->\n      <path d=\"M 28,15 Q 60,0 90,8\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <!-- Window cutouts -->\n      <rect x=\"18\" y=\"38\" width=\"9\" height=\"9\" rx=\"2\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <rect x=\"27\" y=\"41\" width=\"9\" height=\"9\" rx=\"2\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"0.8\"/>\n      <!-- Cupcakes in front of box -->\n      \n    <g transform=\"translate(90, 68) scale(0.75)\">\n      <!-- Cup base with ridges -->\n      <polygon points=\"-9,0 9,0 7,14 -7,14\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <line x1=\"-4\" y1=\"0\" x2=\"-3\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n      <line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n      <line x1=\"4\" y1=\"0\" x2=\"3\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n      <!-- Muffin top dome -->\n      <path d=\"M -11,0 C -13,-12 13,-12 11,0 Z\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n      <!-- Nut / chocolate chips -->\n      <circle cx=\"-4\" cy=\"-5\" r=\"1\" fill=\"#0f172a\"/>\n      <circle cx=\"3\" cy=\"-6\" r=\"1\" fill=\"#0f172a\"/>\n      <circle cx=\"0\" cy=\"-2\" r=\"1\" fill=\"#0f172a\"/>\n      <circle cx=\"-2\" cy=\"-8\" r=\"1\" fill=\"#0f172a\"/>\n    </g>\n  \n      \n    <g transform=\"translate(110, 64) scale(0.75)\">\n      <!-- Cup base with ridges -->\n      <polygon points=\"-9,0 9,0 7,14 -7,14\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <line x1=\"-4\" y1=\"0\" x2=\"-3\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n      <line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n      <line x1=\"4\" y1=\"0\" x2=\"3\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n      <!-- Muffin top dome -->\n      <path d=\"M -11,0 C -13,-12 13,-12 11,0 Z\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n      <!-- Nut / chocolate chips -->\n      <circle cx=\"-4\" cy=\"-5\" r=\"1\" fill=\"#0f172a\"/>\n      <circle cx=\"3\" cy=\"-6\" r=\"1\" fill=\"#0f172a\"/>\n      <circle cx=\"0\" cy=\"-2\" r=\"1\" fill=\"#0f172a\"/>\n      <circle cx=\"-2\" cy=\"-8\" r=\"1\" fill=\"#0f172a\"/>\n    </g>\n  \n    </g>\n\n    <!-- Pricing (Right) -->\n    <text x=\"240\" y=\"132\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">一盒 <tspan font-size=\"14\" font-weight=\"900\">6</tspan> 個</text>\n    <text x=\"240\" y=\"152\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">售價 <tspan font-size=\"14\" font-weight=\"900\">200</tspan> 元</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "17-p2-15",
          "source": "112 會考第 11 題",
          "questionText": "業者販售含咖啡因飲料時通常會以紅、黃、綠三色來標示每杯飲料的咖啡因含量，各顏色的意義如表(一)所示。我國建議每位成人一日的咖啡因攝取量不超過 300 毫克，歐盟則建議一日不超過 400 毫克。表(二)為某商店美式咖啡的容量及咖啡因含量標示，已知該店美式咖啡每毫升的咖啡因含量相同，判斷一位成人一日喝 2 杯該店中杯的美式咖啡，其咖啡因攝取量是否符合我國或歐盟的建議？",
          "options": [
            {
              "text": "不符合我國，符合歐盟",
              "isCorrect": true
            },
            {
              "text": "符合我國也符合歐盟",
              "isCorrect": false
            },
            {
              "text": "不符合我國也不符合歐盟",
              "isCorrect": false
            },
            {
              "text": "符合我國，不符合歐盟",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **依表(一)與表(二)建立咖啡因含量不等式**：<br>\n   設每毫升美式咖啡含咖啡因 \\(x\\) 毫克。<br>\n   - 中杯（360 毫升）標示黃色：\\(100 < 360x \\le 200 \\implies \\frac{5}{18} < x \\le \\frac{5}{9}\\)<br>\n   - 大杯（480 毫升）標示紅色：\\(480x > 200 \\implies x > \\frac{200}{480} = \\frac{5}{12}\\)<br>\n   綜合兩式可得：\\(\\frac{5}{12} < x \\le \\frac{5}{9}\\)。<br>\n2. **計算一日喝 2 杯中杯（共 \\(2 \\times 360 = 720\\) 毫升）的咖啡因攝取量**：<br>\n   \\[\n   720 \\times \\frac{5}{12} < 720x \\le 720 \\times \\frac{5}{9}\n   \\]\n   \\[\n   \\mathbf{300 < 720x \\le 400}\\text{ 毫克}\n   \\]\n3. **判斷是否符合攝取建議**：<br>\n   - **我國建議（\\(\\le 300\\) 毫克）**：因為攝取量 \\(> 300\\) 毫克，所以 **不符合我國建議**。<br>\n   - **歐盟建議（\\(\\le 400\\) 毫克）**：因為攝取量 \\(\\le 400\\) 毫克，所以 **符合歐盟建議**。<br>\n故選 (D)（或選項 [B] 對應的「不符合我國，符合歐盟」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 450 140\" class=\"w-full max-w-xl mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- ==================== Table (一) ==================== -->\n    <text x=\"130\" y=\"14\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">表 ( 一 )</text>\n    \n    <!-- Table 1 Outer Frame -->\n    <rect x=\"10\" y=\"20\" width=\"240\" height=\"110\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <!-- Horizontal Dividers -->\n    <line x1=\"10\" y1=\"45\" x2=\"250\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"10\" y1=\"67\" x2=\"250\" y2=\"67\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"10\" y1=\"105\" x2=\"250\" y2=\"105\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <!-- Vertical Divider -->\n    <line x1=\"100\" y1=\"20\" x2=\"100\" y2=\"130\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <!-- Table 1 Header -->\n    <text x=\"55\" y=\"37\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">咖啡因含量標示</text>\n    <text x=\"175\" y=\"37\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">咖啡因含量</text>\n\n    <!-- Table 1 Rows -->\n    <text x=\"55\" y=\"59\" font-size=\"11\" font-weight=\"bold\" fill=\"#be123c\" text-anchor=\"middle\">紅色</text>\n    <text x=\"110\" y=\"59\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">超過 200 毫克</text>\n\n    <text x=\"55\" y=\"89\" font-size=\"11\" font-weight=\"bold\" fill=\"#b45309\" text-anchor=\"middle\">黃色</text>\n    <text x=\"110\" y=\"80\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\">超過 100 毫克，</text>\n    <text x=\"110\" y=\"96\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\">但不超過 200 毫克</text>\n\n    <text x=\"55\" y=\"121\" font-size=\"11\" font-weight=\"bold\" fill=\"#15803d\" text-anchor=\"middle\">綠色</text>\n    <text x=\"110\" y=\"121\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">不超過 100 毫克</text>\n\n    <!-- ==================== Table (二) ==================== -->\n    <text x=\"352\" y=\"14\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">表 ( 二 )</text>\n\n    <!-- Table 2 Outer Frame -->\n    <rect x=\"265\" y=\"20\" width=\"175\" height=\"72\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <!-- Horizontal Dividers -->\n    <line x1=\"265\" y1=\"44\" x2=\"440\" y2=\"44\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"265\" y1=\"68\" x2=\"440\" y2=\"68\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <!-- Vertical Dividers -->\n    <line x1=\"298\" y1=\"44\" x2=\"298\" y2=\"92\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"352\" y1=\"20\" x2=\"352\" y2=\"92\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <!-- Table 2 Header -->\n    <text x=\"308\" y=\"36\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">容量</text>\n    <text x=\"396\" y=\"36\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">咖啡因含量標示</text>\n\n    <!-- Table 2 Rows -->\n    <text x=\"281\" y=\"60\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">中杯</text>\n    <text x=\"325\" y=\"60\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">360毫升</text>\n    <text x=\"396\" y=\"60\" font-size=\"11\" font-weight=\"bold\" fill=\"#b45309\" text-anchor=\"middle\">黃色</text>\n\n    <text x=\"281\" y=\"84\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">大杯</text>\n    <text x=\"325\" y=\"84\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">480毫升</text>\n    <text x=\"396\" y=\"84\" font-size=\"11\" font-weight=\"bold\" fill=\"#be123c\" text-anchor=\"middle\">紅色</text>\n  </svg>\n</div>\n"
        }
      ]
    }
  ]
};