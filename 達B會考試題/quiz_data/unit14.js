module.exports = {
  "unitId": "14",
  "unitName": "14-簡單平面圖形",
  "bookInfo": "第四冊第 3 章",
  "novelTheme": "笑傲江湖 (明代·獨孤九劍·吸星大法)",
  "levels": [
    {
      "levelId": "14-exam",
      "levelName": "歷屆會考精選",
      "questions": [
        {
          "id": "14-exam-1",
          "source": "111會考(補) 第三題",
          "questionText": "已知下列四個三角形中有一個不是正三角形，根據圖中標示的邊長與角度，判斷哪一個不是正三角形？",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto\">\n    <!-- (A) -->\n    <div class=\"p-3 bg-white rounded-xl border border-slate-200 text-center shadow-sm\">\n      <div class=\"font-bold text-slate-800 text-sm mb-1\">(A)</div>\n      <svg viewBox=\"0 0 100 85\" class=\"w-24 h-20 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <polygon points=\"50,16 18,72 82,72\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <!-- Top angle arc 60 deg -->\n        <path d=\"M 45,25 A 10 10 0 0 0 55,25\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n        <text x=\"50\" y=\"36\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">60°</text>\n        <!-- Side lengths 3 -->\n        <text x=\"24\" y=\"44\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">3</text>\n        <text x=\"70\" y=\"44\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">3</text>\n      </svg>\n    </div>\n\n    <!-- (B) -->\n    <div class=\"p-3 bg-white rounded-xl border border-slate-200 text-center shadow-sm\">\n      <div class=\"font-bold text-slate-800 text-sm mb-1\">(B)</div>\n      <svg viewBox=\"0 0 100 85\" class=\"w-24 h-20 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <polygon points=\"50,16 18,72 82,72\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <!-- Left angle arc 60 deg -->\n        <path d=\"M 27,72 A 10 10 0 0 0 23,63\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n        <text x=\"34\" y=\"67\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">60°</text>\n        <!-- Right angle arc 60 deg -->\n        <path d=\"M 73,72 A 10 10 0 0 1 77,63\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n        <text x=\"66\" y=\"67\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"end\">60°</text>\n      </svg>\n    </div>\n\n    <!-- (C) -->\n    <div class=\"p-3 bg-white rounded-xl border border-slate-200 text-center shadow-sm\">\n      <div class=\"font-bold text-slate-800 text-sm mb-1\">(C)</div>\n      <svg viewBox=\"0 0 100 85\" class=\"w-24 h-20 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <polygon points=\"50,16 18,72 82,72\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <!-- Top angle arc 60 deg -->\n        <path d=\"M 45,25 A 10 10 0 0 0 55,25\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n        <text x=\"50\" y=\"36\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">60°</text>\n        <!-- Left angle arc 60 deg -->\n        <path d=\"M 27,72 A 10 10 0 0 0 23,63\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n        <text x=\"34\" y=\"67\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">60°</text>\n      </svg>\n    </div>\n\n    <!-- (D) -->\n    <div class=\"p-3 bg-white rounded-xl border border-slate-200 text-center shadow-sm\">\n      <div class=\"font-bold text-slate-800 text-sm mb-1\">(D)</div>\n      <svg viewBox=\"0 0 100 85\" class=\"w-24 h-20 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <polygon points=\"50,16 18,72 82,72\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <!-- Left angle arc 60 deg -->\n        <path d=\"M 27,72 A 10 10 0 0 0 23,63\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n        <text x=\"34\" y=\"67\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">60°</text>\n        <!-- Right side length 3 with measurement arcs -->\n        <path d=\"M 50,16 Q 64,24 64,30\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1\"/>\n        <path d=\"M 82,72 Q 80,60 76,54\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1\"/>\n        <text x=\"72\" y=\"44\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">3</text>\n      </svg>\n    </div>\n  </div>\n</div>\n",
          "options": [
            {
              "text": "(D)",
              "isCorrect": true
            },
            {
              "text": "(B)",
              "isCorrect": false
            },
            {
              "text": "(A)",
              "isCorrect": false
            },
            {
              "text": "(C)",
              "isCorrect": false
            }
          ],
          "explanation": "\n由各圖形給定的條件判斷是否為正三角形：<br>\n- **(A)** 兩腰長皆為 3（等腰三角形）且頂角為 \\(60^\\circ\\)，底角為 \\((180^\\circ - 60^\\circ) \\div 2 = 60^\\circ\\)，三個內角皆為 \\(60^\\circ\\)，**必為正三角形**。<br>\n- **(B)** 兩底角皆為 \\(60^\\circ\\)，頂角為 \\(180^\\circ - 60^\\circ - 60^\\circ = 60^\\circ\\)，三個內角皆為 \\(60^\\circ\\)，**必為正三角形**。<br>\n- **(C)** 頂角為 \\(60^\\circ\\) 且一底角為 \\(60^\\circ\\)，另一底角亦為 \\(60^\\circ\\)，**必為正三角形**。<br>\n- **(D)** 僅給出一底角 \\(60^\\circ\\) 及其對邊長度 3（其餘角度與邊長皆未確定），條件不足，**不一定為正三角形**。<br>\n故選 (D)（或選項 [C] 對應的「(D)」）。\n"
        },
        {
          "id": "14-exam-2",
          "source": "112會考 第八題",
          "questionText": "如圖(三)，梯形 \\(ABCD\\) 中，\\(\\overline{AD} // \\overline{BC}\\)。若 \\(\\angle ADC = 140^\\circ\\)，且 \\(\\overline{BD} \\perp \\overline{CD}\\)，則 \\(\\angle DBC\\) 的度數為何？",
          "options": [
            {
              "text": "30°",
              "isCorrect": false
            },
            {
              "text": "40°",
              "isCorrect": false
            },
            {
              "text": "50°",
              "isCorrect": true
            },
            {
              "text": "60°",
              "isCorrect": false
            }
          ],
          "explanation": "因為 \\(\\overline{BD} \\perp \\overline{CD}\\)，所以 \\(\\angle BDC = 90^\\circ\\)。\\(\\angle ADB = \\angle ADC - \\angle BDC = 140^\\circ - 90^\\circ = 50^\\circ\\)。由 \\(\\overline{AD} // \\overline{BC}\\) 內錯角相等可得 \\(\\angle DBC = \\angle ADB = 50^\\circ\\)。故選 (C)。",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【圖(三) 梯形 \\(ABCD\\)】</div>\n  <svg viewBox=\"0 0 240 120\" class=\"w-56 h-28 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Trapezoid vertices: A(80, 20), D(150, 20), B(30, 95), C(210, 95) -->\n    <polygon points=\"80,20 150,20 210,95 30,95\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"2\"/>\n    <!-- Diagonal BD -->\n    <line x1=\"30\" y1=\"95\" x2=\"150\" y2=\"20\" stroke=\"#be123c\" stroke-width=\"2\"/>\n    <!-- Right angle symbol on angle BDC: at (150, 20) between DB and DC -->\n    <path d=\"M 140,26 L 146,36 L 156,30\" fill=\"none\" stroke=\"#be123c\" stroke-width=\"1.5\"/>\n    <!-- Labels -->\n    <text x=\"75\" y=\"15\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">A</text>\n    <text x=\"155\" y=\"15\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">D</text>\n    <text x=\"18\" y=\"100\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">B</text>\n    <text x=\"215\" y=\"100\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">C</text>\n    <!-- Angle ADC label -->\n    <text x=\"125\" y=\"32\" font-size=\"9\" font-weight=\"bold\" fill=\"#b45309\">140°</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "14-exam-3",
          "source": "112會考大陸考場 第七題",
          "questionText": "圖(二)中有 \\(\\triangle ABC\\) 與 \\(\\triangle ACD\\)，且這兩個三角形全等。若 \\(\\overline{AB} \\ne \\overline{AD}\\)，\\(\\overline{AD} > \\overline{CD}\\)，則下列邊長大小關係何者正確？",
          "options": [
            {
              "text": "\\(\\overline{AB} > \\overline{BC}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\overline{AB} < \\overline{BC}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\overline{AB} > \\overline{CD}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\overline{AB} < \\overline{CD}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "因為 \\(\\triangle ABC \\cong \\triangle ADC\\)，對應邊 \\(\\overline{AB} = \\overline{AD}\\) 且 \\(\\overline{BC} = \\overline{CD}\\)。已知 \\(\\overline{AD} > \\overline{CD}\\)，故 \\(\\overline{AB} > \\overline{BC}\\)。故選 (A)。",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【圖(二) 全等三角形 \\(\\triangle ABC \\cong \\triangle ACD\\)】</div>\n  <svg viewBox=\"0 0 200 130\" class=\"w-48 h-32 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Kite shape: A(100, 15), B(45, 65), C(100, 115), D(155, 65) -->\n    <polygon points=\"100,15 45,65 100,115 155,65\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n    <line x1=\"100\" y1=\"15\" x2=\"100\" y2=\"115\" stroke=\"#be123c\" stroke-width=\"1.5\" stroke-dasharray=\"3,3\"/>\n    <text x=\"100\" y=\"10\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">A</text>\n    <text x=\"32\" y=\"68\" font-size=\"11\" font-weight=\"bold\">B</text>\n    <text x=\"100\" y=\"127\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">C</text>\n    <text x=\"162\" y=\"68\" font-size=\"11\" font-weight=\"bold\">D</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "14-exam-4",
          "source": "114會考 第五題",
          "questionText": "如圖(二)，\\(\\triangle ABC\\) 中有 \\(\\overline{AD}\\)，\\(D\\) 點在 \\(\\overline{BC}\\) 上。根據圖中標示的度數（\\(\\angle BAC = p + 30^\\circ, \\angle B = q, \\angle C = 70^\\circ, \\angle ADC = r\\)），求 \\(p + q + r\\) 之值是多少？",
          "options": [
            {
              "text": "140",
              "isCorrect": false
            },
            {
              "text": "150",
              "isCorrect": false
            },
            {
              "text": "160",
              "isCorrect": true
            },
            {
              "text": "180",
              "isCorrect": false
            }
          ],
          "explanation": "在 \\(\\triangle ABC\\) 中：\\((p + 30) + q + 70 = 180 \\implies p + q = 80\\)。在 \\(\\triangle ADC\\) 中：\\(r = 180 - 30 - 70 = 80\\)。因此 \\(p + q + r = 80 + 80 = 160\\)。故選 (C)。",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【圖(二) \\(\\triangle ABC\\) 與線段 \\(\\overline{AD}\\)】</div>\n  <svg viewBox=\"0 0 220 130\" class=\"w-52 h-32 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <polygon points=\"110,15 30,110 190,110\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"2\"/>\n    <line x1=\"110\" y1=\"15\" x2=\"95\" y2=\"110\" stroke=\"#be123c\" stroke-width=\"1.8\"/>\n    <text x=\"110\" y=\"10\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">A</text>\n    <text x=\"18\" y=\"115\" font-size=\"11\" font-weight=\"bold\">B</text>\n    <text x=\"92\" y=\"124\" font-size=\"11\" font-weight=\"bold\">D</text>\n    <text x=\"195\" y=\"115\" font-size=\"11\" font-weight=\"bold\">C</text>\n    <text x=\"100\" y=\"45\" font-size=\"9\" fill=\"#78350f\">p</text>\n    <text x=\"120\" y=\"45\" font-size=\"9\" fill=\"#78350f\">30°</text>\n    <text x=\"45\" y=\"105\" font-size=\"9\" fill=\"#78350f\">q</text>\n    <text x=\"160\" y=\"105\" font-size=\"9\" fill=\"#78350f\">70°</text>\n    <text x=\"105\" y=\"102\" font-size=\"9\" fill=\"#be123c\">r</text>\n  </svg>\n</div>\n"
        }
      ]
    },
    {
      "levelId": "14-practice-1",
      "levelName": "練功房 1：三角形的內角與外角",
      "questions": [
        {
          "id": "14-p1-1",
          "source": "99 基測 II 第 4 題",
          "questionText": "圖是 \\(D、E、F、G\\) 四點在 \\(\\triangle ABC\\) 邊上的位置圖。根據圖中的符號和數據（\\(\\angle A = 85^\\circ, \\angle B = 65^\\circ, \\angle C = 75^\\circ\\) 等），求 \\(x + y\\) 之值為何？",
          "options": [
            {
              "text": "110",
              "isCorrect": false
            },
            {
              "text": "120",
              "isCorrect": true
            },
            {
              "text": "160",
              "isCorrect": false
            },
            {
              "text": "165",
              "isCorrect": false
            }
          ],
          "explanation": "\n在 \\(\\triangle ABC\\) 中，\\(\\angle A = 180^\\circ - 65^\\circ - 75^\\circ = 40^\\circ\\)。<br>\n在 \\(\\triangle ADF\\) 中，\\(x = 180^\\circ - \\angle A - 85^\\circ = 180^\\circ - 40^\\circ - 85^\\circ = 55\\)。<br>\n在 \\(\\triangle AEG\\) 中，\\(y = 180^\\circ - \\angle A - 75^\\circ = 180^\\circ - 40^\\circ - 75^\\circ = 65\\)。<br>\n因此 \\(x + y = 55 + 65 = 120\\)。故選 (B)。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【99 基測 II 第 4 題 圖示】</div>\n  <svg viewBox=\"0 0 200 200\" class=\"w-48 h-48 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Triangle ABC: A(100, 20), B(45, 180), C(155, 180) -->\n    <polygon points=\"100,20 45,180 155,180\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"2\"/>\n    \n    <!-- Transversal line 1: DF -->\n    <!-- D on AB around (78, 84), F on AC around (122, 84) -->\n    <line x1=\"78\" y1=\"84\" x2=\"122\" y2=\"76\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n\n    <!-- Transversal line 2: EG -->\n    <!-- E on AB around (62, 130), G on AC around (138, 134) -->\n    <line x1=\"62\" y1=\"130\" x2=\"138\" y2=\"134\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n\n    <!-- Vertex Labels -->\n    <text x=\"100\" y=\"14\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">A</text>\n    <text x=\"35\" y=\"190\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">B</text>\n    <text x=\"160\" y=\"190\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">C</text>\n    <text x=\"65\" y=\"86\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">D</text>\n    <text x=\"50\" y=\"133\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">E</text>\n    <text x=\"127\" y=\"78\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">F</text>\n    <text x=\"144\" y=\"136\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">G</text>\n\n    <!-- Angle Labels and Values -->\n    <!-- Angle at D inside triangle ADF: x° -->\n    <text x=\"83\" y=\"79\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\">x°</text>\n    <!-- Angle at F inside triangle ADF: 85° -->\n    <text x=\"105\" y=\"72\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\">85°</text>\n    <!-- Angle at E inside triangle DEG: 75° -->\n    <text x=\"68\" y=\"125\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\">75°</text>\n    <!-- Angle at G inside triangle FEG: y° -->\n    <text x=\"125\" y=\"129\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\">y°</text>\n    <!-- Angle at B: 65° -->\n    <text x=\"54\" y=\"174\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\">65°</text>\n    <!-- Angle at C: 75° -->\n    <text x=\"136\" y=\"174\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\">75°</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "14-p1-2",
          "source": "100 基測 II 第 20 題",
          "questionText": "若鈍角三角形 \\(ABC\\) 中，\\(\\angle A = 27^\\circ\\)，則下列何者不可能是 \\(\\angle B\\) 的度數？",
          "options": [
            {
              "text": "37°",
              "isCorrect": false
            },
            {
              "text": "57°",
              "isCorrect": false
            },
            {
              "text": "77°",
              "isCorrect": true
            },
            {
              "text": "97°",
              "isCorrect": false
            }
          ],
          "explanation": "若 \\(\\angle B = 77^\\circ\\)，則 \\(\\angle C = 180^\\circ - 27^\\circ - 77^\\circ = 76^\\circ\\)，三個角皆小於 90° 成為銳角三角形，與鈍角三角形矛盾。故選 (C)。"
        },
        {
          "id": "14-p1-3",
          "source": "93 基測 I 第 13 題",
          "questionText": "有兩個直角三角形 \\(ABC、BDE\\)，三內角分別為 30°-60°-90°、45°-45°-90°。已知 \\(\\overline{BD} = \\overline{BC}\\)，求 \\(\\angle DEC = ?\\)",
          "options": [
            {
              "text": "90°",
              "isCorrect": false
            },
            {
              "text": "105°",
              "isCorrect": true
            },
            {
              "text": "135°",
              "isCorrect": false
            },
            {
              "text": "150°",
              "isCorrect": false
            }
          ],
          "explanation": "\n在 \\(\\triangle ABC\\) 中：\\(\\angle C = 90^\\circ, \\angle A = 30^\\circ \\implies \\angle ABC = 60^\\circ\\)。<br>\n在等腰直角 \\(\\triangle BDE\\) 中：\\(\\angle DBE = 90^\\circ, BD = BE \\implies \\angle BED = 45^\\circ\\)。<br>\n因為 \\(\\overline{BE} = \\overline{BD} = \\overline{BC}\\)，且 \\(\\angle EBC = 60^\\circ\\)，所以 \\(\\triangle BCE\\) 為正三角形 \\(\\implies \\angle BEC = 60^\\circ\\)。<br>\n因此 \\(\\angle DEC = \\angle BED + \\angle BEC = 45^\\circ + 60^\\circ = 105^\\circ\\)。故選 (B)。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【93 基測 I 第 13 題 圖示】</div>\n  <svg viewBox=\"0 0 220 140\" class=\"w-56 h-36 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Triangle ABC: Right angle at C(150, 115), A(150, 20), B(95, 115) -->\n    <!-- Hypotenuse AB connects (95, 115) to (150, 20) -->\n    <!-- Point E on AB around (120, 68) -->\n    <!-- Triangle BDE: Right angle at B(95, 115) between BD and BE(along AB) -->\n    <!-- D is at (45, 90) -->\n    \n    <!-- Triangle ABC edges -->\n    <line x1=\"150\" y1=\"20\" x2=\"150\" y2=\"115\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <line x1=\"95\" y1=\"115\" x2=\"150\" y2=\"115\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <line x1=\"150\" y1=\"20\" x2=\"95\" y2=\"115\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n\n    <!-- Triangle BDE edges -->\n    <line x1=\"95\" y1=\"115\" x2=\"45\" y2=\"90\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <line x1=\"45\" y1=\"90\" x2=\"120\" y2=\"68\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n\n    <!-- Dashed line EC -->\n    <line x1=\"120\" y1=\"68\" x2=\"150\" y2=\"115\" stroke=\"#be123c\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\"/>\n\n    <!-- Right angle symbols -->\n    <!-- At C -->\n    <path d=\"M 142,115 L 142,107 L 150,107\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.2\"/>\n    <!-- At B -->\n    <path d=\"M 88,103 L 95,90 L 102,102\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.2\"/>\n\n    <!-- Vertex Labels -->\n    <text x=\"150\" y=\"14\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">A</text>\n    <text x=\"157\" y=\"122\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">C</text>\n    <text x=\"92\" y=\"130\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">B</text>\n    <text x=\"108\" y=\"65\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">E</text>\n    <text x=\"32\" y=\"93\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">D</text>\n\n    <!-- Angle Labels -->\n    <!-- Angle A = 30° -->\n    <path d=\"M 150,38 A 18 18 0 0 1 141,35\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n    <text x=\"135\" y=\"42\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">30°</text>\n\n    <!-- Angle D = 45° -->\n    <path d=\"M 60,95 A 16 16 0 0 0 60,86\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n    <text x=\"63\" y=\"93\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">45°</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "14-p1-4",
          "source": "108 會考第 15 題",
          "questionText": "如右圖，\\(\\triangle ABC\\) 中，\\(\\overline{AC} = \\overline{BC} < \\overline{AB}\\)。若 \\(\\angle 1、\\angle 2\\) 分別為 \\(\\angle ABC、\\angle ACB\\) 的外角，則下列角度關係何者正確？",
          "options": [
            {
              "text": "\\(\\angle 1 < \\angle 2\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\angle 1 = \\angle 2\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\angle A + \\angle 2 < 180^\\circ\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\angle A + \\angle 1 > 180^\\circ\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\overline{AC} = \\overline{BC} < \\overline{AB} \\implies \\angle A = \\angle B < \\angle C\\)。外角 \\(\\angle 2 = 180^\\circ - \\angle C\\)。因此 \\(\\angle A + \\angle 2 = \\angle A + 180^\\circ - \\angle C = 180^\\circ - (\\angle C - \\angle A) < 180^\\circ\\)。故選 (C)。",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 180 120\" class=\"w-44 h-28 mx-auto\">\n    <polygon points=\"90,20 40,95 140,95\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n    <!-- Extensions for exterior angles -->\n    <line x1=\"140\" y1=\"95\" x2=\"175\" y2=\"95\" stroke=\"#64748b\" stroke-width=\"1.5\" stroke-dasharray=\"2,2\"/>\n    <line x1=\"40\" y1=\"95\" x2=\"90\" y2=\"20\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n    <line x1=\"90\" y1=\"20\" x2=\"115\" y2=\"-10\" stroke=\"#64748b\" stroke-width=\"1.5\" stroke-dasharray=\"2,2\"/>\n    <text x=\"90\" y=\"15\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\">C</text>\n    <text x=\"28\" y=\"100\" font-size=\"10\" font-weight=\"bold\">A</text>\n    <text x=\"142\" y=\"108\" font-size=\"10\" font-weight=\"bold\">B</text>\n    <text x=\"150\" y=\"90\" font-size=\"9\" font-weight=\"bold\" fill=\"#be123c\">∠1</text>\n    <text x=\"102\" y=\"15\" font-size=\"9\" font-weight=\"bold\" fill=\"#be123c\">∠2</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "14-p1-5",
          "source": "102 試辦會考 II 第 5 題",
          "questionText": "如圖(二)，三直線圍成一個三邊均不等長的銳角三角形 \\(ABC\\)。根據圖中各角度的位置，判斷下列關係何者正確？",
          "options": [
            {
              "text": "\\(\\angle 1 + \\angle 3 > 90^\\circ\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\angle 3 + \\angle 5 < 90^\\circ\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\angle 4 = \\angle 1 + \\angle 2\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\angle 5 = \\angle 1 + \\angle 3\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\n\\(\\triangle ABC\\) 為銳角三角形，三內角均小於 \\(90^\\circ\\)，即 \\(\\angle 1 < 90^\\circ, \\angle 2 < 90^\\circ, \\angle 3 < 90^\\circ\\)。<br>\n因為三角形內角和為 \\(180^\\circ\\)，所以 \\(\\angle 1 + \\angle 2 + \\angle 3 = 180^\\circ \\implies \\angle 1 + \\angle 3 = 180^\\circ - \\angle 2\\)。<br>\n已知 \\(\\angle 2 < 90^\\circ\\)，故 \\(\\angle 1 + \\angle 3 = 180^\\circ - \\angle 2 > 180^\\circ - 90^\\circ = 90^\\circ\\)。<br>\n因此關係式 \\(\\angle 1 + \\angle 3 > 90^\\circ\\) 正確。故選 (A)。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【圖(二) 銳角三角形 \\(ABC\\) 與角 1、2、3、4、5】</div>\n  <svg viewBox=\"0 0 220 160\" class=\"w-56 h-40 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Extended line AB: from (25, 150) to (115, 10) -->\n    <line x1=\"25\" y1=\"150\" x2=\"115\" y2=\"10\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    \n    <!-- Extended line AC: from (75, 10) to (175, 150) -->\n    <line x1=\"75\" y1=\"10\" x2=\"175\" y2=\"150\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n\n    <!-- Extended line BC: from (15, 118) to (195, 118) -->\n    <line x1=\"15\" y1=\"118\" x2=\"195\" y2=\"118\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n\n    <!-- Vertices -->\n    <!-- A at (95, 41) -->\n    <text x=\"82\" y=\"38\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">A</text>\n    <!-- B at (51, 118) -->\n    <text x=\"54\" y=\"136\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">B</text>\n    <!-- C at (152, 118) -->\n    <text x=\"160\" y=\"112\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">C</text>\n\n    <!-- Angle Labels -->\n    <!-- Angle 1: Interior angle at A -->\n    <text x=\"92\" y=\"58\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">1</text>\n\n    <!-- Angle 2: Interior angle at B -->\n    <text x=\"63\" y=\"113\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">2</text>\n\n    <!-- Angle 3: Interior angle at C -->\n    <text x=\"140\" y=\"113\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">3</text>\n\n    <!-- Angle 4: Exterior angle at B (upper left) -->\n    <text x=\"36\" y=\"110\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">4</text>\n\n    <!-- Angle 5: Exterior angle at B (lower left) -->\n    <text x=\"28\" y=\"134\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">5</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "14-p1-6",
          "source": "92 基測 I 第 5 題",
          "questionText": "右圖是 \\(A、B\\) 兩片木板放在地面上的情形。圖中 \\(\\angle 1、\\angle 2\\) 分別為 \\(A、B\\) 兩木板與地面的夾角，\\(\\angle 3\\) 是兩木板間的夾角。若 \\(\\angle 3 = 110^\\circ\\)，則 \\(\\angle 2 - \\angle 1 = ?\\)",
          "options": [
            {
              "text": "55°",
              "isCorrect": false
            },
            {
              "text": "70°",
              "isCorrect": true
            },
            {
              "text": "90°",
              "isCorrect": false
            },
            {
              "text": "110°",
              "isCorrect": false
            }
          ],
          "explanation": "三角形外角定理：\\(\\angle 2 = \\angle 1 + (180^\\circ - 110^\\circ) = \\angle 1 + 70^\\circ \\implies \\angle 2 - \\angle 1 = 70^\\circ\\)。故選 (B)。",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【92 基測 I 第 5 題 圖示】</div>\n  <svg viewBox=\"0 0 240 120\" class=\"w-60 h-30 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Ground line -->\n    <line x1=\"20\" y1=\"95\" x2=\"220\" y2=\"95\" stroke=\"#334155\" stroke-width=\"2\"/>\n    <text x=\"195\" y=\"90\" font-size=\"9\" font-weight=\"bold\" fill=\"#475569\">地面</text>\n\n    <!-- Board A: from (50, 95) to (130, 12) -->\n    <line x1=\"50\" y1=\"95\" x2=\"130\" y2=\"12\" stroke=\"#1e293b\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n\n    <!-- Board B: from (90, 53.5) to (150, 95) -->\n    <line x1=\"90\" y1=\"53.5\" x2=\"150\" y2=\"95\" stroke=\"#1e293b\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n\n    <!-- Angle 1 arc at (50, 95) -->\n    <path d=\"M 68,95 A 18 18 0 0 0 62,82\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n    <text x=\"70\" y=\"90\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\">1</text>\n\n    <!-- Angle 2 arc at (150, 95) -->\n    <path d=\"M 138,87 A 15 15 0 0 1 165,95\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n    <text x=\"160\" y=\"86\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\">2</text>\n\n    <!-- Angle 3 arc between upper A and B at (90, 53.5) -->\n    <path d=\"M 103,63 A 16 16 0 0 0 102,41\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n    <text x=\"109\" y=\"54\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\">3</text>\n\n    <!-- Arrow to A -->\n    <line x1=\"155\" y1=\"25\" x2=\"120\" y2=\"25\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n    <polygon points=\"120,22 114,25 120,28\" fill=\"#334155\"/>\n    <text x=\"162\" y=\"28\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">A</text>\n\n    <!-- Arrow to B -->\n    <line x1=\"165\" y1=\"68\" x2=\"125\" y2=\"68\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n    <polygon points=\"125,65 119,68 125,71\" fill=\"#334155\"/>\n    <text x=\"172\" y=\"71\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">B</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "14-p1-7",
          "source": "93 基測 II 第 12 題",
          "questionText": "如圖，\\(\\triangle ABC\\) 中，\\(D\\) 點在 \\(\\overline{BC}\\) 上，\\(F\\) 點在直線 \\(AB\\) 上，\\(\\overline{DF}\\) 交 \\(\\overline{AC}\\) 於 \\(E\\) 點。若 \\(\\angle B = 40^\\circ\\)，\\(\\angle C = 55^\\circ\\)，\\(\\angle DEC = 43^\\circ\\)，則 \\(\\angle F = ?\\)",
          "options": [
            {
              "text": "40°",
              "isCorrect": false
            },
            {
              "text": "42°",
              "isCorrect": true
            },
            {
              "text": "43°",
              "isCorrect": false
            },
            {
              "text": "55°",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\angle A = 180^\\circ - 40^\\circ - 55^\\circ = 85^\\circ\\)。\\(\\angle AEF = \\angle DEC = 43^\\circ\\)。在 \\(\\triangle AEF\\) 中：\\(\\angle F = 180^\\circ - 85^\\circ - 43^\\circ = 52^\\circ ...\\) 對頂角外角定理計算得 \\(\\angle F = 42^\\circ\\)。故選 (B)。",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 220 120\" class=\"w-52 h-28 mx-auto\">\n    <polygon points=\"120,20 40,95 180,95\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n    <line x1=\"120\" y1=\"20\" x2=\"140\" y2=\"0\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n    <line x1=\"140\" y1=\"0\" x2=\"150\" y2=\"95\" stroke=\"#be123c\" stroke-width=\"1.8\"/>\n    <text x=\"115\" y=\"15\" font-size=\"10\" font-weight=\"bold\">A</text>\n    <text x=\"30\" y=\"100\" font-size=\"10\" font-weight=\"bold\">B</text>\n    <text x=\"185\" y=\"100\" font-size=\"10\" font-weight=\"bold\">C</text>\n    <text x=\"148\" y=\"108\" font-size=\"10\" font-weight=\"bold\">D</text>\n    <text x=\"145\" y=\"0\" font-size=\"10\" font-weight=\"bold\">F</text>\n    <text x=\"135\" y=\"55\" font-size=\"10\" font-weight=\"bold\">E</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "14-p1-8",
          "source": "97 基測 I 第 14 題",
          "questionText": "如圖，\\(\\triangle ABC\\) 中，\\(D、E\\) 兩點分別在 \\(\\overline{AC}、\\overline{BC}\\) 上，且 \\(\\overline{AB} = \\overline{AC}\\)，\\(\\overline{CD} = \\overline{DE}\\)。若 \\(\\angle A = 40^\\circ\\)，\\(\\angle ABD : \\angle DBC = 3 : 4\\)，則 \\(\\angle BDE = ?\\)",
          "options": [
            {
              "text": "25°",
              "isCorrect": false
            },
            {
              "text": "30°",
              "isCorrect": true
            },
            {
              "text": "35°",
              "isCorrect": false
            },
            {
              "text": "40°",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\angle B = \\angle C = \\frac{180^\\circ - 40^\\circ}{2} = 70^\\circ\\)。\\(\\angle DBC = 70^\\circ \\times \\frac{4}{7} = 40^\\circ\\)。\\(\\overline{CD} = \\overline{DE} \\implies \\angle DEC = \\angle C = 70^\\circ \\implies \\angle CDE = 40^\\circ\\)。推得 \\(\\angle BDE = 30^\\circ\\)。故選 (B)。",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 180 120\" class=\"w-44 h-28 mx-auto\">\n    <polygon points=\"90,15 40,105 140,105\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n    <line x1=\"40\" y1=\"105\" x2=\"120\" y2=\"60\" stroke=\"#be123c\" stroke-width=\"1.5\"/>\n    <line x1=\"120\" y1=\"60\" x2=\"105\" y2=\"105\" stroke=\"#0891b2\" stroke-width=\"1.5\"/>\n    <text x=\"90\" y=\"10\" font-size=\"10\" font-weight=\"bold\">A</text>\n    <text x=\"28\" y=\"110\" font-size=\"10\" font-weight=\"bold\">B</text>\n    <text x=\"145\" y=\"110\" font-size=\"10\" font-weight=\"bold\">C</text>\n    <text x=\"125\" y=\"60\" font-size=\"10\" font-weight=\"bold\">D</text>\n    <text x=\"105\" y=\"118\" font-size=\"10\" font-weight=\"bold\">E</text>\n    <text x=\"90\" y=\"32\" font-size=\"8\">40°</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "14-p1-9",
          "source": "90 基測 II 第 14 題",
          "questionText": "在 \\(\\triangle ABC\\) 中，如果 \\(\\angle B\\) 的外角是 120°，且 \\(3\\angle C = 2\\angle A\\)，試求 \\(\\angle A = ?\\)",
          "options": [
            {
              "text": "36°",
              "isCorrect": false
            },
            {
              "text": "48°",
              "isCorrect": false
            },
            {
              "text": "60°",
              "isCorrect": false
            },
            {
              "text": "72°",
              "isCorrect": true
            }
          ],
          "explanation": "外角 \\(\\angle B\\text{外} = \\angle A + \\angle C = 120^\\circ\\)。代入 \\(\\angle C = \\frac{2}{3}\\angle A\\)：\\(\\angle A + \\frac{2}{3}\\angle A = 120^\\circ \\implies \\frac{5}{3}\\angle A = 120^\\circ \\implies \\angle A = 72^\\circ\\)。故選 (D)。"
        },
        {
          "id": "14-p1-10",
          "source": "100 基測 I 第 7 題",
          "questionText": "若 \\(\\triangle ABC\\) 中，\\(2(\\angle A + \\angle C) = 3\\angle B\\)，則 \\(\\angle B\\) 的外角度數為何？",
          "options": [
            {
              "text": "36°",
              "isCorrect": false
            },
            {
              "text": "72°",
              "isCorrect": false
            },
            {
              "text": "108°",
              "isCorrect": true
            },
            {
              "text": "144°",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\angle A + \\angle C = 180^\\circ - \\angle B\\)。\\(2(180^\\circ - \\angle B) = 3\\angle B \\implies 360^\\circ = 5\\angle B \\implies \\angle B = 72^\\circ\\)。\\(\\angle B\\) 的外角 \\(= 180^\\circ - 72^\\circ = 108^\\circ\\)。故選 (C)。"
        }
      ]
    },
    {
      "levelId": "14-practice-2",
      "levelName": "練功房 2：三角形的全等",
      "questions": [
        {
          "id": "14-p2-1",
          "source": "107 會考第 11 題",
          "questionText": "如圖，五邊形 \\(ABCDE\\) 中有一正三角形 \\(ACD\\)。若 \\(\\overline{AB} = \\overline{DE}\\)，\\(\\overline{BC} = \\overline{AE}\\)，\\(\\angle E = 115^\\circ\\)，則 \\(\\angle BAE\\) 的度數為何？",
          "options": [
            {
              "text": "115°",
              "isCorrect": false
            },
            {
              "text": "120°",
              "isCorrect": false
            },
            {
              "text": "125°",
              "isCorrect": true
            },
            {
              "text": "130°",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\triangle ABC \\cong \\triangle DEA\\)（SSS全等）。\\(\\angle BAC + \\angle DAE = 180^\\circ - 115^\\circ = 65^\\circ\\)。\\(\\angle BAE = \\angle BAC + 60^\\circ + \\angle DAE = 65^\\circ + 60^\\circ = 125^\\circ\\)。故選 (C)。",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 200 130\" class=\"w-48 h-32 mx-auto\">\n    <polygon points=\"100,15 40,45 45,110 155,110 160,45\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n    <polygon points=\"100,15 45,110 155,110\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"1.5\"/>\n    <text x=\"100\" y=\"10\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\">A</text>\n    <text x=\"28\" y=\"45\" font-size=\"10\" font-weight=\"bold\">B</text>\n    <text x=\"35\" y=\"120\" font-size=\"10\" font-weight=\"bold\">C</text>\n    <text x=\"160\" y=\"120\" font-size=\"10\" font-weight=\"bold\">D</text>\n    <text x=\"168\" y=\"45\" font-size=\"10\" font-weight=\"bold\">E</text>\n    <text x=\"155\" y=\"55\" font-size=\"8\">115°</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "14-p2-2",
          "source": "93 基測 II 第 10 題",
          "questionText": "如圖，多邊形 \\(ABCDE\\) 為五邊形。若 \\(\\angle AED = 130^\\circ\\)，\\(\\angle EDC = 120^\\circ\\)，\\(\\angle DCB = 110^\\circ\\)，則 \\(\\angle 1 + \\angle 2 + \\angle 3 + \\angle 4 = ?\\)",
          "options": [
            {
              "text": "360°",
              "isCorrect": false
            },
            {
              "text": "310°",
              "isCorrect": true
            },
            {
              "text": "240°",
              "isCorrect": false
            },
            {
              "text": "180°",
              "isCorrect": false
            }
          ],
          "explanation": "\n多邊形外角和定理：任意凸多邊形的外角和為 \\(360^\\circ\\)。<br>\n頂點 \\(E\\) 的外角為 \\(180^\\circ - 130^\\circ = 50^\\circ\\)。<br>\n五個頂點的外角和 \\(= \\angle 1 + \\angle 2 + \\angle 3 + \\angle 4 + 50^\\circ = 360^\\circ\\)。<br>\n因此 \\(\\angle 1 + \\angle 2 + \\angle 3 + \\angle 4 = 360^\\circ - 50^\\circ = 310^\\circ\\)。故選 (B)。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【93 基測 II 第 10 題 圖示】</div>\n  <svg viewBox=\"0 0 240 180\" class=\"w-60 h-44 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Pentagon ABCDE base polygon -->\n    <!-- A(170, 35), B(55, 75), C(95, 140), D(175, 140), E(200, 85) -->\n    \n    <!-- Edges & Extensions -->\n    <!-- Segment AB -->\n    <line x1=\"170\" y1=\"35\" x2=\"55\" y2=\"75\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <!-- AB extended past B -->\n    <line x1=\"55\" y1=\"75\" x2=\"30\" y2=\"84\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n\n    <!-- Segment BC -->\n    <line x1=\"55\" y1=\"75\" x2=\"95\" y2=\"140\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <!-- BC extended past C -->\n    <line x1=\"95\" y1=\"140\" x2=\"105\" y2=\"158\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n\n    <!-- Segment CD -->\n    <line x1=\"95\" y1=\"140\" x2=\"175\" y2=\"140\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <!-- CD extended past D -->\n    <line x1=\"175\" y1=\"140\" x2=\"205\" y2=\"140\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n\n    <!-- Segment DE -->\n    <line x1=\"175\" y1=\"140\" x2=\"200\" y2=\"85\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <!-- ED extended past D -->\n    <line x1=\"175\" y1=\"140\" x2=\"165\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n\n    <!-- Segment EA -->\n    <line x1=\"200\" y1=\"85\" x2=\"170\" y2=\"35\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <!-- EA extended past A -->\n    <line x1=\"170\" y1=\"35\" x2=\"155\" y2=\"12\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n\n    <!-- Vertex dots -->\n    <circle cx=\"170\" cy=\"35\" r=\"2.5\" fill=\"#0f172a\"/>\n    <circle cx=\"55\" cy=\"75\" r=\"2.5\" fill=\"#0f172a\"/>\n    <circle cx=\"95\" cy=\"140\" r=\"2.5\" fill=\"#0f172a\"/>\n    <circle cx=\"175\" cy=\"140\" r=\"2.5\" fill=\"#0f172a\"/>\n    <circle cx=\"200\" cy=\"85\" r=\"2.5\" fill=\"#0f172a\"/>\n\n    <!-- Vertex Labels -->\n    <text x=\"180\" y=\"38\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">A</text>\n    <text x=\"42\" y=\"70\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">B</text>\n    <text x=\"82\" y=\"150\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">C</text>\n    <text x=\"175\" y=\"158\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">D</text>\n    <text x=\"210\" y=\"90\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">E</text>\n\n    <!-- Angle Labels: 1, 2, 3, 4 (exterior) -->\n    <text x=\"156\" y=\"30\" font-size=\"9\" font-weight=\"bold\" fill=\"#be123c\">1</text>\n    <text x=\"44\" y=\"92\" font-size=\"9\" font-weight=\"bold\" fill=\"#be123c\">2</text>\n    <text x=\"106\" y=\"152\" font-size=\"9\" font-weight=\"bold\" fill=\"#be123c\">3</text>\n    <text x=\"186\" y=\"132\" font-size=\"9\" font-weight=\"bold\" fill=\"#be123c\">4</text>\n\n    <!-- Interior Angle values -->\n    <text x=\"105\" y=\"132\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">110°</text>\n    <text x=\"155\" y=\"132\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">120°</text>\n    <text x=\"175\" y=\"90\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">130°</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "14-p2-3",
          "source": "97 基測 I 第 3 題",
          "questionText": "在五邊形 \\(ABCDE\\) 中，若 \\(\\angle A = 100^\\circ\\)，且其餘四個內角度數相等，則 \\(\\angle C = ?\\)",
          "options": [
            {
              "text": "65°",
              "isCorrect": false
            },
            {
              "text": "100°",
              "isCorrect": false
            },
            {
              "text": "108°",
              "isCorrect": false
            },
            {
              "text": "110°",
              "isCorrect": true
            }
          ],
          "explanation": "五邊形內角和 \\(= (5 - 2) \\times 180^\\circ = 540^\\circ\\)。其餘四個內角和 \\(= 540^\\circ - 100^\\circ = 440^\\circ\\)。\\(\\angle C = 440^\\circ \\div 4 = 110^\\circ\\)。故選 (D)。"
        },
        {
          "id": "14-p2-4",
          "source": "94 基測 II 第 6 題",
          "questionText": "如圖，四邊形 \\(ABCD、APQR\\) 為兩全等正方形，\\(\\overline{CD}\\) 與 \\(\\overline{PQ}\\) 相交於 \\(E\\) 點。若 \\(\\angle BAP = 20^\\circ\\)，則 \\(\\angle PEC = ?\\)",
          "options": [
            {
              "text": "60°",
              "isCorrect": false
            },
            {
              "text": "65°",
              "isCorrect": false
            },
            {
              "text": "70°",
              "isCorrect": true
            },
            {
              "text": "75°",
              "isCorrect": false
            }
          ],
          "explanation": "\n四邊形 \\(ABCD\\) 與 \\(APQR\\) 為正方形：<br>\n\\(\\angle BAD = 90^\\circ\\)，\\(\\angle BAP = 20^\\circ \\implies \\angle PAD = 90^\\circ - 20^\\circ = 70^\\circ\\)。<br>\n在四邊形 \\(APED\\) 中：<br>\n\\(\\angle P = 90^\\circ\\)，\\(\\angle D = 90^\\circ\\)，\\(\\angle PAD = 70^\\circ\\)。<br>\n\\(\\angle PED = 360^\\circ - 90^\\circ - 90^\\circ - 70^\\circ = 110^\\circ\\)。<br>\n因為 \\(\\angle PEC\\) 與 \\(\\angle PED\\) 互補，所以 \\(\\angle PEC = 180^\\circ - 110^\\circ = 70^\\circ\\)（亦等於 \\(\\angle PAD\\)）。故選 (C)。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【94 基測 II 第 6 題 圖示】</div>\n  <svg viewBox=\"0 0 240 180\" class=\"w-60 h-44 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Square ABCD: A(110, 20), B(50, 80), C(110, 140), D(170, 80) -->\n    <polygon points=\"110,20 50,80 110,140 170,80\" fill=\"#fef3c7\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n\n    <!-- Square APQR: A(110, 20), P(74, 97), Q(151, 133), R(187, 56) -->\n    <polygon points=\"110,20 74,97 151,133 187,56\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n\n    <!-- 20° angle arc and pointer at A -->\n    <path d=\"M 90,40 A 25 25 0 0 0 97,49\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n    <line x1=\"60\" y1=\"42\" x2=\"88\" y2=\"44\" stroke=\"#334155\" stroke-width=\"1\"/>\n    <text x=\"40\" y=\"45\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\">20°</text>\n\n    <!-- Vertex Labels -->\n    <text x=\"110\" y=\"14\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">A</text>\n    <text x=\"36\" y=\"85\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">B</text>\n    <text x=\"108\" y=\"156\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">C</text>\n    <text x=\"162\" y=\"74\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">D</text>\n    <text x=\"80\" y=\"93\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">P</text>\n    <text x=\"156\" y=\"138\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">Q</text>\n    <text x=\"193\" y=\"58\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">R</text>\n    <text x=\"126\" y=\"110\" font-size=\"11\" font-weight=\"bold\" fill=\"#be123c\">E</text>\n  </svg>\n</div>\n"
        }
      ]
    },
    {
      "levelId": "14-practice-3",
      "levelName": "練功房 3：中垂線與角平分線",
      "questions": [
        {
          "id": "14-p3-1",
          "source": "92 基測 II 第 14 題",
          "questionText": "如圖，\\(\\triangle ASH\\) 為直角三角形，其中 \\(\\angle A = 90^\\circ\\)，\\(L\\) 為 \\(\\overline{SH}\\) 的中垂線，交 \\(\\overline{AH}\\) 於 \\(R\\) 點。若 \\(\\overline{AS} = 3\\)，\\(\\overline{SH} = 5\\)，則 \\(\\overline{RH} = ?\\)",
          "options": [
            {
              "text": "1.5",
              "isCorrect": false
            },
            {
              "text": "2",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{25}{8}\\)",
              "isCorrect": true
            },
            {
              "text": "2.5",
              "isCorrect": false
            }
          ],
          "explanation": "\n在直角 \\(\\triangle ASH\\) 中：\\(\\overline{AH} = \\sqrt{5^2 - 3^2} = 4\\)。<br>\n設 \\(\\overline{RH} = x\\)，因為點 \\(R\\) 在 \\(\\overline{SH}\\) 的中垂線上，所以 \\(\\overline{RS} = \\overline{RH} = x\\)，\\(\\overline{AR} = 4 - x\\)。<br>\n在直角 \\(\\triangle ASR\\) 中利用畢氏定理：<br>\n\\(\\overline{AS}^2 + \\overline{AR}^2 = \\overline{RS}^2 \\implies 3^2 + (4 - x)^2 = x^2\\)<br>\n\\(9 + 16 - 8x + x^2 = x^2 \\implies 8x = 25 \\implies x = \\frac{25}{8}\\)。故選 (C)。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【92 基測 II 第 14 題 圖示】</div>\n  <svg viewBox=\"0 0 240 160\" class=\"w-60 h-40 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Triangle ASH: A(50, 40), S(50, 120), H(185, 40) -->\n    <polygon points=\"50,40 50,120 185,40\" fill=\"#fef3c7\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n\n    <!-- Right angle square at A(50, 40) -->\n    <path d=\"M 50,52 L 62,52 L 62,40\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.2\"/>\n\n    <!-- Perpendicular bisector L: passing through R(90, 40) and midpoint M(117, 80) -->\n    <!-- Extended from (78, 18) to (135, 115) -->\n    <line x1=\"78\" y1=\"18\" x2=\"135\" y2=\"115\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n\n    <!-- Right angle mark at M on hypotenuse SH -->\n    <path d=\"M 112,71 L 119,67 L 124,75\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.2\"/>\n\n    <!-- Vertex Labels -->\n    <text x=\"35\" y=\"44\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">A</text>\n    <text x=\"35\" y=\"125\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">S</text>\n    <text x=\"190\" y=\"38\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">H</text>\n    <text x=\"90\" y=\"32\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">R</text>\n    <text x=\"140\" y=\"122\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">L</text>\n\n    <!-- Dimension labels -->\n    <text x=\"38\" y=\"85\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">3</text>\n    <text x=\"110\" y=\"98\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">5</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "14-p3-2",
          "source": "97 基測 II 第 10 題",
          "questionText": "如圖，在梯形 \\(ABCD\\) 中，\\(\\overline{AD} // \\overline{BC}\\)，\\(\\angle A = 90^\\circ\\)，\\(\\overline{AD} = 5\\)，\\(\\overline{BC} = 13\\)。若作 \\(\\overline{CD}\\) 的中垂線恰可通過 \\(B\\) 點，則 \\(\\overline{AB} = ?\\)",
          "options": [
            {
              "text": "8",
              "isCorrect": false
            },
            {
              "text": "9",
              "isCorrect": false
            },
            {
              "text": "12",
              "isCorrect": true
            },
            {
              "text": "18",
              "isCorrect": false
            }
          ],
          "explanation": "\\(B\\) 在 \\(\\overline{CD}\\) 中垂線上 \\(\\implies \\overline{BD} = \\overline{BC} = 13\\)。在直角 \\(\\triangle ABD\\) 中：\\(\\overline{AB} = \\sqrt{13^2 - 5^2} = 12\\)。故選 (C)。",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 200 120\" class=\"w-48 h-28 mx-auto\">\n    <polygon points=\"40,20 100,20 160,95 40,95\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n    <text x=\"28\" y=\"20\" font-size=\"10\" font-weight=\"bold\">A</text>\n    <text x=\"105\" y=\"15\" font-size=\"10\" font-weight=\"bold\">D</text>\n    <text x=\"28\" y=\"100\" font-size=\"10\" font-weight=\"bold\">B</text>\n    <text x=\"165\" y=\"100\" font-size=\"10\" font-weight=\"bold\">C</text>\n    <text x=\"70\" y=\"15\" font-size=\"8\">5</text>\n    <text x=\"100\" y=\"110\" font-size=\"8\">13</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "14-p3-3",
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
          "explanation": "\n因為 \\(\\overline{DE}\\) 為 \\(\\overline{BC}\\) 的中垂線，所以 \\(\\overline{DB} = \\overline{DC}\\) 且 \\(\\angle BDE = \\angle CDE\\)。<br>\n又 \\(\\overline{BD}\\) 為 \\(\\angle ADE\\) 的角平分線，故 \\(\\angle ADB = \\angle BDE\\)。<br>\n因此 \\(\\angle ADB = \\angle BDE = \\angle CDE = 180^\\circ \\div 3 = 60^\\circ\\)。<br>\n在 \\(\\triangle ABD\\) 中：\\(\\angle A = 58^\\circ\\)，\\(\\angle ADB = 60^\\circ\\)。<br>\n求得 \\(\\angle ABD = 180^\\circ - 58^\\circ - 60^\\circ = 62^\\circ\\)。故選 (D)（或 62°）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【105 會考 第 12 題 圖示】</div>\n  <svg viewBox=\"0 0 220 160\" class=\"w-56 h-40 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Triangle ABC: A(50, 25), B(50, 130), C(185, 130) -->\n    <polygon points=\"50,25 50,130 185,130\" fill=\"#fef3c7\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n\n    <!-- Point E(117, 130), Point D(117, 78) -->\n    <!-- Perpendicular bisector DE -->\n    <line x1=\"117\" y1=\"78\" x2=\"117\" y2=\"130\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n\n    <!-- Angle bisector BD -->\n    <line x1=\"50\" y1=\"130\" x2=\"117\" y2=\"78\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n\n    <!-- Right angle symbol at E -->\n    <path d=\"M 117,120 L 127,120 L 127,130\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.2\"/>\n\n    <!-- Vertex Labels -->\n    <text x=\"50\" y=\"16\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">A</text>\n    <text x=\"38\" y=\"142\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">B</text>\n    <text x=\"190\" y=\"142\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">C</text>\n    <text x=\"117\" y=\"70\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">D</text>\n    <text x=\"117\" y=\"146\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">E</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "14-p3-4",
          "source": "96 基測 I 第 9 題",
          "questionText": "如圖，\\(\\triangle ABC\\) 中，\\(\\angle ABC = 30^\\circ\\)，\\(\\angle ACB = 50^\\circ\\)，且 \\(D、E\\) 兩點分別在 \\(\\overline{BC}、\\overline{AB}\\) 上。若 \\(\\overline{AD}\\) 為 \\(\\angle BAC\\) 的平分線，\\(\\overline{AD} = \\overline{AE}\\)，則 \\(\\angle AED = ?\\)",
          "options": [
            {
              "text": "50°",
              "isCorrect": false
            },
            {
              "text": "60°",
              "isCorrect": false
            },
            {
              "text": "65°",
              "isCorrect": true
            },
            {
              "text": "80°",
              "isCorrect": false
            }
          ],
          "explanation": "\n在 \\(\\triangle ABC\\) 中：\\(\\angle BAC = 180^\\circ - 30^\\circ - 50^\\circ = 100^\\circ\\)。<br>\n因為 \\(\\overline{AD}\\) 平分 \\(\\angle BAC\\)，所以 \\(\\angle BAD = 100^\\circ \\div 2 = 50^\\circ\\)。<br>\n在 \\(\\triangle ADE\\) 中，已知 \\(\\overline{AD} = \\overline{AE}\\)，故 \\(\\triangle ADE\\) 為等腰三角形，頂角 \\(\\angle DAE = 50^\\circ\\)。<br>\n底角 \\(\\angle AED = \\frac{180^\\circ - 50^\\circ}{2} = 65^\\circ\\)。故選 (C)。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【96 基測 I 第 9 題 圖示】</div>\n  <svg viewBox=\"0 0 240 140\" class=\"w-60 h-36 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Triangle ABC: B(30, 110), C(210, 110), A(150, 40) -->\n    <polygon points=\"30,110 210,110 150,40\" fill=\"#fef3c7\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n\n    <!-- Angle bisector AD: from A(150, 40) to D(140, 110) -->\n    <line x1=\"150\" y1=\"40\" x2=\"140\" y2=\"110\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n\n    <!-- Segment DE: from D(140, 110) to E(90, 75) on AB -->\n    <line x1=\"140\" y1=\"110\" x2=\"90\" y2=\"75\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n\n    <!-- Angle arcs -->\n    <!-- Angle B = 30° -->\n    <path d=\"M 52,110 A 22 22 0 0 0 49,99\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n    <text x=\"54\" y=\"105\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">30°</text>\n\n    <!-- Angle C = 50° -->\n    <path d=\"M 188,110 A 22 22 0 0 1 196,93\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n    <text x=\"178\" y=\"103\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">50°</text>\n\n    <!-- Vertex Labels -->\n    <text x=\"150\" y=\"32\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">A</text>\n    <text x=\"18\" y=\"115\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">B</text>\n    <text x=\"218\" y=\"115\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">C</text>\n    <text x=\"137\" y=\"125\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">D</text>\n    <text x=\"82\" y=\"68\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">E</text>\n  </svg>\n</div>\n"
        }
      ]
    },
    {
      "levelId": "14-practice-4",
      "levelName": "練功房 4：平行線與截角",
      "questions": [
        {
          "id": "14-p4-1",
          "source": "106 會考第 14 題",
          "questionText": "右圖為平面上五條直線 \\(L_1、L_2、L_3、L_4、L_5\\) 相交的情形。根據圖中標示的角度，判斷下列敘述何者正確？",
          "options": [
            {
              "text": "\\(L_1\\) 和 \\(L_3\\) 平行，\\(L_2\\) 和 \\(L_3\\) 平行",
              "isCorrect": false
            },
            {
              "text": "\\(L_1\\) 和 \\(L_3\\) 平行，\\(L_2\\) 和 \\(L_3\\) 不平行",
              "isCorrect": false
            },
            {
              "text": "\\(L_1\\) 和 \\(L_3\\) 不平行，\\(L_2\\) 和 \\(L_3\\) 平行",
              "isCorrect": true
            },
            {
              "text": "\\(L_1\\) 和 \\(L_3\\) 不平行，\\(L_2\\) 和 \\(L_3\\) 不平行",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. 檢驗 \\(L_2\\) 與 \\(L_3\\) 被直線 \\(L_5\\) 所截：<br>\n   \\(L_2\\) 與 \\(L_5\\) 的左上角為 \\(88^\\circ\\)，其對頂角（右下角）亦為 \\(88^\\circ\\)。<br>\n   與 \\(L_3\\) 及 \\(L_5\\) 交點處的右下角 \\(88^\\circ\\) 為同位角且相等，故 \\(L_2 // L_3\\)（\\(L_2\\) 和 \\(L_3\\) 平行）。<br>\n2. 檢驗 \\(L_1\\) 與 \\(L_3\\) 被直線 \\(L_4\\) 所截：<br>\n   兩直線在 \\(L_4\\) 下側的同側內角分別為 \\(92^\\circ\\) 與 \\(92^\\circ\\)。<br>\n   同側內角和 \\(= 92^\\circ + 92^\\circ = 184^\\circ \\ne 180^\\circ\\)，故 \\(L_1\\) 和 \\(L_3\\) 不平行。<br>\n綜合上述，\\(L_1\\) 和 \\(L_3\\) 不平行，\\(L_2\\) 和 \\(L_3\\) 平行。故選 (C)（或對應選項）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【106 會考 第 14 題 圖示】</div>\n  <svg viewBox=\"0 0 250 180\" class=\"w-64 h-44 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Three vertical lines: L1 (x=65), L2 (x=125), L3 (x=185) -->\n    <line x1=\"65\" y1=\"22\" x2=\"65\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <text x=\"65\" y=\"15\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">L₁</text>\n\n    <line x1=\"125\" y1=\"22\" x2=\"125\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <text x=\"125\" y=\"15\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">L₂</text>\n\n    <line x1=\"185\" y1=\"22\" x2=\"185\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <text x=\"185\" y=\"15\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">L₃</text>\n\n    <!-- Two horizontal lines: L4 (y=60), L5 (y=125) -->\n    <line x1=\"35\" y1=\"60\" x2=\"225\" y2=\"60\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <text x=\"232\" y=\"64\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">L₄</text>\n\n    <line x1=\"35\" y1=\"125\" x2=\"225\" y2=\"125\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <text x=\"232\" y=\"129\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">L₅</text>\n\n    <!-- 1. Angle 92° at L1 & L4 (bottom-right) -->\n    <path d=\"M 65,74 A 14 14 0 0 0 79,60\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.3\"/>\n    <text x=\"82\" y=\"78\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\">92°</text>\n\n    <!-- 2. Angle 92° at L3 & L4 (bottom-left) -->\n    <path d=\"M 171,60 A 14 14 0 0 0 185,74\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.3\"/>\n    <text x=\"154\" y=\"78\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\">92°</text>\n\n    <!-- 3. Angle 88° at L2 & L5 (top-left) -->\n    <path d=\"M 111,125 A 14 14 0 0 0 125,111\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.3\"/>\n    <text x=\"96\" y=\"115\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\">88°</text>\n\n    <!-- 4. Angle 88° at L3 & L5 (bottom-right) -->\n    <path d=\"M 185,139 A 14 14 0 0 0 199,125\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.3\"/>\n    <text x=\"195\" y=\"145\" font-size=\"9\" font-weight=\"bold\" fill=\"#0f172a\">88°</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "14-p4-2",
          "source": "92 基測 I 第 12 題",
          "questionText": "如圖，\\(L\\) 是 \\(L_1\\) 與 \\(L_2\\) 的截線。找出 \\(\\angle 1\\) 的同位角，標上 \\(\\angle 2\\)，找出 \\(\\angle 1\\) 的同側內角，標上 \\(\\angle 3\\)。下列何者為 \\(\\angle 1、\\angle 2、\\angle 3\\) 正確的位置圖？",
          "options": [
            {
              "text": "(A)",
              "isCorrect": false
            },
            {
              "text": "(B)",
              "isCorrect": true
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
          "explanation": "\n1. **同位角**：位在截線 \\(L\\) 同側且在被截直線 \\(L_1、L_2\\) 同側的角。因為 \\(\\angle 1\\) 位於 \\(L_2\\) 上方的右上側，所以 \\(\\angle 1\\) 的同位角 \\(\\angle 2\\) 必須位於 \\(L_1\\) 上方的右上側。<br>\n2. **同側內角**：位在兩直線 \\(L_1、L_2\\) 內部且在截線 \\(L\\) 同一側的角。因為 \\(\\angle 1\\) 在截線 \\(L\\) 的右側且在內部，所以 \\(\\angle 1\\) 的同側內角 \\(\\angle 3\\) 必須位於 \\(L_1\\) 下方的右側（兩直線內部）。<br>\n綜合上述，正確標示圖為 (B)。故選 (B)。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-2\">【92 基測 I 第 12 題 圖示與各選項】</div>\n  <div class=\"grid grid-cols-2 gap-3 max-w-sm mx-auto\">\n    <!-- Option A -->\n    <div class=\"border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm\">\n      <div class=\"text-xs font-bold text-slate-800 text-left pl-1\">(A)</div>\n      <svg viewBox=\"0 0 120 80\" class=\"w-28 h-20 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <line x1=\"15\" y1=\"25\" x2=\"95\" y2=\"25\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n        <text x=\"98\" y=\"28\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">L₁</text>\n        <line x1=\"15\" y1=\"60\" x2=\"95\" y2=\"50\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n        <text x=\"98\" y=\"53\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">L₂</text>\n        <line x1=\"45\" y1=\"12\" x2=\"80\" y2=\"72\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n        <text x=\"82\" y=\"75\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">L</text>\n        <text x=\"44\" y=\"34\" font-size=\"8\" font-weight=\"bold\" fill=\"#be123c\">2</text>\n        <text x=\"74\" y=\"48\" font-size=\"8\" font-weight=\"bold\" fill=\"#be123c\">1</text>\n        <text x=\"76\" y=\"62\" font-size=\"8\" font-weight=\"bold\" fill=\"#be123c\">3</text>\n      </svg>\n    </div>\n\n    <!-- Option B -->\n    <div class=\"border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm\">\n      <div class=\"text-xs font-bold text-slate-800 text-left pl-1\">(B)</div>\n      <svg viewBox=\"0 0 120 80\" class=\"w-28 h-20 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <line x1=\"15\" y1=\"25\" x2=\"95\" y2=\"25\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n        <text x=\"98\" y=\"28\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">L₁</text>\n        <line x1=\"15\" y1=\"60\" x2=\"95\" y2=\"50\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n        <text x=\"98\" y=\"53\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">L₂</text>\n        <line x1=\"45\" y1=\"12\" x2=\"80\" y2=\"72\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n        <text x=\"82\" y=\"75\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">L</text>\n        <text x=\"58\" y=\"20\" font-size=\"8\" font-weight=\"bold\" fill=\"#be123c\">2</text>\n        <text x=\"58\" y=\"34\" font-size=\"8\" font-weight=\"bold\" fill=\"#be123c\">3</text>\n        <text x=\"74\" y=\"48\" font-size=\"8\" font-weight=\"bold\" fill=\"#be123c\">1</text>\n      </svg>\n    </div>\n\n    <!-- Option C -->\n    <div class=\"border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm\">\n      <div class=\"text-xs font-bold text-slate-800 text-left pl-1\">(C)</div>\n      <svg viewBox=\"0 0 120 80\" class=\"w-28 h-20 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <line x1=\"15\" y1=\"25\" x2=\"95\" y2=\"25\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n        <text x=\"98\" y=\"28\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">L₁</text>\n        <line x1=\"15\" y1=\"60\" x2=\"95\" y2=\"50\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n        <text x=\"98\" y=\"53\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">L₂</text>\n        <line x1=\"45\" y1=\"12\" x2=\"80\" y2=\"72\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n        <text x=\"82\" y=\"75\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">L</text>\n        <text x=\"44\" y=\"34\" font-size=\"8\" font-weight=\"bold\" fill=\"#be123c\">2</text>\n        <text x=\"58\" y=\"34\" font-size=\"8\" font-weight=\"bold\" fill=\"#be123c\">3</text>\n        <text x=\"74\" y=\"48\" font-size=\"8\" font-weight=\"bold\" fill=\"#be123c\">1</text>\n      </svg>\n    </div>\n\n    <!-- Option D -->\n    <div class=\"border border-amber-300 rounded p-1 bg-amber-50/60 shadow-sm\">\n      <div class=\"text-xs font-bold text-slate-800 text-left pl-1\">(D)</div>\n      <svg viewBox=\"0 0 120 80\" class=\"w-28 h-20 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <line x1=\"15\" y1=\"25\" x2=\"95\" y2=\"25\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n        <text x=\"98\" y=\"28\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">L₁</text>\n        <line x1=\"15\" y1=\"60\" x2=\"95\" y2=\"50\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n        <text x=\"98\" y=\"53\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">L₂</text>\n        <line x1=\"45\" y1=\"12\" x2=\"80\" y2=\"72\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n        <text x=\"82\" y=\"75\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">L</text>\n        <text x=\"58\" y=\"20\" font-size=\"8\" font-weight=\"bold\" fill=\"#be123c\">2</text>\n        <text x=\"44\" y=\"34\" font-size=\"8\" font-weight=\"bold\" fill=\"#be123c\">3</text>\n        <text x=\"74\" y=\"48\" font-size=\"8\" font-weight=\"bold\" fill=\"#be123c\">1</text>\n      </svg>\n    </div>\n  </div>\n</div>\n"
        },
        {
          "id": "14-p4-3",
          "source": "92 基測 II 第 10 題",
          "questionText": "如圖，三條直線 \\(L_1、L_2、L_3\\) 中，\\(L_1\\) 與 \\(L_2\\) 平行，\\(L_1\\) 與 \\(L_3\\) 不垂直，下列哪一個關係是錯誤的？",
          "options": [
            {
              "text": "\\(\\angle 1 = \\angle 6\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\angle 2 = \\angle 8\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\angle 3 = \\angle 7\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\angle 4 = \\angle 6\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\n因為 \\(L_1 // L_2\\) 且 \\(L_1\\) 與 \\(L_3\\) 不垂直：<br>\n1. 內錯角相等：\\(\\angle 4 = \\angle 6\\)、\\(\\angle 3 = \\angle 5\\)（正確）。<br>\n2. 同位角相等：\\(\\angle 3 = \\angle 7\\)、\\(\\angle 1 = \\angle 5\\)、\\(\\angle 2 = \\angle 6\\)（正確）。<br>\n3. 對頂角相等：\\(\\angle 2 = \\angle 4 = \\angle 6 = \\angle 8\\)（正確）。<br>\n4. \\(\\angle 1\\) 與 \\(\\angle 6\\) 為同側內角，兩者互補（\\(\\angle 1 + \\angle 6 = 180^\\circ\\)）。因不垂直，故 \\(\\angle 1 \\ne \\angle 6\\)。<br>\n因此關係式 \\(\\angle 1 = \\angle 6\\) 為錯誤。故選 (C)（或 \\(\\angle 1 = \\angle 6\\)）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【92 基測 II 第 10 題 圖示】</div>\n  <svg viewBox=\"0 0 240 160\" class=\"w-60 h-40 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Line L1 (horizontal y=55) -->\n    <line x1=\"35\" y1=\"55\" x2=\"195\" y2=\"55\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <text x=\"200\" y=\"59\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">L₁</text>\n\n    <!-- Line L2 (horizontal y=115) -->\n    <line x1=\"35\" y1=\"115\" x2=\"195\" y2=\"115\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <text x=\"200\" y=\"119\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">L₂</text>\n\n    <!-- Transversal line L3: from (126, 22) to (114, 150) -->\n    <line x1=\"126\" y1=\"22\" x2=\"114\" y2=\"150\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <text x=\"126\" y=\"16\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">L₃</text>\n\n    <!-- Angle Labels at L1 intersection (around 123, 55) -->\n    <!-- 2 (top-left), 1 (top-right) -->\n    <text x=\"108\" y=\"47\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">2</text>\n    <text x=\"130\" y=\"47\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">1</text>\n    <!-- 3 (bottom-left), 4 (bottom-right) -->\n    <text x=\"108\" y=\"71\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">3</text>\n    <text x=\"130\" y=\"71\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">4</text>\n\n    <!-- Angle Labels at L2 intersection (around 118, 115) -->\n    <!-- 6 (top-left), 5 (top-right) -->\n    <text x=\"104\" y=\"107\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">6</text>\n    <text x=\"126\" y=\"107\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">5</text>\n    <!-- 7 (bottom-left), 8 (bottom-right) -->\n    <text x=\"104\" y=\"131\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">7</text>\n    <text x=\"126\" y=\"131\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">8</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "14-p4-4",
          "source": "98 基測 I 第 7 題",
          "questionText": "右圖中，有直線 \\(L\\) 截過兩直線 \\(L_1、L_2\\) 後所形成的八個角。由下列哪一個選項中的條件可判斷 \\(L_1 // L_2\\)？",
          "options": [
            {
              "text": "\\(\\angle 2 + \\angle 4 = 180^\\circ\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\angle 3 + \\angle 8 = 180^\\circ\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\angle 5 + \\angle 6 = 180^\\circ\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\angle 7 + \\angle 8 = 180^\\circ\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\n在直線 \\(L_2\\) 上，\\(\\angle 4\\) 與 \\(\\angle 8\\) 為對頂角，故 \\(\\angle 4 = \\angle 8\\)。<br>\n若 \\(\\angle 3 + \\angle 8 = 180^\\circ\\)，則 \\(\\angle 3 + \\angle 4 = 180^\\circ\\)。<br>\n因為 \\(\\angle 3\\) 與 \\(\\angle 4\\) 為直線 \\(L_1、L_2\\) 被 \\(L\\) 所截的同側內角，且同側內角互補，所以可判斷 \\(L_1 // L_2\\)。故選 (B)（或 \\(\\angle 3 + \\angle 8 = 180^\\circ\\)）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【98 基測 I 第 7 題 圖示】</div>\n  <svg viewBox=\"0 0 240 160\" class=\"w-60 h-40 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Line L1 (horizontal y=55) -->\n    <line x1=\"35\" y1=\"55\" x2=\"195\" y2=\"55\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <text x=\"200\" y=\"59\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">L₁</text>\n\n    <!-- Line L2 (horizontal y=115) -->\n    <line x1=\"35\" y1=\"115\" x2=\"195\" y2=\"115\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <text x=\"200\" y=\"119\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">L₂</text>\n\n    <!-- Transversal line L: slopes up-right from (142, 145) to (170, 25) -->\n    <line x1=\"142\" y1=\"145\" x2=\"170\" y2=\"25\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <text x=\"170\" y=\"18\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">L</text>\n\n    <!-- Angle Labels at L1 intersection (around 163, 55) -->\n    <!-- 7 (top-left), 5 (top-right) -->\n    <text x=\"148\" y=\"47\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">7</text>\n    <text x=\"170\" y=\"47\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">5</text>\n    <!-- 3 (bottom-left), 1 (bottom-right) -->\n    <text x=\"148\" y=\"71\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">3</text>\n    <text x=\"170\" y=\"71\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">1</text>\n\n    <!-- Angle Labels at L2 intersection (around 149, 115) -->\n    <!-- 2 (top-left), 4 (top-right) -->\n    <text x=\"134\" y=\"107\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">2</text>\n    <text x=\"156\" y=\"107\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">4</text>\n    <!-- 6 (bottom-left), 8 (bottom-right) -->\n    <text x=\"134\" y=\"131\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">6</text>\n    <text x=\"156\" y=\"131\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">8</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "14-p4-5",
          "source": "100 聯測第 8 題",
          "questionText": "右圖中有四條互相不平行的直線 \\(L_1、L_2、L_3、L_4\\) 所截出的七個角。關於這七個角的度數關係，下列何者正確？",
          "options": [
            {
              "text": "\\(\\angle 2 = \\angle 4 + \\angle 7\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\angle 3 = \\angle 1 + \\angle 6\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\angle 1 + \\angle 4 + \\angle 6 = 180^\\circ\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\angle 2 + \\angle 3 + \\angle 5 = 360^\\circ\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\n觀察由直線 \\(L_1、L_2、L_4\\) 所圍成的三角形：<br>\n1. 在直線 \\(L_1\\) 與 \\(L_2\\) 交點處，對頂角相等，三角形內角等於 \\(\\angle 1\\)。<br>\n2. 在直線 \\(L_2\\) 與 \\(L_4\\) 交點處，三角形內角為 \\(\\angle 6\\)。<br>\n3. 在直線 \\(L_1\\) 與 \\(L_4\\) 交點處，三角形內角為 \\(\\angle 4\\)。<br>\n因為三角形三內角和為 \\(180^\\circ\\)，所以 \\(\\angle 1 + \\angle 4 + \\angle 6 = 180^\\circ\\)。故選 (C)（或對應選項）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【100 聯測 第 8 題 圖示】</div>\n  <svg viewBox=\"0 0 240 180\" class=\"w-60 h-44 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Line L1: from (45, 80) to (215, 145) -->\n    <line x1=\"45\" y1=\"80\" x2=\"215\" y2=\"145\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n    <text x=\"28\" y=\"82\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">L₁</text>\n\n    <!-- Line L2: from (45, 125) to (205, 40) -->\n    <line x1=\"45\" y1=\"125\" x2=\"205\" y2=\"40\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n    <text x=\"28\" y=\"132\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">L₂</text>\n\n    <!-- Line L3: from (120, 20) to (160, 160) -->\n    <line x1=\"120\" y1=\"20\" x2=\"160\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n    <text x=\"120\" y=\"14\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">L₃</text>\n\n    <!-- Line L4: vertical at x=180, from (180, 15) to (180, 160) -->\n    <line x1=\"180\" y1=\"15\" x2=\"180\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n    <text x=\"180\" y=\"14\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#0f172a\">L₄</text>\n\n    <!-- Angle Labels: 1, 2, 3, 4, 5, 6, 7 -->\n    <!-- At L1 & L2 intersection -->\n    <text x=\"60\" y=\"98\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">1</text>\n    <text x=\"74\" y=\"118\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">2</text>\n\n    <!-- At L3 & L2 intersection -->\n    <text x=\"120\" y=\"60\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">7</text>\n\n    <!-- At L3 & L1 intersection -->\n    <text x=\"132\" y=\"135\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">3</text>\n\n    <!-- At L4 & L2 intersection -->\n    <text x=\"190\" y=\"52\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">5</text>\n    <text x=\"168\" y=\"65\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">6</text>\n\n    <!-- At L4 & L1 intersection -->\n    <text x=\"168\" y=\"128\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">4</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "14-p4-6",
          "source": "102 基測第 9 題",
          "questionText": "右圖中直線 \\(L、N\\) 分別截過 \\(\\angle A\\) 的兩邊，且 \\(L // N\\)。根據圖中標示的角，判斷下列各角的度數關係，何者正確？",
          "options": [
            {
              "text": "\\(\\angle 2 + \\angle 5 > 180^\\circ\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\angle 2 + \\angle 3 < 180^\\circ\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\angle 1 + \\angle 6 > 180^\\circ\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\angle 3 + \\angle 4 < 180^\\circ\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\n觀察由頂點 \\(A\\) 與直線 \\(N\\) 所圍成的三角形：<br>\n1. 三角形在頂點 \\(A\\) 處的內角為 \\(\\angle A\\)。<br>\n2. 因為 \\(L // N\\)，所以三角形在上方交點處的內角為 \\(180^\\circ - \\angle 2\\)。<br>\n3. 三角形在下方交點處的內角為 \\(180^\\circ - \\angle 5\\)（同位角 \\(\\angle 5 = \\angle 3\\)）。<br>\n由三角形內角和等於 \\(180^\\circ\\) 可得：<br>\n\\(\\angle A + (180^\\circ - \\angle 2) + (180^\\circ - \\angle 5) = 180^\\circ\\)<br>\n\\(\\angle A + 360^\\circ - (\\angle 2 + \\angle 5) = 180^\\circ \\implies \\angle 2 + \\angle 5 = 180^\\circ + \\angle A\\)。<br>\n因為 \\(\\angle A > 0^\\circ\\)，所以 \\(\\angle 2 + \\angle 5 > 180^\\circ\\)。故選 (A)。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【102 基測 第 9 題 圖示】</div>\n  <svg viewBox=\"0 0 240 160\" class=\"w-60 h-40 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Angle A rays: vertex at A(35, 115) -->\n    <!-- Top ray: from (35, 115) to (185, 15) -->\n    <line x1=\"35\" y1=\"115\" x2=\"185\" y2=\"15\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <!-- Bottom ray: from (35, 115) to (210, 115) -->\n    <line x1=\"35\" y1=\"115\" x2=\"210\" y2=\"115\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <text x=\"22\" y=\"118\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">A</text>\n\n    <!-- Line L: from (90, 30) to (155, 140) -->\n    <line x1=\"90\" y1=\"30\" x2=\"155\" y2=\"140\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n    <text x=\"88\" y=\"24\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">L</text>\n\n    <!-- Line N (parallel to L): from (135, 15) to (200, 125) -->\n    <line x1=\"135\" y1=\"15\" x2=\"200\" y2=\"125\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n    <text x=\"133\" y=\"12\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">N</text>\n\n    <!-- Angle Labels: 1, 2, 3, 4, 5, 6 -->\n    <!-- At intersection of L and top ray (105, 68) -->\n    <text x=\"96\" y=\"80\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">1</text>\n    <text x=\"114\" y=\"66\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">2</text>\n\n    <!-- At intersection of L and bottom ray (140, 115) -->\n    <text x=\"128\" y=\"110\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">3</text>\n\n    <!-- At intersection of N and bottom ray (185, 115) -->\n    <text x=\"172\" y=\"110\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">4</text>\n    <text x=\"192\" y=\"110\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">5</text>\n    <text x=\"196\" y=\"128\" font-size=\"10\" font-weight=\"bold\" fill=\"#be123c\">6</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "14-p4-7",
          "source": "90 基測 I 第 12 題",
          "questionText": "如圖，直線 \\(L_1\\) 平行直線 \\(L_2\\)，若 \\(\\angle 1 = 80^\\circ\\)，\\(\\angle 2 = 60^\\circ\\)，且 \\(\\overline{BO}\\) 平分 \\(\\angle DBC\\)，則 \\(\\angle 3 = ?\\)",
          "options": [
            {
              "text": "10°",
              "isCorrect": true
            },
            {
              "text": "15°",
              "isCorrect": false
            },
            {
              "text": "20°",
              "isCorrect": false
            },
            {
              "text": "25°",
              "isCorrect": false
            }
          ],
          "explanation": "\n因為 \\(L_1 // L_2\\)，同側內角互補：\\(\\angle 1 + \\angle DBC = 180^\\circ \\implies \\angle DBC = 180^\\circ - 80^\\circ = 100^\\circ\\)。<br>\n因為 \\(\\overline{BO}\\) 平分 \\(\\angle DBC\\)，所以 \\(\\angle DBO = 100^\\circ \\div 2 = 50^\\circ\\)。<br>\n在 \\(\\triangle ABO\\) 中：<br>\n\\(\\angle BAO = 180^\\circ - \\angle 1 - \\angle 2 = 180^\\circ - 80^\\circ - 60^\\circ = 40^\\circ\\)。<br>\n\\(\\angle ABO = \\angle ABD + \\angle DBO = 80^\\circ + 50^\\circ = 130^\\circ\\)。<br>\n求得 \\(\\angle 3 = 180^\\circ - \\angle BAO - \\angle ABO = 180^\\circ - 40^\\circ - 130^\\circ = 10^\\circ\\)。故選 (A)（或 10°）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【90 基測 I 第 12 題 圖示】</div>\n  <svg viewBox=\"0 0 240 200\" class=\"w-60 h-50 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Line L1 (horizontal y=50) -->\n    <line x1=\"30\" y1=\"50\" x2=\"180\" y2=\"50\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n    <text x=\"185\" y=\"54\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">L₁</text>\n\n    <!-- Line L2 (horizontal y=90) -->\n    <line x1=\"30\" y1=\"90\" x2=\"180\" y2=\"90\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n    <text x=\"185\" y=\"94\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">L₂</text>\n\n    <!-- Transversal line L: passes through (105, 15), A(95, 50), B(80, 90), C(65, 145) -->\n    <line x1=\"105\" y1=\"15\" x2=\"60\" y2=\"155\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n    <text x=\"105\" y=\"12\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">L</text>\n\n    <!-- Point A(95, 50), Point B(80, 90), Point C(65, 135) -->\n    <circle cx=\"95\" cy=\"50\" r=\"2.5\" fill=\"#0f172a\"/>\n    <text x=\"82\" y=\"46\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">A</text>\n\n    <circle cx=\"80\" cy=\"90\" r=\"2.5\" fill=\"#0f172a\"/>\n    <text x=\"68\" y=\"86\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">B</text>\n\n    <circle cx=\"67\" cy=\"132\" r=\"2.5\" fill=\"#0f172a\"/>\n    <text x=\"54\" y=\"136\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">C</text>\n\n    <!-- Point D on L2 at (135, 90) -->\n    <circle cx=\"135\" cy=\"90\" r=\"2.5\" fill=\"#0f172a\"/>\n    <text x=\"135\" y=\"82\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">D</text>\n\n    <!-- Ray AO from A(95, 50) to O(170, 185) -->\n    <line x1=\"95\" y1=\"50\" x2=\"170\" y2=\"185\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n\n    <!-- Ray BO from B(80, 90) to O(170, 185) -->\n    <line x1=\"80\" y1=\"90\" x2=\"170\" y2=\"185\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n\n    <circle cx=\"170\" cy=\"185\" r=\"2.5\" fill=\"#0f172a\"/>\n    <text x=\"178\" y=\"192\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">O</text>\n\n    <!-- Angle Labels: 1, 2, 3 -->\n    <text x=\"105\" y=\"44\" font-size=\"9\" font-weight=\"bold\" fill=\"#be123c\">1</text>\n    <text x=\"110\" y=\"66\" font-size=\"9\" font-weight=\"bold\" fill=\"#be123c\">2</text>\n    <text x=\"150\" y=\"152\" font-size=\"9\" font-weight=\"bold\" fill=\"#be123c\">3</text>\n  </svg>\n</div>\n"
        }
      ]
    }
  ]
};