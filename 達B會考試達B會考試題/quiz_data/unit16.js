module.exports = {
  "unitId": "16",
  "unitName": "16-立體圖形",
  "bookInfo": "第六冊第 3 章",
  "novelTheme": "倚天屠龍·武當太極 (元明·張三丰太極神功·真武七截)",
  "levels": [
    {
      "levelId": "16-exam",
      "levelName": "歷屆會考精選",
      "questions": [
        {
          "id": "16-exam-1",
          "source": "111會考 第四題",
          "questionText": "圖(二)為一個長方體的展開圖，且長方體的底面為正方形。根據圖中標示的長度，求此長方體的體積為何？",
          "options": [
            {
              "text": "224",
              "isCorrect": true
            },
            {
              "text": "144",
              "isCorrect": false
            },
            {
              "text": "264",
              "isCorrect": false
            },
            {
              "text": "300",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **求正方形底面的邊長**：<br>\n   因為長方體的底面為正方形，所以展開圖中側面 4 個矩形的寬度皆相等（均等於底面正方形的邊長 \\(x\\)）。<br>\n   由圖可知右邊 3 個矩形寬度總和為 12，故底面邊長 \\(x = 12 \\div 3 = 4\\)。<br>\n2. **求長方體的柱高 \\(h\\)**：<br>\n   展開圖最左邊一欄包含：上方正方形底面（邊長 4）＋ 中間側面矩形（高 \\(h\\)）＋ 下方正方形底面（邊長 4）。<br>\n   總長度為 22 $\\implies 4 + h + 4 = 22 \\implies h = 22 - 8 = 14$。<br>\n3. **求長方體的體積**：<br>\n   體積 \\(= \\text{底面積} \\times \\text{高} = (4 \\times 4) \\times 14 = 16 \\times 14 = 224\\)。<br>\n故選 (A)（或「224」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 250 260\" class=\"w-48 h-52 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- 4 lateral faces in horizontal row (each width 40, height 140, y=55 to 195) -->\n    <!-- Lateral Face 1 (x=60..100) -->\n    <rect x=\"60\" y=\"55\" width=\"40\" height=\"140\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <!-- Lateral Face 2 (x=100..140) -->\n    <rect x=\"100\" y=\"55\" width=\"40\" height=\"140\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <!-- Lateral Face 3 (x=140..180) -->\n    <rect x=\"140\" y=\"55\" width=\"40\" height=\"140\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <!-- Lateral Face 4 (x=180..220) -->\n    <rect x=\"180\" y=\"55\" width=\"40\" height=\"140\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Top Base Square (x=60..100, y=15..55) -->\n    <rect x=\"60\" y=\"15\" width=\"40\" height=\"40\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Bottom Base Square (x=60..100, y=195..235) -->\n    <rect x=\"60\" y=\"195\" width=\"40\" height=\"40\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Dimension 12 above the 3 right rectangles (from x=100 to x=220) -->\n    <path d=\"M 102,52 C 125,40 195,40 218,52\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <text x=\"160\" y=\"38\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">12</text>\n\n    <!-- Dimension 22 along the left side of the left column (from y=15 to y=235) -->\n    <path d=\"M 58,18 C 42,70 42,180 58,232\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <text x=\"32\" y=\"130\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">22</text>\n\n    <!-- Figure label -->\n    <text x=\"100\" y=\"254\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 ( 二 )</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "16-exam-2",
          "source": "111會考(補) 第六題",
          "questionText": "圖(二)是底面為直角三角形的直角柱，根據圖中標示的長度，求此直角柱的表面積為多少？",
          "options": [
            {
              "text": "60",
              "isCorrect": true
            },
            {
              "text": "54",
              "isCorrect": false
            },
            {
              "text": "24",
              "isCorrect": false
            },
            {
              "text": "26",
              "isCorrect": false
            }
          ],
          "explanation": "\n直角柱的表面積由「兩個全等的直角三角形底面」與「三個矩形側面」組成：<br>\n1. **兩底面積總和**：<br>\n   底面為兩股長為 3、4 的直角三角形，<br>\n   兩底面積 \\(= 2 \\times \\left(\\frac{1}{2} \\times 3 \\times 4\\right) = 12\\)。<br>\n2. **側面積（三個矩形面積和）**：<br>\n   側面積 \\(= \\text{底面周長} \\times \\text{柱高} = (3 + 4 + 5) \\times 4 = 12 \\times 4 = 48\\)。<br>\n3. **總表面積**：<br>\n   總表面積 \\(= \\text{側面積} + \\text{兩底面積} = 48 + 12 = 60\\)。<br>\n故選 (A)（或「60」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 230 260\" class=\"w-48 h-56 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Faces Fill -->\n    <!-- Front rectangular face -->\n    <polygon points=\"45,65 185,48 185,158 45,175\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <!-- Top base triangle -->\n    <polygon points=\"110,15 45,65 185,48\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Hidden rear lines (dashed) -->\n    <!-- Rear vertical edge -->\n    <line x1=\"110\" y1=\"15\" x2=\"110\" y2=\"125\" stroke=\"#0f172a\" stroke-width=\"1.5\" stroke-dasharray=\"3.5,3\"/>\n    <!-- Bottom left leg (4) -->\n    <line x1=\"110\" y1=\"125\" x2=\"45\" y2=\"175\" stroke=\"#0f172a\" stroke-width=\"1.6\" stroke-dasharray=\"3.5,3\"/>\n    <!-- Bottom right leg (3) -->\n    <line x1=\"110\" y1=\"125\" x2=\"185\" y2=\"158\" stroke=\"#0f172a\" stroke-width=\"1.6\" stroke-dasharray=\"3.5,3\"/>\n\n    <!-- Right-angle mark at rear bottom vertex (110, 125) -->\n    <polyline points=\"102,131 111,135 119,129\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <!-- Dimension labels & curves -->\n    <!-- Left leg 4 -->\n    <text x=\"68\" y=\"146\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">4</text>\n    <!-- Right leg 3 -->\n    <text x=\"146\" y=\"138\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">3</text>\n\n    <!-- Bottom edge 5 with dimension curve -->\n    <path d=\"M 45,180 C 80,205 150,195 185,163\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <text x=\"115\" y=\"196\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5</text>\n\n    <!-- Height 4 on right vertical edge with bracket curve -->\n    <path d=\"M 188,52 C 200,90 200,120 188,154\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <text x=\"204\" y=\"108\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">4</text>\n\n    <!-- Figure label -->\n    <text x=\"115\" y=\"248\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 ( 二 )</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "16-exam-3",
          "source": "113會考 第二題",
          "questionText": "圖(一)為一個直三角柱的展開圖，其中三個面被標示為甲、乙、丙。將此展開圖摺成直三角柱後，判斷下列敘述何者正確？",
          "options": [
            {
              "text": "甲與乙平行，甲與丙垂直",
              "isCorrect": true
            },
            {
              "text": "甲與乙垂直，甲與丙垂直",
              "isCorrect": false
            },
            {
              "text": "甲與乙平行，甲與丙平行",
              "isCorrect": false
            },
            {
              "text": "甲與乙垂直，甲與丙平行",
              "isCorrect": false
            }
          ],
          "explanation": "\n由圖(一)直三角柱的展開圖可知：<br>\n- **甲** 與 **乙** 分別為直三角柱的兩個**三角形底面**。<br>\n- **丙** 為直三角柱的三個**矩形側面**之一。<br>\n在直三角柱中：<br>\n1. 兩底面互相平行 $\\implies$ **甲與乙平行**。<br>\n2. 任一底面與側面互相垂直 $\\implies$ **甲與丙垂直**。<br>\n因此「甲與乙平行，甲與丙垂直」為正確敘述。<br>\n故選 (A)（或「甲與乙平行，甲與丙垂直」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 260 250\" class=\"w-48 h-48 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Top Rectangle -->\n    <rect x=\"80\" y=\"15\" width=\"100\" height=\"70\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Middle Rectangle -->\n    <rect x=\"80\" y=\"85\" width=\"100\" height=\"60\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Bottom Rectangle (丙) -->\n    <rect x=\"80\" y=\"145\" width=\"100\" height=\"60\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <text x=\"130\" y=\"182\" font-size=\"16\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">丙</text>\n\n    <!-- Left Triangle (甲) -->\n    <polygon points=\"80,15 80,85 30,52\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <text x=\"60\" y=\"56\" font-size=\"16\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">甲</text>\n\n    <!-- Right Triangle (乙) -->\n    <polygon points=\"180,85 180,145 235,122\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <text x=\"200\" y=\"122\" font-size=\"16\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">乙</text>\n\n    <!-- Figure label -->\n    <text x=\"130\" y=\"235\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 ( 一 )</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "16-exam-4",
          "source": "115會考 第二題",
          "questionText": "如圖(一)，直角柱 \\(ABCDEF\\) 的底面為正三角形。判斷此角柱中的 \\(\\angle ABC、\\angle BCF\\) 的度數分別為何？",
          "options": [
            {
              "text": "\\(\\angle ABC = 60^\\circ, \\angle BCF = 90^\\circ\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\angle ABC = 90^\\circ, \\angle BCF = 90^\\circ\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\angle ABC = 60^\\circ, \\angle BCF = 60^\\circ\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\angle ABC = 90^\\circ, \\angle BCF = 60^\\circ\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **底面內角 \\(\\angle ABC\\)**：<br>\n   直角柱 \\(ABCDEF\\) 的底面 \\(\\triangle ABC\\) 為正三角形，正三角形的三個內角皆為 \\(60^\\circ\\)，故 \\(\\angle ABC = 60^\\circ\\)。<br>\n2. **側面內角 \\(\\angle BCF\\)**：<br>\n   直角柱的側面四邊形 \\(BCFE\\) 為矩形（長方形），矩形的四個內角皆為 \\(90^\\circ\\)，故 \\(\\angle BCF = 90^\\circ\\)。<br>\n綜合上述，\\(\\angle ABC = 60^\\circ\\)，\\(\\angle BCF = 90^\\circ\\)。<br>\n故選 (D)（或「\\(\\angle ABC = 60^\\circ, \\angle BCF = 90^\\circ\\)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 210 260\" class=\"w-44 h-56 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Faces Background & Outlines -->\n    <!-- Left lateral face ABED -->\n    <polygon points=\"40,20 72,78 72,203 40,145\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Right lateral face BCFE -->\n    <polygon points=\"72,78 175,45 175,170 72,203\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Top Base ABC -->\n    <polygon points=\"40,20 72,78 175,45\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Hidden rear bottom edge DF (dashed) -->\n    <line x1=\"40\" y1=\"145\" x2=\"175\" y2=\"170\" stroke=\"#0f172a\" stroke-width=\"1.6\" stroke-dasharray=\"3.5,3\"/>\n\n    <!-- Bottom visible edges DE and EF -->\n    <line x1=\"40\" y1=\"145\" x2=\"72\" y2=\"203\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <line x1=\"72\" y1=\"203\" x2=\"175\" y2=\"170\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Vertical lateral edges AD, BE, CF -->\n    <line x1=\"40\" y1=\"20\" x2=\"40\" y2=\"145\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <line x1=\"72\" y1=\"78\" x2=\"72\" y2=\"203\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <line x1=\"175\" y1=\"45\" x2=\"175\" y2=\"170\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Vertex Labels -->\n    <text x=\"24\" y=\"24\" font-size=\"16\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">A</text>\n    <text x=\"76\" y=\"88\" font-size=\"16\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">B</text>\n    <text x=\"182\" y=\"47\" font-size=\"16\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">C</text>\n    <text x=\"22\" y=\"150\" font-size=\"16\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">D</text>\n    <text x=\"72\" y=\"224\" font-size=\"16\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">E</text>\n    <text x=\"182\" y=\"174\" font-size=\"16\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">F</text>\n\n    <!-- Figure label -->\n    <text x=\"105\" y=\"250\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 ( 一 )</text>\n  </svg>\n</div>\n"
        }
      ]
    },
    {
      "levelId": "16-practice-1",
      "levelName": "練功房 1：立體圖形",
      "questions": [
        {
          "id": "16-p1-1",
          "source": "104 會考第 7 題",
          "questionText": "將圖(二)的正四角錐 \\(ABCDE\\) 沿著其中的四個邊剪開後，形成的展開圖為圖(三)。判斷下列哪一個選項中的四個邊可為此四個邊？",
          "options": [
            {
              "text": "\\(\\overline{AC}、\\overline{AD}、\\overline{BC}、\\overline{DE}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\overline{AC}、\\overline{AD}、\\overline{AE}、\\overline{BC}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\overline{AC}、\\overline{BC}、\\overline{AE}、\\overline{DE}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\overline{AB}、\\overline{BE}、\\overline{DE}、\\overline{CD}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\n觀察展開圖圖(三)的拓撲特徵：<br>\n1. **底面正方形的連接邊**：<br>\n   正方形底面僅在相對的兩邊與側面三角形相連，另外兩邊則完全分離，故底面的兩條對邊（如 \\(\\overline{BC}、\\overline{DE}\\)）必被剪開。<br>\n2. **側面三角形的連接邊**：<br>\n   - 左側單獨一個三角形，其左右側棱與其它面分離。<br>\n   - 右側三個三角形相連成扇形（共用頂點 \\(A\\)），表示有 2 條側棱（\\(\\overline{AB}、\\overline{AE}\\)）未剪開。<br>\n   - 故被剪開的側棱為 \\(\\overline{AC}、\\overline{AD}\\)。<br>\n綜合上述，剪開的四個邊為 **\\(\\overline{AC}、\\overline{AD}、\\overline{BC}、\\overline{DE}\\)**。<br>\n故選 (B)（或「\\(\\overline{AC}、\\overline{AD}、\\overline{BC}、\\overline{DE}\\)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 420 185\" class=\"w-full max-w-lg mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Left Diagram: 圖(二) 正四角錐 ABCDE -->\n    <g transform=\"translate(10, 5)\">\n      <!-- Base edges (visible: BC, CD, DE, BE) -->\n      <polygon points=\"55,75 15,108 100,108 140,75\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n      <!-- Lateral edges from Apex A(58, 15) -->\n      <line x1=\"58\" y1=\"15\" x2=\"55\" y2=\"75\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n      <line x1=\"58\" y1=\"15\" x2=\"15\" y2=\"108\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <line x1=\"58\" y1=\"15\" x2=\"100\" y2=\"108\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <line x1=\"58\" y1=\"15\" x2=\"140\" y2=\"75\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n      <!-- Labels -->\n      <text x=\"58\" y=\"10\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">A</text>\n      <text x=\"66\" y=\"80\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">B</text>\n      <text x=\"5\" y=\"120\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">C</text>\n      <text x=\"102\" y=\"122\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">D</text>\n      <text x=\"145\" y=\"80\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">E</text>\n\n      <text x=\"75\" y=\"155\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 ( 二 )</text>\n    </g>\n\n    <!-- Right Diagram: 圖(三) 展開圖 -->\n    <g transform=\"translate(185, 5)\">\n      <!-- Center square base (x=50..95, y=55..100) -->\n      <rect x=\"50\" y=\"55\" width=\"45\" height=\"45\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n      <!-- Left single triangle (attached to x=50, y=55..100, vertex at x=0, y=77.5) -->\n      <polygon points=\"50,55 50,100 0,77.5\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n      <!-- Right 3-triangle cluster sharing vertex at (180, 77.5) -->\n      <!-- Middle triangle attached to x=95, y=55..100 -->\n      <polygon points=\"95,55 95,100 180,77.5\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <!-- Top triangle -->\n      <polygon points=\"95,55 180,77.5 118,20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <!-- Bottom triangle -->\n      <polygon points=\"95,100 180,77.5 118,135\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n      <text x=\"100\" y=\"155\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 ( 三 )</text>\n    </g>\n  </svg>\n</div>\n"
        },
        {
          "id": "16-p1-2",
          "source": "108 會考第 4 題",
          "questionText": "圖(二)的直角柱由 2 個正三角形底面和 3 個矩形側面組成，其中正三角形面積為 \\(a\\)，矩形面積為 \\(b\\)。若將 4 個圖(二)的直角柱緊密堆疊成圖(三)的直角柱，則圖(三)中直角柱的表面積為何？",
          "options": [
            {
              "text": "8a + 6b",
              "isCorrect": true
            },
            {
              "text": "8a + 12b",
              "isCorrect": false
            },
            {
              "text": "4a + 4b",
              "isCorrect": false
            },
            {
              "text": "4a + 2b",
              "isCorrect": false
            }
          ],
          "explanation": "\n觀察圖 (三) 堆疊而成的大直角柱：<br>\n1. **底面積（前後 2 個大正三角形底面）**：<br>\n   每個大正三角形底面由 4 個小正三角形組成，其面積為 \\(4a\\)。<br>\n   因此前後 2 個底面的面積總和 \\(= 2 \\times 4a = \\mathbf{8a}\\)。<br>\n2. **側面積（3 個大矩形側面）**：<br>\n   大正三角形的每條邊長為小正三角形邊長的 2 倍，故每個大矩形側面的面積為小矩形面積的 2 倍（即 \\(2b\\)）。<br>\n   因此 3 個側面的面積總和 \\(= 3 \\times 2b = \\mathbf{6b}\\)。<br>\n3. **大直角柱的總表面積**：<br>\n   \\[\n   \\text{總表面積} = \\text{兩底面積} + \\text{側面積} = \\mathbf{8a + 6b}\n   \\]\n故選 (A)（或選項 [A] 對應的「\\(8a + 6b\\)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 380 170\" class=\"w-full max-w-md mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- ==================== Left: 圖(二) 單個直三稜柱 ==================== -->\n    <g>\n      <!-- Right lateral face -->\n      <polygon points=\"53,95.2 118,59.2 141,99 76,135\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n      <!-- Front triangular base -->\n      <polygon points=\"30,135 53,95.2 76,135\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n      <!-- Caption -->\n      <text x=\"85\" y=\"158\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 ( 二 )</text>\n    </g>\n\n    <!-- ==================== Right: 圖(三) 4個直三稜柱堆疊成大直三稜柱 ==================== -->\n    <g>\n      <!-- Upper lateral rectangle -->\n      <polygon points=\"221,55.3 286,19.3 309,59.2 244,95.2\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n      <!-- Lower lateral rectangle -->\n      <polygon points=\"244,95.2 309,59.2 332,99 267,135\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n      <!-- Front large triangular face (4 sub-triangles) -->\n      <polygon points=\"175,135 221,55.3 267,135\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n      <!-- Sub-triangle division lines -->\n      <line x1=\"198\" y1=\"95.2\" x2=\"244\" y2=\"95.2\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <line x1=\"198\" y1=\"95.2\" x2=\"221\" y2=\"135\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <line x1=\"244\" y1=\"95.2\" x2=\"221\" y2=\"135\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n      <!-- Caption -->\n      <text x=\"254\" y=\"158\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 ( 三 )</text>\n    </g>\n  </svg>\n</div>\n"
        },
        {
          "id": "16-p1-3",
          "source": "107 會考第 15 題",
          "questionText": "圖(七)為一直角柱，其底面是三邊長為 5、12、13 的直角三角形。若下列選項中的圖形均由三個矩形與兩個直角三角形組合而成，且其中一個為圖(七)的直角柱的展開圖，則根據圖形中標示的邊長與直角記號判斷，此展開圖為何？",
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
          "explanation": "\n直角柱的展開圖由 3 個側面矩形（寬度分別為 12、5、13）與 2 個直角三角形底面（兩股為 5、12，斜邊為 13）組成。<br>\n摺疊時：<br>\n1. **上方直角三角形**：以邊長 12 的股接在寬度 12 的矩形上方，鉛直邊長 5 的股剛好對齊並貼合寬度 5 的矩形頂邊，斜邊 13 貼合寬度 13 的矩形頂邊。<br>\n2. **下方直角三角形**：以斜邊 13 接在寬度 13 的矩形下方，邊長 5 的股剛好貼合寬度 5 的矩形底邊，邊長 12 的股貼合寬度 12 的矩形底邊。<br>\n此完全貼合且直角記號正確的展開圖為選項 **(D)**。<br>\n故選 (D)。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-2\">【107 會考 第 15 題 題幹圖形與各選項】</div>\n  <div class=\"flex flex-col md:flex-row items-center justify-center gap-4 max-w-2xl mx-auto\">\n    \n    <!-- Left: Four options (A), (B), (C), (D) -->\n    <div class=\"grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1\">\n      \n      <!-- Option (A) -->\n      <div class=\"border border-slate-300 rounded p-1.5 bg-white shadow-sm flex flex-col items-center\">\n        <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(A)</div>\n        <svg viewBox=\"0 0 140 105\" class=\"w-36 h-28 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n          <!-- 3 Lateral Rectangles (x=15..55..73..121, y=32..72) -->\n          <rect x=\"15\" y=\"32\" width=\"40\" height=\"40\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n          <rect x=\"55\" y=\"32\" width=\"18\" height=\"40\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n          <rect x=\"73\" y=\"32\" width=\"48\" height=\"40\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n          <!-- Width text -->\n          <text x=\"35\" y=\"42\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">12</text>\n          <text x=\"64\" y=\"42\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5</text>\n          <text x=\"97\" y=\"42\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">13</text>\n          <!-- Top triangle on (A) -->\n          <polygon points=\"73,32 121,32 60,10\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n          <polyline points=\"60,10 65,13 62,17\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n          <text x=\"56\" y=\"24\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">5</text>\n          <!-- Bottom triangle on (A) -->\n          <polygon points=\"15,72 55,72 50,95\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n          <polyline points=\"50,95 47,90 52,88\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n          <text x=\"53\" y=\"90\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">5</text>\n        </svg>\n      </div>\n\n      <!-- Option (B) -->\n      <div class=\"border border-slate-300 rounded p-1.5 bg-white shadow-sm flex flex-col items-center\">\n        <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(B)</div>\n        <svg viewBox=\"0 0 140 105\" class=\"w-36 h-28 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n          <!-- 3 Lateral Rectangles -->\n          <rect x=\"15\" y=\"32\" width=\"40\" height=\"40\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n          <rect x=\"55\" y=\"32\" width=\"18\" height=\"40\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n          <rect x=\"73\" y=\"32\" width=\"48\" height=\"40\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n          <text x=\"35\" y=\"42\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">12</text>\n          <text x=\"64\" y=\"42\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5</text>\n          <text x=\"97\" y=\"42\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">13</text>\n          <!-- Top triangle on (B) -->\n          <polygon points=\"73,32 121,32 128,12\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n          <polyline points=\"121,32 121,26 127,26\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n          <text x=\"127\" y=\"24\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">5</text>\n          <!-- Bottom triangle on (B) -->\n          <polygon points=\"73,72 121,72 128,92\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n          <polyline points=\"121,72 121,78 127,78\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n          <text x=\"127\" y=\"88\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">5</text>\n        </svg>\n      </div>\n\n      <!-- Option (C) -->\n      <div class=\"border border-slate-300 rounded p-1.5 bg-white shadow-sm flex flex-col items-center\">\n        <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(C)</div>\n        <svg viewBox=\"0 0 140 105\" class=\"w-36 h-28 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n          <!-- 3 Lateral Rectangles -->\n          <rect x=\"15\" y=\"32\" width=\"40\" height=\"40\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n          <rect x=\"55\" y=\"32\" width=\"18\" height=\"40\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n          <rect x=\"73\" y=\"32\" width=\"48\" height=\"40\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n          <text x=\"35\" y=\"42\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">12</text>\n          <text x=\"64\" y=\"42\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5</text>\n          <text x=\"97\" y=\"42\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">13</text>\n          <!-- Top triangle on (C) -->\n          <polygon points=\"15,32 55,32 55,12\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n          <polyline points=\"55,32 50,32 50,27 55,27\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n          <text x=\"60\" y=\"24\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">5</text>\n          <!-- Bottom triangle on (C) -->\n          <polygon points=\"73,72 121,72 118,94\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n          <polyline points=\"121,72 116,74 118,79\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n          <text x=\"124\" y=\"88\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">5</text>\n        </svg>\n      </div>\n\n      <!-- Option (D) (Correct) -->\n      <div class=\"border-2 border-emerald-500 rounded p-1.5 bg-emerald-50/40 shadow-sm flex flex-col items-center\">\n        <div class=\"text-xs font-bold text-emerald-800 self-start pl-1\">(D) ★ 正確展開圖</div>\n        <svg viewBox=\"0 0 140 105\" class=\"w-36 h-28 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n          <!-- 3 Lateral Rectangles -->\n          <rect x=\"15\" y=\"32\" width=\"40\" height=\"40\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n          <rect x=\"55\" y=\"32\" width=\"18\" height=\"40\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n          <rect x=\"73\" y=\"32\" width=\"48\" height=\"40\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n          <text x=\"35\" y=\"42\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">12</text>\n          <text x=\"64\" y=\"42\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5</text>\n          <text x=\"97\" y=\"42\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">13</text>\n          <!-- Top triangle on (D): attached to 12, vertical leg 5 at boundary -->\n          <polygon points=\"15,32 55,32 55,12\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n          <polyline points=\"55,32 50,32 50,27 55,27\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n          <text x=\"60\" y=\"24\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">5</text>\n          <!-- Bottom triangle on (D): attached to 13, vertical leg 5 at boundary -->\n          <polygon points=\"73,72 121,72 79,94\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n          <polyline points=\"79,94 76,89 81,87\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"0.9\"/>\n          <text x=\"67\" y=\"90\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">5</text>\n        </svg>\n      </div>\n\n    </div>\n\n    <!-- Right: 圖(七) 3D Right triangular prism -->\n    <div class=\"border border-slate-300 rounded p-3 bg-white shadow-sm flex flex-col items-center\">\n      <svg viewBox=\"0 0 150 180\" class=\"w-32 h-40\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- Top base right triangle (15,35)-(70,62)-(120,38) -->\n        <polygon points=\"15,35 70,62 120,38\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <!-- Right angle mark on top base -->\n        <polyline points=\"63,58 66,52 73,56\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        \n        <!-- Lateral rectangles -->\n        <polygon points=\"15,35 70,62 70,142 15,115\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"70,62 120,38 120,118 70,142\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        \n        <!-- Dimension arcs & labels -->\n        <!-- 12 -->\n        <path d=\"M 15,40 C 35,60 55,68 70,64\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n        <text x=\"40\" y=\"60\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">12</text>\n        <!-- 5 -->\n        <path d=\"M 70,64 C 90,58 110,48 120,40\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n        <text x=\"100\" y=\"58\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">5</text>\n        <!-- 13 -->\n        <path d=\"M 15,32 C 60,18 90,20 120,35\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n        <text x=\"70\" y=\"24\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">13</text>\n\n        <text x=\"68\" y=\"168\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 ( 七 )</text>\n      </svg>\n    </div>\n  </div>\n</div>\n"
        }
      ]
    }
  ]
};