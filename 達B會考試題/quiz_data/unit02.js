module.exports = {
  "unitId": "02",
  "unitName": "02-數線與絕對值",
  "bookInfo": "第一冊第 1 章",
  "novelTheme": "天龍八部 (北宋·六脈神劍·逍遙凌波)",
  "levels": [
    {
      "levelId": "02-exam",
      "levelName": "歷屆會考精選",
      "questions": [
        {
          "id": "02-exam-1",
          "source": "111會考 第1題",
          "questionText": "圖(一)數線上的 \\(A、B、C、D\\) 四點所表示的數分別為 \\(a、b、c、d\\)，且 \\(O\\) 為原點。根據圖中各點的位置判斷，下列何者的值最小？",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 340 70\" class=\"w-full max-w-md mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Number Line Main Axis -->\n    <line x1=\"25\" y1=\"35\" x2=\"310\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <!-- Arrowhead -->\n    <polygon points=\"305,31 315,35 305,39\" fill=\"#0f172a\"/>\n\n    <!-- Point C (c) -->\n    <circle cx=\"60\" cy=\"35\" r=\"2.5\" fill=\"#0f172a\"/>\n    <text x=\"60\" y=\"22\" font-size=\"16\" font-style=\"italic\" font-family=\"serif\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">C</text>\n    <text x=\"60\" y=\"52\" font-size=\"16\" font-style=\"italic\" font-family=\"serif\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">c</text>\n\n    <!-- Point D (d) -->\n    <circle cx=\"115\" cy=\"35\" r=\"2.5\" fill=\"#0f172a\"/>\n    <text x=\"115\" y=\"22\" font-size=\"16\" font-style=\"italic\" font-family=\"serif\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">D</text>\n    <text x=\"115\" y=\"52\" font-size=\"16\" font-style=\"italic\" font-family=\"serif\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">d</text>\n\n    <!-- Origin O -->\n    <circle cx=\"168\" cy=\"35\" r=\"2.5\" fill=\"#0f172a\"/>\n    <text x=\"168\" y=\"22\" font-size=\"16\" font-style=\"italic\" font-family=\"serif\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">O</text>\n\n    <!-- Point A (a) - Closest to O -->\n    <circle cx=\"184\" cy=\"35\" r=\"2.5\" fill=\"#0f172a\"/>\n    <text x=\"184\" y=\"22\" font-size=\"16\" font-style=\"italic\" font-family=\"serif\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">A</text>\n    <text x=\"184\" y=\"52\" font-size=\"16\" font-style=\"italic\" font-family=\"serif\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">a</text>\n\n    <!-- Point B (b) -->\n    <circle cx=\"255\" cy=\"35\" r=\"2.5\" fill=\"#0f172a\"/>\n    <text x=\"255\" y=\"22\" font-size=\"16\" font-style=\"italic\" font-family=\"serif\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">B</text>\n    <text x=\"255\" y=\"52\" font-size=\"16\" font-style=\"italic\" font-family=\"serif\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">b</text>\n  </svg>\n</div>\n",
          "options": [
            {
              "text": "\\(|a|\\)",
              "isCorrect": true
            },
            {
              "text": "\\(|b|\\)",
              "isCorrect": false
            },
            {
              "text": "\\(|c|\\)",
              "isCorrect": false
            },
            {
              "text": "\\(|d|\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\n根據數線上點的幾何意義，數的「絕對值」代表該數所對應的點與原點 \\(O\\) 的**距離**：<br>\n- \\(|a| = \\overline{OA}\\)（\\(A\\) 點到原點 \\(O\\) 的距離）<br>\n- \\(|b| = \\overline{OB}\\)（\\(B\\) 點到原點 \\(O\\) 的距離）<br>\n- \\(|c| = \\overline{OC}\\)（\\(C\\) 點到原點 \\(O\\) 的距離）<br>\n- \\(|d| = \\overline{OD}\\)（\\(D\\) 點到原點 \\(O\\) 的距離）<br>\n<br>\n由圖(一)中各點在數線上的位置可明顯觀察到，\\(A\\) 點距離原點 \\(O\\) 最近（即線段 \\(\\overline{OA}\\) 長度最短），因此 **\\(|a|\\) 的值最小**。<br>\n故選 (A)（或「\\(|a|\\)」）。\n"
        }
      ]
    },
    {
      "levelId": "02-practice-1",
      "levelName": "練功房 1--數線與絕對值",
      "questions": [
        {
          "id": "02-p1-1",
          "source": "99 基測 II 第 1 題",
          "questionText": "如圖，將數線上 \\(-2\\) 和 \\(-1\\) 之間的長度以小隔線分成八等分，\\(A\\) 點在其中一隔線上，則線上 \\(A\\) 點表示的數為何？",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 240 50\" class=\"w-64 h-14 mx-auto\">\n    <line x1=\"20\" y1=\"25\" x2=\"220\" y2=\"25\" stroke=\"#334155\" stroke-width=\"2\"/>\n    <line x1=\"40\" y1=\"18\" x2=\"40\" y2=\"32\" stroke=\"#334155\" stroke-width=\"2\"/>\n    <text x=\"40\" y=\"44\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\">-2</text>\n    <line x1=\"200\" y1=\"18\" x2=\"200\" y2=\"32\" stroke=\"#334155\" stroke-width=\"2\"/>\n    <text x=\"200\" y=\"44\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\">-1</text>\n    <line x1=\"60\" y1=\"21\" x2=\"60\" y2=\"29\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n    <line x1=\"80\" y1=\"18\" x2=\"80\" y2=\"32\" stroke=\"#be123c\" stroke-width=\"2\"/>\n    <text x=\"80\" y=\"14\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#be123c\">A</text>\n    <line x1=\"100\" y1=\"21\" x2=\"100\" y2=\"29\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n    <line x1=\"120\" y1=\"21\" x2=\"120\" y2=\"29\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n    <line x1=\"140\" y1=\"21\" x2=\"140\" y2=\"29\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n    <line x1=\"160\" y1=\"21\" x2=\"160\" y2=\"29\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n    <line x1=\"180\" y1=\"21\" x2=\"180\" y2=\"29\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n  </svg>\n</div>\n",
          "options": [
            {
              "text": "\\(-1\\frac{1}{4}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(-1\\frac{3}{4}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(-2\\frac{1}{4}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(-2\\frac{3}{4}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(A\\) 點位於 \\(-1\\) 與 \\(-2\\) 之間，從 \\(-1\\) 向左數 2 格（每格長度 \\(\\frac{1}{8}\\)），即 \\(-1 - \\frac{2}{8} = -1\\frac{1}{4}\\)。故選 (A)。"
        },
        {
          "id": "02-p1-2",
          "source": "95 基測 I 第 7 題",
          "questionText": "下圖為五個公車站 \\(P、O、Q、R、S\\) 在某一筆直道路上的位置（坐標分別為 \\(P:-1.3, O:0, Q:2.4, R:3.7, S:5.0\\) 單位:公里）。今有一公車距離 \\(P\\) 站 4.3 公里，距離 \\(Q\\) 站 0.6 公里，則此公車的位置會在哪兩站之間？",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 280 55\" class=\"w-72 h-14 mx-auto\">\n    <line x1=\"15\" y1=\"25\" x2=\"265\" y2=\"25\" stroke=\"#334155\" stroke-width=\"2\"/>\n    <circle cx=\"40\" cy=\"25\" r=\"3.5\" fill=\"#334155\"/>\n    <text x=\"40\" y=\"15\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\">P(-1.3)</text>\n    <circle cx=\"80\" cy=\"25\" r=\"3.5\" fill=\"#b45309\"/>\n    <text x=\"80\" y=\"15\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#b45309\">O(0)</text>\n    <circle cx=\"150\" cy=\"25\" r=\"3.5\" fill=\"#334155\"/>\n    <text x=\"150\" y=\"15\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\">Q(2.4)</text>\n    <circle cx=\"200\" cy=\"25\" r=\"3.5\" fill=\"#334155\"/>\n    <text x=\"200\" y=\"15\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\">R(3.7)</text>\n    <circle cx=\"245\" cy=\"25\" r=\"3.5\" fill=\"#334155\"/>\n    <text x=\"245\" y=\"15\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\">S(5.0)</text>\n  </svg>\n</div>\n",
          "options": [
            {
              "text": "\\(R\\) 站與 \\(S\\) 站",
              "isCorrect": false
            },
            {
              "text": "\\(P\\) 站與 \\(O\\) 站",
              "isCorrect": false
            },
            {
              "text": "\\(O\\) 站與 \\(Q\\) 站",
              "isCorrect": false
            },
            {
              "text": "\\(Q\\) 站與 \\(R\\) 站",
              "isCorrect": true
            }
          ],
          "explanation": "設公車站坐標為 \\(x\\)。距離 \\(P(-1.3)\\) 4.3公里：\\(x = -1.3 + 4.3 = 3.0\\) 或 \\(-1.3 - 4.3 = -5.6\\)。距離 \\(Q(2.4)\\) 0.6公里：\\(x = 2.4 + 0.6 = 3.0\\) 或 \\(2.4 - 0.6 = 1.8\\)。共同解為 \\(x = 3.0\\)。\\(3.0\\) 介於 \\(Q(2.4)\\) 與 \\(R(3.7)\\) 之間。故選 (D)。"
        },
        {
          "id": "02-p1-3",
          "source": "92 基測 I 第 4 題",
          "questionText": "在下圖的數線上，\\(O\\) 為原點，數線上的點 \\(P、Q、R、S\\) 所表示的數分別為 \\(a、b、c、d\\)。請問下列哪一個大小關係是不正確的？",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 440 70\" class=\"w-full max-w-lg mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Number line with arrow -->\n    <line x1=\"15\" y1=\"30\" x2=\"415\" y2=\"30\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"422,30 413,26 413,34\" fill=\"#0f172a\"/>\n\n    <!-- Ticks -->\n    <line x1=\"41\" y1=\"20\" x2=\"41\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"3\"/>\n<line x1=\"57\" y1=\"24\" x2=\"57\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"73\" y1=\"24\" x2=\"73\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"89\" y1=\"24\" x2=\"89\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"105\" y1=\"24\" x2=\"105\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"121\" y1=\"20\" x2=\"121\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"3\"/>\n<line x1=\"137\" y1=\"24\" x2=\"137\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"153\" y1=\"24\" x2=\"153\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"169\" y1=\"24\" x2=\"169\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"185\" y1=\"24\" x2=\"185\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"201\" y1=\"20\" x2=\"201\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"3\"/>\n<line x1=\"217\" y1=\"24\" x2=\"217\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"233\" y1=\"24\" x2=\"233\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"249\" y1=\"24\" x2=\"249\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"265\" y1=\"20\" x2=\"265\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"3\"/>\n<line x1=\"281\" y1=\"24\" x2=\"281\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"297\" y1=\"24\" x2=\"297\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"313\" y1=\"24\" x2=\"313\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"329\" y1=\"20\" x2=\"329\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"3\"/>\n<line x1=\"345\" y1=\"24\" x2=\"345\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"361\" y1=\"24\" x2=\"361\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"377\" y1=\"24\" x2=\"377\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n<line x1=\"393\" y1=\"24\" x2=\"393\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n\n    <!-- Labels for P (k=-11), Q (k=-4), O (k=0), 1 (k=1), R (k=4), S (k=7) -->\n    <!-- Point P (a) at k=-11 -->\n    <text x=\"89\" y=\"15\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">P</text>\n    <text x=\"89\" y=\"53\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">a</text>\n\n    <!-- Point Q (b) at k=-4 -->\n    <text x=\"201\" y=\"15\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">Q</text>\n    <text x=\"201\" y=\"53\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">b</text>\n\n    <!-- Point O (0) at k=0 -->\n    <text x=\"265\" y=\"15\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">O</text>\n    <text x=\"265\" y=\"53\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">0</text>\n\n    <!-- 1 at k=1 -->\n    <text x=\"281\" y=\"53\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">1</text>\n\n    <!-- Point R (c) at k=4 -->\n    <text x=\"329\" y=\"15\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">R</text>\n    <text x=\"329\" y=\"53\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">c</text>\n\n    <!-- Point S (d) at k=7 -->\n    <text x=\"377\" y=\"15\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">S</text>\n    <text x=\"377\" y=\"53\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">d</text>\n  </svg>\n</div>\n",
          "options": [
            {
              "text": "|a| < |d|",
              "isCorrect": true
            },
            {
              "text": "|0| < |b|",
              "isCorrect": false
            },
            {
              "text": "|a| > |b|",
              "isCorrect": false
            },
            {
              "text": "|b| = |c|",
              "isCorrect": false
            }
          ],
          "explanation": "\n由數線上的格線刻度可讀出各點坐標：<br>\n- \\(P(a) = -11 \\implies |a| = 11\\)<br>\n- \\(Q(b) = -4 \\implies |b| = 4\\)<br>\n- \\(R(c) = 4 \\implies |c| = 4\\)<br>\n- \\(S(d) = 7 \\implies |d| = 7\\)<br>\n檢驗各選項大小關係：<br>\n- **(A) \\(|a| < |d|\\)**：\\(|a| = 11 > |d| = 7\\)，故此敘述**不正確**。<br>\n- (B) \\(|0| < |b|\\)：\\(0 < 4\\)（正確）。<br>\n- (C) \\(|a| > |b|\\)：\\(11 > 4\\)（正確）。<br>\n- (D) \\(|b| = |c|\\)：\\(4 = 4\\)（正確）。<br>\n故選 (A)（或「\\(|a| < |d|\\)」）。\n"
        },
        {
          "id": "02-p1-4",
          "source": "98 基測 I 第 3 題",
          "questionText": "已知在數線上，\\(O\\) 為原點，\\(A、B\\) 兩點的坐標分別為 \\(a、b\\)。利用下列 \\(A、B、O\\) 三點在數線上的位置關係，判斷哪一個選項中的 \\(|a| < |b|\\)？",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-2\">【98 基測 I 第 3 題 各選項數線】</div>\n  <svg viewBox=\"0 0 480 125\" class=\"w-full max-w-xl mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- ==================== Row 1: (A) and (B) ==================== -->\n    <!-- (A): B(65), O(95), A(170) -> OB=30, OA=75 -> |a| > |b| -->\n    <g transform=\"translate(10, 5)\">\n      <text x=\"5\" y=\"29\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">(A)</text>\n      <!-- Line -->\n      <line x1=\"30\" y1=\"25\" x2=\"200\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <polygon points=\"207,25 198,21 198,29\" fill=\"#0f172a\"/>\n      <!-- Points -->\n      <circle cx=\"65\" cy=\"25\" r=\"3\" fill=\"#0f172a\"/>\n      <text x=\"65\" y=\"14\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">B</text>\n      <circle cx=\"95\" cy=\"25\" r=\"3\" fill=\"#0f172a\"/>\n      <text x=\"95\" y=\"14\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">O</text>\n      <circle cx=\"170\" cy=\"25\" r=\"3\" fill=\"#0f172a\"/>\n      <text x=\"170\" y=\"14\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">A</text>\n    </g>\n\n    <!-- (B): B(280), O(385), A(415) -> OB=105, OA=30 -> |a| < |b| (Correct) -->\n    <g transform=\"translate(245, 5)\">\n      <text x=\"5\" y=\"29\" font-size=\"13\" font-weight=\"bold\" fill=\"#16a34a\">(B) ★</text>\n      <!-- Line -->\n      <line x1=\"35\" y1=\"25\" x2=\"200\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <polygon points=\"207,25 198,21 198,29\" fill=\"#0f172a\"/>\n      <!-- Points -->\n      <circle cx=\"70\" cy=\"25\" r=\"3\" fill=\"#0f172a\"/>\n      <text x=\"70\" y=\"14\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">B</text>\n      <circle cx=\"155\" cy=\"25\" r=\"3\" fill=\"#0f172a\"/>\n      <text x=\"155\" y=\"14\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">O</text>\n      <circle cx=\"185\" cy=\"25\" r=\"3\" fill=\"#0f172a\"/>\n      <text x=\"185\" y=\"14\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">A</text>\n    </g>\n\n    <!-- ==================== Row 2: (C) and (D) ==================== -->\n    <!-- (C): A(65), O(150), B(185) -> OA=85, OB=35 -> |a| > |b| -->\n    <g transform=\"translate(10, 65)\">\n      <text x=\"5\" y=\"29\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">(C)</text>\n      <!-- Line -->\n      <line x1=\"30\" y1=\"25\" x2=\"200\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <polygon points=\"207,25 198,21 198,29\" fill=\"#0f172a\"/>\n      <!-- Points -->\n      <circle cx=\"65\" cy=\"25\" r=\"3\" fill=\"#0f172a\"/>\n      <text x=\"65\" y=\"14\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">A</text>\n      <circle cx=\"150\" cy=\"25\" r=\"3\" fill=\"#0f172a\"/>\n      <text x=\"150\" y=\"14\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">O</text>\n      <circle cx=\"185\" cy=\"25\" r=\"3\" fill=\"#0f172a\"/>\n      <text x=\"185\" y=\"14\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">B</text>\n    </g>\n\n    <!-- (D): A(65), B(150), O(185) -> OA=120, OB=35 -> |a| > |b| -->\n    <g transform=\"translate(245, 65)\">\n      <text x=\"5\" y=\"29\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">(D)</text>\n      <!-- Line -->\n      <line x1=\"35\" y1=\"25\" x2=\"200\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <polygon points=\"207,25 198,21 198,29\" fill=\"#0f172a\"/>\n      <!-- Points -->\n      <circle cx=\"70\" cy=\"25\" r=\"3\" fill=\"#0f172a\"/>\n      <text x=\"70\" y=\"14\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">A</text>\n      <circle cx=\"155\" cy=\"25\" r=\"3\" fill=\"#0f172a\"/>\n      <text x=\"155\" y=\"14\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">B</text>\n      <circle cx=\"185\" cy=\"25\" r=\"3\" fill=\"#0f172a\"/>\n      <text x=\"185\" y=\"14\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">O</text>\n    </g>\n  </svg>\n</div>\n",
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
          "explanation": "\n在數線上：<br>\n- \\(|a|\\) 代表 \\(A\\) 點到原點 \\(O\\) 的距離（即線段長 \\(\\overline{OA}\\)）。<br>\n- \\(|b|\\) 代表 \\(B\\) 點到原點 \\(O\\) 的距離（即線段長 \\(\\overline{OB}\\)）。<br>\n題目要求 \\(|a| < |b|\\)，即表示 \\(\\overline{OA} < \\overline{OB}\\)（\\(A\\) 點離原點 \\(O\\) 較近，\\(B\\) 點離原點 \\(O\\) 較遠）。<br>\n觀察各選項圖形：<br>\n- (A)：\\(\\overline{OA} > \\overline{OB} \\implies |a| > |b|\\)<br>\n- **(B)**：\\(\\overline{OA} < \\overline{OB} \\implies |a| < |b|\\)（符合條件）<br>\n- (C)：\\(\\overline{OA} > \\overline{OB} \\implies |a| > |b|\\)<br>\n- (D)：\\(\\overline{OA} > \\overline{OB} \\implies |a| > |b|\\)<br>\n故選 (B)（或選項 [C] 對應的 (B)）。\n"
        },
        {
          "id": "02-p1-5",
          "source": "100 聯測第 1 題",
          "questionText": "右圖數線上的 \\(O\\) 是原點，\\(A、B、C\\) 三點所表示的數分別為 \\(a、b、c\\)。根據圖中各點的位置，下列各數的絕對值的比較何者正確？",
          "options": [
            {
              "text": "|b| < |c|",
              "isCorrect": true
            },
            {
              "text": "|b| > |c|",
              "isCorrect": false
            },
            {
              "text": "|a| < |b|",
              "isCorrect": false
            },
            {
              "text": "|a| > |c|",
              "isCorrect": false
            }
          ],
          "explanation": "\n在數線上，一個數的「絕對值」代表該點到原點 \\(O\\) 的「距離」：<br>\n- \\(|a| = \\overline{OA}\\)<br>\n- \\(|b| = \\overline{OB}\\)<br>\n- \\(|c| = \\overline{OC}\\)<br>\n觀察數線上各點到原點 \\(O\\) 的距離可知：<br>\n\\(\\overline{OC} > \\overline{OA} > \\overline{OB} \\implies |c| > |a| > |b|\\)。<br>\n因此 **\\(|b| < |c|\\)** 為正確敘述。<br>\n故選 (A)（或選項 [C] 對應的「\\(|b| < |c|\\)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 320 65\" class=\"w-full max-w-sm mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Number line with arrow -->\n    <line x1=\"15\" y1=\"30\" x2=\"295\" y2=\"30\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"302,30 293,26 293,34\" fill=\"#0f172a\"/>\n\n    <!-- Tick C -->\n    <line x1=\"35\" y1=\"23\" x2=\"35\" y2=\"37\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"35\" y=\"52\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">C</text>\n\n    <!-- Tick A -->\n    <line x1=\"135\" y1=\"23\" x2=\"135\" y2=\"37\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"135\" y=\"52\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">A</text>\n\n    <!-- Tick O (Origin) -->\n    <line x1=\"210\" y1=\"23\" x2=\"210\" y2=\"37\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"210\" y=\"52\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">O</text>\n\n    <!-- Tick B -->\n    <line x1=\"250\" y1=\"23\" x2=\"250\" y2=\"37\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"250\" y=\"52\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">B</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "02-p1-6",
          "source": "109 會考第 6 題",
          "questionText": "右圖數線上的 \\(A、B、C\\) 三點所表示的數分別為 \\(a、b、c\\)，且原點為 \\(O\\)。根據圖中各點位置，判斷下列四個式子的值何者最大？",
          "options": [
            {
              "text": "|a| + |b|",
              "isCorrect": true
            },
            {
              "text": "|a| + |c|",
              "isCorrect": false
            },
            {
              "text": "|a - c|",
              "isCorrect": false
            },
            {
              "text": "|b - c|",
              "isCorrect": false
            }
          ],
          "explanation": "\n由數線上各點的幾何意義（兩點間距離與絕對值定義）分析：<br>\n- \\(|b - c| = \\overline{BC}\\)（\\(B\\) 到 \\(C\\) 的距離）<br>\n- \\(|a - c| = |a| + |c| = \\overline{AC}\\)（\\(A\\) 到 \\(C\\) 的距離）<br>\n- \\(|a| + |b| = \\overline{OA} + \\overline{OB} = \\overline{AB}\\)（最左端點 \\(B\\) 到最右端點 \\(A\\) 的距離）<br>\n觀察數線可知線段長度 \\(\\overline{AB} > \\overline{AC} > \\overline{BC}\\)，<br>\n因此 **\\(|a| + |b|\\)** 的值為最大。<br>\n故選 (D)（或「\\(|a| + |b|\\)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 320 70\" class=\"w-full max-w-sm mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Number Line with arrow -->\n    <line x1=\"15\" y1=\"35\" x2=\"295\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"302,35 293,31 293,39\" fill=\"#0f172a\"/>\n\n    <!-- Point B (b) -->\n    <circle cx=\"35\" cy=\"35\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"35\" y=\"21\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">B</text>\n    <text x=\"35\" y=\"53\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">b</text>\n\n    <!-- Point C (c) -->\n    <circle cx=\"95\" cy=\"35\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"95\" y=\"21\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">C</text>\n    <text x=\"95\" y=\"53\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">c</text>\n\n    <!-- Origin O -->\n    <circle cx=\"205\" cy=\"35\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"205\" y=\"21\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">O</text>\n\n    <!-- Point A (a) -->\n    <circle cx=\"260\" cy=\"35\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"260\" y=\"21\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">A</text>\n    <text x=\"260\" y=\"53\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">a</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "02-p1-7",
          "source": "109 會考補考 09",
          "questionText": "如圖，數線上由左至右依序有 \\(A、B、C\\) 三點，其中 \\(B\\) 點坐標為 \\(-1\\)，\\(C\\) 點坐標為 \\(3\\)。若 \\(\\overline{AC} = 3\\overline{BC}\\)，則 \\(A\\) 點的坐標為何？",
          "options": [
            {
              "text": "-9",
              "isCorrect": true
            },
            {
              "text": "-13",
              "isCorrect": false
            },
            {
              "text": "-5",
              "isCorrect": false
            },
            {
              "text": "-7",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **計算線段 \\(\\overline{BC}\\) 的長度**：<br>\n   \\[\n   \\overline{BC} = 3 - (-1) = 4\n   \\]\n2. **計算線段 \\(\\overline{AC}\\) 的長度**：<br>\n   \\[\n   \\overline{AC} = 3 \\times \\overline{BC} = 3 \\times 4 = 12\n   \\]\n3. **求 \\(A\\) 點的坐標**：<br>\n   因為 \\(A\\) 點位於 \\(C\\) 點的左側，故 \\(A\\) 點坐標為：<br>\n   \\[\n   C - \\overline{AC} = 3 - 12 = \\mathbf{-9}\n   \\]\n故選 (A)（或「-9」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 310 65\" class=\"w-full max-w-sm mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Number line with arrow -->\n    <line x1=\"15\" y1=\"25\" x2=\"285\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"292,25 283,21 283,29\" fill=\"#0f172a\"/>\n\n    <!-- Point A -->\n    <circle cx=\"60\" cy=\"25\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"60\" y=\"14\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">A</text>\n\n    <!-- Point B (-1) -->\n    <circle cx=\"180\" cy=\"25\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"180\" y=\"14\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">B</text>\n    <text x=\"180\" y=\"47\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">-1</text>\n\n    <!-- Point C (3) -->\n    <circle cx=\"240\" cy=\"25\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"240\" y=\"14\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">C</text>\n    <text x=\"240\" y=\"47\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">3</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "02-p1-8",
          "source": "97 基測 I 第 4 題",
          "questionText": "下圖表示數線上四個點的位置關係，且它們表示的數由左至右分別為 \\(p、q、r、s\\)。若 \\(|p - r| = 10\\)，\\(|p - s| = 12\\)，\\(|q - s| = 9\\)，則 \\(|q - r| = ?\\)",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 320 60\" class=\"w-full max-w-md mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Number line with arrow -->\n    <line x1=\"15\" y1=\"25\" x2=\"295\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"302,25 293,21 293,29\" fill=\"#0f172a\"/>\n\n    <!-- Point p -->\n    <circle cx=\"45\" cy=\"25\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"45\" y=\"48\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">p</text>\n\n    <!-- Point q -->\n    <circle cx=\"100\" cy=\"25\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"100\" y=\"48\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">q</text>\n\n    <!-- Point r -->\n    <circle cx=\"228\" cy=\"25\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"228\" y=\"48\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">r</text>\n\n    <!-- Point s -->\n    <circle cx=\"265\" cy=\"25\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"265\" y=\"48\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">s</text>\n  </svg>\n</div>\n",
          "options": [
            {
              "text": "7",
              "isCorrect": true
            },
            {
              "text": "13",
              "isCorrect": false
            },
            {
              "text": "11",
              "isCorrect": false
            },
            {
              "text": "9",
              "isCorrect": false
            }
          ],
          "explanation": "\n由數線上四點由左至右順序可知 \\(p < q < r < s\\)：<br>\n1. \\(|p - r| = r - p = 10\\)（線段 \\(\\overline{PR} = 10\\)）<br>\n2. \\(|p - s| = s - p = 12\\)（線段 \\(\\overline{PS} = 12\\)）<br>\n3. \\(|q - s| = s - q = 9\\)（線段 \\(\\overline{QS} = 9\\)）<br>\n因此：<br>\n- 線段 \\(\\overline{RS} = \\overline{PS} - \\overline{PR} = 12 - 10 = 2\\)<br>\n- 線段 \\(\\overline{QR} = \\overline{QS} - \\overline{RS} = 9 - 2 = 7\\)<br>\n故 \\(|q - r| = \\overline{QR} = \\mathbf{7}\\)。<br>\n故選 (A)（或「7」）。\n"
        },
        {
          "id": "02-p1-9",
          "source": "105 會考第 5 題",
          "questionText": "右圖數線上的 \\(A、B、C\\) 三點由左至右所表示的數分別為 \\(a、b、c\\)。若 \\(|a - b| = 3\\)，\\(|b - c| = 5\\)，且原點 \\(O\\) 與 \\(A、B\\) 的距離分別為 4、1，則關於 \\(O\\) 的位置，下列敘述何者正確？",
          "options": [
            {
              "text": "介於 A、B 之間",
              "isCorrect": false
            },
            {
              "text": "在 C 的右邊",
              "isCorrect": false
            },
            {
              "text": "在 A 的左邊",
              "isCorrect": false
            },
            {
              "text": "介於 B、C 之間",
              "isCorrect": true
            }
          ],
          "explanation": "\n1. **分析各點間距離**：<br>\n   - 線段 \\(\\overline{AB} = |a - b| = 3\\)<br>\n   - 線段 \\(\\overline{BC} = |b - c| = 5\\)<br>\n2. **判斷原點 \\(O\\) 的位置**：<br>\n   - 原點 \\(O\\) 到 \\(A\\) 的距離為 4，到 \\(B\\) 的距離為 1。<br>\n   - 因為 \\(\\overline{OA} = \\overline{AB} + \\overline{OB} = 3 + 1 = 4\\)，這表示點 \\(B\\) 介於 \\(A\\) 與 \\(O\\) 之間（即 \\(O\\) 位於 \\(B\\) 的右側 1 單位處）。<br>\n   - 又因為 \\(\\overline{BC} = 5 > 1\\)，所以原點 \\(O\\) 位於 \\(B\\) 點右邊 1 單位處，恰好**介於 \\(B、C\\) 之間**。<br>\n故選 (C)（或「介於 B、C 之間」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 320 55\" class=\"w-full max-w-sm mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Number line with arrow -->\n    <line x1=\"15\" y1=\"25\" x2=\"295\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"302,25 293,21 293,29\" fill=\"#0f172a\"/>\n\n    <!-- Point A -->\n    <circle cx=\"55\" cy=\"25\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"55\" y=\"14\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">A</text>\n\n    <!-- Point B (AB = 3 units -> 80px) -->\n    <circle cx=\"135\" cy=\"25\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"135\" y=\"14\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">B</text>\n\n    <!-- Point C (BC = 5 units -> 133px) -->\n    <circle cx=\"268\" cy=\"25\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"268\" y=\"14\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">C</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "02-p1-10",
          "source": "108 會考 10",
          "questionText": "數線上有 \\(O、A、B、C\\) 四點，各點位置與坐標為 \\(A(-5)、C(c)、O(0)、B(5)\\)。若數線上有一點 \\(D\\)，\\(D\\) 點所表示的數為 \\(d\\)，且 \\(|d - 5| = |d - c|\\)，則關於 \\(D\\) 點的位置，下列敘述何者正確？",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 240 50\" class=\"w-60 h-14 mx-auto\">\n    <line x1=\"20\" y1=\"25\" x2=\"220\" y2=\"25\" stroke=\"#334155\" stroke-width=\"2\"/>\n    <circle cx=\"40\" cy=\"25\" r=\"3.5\" fill=\"#334155\"/>\n    <text x=\"40\" y=\"15\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\">A(-5)</text>\n    <circle cx=\"85\" cy=\"25\" r=\"3.5\" fill=\"#be123c\"/>\n    <text x=\"85\" y=\"15\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#be123c\">C(c)</text>\n    <circle cx=\"120\" cy=\"25\" r=\"3.5\" fill=\"#b45309\"/>\n    <text x=\"120\" y=\"15\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#b45309\">O(0)</text>\n    <circle cx=\"200\" cy=\"25\" r=\"3.5\" fill=\"#334155\"/>\n    <text x=\"200\" y=\"15\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\">B(5)</text>\n  </svg>\n</div>\n",
          "options": [
            {
              "text": "在 \\(A\\) 的左邊",
              "isCorrect": false
            },
            {
              "text": "介於 \\(A、C\\) 之間",
              "isCorrect": false
            },
            {
              "text": "介於 \\(C、O\\) 之間",
              "isCorrect": false
            },
            {
              "text": "介於 \\(O、B\\) 之間",
              "isCorrect": true
            }
          ],
          "explanation": "\\(|d - 5| = |d - c|\\) 表示 \\(D\\) 是 5 與 \\(c\\) 的中點，\\(d = \\frac{5 + c}{2}\\)。因為 \\(-5 < c < 0\\)，所以 \\(0 < 5 + c < 5 \\implies 0 < d < 2.5\\)，\\(D\\) 點介於 \\(O(0)\\) 與 \\(B(5)\\) 之間。故選 (D)。"
        },
        {
          "id": "02-p1-11",
          "source": "107 會考 12",
          "questionText": "圖為 \\(O、A、B、C\\) 四點在數線上的位置圖，其中 \\(O\\) 為原點，點順序由左至右為 \\(A、C、O、B\\)，且 \\(\\overline{AC} = 1\\)，\\(\\overline{OA} = \\overline{OB}\\)。若 \\(C\\) 點所表示的數為 \\(x\\)，則 \\(B\\) 點所表示的數與下列何者相等？",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 240 50\" class=\"w-60 h-14 mx-auto\">\n    <line x1=\"20\" y1=\"25\" x2=\"220\" y2=\"25\" stroke=\"#334155\" stroke-width=\"2\"/>\n    <circle cx=\"40\" cy=\"25\" r=\"3.5\" fill=\"#334155\"/>\n    <text x=\"40\" y=\"15\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\">A</text>\n    <circle cx=\"75\" cy=\"25\" r=\"3.5\" fill=\"#be123c\"/>\n    <text x=\"75\" y=\"15\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#be123c\">C(x)</text>\n    <circle cx=\"120\" cy=\"25\" r=\"3.5\" fill=\"#b45309\"/>\n    <text x=\"120\" y=\"15\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\" fill=\"#b45309\">O(0)</text>\n    <circle cx=\"200\" cy=\"25\" r=\"3.5\" fill=\"#334155\"/>\n    <text x=\"200\" y=\"15\" font-size=\"9\" font-weight=\"bold\" text-anchor=\"middle\">B</text>\n  </svg>\n</div>\n",
          "options": [
            {
              "text": "\\(-(x + 1)\\)",
              "isCorrect": false
            },
            {
              "text": "\\(-(x - 1)\\)",
              "isCorrect": true
            },
            {
              "text": "\\(x + 1\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x - 1\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(A\\) 在 \\(C(x)\\) 的左邊 1 單位，所以 \\(A\\) 點坐標為 \\(x - 1\\)。因為 \\(\\overline{OA} = \\overline{OB}\\)，且 \\(A\\) 在負向、\\(B\\) 在正向，所以 \\(B = -A = -(x - 1)\\)。故選 (B)。"
        }
      ]
    }
  ]
};