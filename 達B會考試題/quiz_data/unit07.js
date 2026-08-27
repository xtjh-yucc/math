module.exports = {
  "unitId": "07",
  "unitName": "07-直角座標與直線",
  "bookInfo": "第二冊第 2 章",
  "novelTheme": "鹿鼎記 (清康熙·韋小寶神行百變·天地會)",
  "levels": [
    {
      "levelId": "07-exam",
      "levelName": "歷屆會考精選",
      "questions": [
        {
          "id": "07-exam-1",
          "source": "111會考 第七題",
          "questionText": "已知坐標平面上有一直線 \\(L\\) 與一點 \\(A\\)，若 \\(L\\) 的方程式為 \\(x = -2\\)，\\(A\\) 點坐標為 \\((6, 5)\\)，則 \\(A\\) 點到直線 \\(L\\) 的距離為何？",
          "options": [
            {
              "text": "3",
              "isCorrect": false
            },
            {
              "text": "4",
              "isCorrect": false
            },
            {
              "text": "7",
              "isCorrect": false
            },
            {
              "text": "8",
              "isCorrect": true
            }
          ],
          "explanation": "\\(A(6, 5)\\) 到鉛直線 \\(x = -2\\) 的水平距離為 \\(|6 - (-2)| = 8\\)。故選 (D)。"
        },
        {
          "id": "07-exam-2",
          "source": "111會考(補) 第一題",
          "questionText": "圖(一)為一坐標平面，若從坐標平面上的點 \\((-1, 2)\\) 出發，則下列哪一種方式可以移動到點 \\((3, -1)\\)？",
          "options": [
            {
              "text": "向左移動 3 單位，向下移動 4 單位",
              "isCorrect": false
            },
            {
              "text": "向左移動 3 單位，向上移動 4 單位",
              "isCorrect": false
            },
            {
              "text": "向右移動 4 單位，向下移動 3 單位",
              "isCorrect": true
            },
            {
              "text": "向右移動 4 單位，向上移動 3 單位",
              "isCorrect": false
            }
          ],
          "explanation": "\\(x\\) 坐標從 \\(-1\\) 到 \\(3\\)：向右 \\(3 - (-1) = 4\\) 單位；\\(y\\) 坐標從 \\(2\\) 到 \\(-1\\)：向下 \\(2 - (-1) = 3\\) 單位。故選 (C)。",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【圖(一) 坐標平面移動】</div>\n  <svg viewBox=\"0 0 160 140\" class=\"w-40 h-36 mx-auto\">\n    <line x1=\"10\" y1=\"80\" x2=\"150\" y2=\"80\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n    <line x1=\"60\" y1=\"10\" x2=\"60\" y2=\"130\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n    <text x=\"145\" y=\"75\" font-size=\"8\">x</text>\n    <text x=\"65\" y=\"15\" font-size=\"8\">y</text>\n    <circle cx=\"45\" cy=\"50\" r=\"3.5\" fill=\"#be123c\"/>\n    <text x=\"35\" y=\"42\" font-size=\"8\" font-weight=\"bold\" fill=\"#be123c\">(-1, 2)</text>\n    <circle cx=\"105\" cy=\"95\" r=\"3.5\" fill=\"#0891b2\"/>\n    <text x=\"110\" y=\"108\" font-size=\"8\" font-weight=\"bold\" fill=\"#0891b2\">(3, -1)</text>\n    <path d=\"M 45,50 L 105,50 L 105,95\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.5\" stroke-dasharray=\"3,3\"/>\n  </svg>\n</div>\n"
        },
        {
          "id": "07-exam-3",
          "source": "112會考 第五題",
          "questionText": "坐標平面上，一次函數 \\(y = -2x - 6\\) 的圖形通過下列哪一個點？",
          "options": [
            {
              "text": "(-4, 1)",
              "isCorrect": false
            },
            {
              "text": "(-4, 2)",
              "isCorrect": true
            },
            {
              "text": "(-4, -1)",
              "isCorrect": false
            },
            {
              "text": "(-4, -2)",
              "isCorrect": false
            }
          ],
          "explanation": "將 \\(x = -4\\) 代入：\\(y = -2(-4) - 6 = 8 - 6 = 2\\)，故通過點 \\((-4, 2)\\)。故選 (B)。"
        },
        {
          "id": "07-exam-4",
          "source": "112會考 第七題",
          "questionText": "如圖(二)，坐標平面上直線 \\(L\\) 的方程式為 \\(x = -5\\)，直線 \\(M\\) 的方程式為 \\(y = -3\\)，\\(P\\) 點的坐標為 \\((a, b)\\)。根據圖(二)中 \\(P\\) 點位置（位於直線 \\(L\\) 左方且在直線 \\(M\\) 下方），下列關係何者正確？",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【圖(二) 直線 \\(L: x=-5, M: y=-3\\) 與點 \\(P\\)】</div>\n  <svg viewBox=\"0 0 160 140\" class=\"w-40 h-36 mx-auto\">\n    <line x1=\"10\" y1=\"60\" x2=\"150\" y2=\"60\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n    <line x1=\"100\" y1=\"10\" x2=\"100\" y2=\"130\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n    <text x=\"145\" y=\"55\" font-size=\"8\">x</text>\n    <text x=\"105\" y=\"15\" font-size=\"8\">y</text>\n    <line x1=\"40\" y1=\"10\" x2=\"40\" y2=\"130\" stroke=\"#be123c\" stroke-width=\"1.5\"/>\n    <text x=\"40\" y=\"8\" font-size=\"8\" text-anchor=\"middle\" fill=\"#be123c\">L: x=-5</text>\n    <line x1=\"10\" y1=\"100\" x2=\"150\" y2=\"100\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <text x=\"145\" y=\"112\" font-size=\"8\" fill=\"#0284c7\">M: y=-3</text>\n    <circle cx=\"40\" cy=\"100\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"25\" y=\"112\" font-size=\"9\" font-weight=\"bold\">P</text>\n  </svg>\n</div>\n",
          "options": [
            {
              "text": "\\(a < -5，b > -3\\)",
              "isCorrect": false
            },
            {
              "text": "\\(a < -5，b < -3\\)",
              "isCorrect": true
            },
            {
              "text": "\\(a > -5，b > -3\\)",
              "isCorrect": false
            },
            {
              "text": "\\(a > -5，b < -3\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(P\\) 點在鉛直線 \\(L(x=-5)\\) 的左側，故 \\(a < -5\\)；在水平線 \\(M(y=-3)\\) 的下方，故 \\(b < -3\\)。故選 (B)。"
        },
        {
          "id": "07-exam-5",
          "source": "112會考大陸考場 第五題",
          "questionText": "圖(一)的方格紙中，每個方格的邊長為 1，且有三個黑棋和一個白棋在方格紙格線的交點上。今在此方格紙上建立直角坐標平面，並以邊長 1 作為 \\(x\\) 軸與 \\(y\\) 軸的單位長。若在 \\((-1, 3)\\) 的位置再放上一個黑棋後，四個黑棋恰好是一個正方形的四個頂點，則根據圖(一)，白棋所在位置的坐標為何？",
          "options": [
            {
              "text": "(2, -2)",
              "isCorrect": true
            },
            {
              "text": "(2, -8)",
              "isCorrect": false
            },
            {
              "text": "(4, -2)",
              "isCorrect": false
            },
            {
              "text": "(4, -8)",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **正方形頂點坐標分析**：<br>\n   設圖中三個黑棋位置分別為：<br>\n   左上黑棋 \\(B_1\\)、左下黑棋 \\(B_2\\)、右下黑棋 \\(B_3\\)。<br>\n   由圖可知 \\(B_1\\) 與 \\(B_2\\) 鉛直相距 3 格，\\(B_2\\) 與 \\(B_3\\) 水平相距 3 格。<br>\n   欲與三黑棋形成邊長為 3 的正方形，第四個黑棋 \\(B_4\\) 必位於右上角，其坐標為 \\((-1, 3)\\)。<br>\n   因此可推得其餘頂點坐標：<br>\n   - \\(B_3\\)（右下黑棋）：坐標為 \\((-1, 3 - 3) = (-1, 0)\\)<br>\n   - \\(B_2\\)（左下黑棋）：坐標為 \\((-1 - 3, 0) = (-4, 0)\\)<br>\n   - \\(B_1\\)（左上黑棋）：坐標為 \\((-4, 3)\\)<br>\n2. **求白棋坐標**：<br>\n   觀察圖(一)中白棋相對於左下黑棋 \\(B_2(-4, 0)\\) 的位置：<br>\n   - 向右移動 6 格 $\\implies x = -4 + 6 = 2$<br>\n   - 向下移動 2 格 $\\implies y = 0 - 2 = -2$<br>\n   故白棋所在位置的坐標為 **(2, -2)**。<br>\n故選 (A)（或「(2, -2)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 220 235\" class=\"w-48 h-52 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Outer Frame -->\n    <rect x=\"20\" y=\"15\" width=\"180\" height=\"180\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n\n    <!-- 12x12 Grid Lines -->\n    <line x1=\"20\" y1=\"15\" x2=\"200\" y2=\"15\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"20\" y1=\"15\" x2=\"20\" y2=\"195\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"20\" y1=\"30\" x2=\"200\" y2=\"30\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"195\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"20\" y1=\"45\" x2=\"200\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"50\" y1=\"15\" x2=\"50\" y2=\"195\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"20\" y1=\"60\" x2=\"200\" y2=\"60\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"65\" y1=\"15\" x2=\"65\" y2=\"195\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"20\" y1=\"75\" x2=\"200\" y2=\"75\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"80\" y1=\"15\" x2=\"80\" y2=\"195\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"20\" y1=\"90\" x2=\"200\" y2=\"90\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"95\" y1=\"15\" x2=\"95\" y2=\"195\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"20\" y1=\"105\" x2=\"200\" y2=\"105\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"110\" y1=\"15\" x2=\"110\" y2=\"195\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"20\" y1=\"120\" x2=\"200\" y2=\"120\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"125\" y1=\"15\" x2=\"125\" y2=\"195\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"20\" y1=\"135\" x2=\"200\" y2=\"135\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"140\" y1=\"15\" x2=\"140\" y2=\"195\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"20\" y1=\"150\" x2=\"200\" y2=\"150\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"155\" y1=\"15\" x2=\"155\" y2=\"195\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"20\" y1=\"165\" x2=\"200\" y2=\"165\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"170\" y1=\"15\" x2=\"170\" y2=\"195\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"20\" y1=\"180\" x2=\"200\" y2=\"180\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"185\" y1=\"15\" x2=\"185\" y2=\"195\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"20\" y1=\"195\" x2=\"200\" y2=\"195\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n<line x1=\"200\" y1=\"15\" x2=\"200\" y2=\"195\" stroke=\"#0f172a\" stroke-width=\"1.1\"/>\n\n\n    <!-- Black connecting segments -->\n    <line x1=\"50\" y1=\"60\" x2=\"50\" y2=\"105\" stroke=\"#0f172a\" stroke-width=\"2.5\"/>\n    <line x1=\"50\" y1=\"105\" x2=\"95\" y2=\"105\" stroke=\"#0f172a\" stroke-width=\"2.5\"/>\n\n    <!-- 3 Black Stones -->\n    <circle cx=\"50\" cy=\"60\" r=\"5.5\" fill=\"#0f172a\"/>\n    <circle cx=\"50\" cy=\"105\" r=\"5.5\" fill=\"#0f172a\"/>\n    <circle cx=\"95\" cy=\"105\" r=\"5.5\" fill=\"#0f172a\"/>\n\n    <!-- 1 White Stone -->\n    <circle cx=\"140\" cy=\"135\" r=\"5.5\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Figure label -->\n    <text x=\"110\" y=\"222\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 ( 一 )</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "07-exam-6",
          "source": "113會考 第四題",
          "questionText": "若想在圖(二)的方格紙上沿著格線畫出坐標平面的 \\(x\\) 軸、\\(y\\) 軸並標記原點，且以小方格邊長作為單位長，則下列哪一種畫法可在方格紙的範圍內標出 \\((5, 3)、(-4, -4)、(-3, 4)、(3, -5)\\) 四點？",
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
          "explanation": "\n欲在 \\(10 \\times 10\\) 的方格紙內完整標出 \\((5, 3)、(-4, -4)、(-3, 4)、(3, -5)\\) 四點：<br>\n1. **\\(x\\) 軸方向範圍**：<br>\n   - 最小值為 \\(-4\\)，最大值為 \\(5\\)。<br>\n   - \\(y\\) 軸左側至少需有 4 格，右側至少需有 5 格。<br>\n2. **\\(y\\) 軸方向範圍**：<br>\n   - 最小值為 \\(-5\\)，最大值為 \\(4\\)。<br>\n   - \\(x\\) 軸下方至少需有 5 格（容納 \\(y = -5\\)），上方至少需有 4 格（容納 \\(y = 4\\)）。<br>\n3. **各選項檢查**：<br>\n   - 選項 (A)、(B)、(C) 的 \\(x\\) 軸下方皆僅有 3 格，無法標出 \\(y = -5\\) 的點 \\((3, -5)\\)（超出下邊界）。<br>\n   - 選項 **(D)** 的 \\(x\\) 軸位於偏上方（下方留有 6 格，上方留有 4 格；左側留有 4 格，右側留有 6 格），恰可完整容納此四點。<br>\n故選 (D)。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-2\">【113 會考 第四題 題幹圖(二)與各選項畫法】</div>\n  <div class=\"flex flex-col md:flex-row items-center justify-center gap-4 max-w-2xl mx-auto\">\n    \n    <!-- 4 Options Grid -->\n    <div class=\"grid grid-cols-2 gap-2 flex-1\">\n      <!-- (A): ox=4, oy=3 from bottom -->\n      \n    <div class=\"border border-slate-300 bg-white rounded p-1.5 shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(A)</div>\n      <svg viewBox=\"0 0 100 100\" class=\"w-28 h-28 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- Outer Border -->\n        <rect x=\"10\" y=\"10\" width=\"80\" height=\"80\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        <line x1=\"10\" y1=\"10\" x2=\"90\" y2=\"10\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"10\" x2=\"10\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"18\" x2=\"90\" y2=\"18\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"18\" y1=\"10\" x2=\"18\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"26\" x2=\"90\" y2=\"26\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"26\" y1=\"10\" x2=\"26\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"34\" x2=\"90\" y2=\"34\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"34\" y1=\"10\" x2=\"34\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"42\" x2=\"90\" y2=\"42\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"42\" y1=\"10\" x2=\"42\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"50\" x2=\"90\" y2=\"50\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"50\" y1=\"10\" x2=\"50\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"58\" x2=\"90\" y2=\"58\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"58\" y1=\"10\" x2=\"58\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"66\" x2=\"90\" y2=\"66\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"66\" y1=\"10\" x2=\"66\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"74\" x2=\"90\" y2=\"74\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"74\" y1=\"10\" x2=\"74\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"82\" x2=\"90\" y2=\"82\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"82\" y1=\"10\" x2=\"82\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"90\" x2=\"90\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"90\" y1=\"10\" x2=\"90\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/>\n        <!-- X-axis -->\n        <line x1=\"10\" y1=\"66\" x2=\"88\" y2=\"66\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <polygon points=\"90,66 85,63 85,69\" fill=\"#0f172a\"/>\n        <text x=\"82\" y=\"75\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">x</text>\n\n        <!-- Y-axis -->\n        <line x1=\"42\" y1=\"90\" x2=\"42\" y2=\"12\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <polygon points=\"42,10 39,15 45,15}\" fill=\"#0f172a\"/>\n        <text x=\"45\" y=\"19\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">y</text>\n\n        <!-- Origin O -->\n        <text x=\"38\" y=\"74\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">O</text>\n      </svg>\n    </div>\n    \n      <!-- (B): ox=5, oy=3 from bottom -->\n      \n    <div class=\"border border-slate-300 bg-white rounded p-1.5 shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(B)</div>\n      <svg viewBox=\"0 0 100 100\" class=\"w-28 h-28 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- Outer Border -->\n        <rect x=\"10\" y=\"10\" width=\"80\" height=\"80\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        <line x1=\"10\" y1=\"10\" x2=\"90\" y2=\"10\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"10\" x2=\"10\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"18\" x2=\"90\" y2=\"18\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"18\" y1=\"10\" x2=\"18\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"26\" x2=\"90\" y2=\"26\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"26\" y1=\"10\" x2=\"26\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"34\" x2=\"90\" y2=\"34\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"34\" y1=\"10\" x2=\"34\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"42\" x2=\"90\" y2=\"42\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"42\" y1=\"10\" x2=\"42\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"50\" x2=\"90\" y2=\"50\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"50\" y1=\"10\" x2=\"50\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"58\" x2=\"90\" y2=\"58\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"58\" y1=\"10\" x2=\"58\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"66\" x2=\"90\" y2=\"66\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"66\" y1=\"10\" x2=\"66\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"74\" x2=\"90\" y2=\"74\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"74\" y1=\"10\" x2=\"74\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"82\" x2=\"90\" y2=\"82\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"82\" y1=\"10\" x2=\"82\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"90\" x2=\"90\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"90\" y1=\"10\" x2=\"90\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/>\n        <!-- X-axis -->\n        <line x1=\"10\" y1=\"66\" x2=\"88\" y2=\"66\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <polygon points=\"90,66 85,63 85,69\" fill=\"#0f172a\"/>\n        <text x=\"82\" y=\"75\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">x</text>\n\n        <!-- Y-axis -->\n        <line x1=\"50\" y1=\"90\" x2=\"50\" y2=\"12\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <polygon points=\"50,10 47,15 53,15}\" fill=\"#0f172a\"/>\n        <text x=\"53\" y=\"19\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">y</text>\n\n        <!-- Origin O -->\n        <text x=\"46\" y=\"74\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">O</text>\n      </svg>\n    </div>\n    \n      <!-- (C): ox=4, oy=3 from bottom (shifted) -->\n      \n    <div class=\"border border-slate-300 bg-white rounded p-1.5 shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-slate-800 self-start pl-1\">(C)</div>\n      <svg viewBox=\"0 0 100 100\" class=\"w-28 h-28 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- Outer Border -->\n        <rect x=\"10\" y=\"10\" width=\"80\" height=\"80\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        <line x1=\"10\" y1=\"10\" x2=\"90\" y2=\"10\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"10\" x2=\"10\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"18\" x2=\"90\" y2=\"18\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"18\" y1=\"10\" x2=\"18\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"26\" x2=\"90\" y2=\"26\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"26\" y1=\"10\" x2=\"26\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"34\" x2=\"90\" y2=\"34\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"34\" y1=\"10\" x2=\"34\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"42\" x2=\"90\" y2=\"42\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"42\" y1=\"10\" x2=\"42\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"50\" x2=\"90\" y2=\"50\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"50\" y1=\"10\" x2=\"50\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"58\" x2=\"90\" y2=\"58\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"58\" y1=\"10\" x2=\"58\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"66\" x2=\"90\" y2=\"66\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"66\" y1=\"10\" x2=\"66\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"74\" x2=\"90\" y2=\"74\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"74\" y1=\"10\" x2=\"74\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"82\" x2=\"90\" y2=\"82\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"82\" y1=\"10\" x2=\"82\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"90\" x2=\"90\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"90\" y1=\"10\" x2=\"90\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/>\n        <!-- X-axis -->\n        <line x1=\"10\" y1=\"66\" x2=\"88\" y2=\"66\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <polygon points=\"90,66 85,63 85,69\" fill=\"#0f172a\"/>\n        <text x=\"82\" y=\"75\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">x</text>\n\n        <!-- Y-axis -->\n        <line x1=\"42\" y1=\"90\" x2=\"42\" y2=\"12\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <polygon points=\"42,10 39,15 45,15}\" fill=\"#0f172a\"/>\n        <text x=\"45\" y=\"19\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">y</text>\n\n        <!-- Origin O -->\n        <text x=\"38\" y=\"74\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">O</text>\n      </svg>\n    </div>\n    \n      <!-- (D): ox=4, oy=6 from bottom (6 units down, 4 units up) -> Fits -5 to 4 and -4 to 5! -->\n      \n    <div class=\"border border-2 border-emerald-500 bg-emerald-50/30 rounded p-1.5 shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-emerald-800 self-start pl-1\">(D) ★ 正確畫法</div>\n      <svg viewBox=\"0 0 100 100\" class=\"w-28 h-28 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- Outer Border -->\n        <rect x=\"10\" y=\"10\" width=\"80\" height=\"80\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n        <line x1=\"10\" y1=\"10\" x2=\"90\" y2=\"10\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"10\" x2=\"10\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"18\" x2=\"90\" y2=\"18\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"18\" y1=\"10\" x2=\"18\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"26\" x2=\"90\" y2=\"26\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"26\" y1=\"10\" x2=\"26\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"34\" x2=\"90\" y2=\"34\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"34\" y1=\"10\" x2=\"34\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"42\" x2=\"90\" y2=\"42\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"42\" y1=\"10\" x2=\"42\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"50\" x2=\"90\" y2=\"50\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"50\" y1=\"10\" x2=\"50\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"58\" x2=\"90\" y2=\"58\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"58\" y1=\"10\" x2=\"58\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"66\" x2=\"90\" y2=\"66\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"66\" y1=\"10\" x2=\"66\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"74\" x2=\"90\" y2=\"74\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"74\" y1=\"10\" x2=\"74\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"82\" x2=\"90\" y2=\"82\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"82\" y1=\"10\" x2=\"82\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"10\" y1=\"90\" x2=\"90\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"90\" y1=\"10\" x2=\"90\" y2=\"90\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/>\n        <!-- X-axis -->\n        <line x1=\"10\" y1=\"42\" x2=\"88\" y2=\"42\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <polygon points=\"90,42 85,39 85,45\" fill=\"#0f172a\"/>\n        <text x=\"82\" y=\"51\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">x</text>\n\n        <!-- Y-axis -->\n        <line x1=\"42\" y1=\"90\" x2=\"42\" y2=\"12\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <polygon points=\"42,10 39,15 45,15}\" fill=\"#0f172a\"/>\n        <text x=\"45\" y=\"19\" font-size=\"8\" font-weight=\"bold\" fill=\"#0f172a\">y</text>\n\n        <!-- Origin O -->\n        <text x=\"38\" y=\"50\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">O</text>\n      </svg>\n    </div>\n    \n    </div>\n\n    <!-- Right: 圖(二) 10x10 空白方格紙 -->\n    <div class=\"border border-slate-300 rounded p-2 bg-white shadow-sm flex flex-col items-center\">\n      <div class=\"text-xs font-bold text-slate-700 mb-1\">【圖(二) 方格紙】</div>\n      <svg viewBox=\"0 0 100 100\" class=\"w-28 h-28\" xmlns=\"http://www.w3.org/2000/svg\">\n        <rect x=\"10\" y=\"10\" width=\"80\" height=\"80\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n        <g stroke=\"#cbd5e1\" stroke-width=\"0.8\">\n          <line x1=\"10\" y1=\"18\" x2=\"90\" y2=\"18\"/><line x1=\"10\" y1=\"26\" x2=\"90\" y2=\"26\"/>\n          <line x1=\"10\" y1=\"34\" x2=\"90\" y2=\"34\"/><line x1=\"10\" y1=\"42\" x2=\"90\" y2=\"42\"/>\n          <line x1=\"10\" y1=\"50\" x2=\"90\" y2=\"50\"/><line x1=\"10\" y1=\"58\" x2=\"90\" y2=\"58\"/>\n          <line x1=\"10\" y1=\"66\" x2=\"90\" y2=\"66\"/><line x1=\"10\" y1=\"74\" x2=\"90\" y2=\"74\"/>\n          <line x1=\"10\" y1=\"82\" x2=\"90\" y2=\"82\"/>\n          <line x1=\"18\" y1=\"10\" x2=\"18\" y2=\"90\"/><line x1=\"26\" y1=\"10\" x2=\"26\" y2=\"90\"/>\n          <line x1=\"34\" y1=\"10\" x2=\"34\" y2=\"90\"/><line x1=\"42\" y1=\"10\" x2=\"42\" y2=\"90\"/>\n          <line x1=\"50\" y1=\"10\" x2=\"50\" y2=\"90\"/><line x1=\"58\" y1=\"10\" x2=\"58\" y2=\"90\"/>\n          <line x1=\"66\" y1=\"10\" x2=\"66\" y2=\"90\"/><line x1=\"74\" y1=\"10\" x2=\"74\" y2=\"90\"/>\n          <line x1=\"82\" y1=\"10\" x2=\"82\" y2=\"90\"/>\n        </g>\n      </svg>\n      <div class=\"text-xs font-bold text-slate-700 mt-1\">圖 ( 二 )</div>\n    </div>\n  </div>\n</div>\n"
        },
        {
          "id": "07-exam-7",
          "source": "114會考 第六題",
          "questionText": "圖(三)為一坐標平面，若從平面上的點 \\((-1, 2)\\) 出發，向下移動再向右移動，則可能移動到下列哪一點？",
          "options": [
            {
              "text": "(4, 1)",
              "isCorrect": true
            },
            {
              "text": "(-4, 1)",
              "isCorrect": false
            },
            {
              "text": "(4, 3)",
              "isCorrect": false
            },
            {
              "text": "(-4, 3)",
              "isCorrect": false
            }
          ],
          "explanation": "\n設出發點為 \\(A(-1, 2)\\)：<br>\n1. **向下移動**：\\(y\\) 坐標減少，移動後的 \\(y\\) 坐標必滿足 \\(y < 2\\)。<br>\n2. **向右移動**：\\(x\\) 坐標增加，移動後的 \\(x\\) 坐標必滿足 \\(x > -1\\)。<br>\n因此到達點的坐標 \\((x, y)\\) 必須同時滿足 \\(x > -1\\) 且 \\(y < 2\\)。<br>\n檢查各選項：<br>\n- **(4, 1)**：\\(x = 4 > -1\\) 且 \\(y = 1 < 2\\)（向右移動 5 單位、向下移動 1 單位），**符合**。<br>\n- (-4, 1)：\\(x = -4 < -1\\)（向左移動，不合）。<br>\n- (4, 3)：\\(y = 3 > 2\\)（向上移動，不合）。<br>\n- (-4, 3)：\\(x < -1\\) 且 \\(y > 2\\)（向左且向上，不合）。<br>\n故選 (A)（或「(4, 1)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 220 250\" class=\"w-48 h-56 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Dashed Grid Lines -->\n    <line x1=\"33\" y1=\"30\" x2=\"33\" y2=\"210\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n<line x1=\"51\" y1=\"30\" x2=\"51\" y2=\"210\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n<line x1=\"69\" y1=\"30\" x2=\"69\" y2=\"210\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n<line x1=\"87\" y1=\"30\" x2=\"87\" y2=\"210\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n<line x1=\"123\" y1=\"30\" x2=\"123\" y2=\"210\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n<line x1=\"141\" y1=\"30\" x2=\"141\" y2=\"210\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n<line x1=\"159\" y1=\"30\" x2=\"159\" y2=\"210\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n<line x1=\"177\" y1=\"30\" x2=\"177\" y2=\"210\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n<line x1=\"20\" y1=\"48\" x2=\"190\" y2=\"48\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n<line x1=\"20\" y1=\"66\" x2=\"190\" y2=\"66\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n<line x1=\"20\" y1=\"84\" x2=\"190\" y2=\"84\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n<line x1=\"20\" y1=\"102\" x2=\"190\" y2=\"102\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n<line x1=\"20\" y1=\"138\" x2=\"190\" y2=\"138\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n<line x1=\"20\" y1=\"156\" x2=\"190\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n<line x1=\"20\" y1=\"174\" x2=\"190\" y2=\"174\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n<line x1=\"20\" y1=\"192\" x2=\"190\" y2=\"192\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n\n\n    <!-- X-axis -->\n    <line x1=\"15\" y1=\"120\" x2=\"193\" y2=\"120\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n    <polygon points=\"198,120 190,116 190,124\" fill=\"#0f172a\"/>\n    <text x=\"205\" y=\"124\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">x</text>\n\n    <!-- Y-axis -->\n    <line x1=\"105\" y1=\"215\" x2=\"105\" y2=\"27\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n    <polygon points=\"105,22 101,30 109,30\" fill=\"#0f172a\"/>\n    <text x=\"105\" y=\"16\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n\n    <!-- Origin O -->\n    <text x=\"97\" y=\"135\" font-size=\"13\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">O</text>\n\n    <!-- Figure label -->\n    <text x=\"105\" y=\"240\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 ( 三 )</text>\n  </svg>\n</div>\n"
        }
      ]
    },
    {
      "levelId": "07-practice-1",
      "levelName": "練功房 1--直角座標平面",
      "questions": [
        {
          "id": "07-p1-1",
          "source": "93 基測 II 第 8 題",
          "questionText": "如圖，若坐標平面上 \\(P\\) 點的坐標為 \\((a, b)\\)，則 \\(a - b = ?\\)",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 220 210\" class=\"w-56 h-52 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Grid Frame -->\n    <rect x=\"11\" y=\"11\" width=\"168\" height=\"168\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n    <line x1=\"11\" y1=\"11\" x2=\"11\" y2=\"179\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"25\" y1=\"11\" x2=\"25\" y2=\"179\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"39\" y1=\"11\" x2=\"39\" y2=\"179\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"53\" y1=\"11\" x2=\"53\" y2=\"179\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"67\" y1=\"11\" x2=\"67\" y2=\"179\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"81\" y1=\"11\" x2=\"81\" y2=\"179\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"95\" y1=\"11\" x2=\"95\" y2=\"179\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"109\" y1=\"11\" x2=\"109\" y2=\"179\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"123\" y1=\"11\" x2=\"123\" y2=\"179\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"137\" y1=\"11\" x2=\"137\" y2=\"179\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"151\" y1=\"11\" x2=\"151\" y2=\"179\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"165\" y1=\"11\" x2=\"165\" y2=\"179\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"179\" y1=\"11\" x2=\"179\" y2=\"179\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"11\" y1=\"11\" x2=\"179\" y2=\"11\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"11\" y1=\"25\" x2=\"179\" y2=\"25\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"11\" y1=\"39\" x2=\"179\" y2=\"39\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"11\" y1=\"53\" x2=\"179\" y2=\"53\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"11\" y1=\"67\" x2=\"179\" y2=\"67\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"11\" y1=\"81\" x2=\"179\" y2=\"81\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"11\" y1=\"95\" x2=\"179\" y2=\"95\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"11\" y1=\"109\" x2=\"179\" y2=\"109\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"11\" y1=\"123\" x2=\"179\" y2=\"123\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"11\" y1=\"137\" x2=\"179\" y2=\"137\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"11\" y1=\"151\" x2=\"179\" y2=\"151\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"11\" y1=\"165\" x2=\"179\" y2=\"165\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n<line x1=\"11\" y1=\"179\" x2=\"179\" y2=\"179\" stroke=\"#e2e8f0\" stroke-width=\"1\"/>\n\n\n    <!-- X-axis -->\n    <line x1=\"11\" y1=\"95\" x2=\"191\" y2=\"95\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"197,95 189,91 189,99\" fill=\"#0f172a\"/>\n    <text x=\"201\" y=\"99\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">x</text>\n\n    <!-- Y-axis -->\n    <line x1=\"95\" y1=\"179\" x2=\"95\" y2=\"-1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"95,-7 91,1 99,1\" fill=\"#0f172a\"/>\n    <text x=\"95\" y=\"-11\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n\n    <!-- Ticks and 1 marks -->\n    <!-- y = 1 tick -->\n    <line x1=\"91\" y1=\"81\" x2=\"99\" y2=\"81\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"87\" y=\"85\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"end\">1</text>\n\n    <!-- x = 1 tick -->\n    <line x1=\"109\" y1=\"91\" x2=\"109\" y2=\"99\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"109\" y=\"111\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">1</text>\n\n    <!-- Origin O -->\n    <text x=\"89\" y=\"109\" font-size=\"13\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">O</text>\n\n    <!-- Point P(a, b) at (5, -3) -->\n    <circle cx=\"165\" cy=\"137\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"165\" y=\"155\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">P ( a , b )</text>\n  </svg>\n</div>\n",
          "options": [
            {
              "text": "8",
              "isCorrect": true
            },
            {
              "text": "-2",
              "isCorrect": false
            },
            {
              "text": "2",
              "isCorrect": false
            },
            {
              "text": "-8",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **由坐標平面方格網讀取 \\(P\\) 點坐標**：<br>\n   從原點 \\(O(0, 0)\\) 出發：<br>\n   - 沿 \\(x\\) 軸正向向右數 5 格 \\(\\implies x = 5\\)<br>\n   - 沿 \\(y\\) 軸負向向下數 3 格 \\(\\implies y = -3\\)<br>\n   因此 \\(P(a, b) = (5, -3)\\)，即 \\(a = 5,\\ b = -3\\)。<br>\n2. **計算 \\(a - b\\)**：<br>\n   \\[\n   a - b = 5 - (-3) = 5 + 3 = \\mathbf{8}\n   \\]\n故選 (A)（或「8」）。\n"
        },
        {
          "id": "07-p1-2",
          "source": "90 基測 I 第 19 題",
          "questionText": "坐標平面上，下列哪一個數對所表示的點，與 \\(x\\) 軸距離最近？",
          "options": [
            {
              "text": "(1, 3)",
              "isCorrect": false
            },
            {
              "text": "(5, -2)",
              "isCorrect": true
            },
            {
              "text": "(-3, 5)",
              "isCorrect": false
            },
            {
              "text": "(0, -4)",
              "isCorrect": false
            }
          ],
          "explanation": "點 \\((x, y)\\) 到 \\(x\\) 軸的距離為 \\(|y|\\)。各選項距離分別為 3、2、5、4。其中 2 最小，故 \\((5, -2)\\) 最近。故選 (B)。"
        },
        {
          "id": "07-p1-3",
          "source": "99 基測 I 第 15 題",
          "questionText": "坐標平面上，在第二象限內有一點 \\(P\\)，且 \\(P\\) 點到 \\(x\\) 軸的距離是 4，到 \\(y\\) 軸的距離是 5，則 \\(P\\) 點坐標為何？",
          "options": [
            {
              "text": "(-5, 4)",
              "isCorrect": true
            },
            {
              "text": "(-4, 5)",
              "isCorrect": false
            },
            {
              "text": "(4, 5)",
              "isCorrect": false
            },
            {
              "text": "(5, -4)",
              "isCorrect": false
            }
          ],
          "explanation": "第二象限點 \\(x < 0, y > 0\\)。到 \\(x\\) 軸距離為 \\(|y| = 4 \\implies y = 4\\)；到 \\(y\\) 軸距離為 \\(|x| = 5 \\implies x = -5\\)。故 \\(P(-5, 4)\\)。故選 (A)。"
        },
        {
          "id": "07-p1-4",
          "source": "102 基測第 11 題",
          "questionText": "坐標平面上有一點 \\(A\\)，且 \\(A\\) 點到 \\(x\\) 軸的距離為 3，\\(A\\) 點到 \\(y\\) 軸的距離恰為到 \\(x\\) 軸距離的 3 倍。若 \\(A\\) 點在第二象限，則 \\(A\\) 點坐標為何？",
          "options": [
            {
              "text": "(-9, 3)",
              "isCorrect": true
            },
            {
              "text": "(-3, 1)",
              "isCorrect": false
            },
            {
              "text": "(-3, 9)",
              "isCorrect": false
            },
            {
              "text": "(-1, 3)",
              "isCorrect": false
            }
          ],
          "explanation": "在第二象限：\\(|y| = 3 \\implies y = 3\\)；到 \\(y\\) 軸距離 \\(|x| = 3 \\times 3 = 9 \\implies x = -9\\)。故 \\(A(-9, 3)\\)。故選 (A)。"
        },
        {
          "id": "07-p1-5",
          "source": "109 會考第 9 題",
          "questionText": "已知小薇住家的西方 100 公尺處為車站，住家的北方 200 公尺處為學校，且從學校往東方走 100 公尺，再往南方走 400 公尺可到達公園。若小薇將住家、車站、學校分別標示在坐標平面上的 \\((2, 0)、(0, 0)、(2, 4)\\) 三點，則公園應標示在此坐標平面上的哪一點？",
          "options": [
            {
              "text": "(4, -4)",
              "isCorrect": true
            },
            {
              "text": "(4, 12)",
              "isCorrect": false
            },
            {
              "text": "(0, -4)",
              "isCorrect": false
            },
            {
              "text": "(0, 12)",
              "isCorrect": false
            }
          ],
          "explanation": "由住家 \\((2, 0)\\) 與車站 \\((0, 0)\\) 可知 100 公尺對應 2 單位長。學校坐標為 \\((2, 4)\\)。公園在學校東方 100 公尺（向右 2 單位）、南方 400 公尺（向下 8 單位），坐標為 \\((2 + 2, 4 - 8) = (4, -4)\\)。故選 (A)。"
        },
        {
          "id": "07-p1-6",
          "source": "97 基測 II 第 2 題",
          "questionText": "小華從右圖的 \\(A\\) 點出發，沿 \\(ABCDEF\\) 路線行走。已知 \\(A、B\\) 兩點坐標分別為 \\((-1, -2)、(9, -2)\\)，且 \\(\\overline{AB} = 10，\\overline{BC} = 8，\\overline{CD} = 6，\\overline{DE} = 4，\\overline{EF} = 2\\)，則終點 \\(F\\) 坐標為何？",
          "options": [
            {
              "text": "(5, 2)",
              "isCorrect": true
            },
            {
              "text": "(6, 4)",
              "isCorrect": false
            },
            {
              "text": "(4, 1)",
              "isCorrect": false
            },
            {
              "text": "(2, 1)",
              "isCorrect": false
            }
          ],
          "explanation": "\n依圖示方向逐步計算各轉折點坐標：<br>\n1. **起點 \\(A(-1, -2)\\)**<br>\n2. 向東（右）移動 10 單位到達 \\(B(9, -2)\\)<br>\n3. 轉彎向北（上）移動 \\(\\overline{BC} = 8\\) 單位到達：<br>\n   \\[\n   C(9,\\ -2 + 8) = C(9, 6)\n   \\]\n4. 轉彎向西（左）移動 \\(\\overline{CD} = 6\\) 單位到達：<br>\n   \\[\n   D(9 - 6,\\ 6) = D(3, 6)\n   \\]\n5. 轉彎向南（下）移動 \\(\\overline{DE} = 4\\) 單位到達：<br>\n   \\[\n   E(3,\\ 6 - 4) = E(3, 2)\n   \\]\n6. 轉彎向東（右）移動 \\(\\overline{EF} = 2\\) 單位到達終點 \\(F\\)：<br>\n   \\[\n   F(3 + 2,\\ 2) = \\mathbf{F(5, 2)}\n   \\]\n故選 (B)（或「(5, 2)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 230 185\" class=\"w-56 h-48 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- X-axis -->\n    <line x1=\"25\" y1=\"130\" x2=\"195\" y2=\"130\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"202,130 193,126 193,134\" fill=\"#0f172a\"/>\n    <text x=\"208\" y=\"134\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">x</text>\n\n    <!-- Y-axis -->\n    <line x1=\"50\" y1=\"165\" x2=\"50\" y2=\"20\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"50,14 46,23 54,23\" fill=\"#0f172a\"/>\n    <text x=\"50\" y=\"10\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n\n    <!-- Path ABCDEF -->\n    <polyline points=\"38,154 158,154 158,58 86,58 86,106 110,106\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Right angle marks -->\n    <!-- At B(158, 154) -->\n    <polygon points=\"158,146 150,146 150,154\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <!-- At C(158, 58) -->\n    <polygon points=\"150,58 150,66 158,66\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <!-- At D(86, 58) -->\n    <polygon points=\"86,66 94,66 94,58\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <!-- At E(86, 106) -->\n    <polygon points=\"94,106 94,98 86,98\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <!-- Points and Labels -->\n    <!-- Point A -->\n    <circle cx=\"38\" cy=\"154\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"38\" y=\"170\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">A</text>\n\n    <!-- Point B -->\n    <circle cx=\"158\" cy=\"154\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"170\" y=\"160\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">B</text>\n\n    <!-- Point C -->\n    <circle cx=\"158\" cy=\"58\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"168\" y=\"54\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">C</text>\n\n    <!-- Point D -->\n    <circle cx=\"86\" cy=\"58\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"86\" y=\"48\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">D</text>\n\n    <!-- Point E -->\n    <circle cx=\"86\" cy=\"106\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"74\" y=\"110\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">E</text>\n\n    <!-- Point F (End) -->\n    <circle cx=\"110\" cy=\"106\" r=\"3\" fill=\"#0f172a\"/>\n    <text x=\"122\" y=\"108\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">F</text>\n    <text x=\"110\" y=\"122\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">終點</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "07-p1-7",
          "source": "100 基測 I 第 15 題",
          "questionText": "下圖的坐標平面上有一正五邊形 \\(ABCDE\\)，其中 \\(C、D\\) 兩點坐標分別為 \\((1, 0)、(2, 0)\\)。若沒有滑動的情況下，將此正五邊形沿著 \\(x\\) 軸向右滾動，則滾動過程中，下列何者會經過點 \\((75, 0)\\)？",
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
          "id": "07-p1-8",
          "source": "103 會考第 13 題",
          "questionText": "右圖為小杰使用手機內的通訊軟體與小智對話的記錄。根據圖中兩人的對話記錄，若下列有一種走法能從郵局出發走到小杰家，則此走法為何？",
          "options": [
            {
              "text": "向北直走 700 公尺，再向西直走 100 公尺",
              "isCorrect": true
            },
            {
              "text": "向北直走 100 公尺，再向東直走 700 公尺",
              "isCorrect": false
            },
            {
              "text": "向北直走 300 公尺，再向西直走 400 公尺",
              "isCorrect": false
            },
            {
              "text": "向北直走 400 公尺，再向東直走 300 公尺",
              "isCorrect": false
            }
          ],
          "explanation": "\n以公車站牌為坐標原點 \\(O(0, 0)\\)，東方為 \\(x\\) 軸正向，北方為 \\(y\\) 軸正向：<br>\n1. **求郵局坐標**：<br>\n   小智下車後朝東方直走 400 公尺，再右轉（南方）直走 300 公尺抵達郵局：<br>\n   \\[\n   \\text{郵局坐標} = (400,\\ -300)\n   \\]\n2. **求小杰家坐標**：<br>\n   正確走法是下車後朝北方直走 400 公尺，再右轉（東方）直走 300 公尺抵達小杰家：<br>\n   \\[\n   \\text{小杰家坐標} = (300,\\ 400)\n   \\]\n3. **從郵局出發走到小杰家**：<br>\n   - \\(x\\) 方向位移：\\(300 - 400 = \\mathbf{-100}\\)（表示**向西直走 100 公尺**）<br>\n   - \\(y\\) 方向位移：\\(400 - (-300) = \\mathbf{+700}\\)（表示**向北直走 700 公尺**）<br>\n   因此走法為「**向北直走 700 公尺，再向西直走 100 公尺**」。<br>\n故選 (A)（或「向北直走 700 公尺，再向西直走 100 公尺」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"max-w-md mx-auto border-4 border-slate-700 bg-slate-800 rounded-2xl p-2.5 shadow-md text-left\">\n    <!-- Chat Header -->\n    <div class=\"flex justify-between items-center px-2 py-1 bg-slate-700 rounded-t-lg mb-2 text-white\">\n      <span class=\"text-xs font-bold tracking-wider\">LINE 對話紀錄</span>\n      <span class=\"text-xs font-bold text-amber-300\">小杰</span>\n    </div>\n\n    <!-- Chat Body -->\n    <div class=\"space-y-2.5 bg-slate-100 p-2.5 rounded-lg border border-slate-300\">\n      \n      <!-- Bubble 1: 小杰 (Right) -->\n      <div class=\"flex flex-col items-end\">\n        <span class=\"text-[10px] text-slate-500 font-bold mr-1\">小杰</span>\n        <div class=\"flex items-end gap-1 max-w-[85%]\">\n          <span class=\"text-[9px] text-slate-400\">09:51</span>\n          <div class=\"bg-emerald-100 text-slate-800 text-xs p-2 rounded-2xl rounded-tr-none border border-emerald-300 font-medium leading-relaxed shadow-sm\">\n            小智，你下公車之後，往正前方直走 400 公尺後，右轉再直走 300 公尺就到我家了。\n          </div>\n        </div>\n      </div>\n\n      <!-- Bubble 2: 小智 (Left) -->\n      <div class=\"flex flex-col items-start\">\n        <span class=\"text-[10px] text-slate-500 font-bold ml-1\">小智</span>\n        <div class=\"flex items-end gap-1 max-w-[85%]\">\n          <div class=\"bg-white text-slate-800 text-xs p-2 rounded-2xl rounded-tl-none border border-slate-300 font-medium leading-relaxed shadow-sm\">\n            我依你講的走法走到郵局，不是你家。\n          </div>\n          <span class=\"text-[9px] text-slate-400\">10:15</span>\n        </div>\n      </div>\n\n      <!-- Bubble 3: 小杰 (Right) -->\n      <div class=\"flex flex-col items-end\">\n        <span class=\"text-[10px] text-slate-500 font-bold mr-1\">小杰</span>\n        <div class=\"flex items-end gap-1 max-w-[85%]\">\n          <span class=\"text-[9px] text-slate-400\">10:16</span>\n          <div class=\"bg-emerald-100 text-slate-800 text-xs p-2 rounded-2xl rounded-tr-none border border-emerald-300 font-medium leading-relaxed shadow-sm\">\n            你會走到郵局是因為你下公車後朝向東方，要朝向北方才能走到我家。\n          </div>\n        </div>\n      </div>\n\n    </div>\n\n    <!-- Chat Bottom Bar -->\n    <div class=\"flex items-center gap-2 mt-2 px-1\">\n      <div class=\"bg-slate-700 text-slate-300 text-xs px-2 py-1 rounded font-bold\">+</div>\n      <div class=\"flex-1 bg-white rounded px-2 py-1 text-xs text-slate-400\">輸入訊息...</div>\n      <div class=\"bg-emerald-600 text-white text-xs px-2.5 py-1 rounded font-bold\">傳送</div>\n    </div>\n  </div>\n</div>\n"
        },
        {
          "id": "07-p1-9",
          "source": "106 會考第 13 題",
          "questionText": "已知坐標平面上有一長方形 \\(ABCD\\)，其坐標分別為 \\(A(0, 0)、B(2, 0)、C(2, 1)、D(0, 1)\\)。今固定 \\(B\\) 點並將此長方形依順時針方向旋轉。若旋轉後 \\(C\\) 點的坐標為 \\((3, 0)\\)，則旋轉後 \\(D\\) 點的坐標為何？",
          "options": [
            {
              "text": "(3, 2)",
              "isCorrect": true
            },
            {
              "text": "(2, 3)",
              "isCorrect": false
            },
            {
              "text": "(2, 2)",
              "isCorrect": false
            },
            {
              "text": "(3, 3)",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **分析長方形 \\(ABCD\\) 的邊長與旋轉角度**：<br>\n   - \\(\\overline{AB} = 2\\)，\\(\\overline{BC} = 1\\)，\\(\\overline{CD} = 2\\)，\\(\\overline{DA} = 1\\)。<br>\n   - 旋轉中心為 \\(B(2, 0)\\)。<br>\n   - 旋轉前，線段 \\(\\overline{BC}\\) 垂直於 \\(x\\) 軸向上（坐標從 \\(B(2, 0)\\) 到 \\(C(2, 1)\\)）。<br>\n   - 旋轉後，\\(C\\) 點落在 \\((3, 0)\\)，即線段 \\(\\overline{BC'}\\) 躺平在 \\(x\\) 軸正向（長度為 \\(3 - 2 = 1\\)）。<br>\n   - 這表示整個長方形繞著 \\(B\\) 點**順時針旋轉了 \\(90^\\circ\\)**。<br>\n2. **求旋轉後 \\(D\\) 點的坐標**：<br>\n   - 旋轉後，長方形的邊 \\(\\overline{C'D'}\\) 與 \\(\\overline{BC'}\\) 垂直，故 \\(\\overline{C'D'}\\) 向上平行於 \\(y\\) 軸，長度為 \\(\\overline{CD} = 2\\)。<br>\n   - 由 \\(C'(3, 0)\\) 向上 2 單位即可得到 \\(D'\\) 點坐標：<br>\n   \\[\n   D' = (3,\\ 0 + 2) = \\mathbf{(3, 2)}\n   \\]\n故選 (A)（或「(3, 2)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 230 175\" class=\"w-56 h-48 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- X-axis -->\n    <line x1=\"20\" y1=\"130\" x2=\"190\" y2=\"130\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"196,130 188,126 188,134\" fill=\"#0f172a\"/>\n    <text x=\"202\" y=\"134\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">x</text>\n\n    <!-- Y-axis -->\n    <line x1=\"50\" y1=\"160\" x2=\"50\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"50,18 46,27 54,27\" fill=\"#0f172a\"/>\n    <text x=\"50\" y=\"12\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n\n    <!-- Original Rectangle ABCD (shaded) -->\n    <polygon points=\"50,130 130,130 130,90 50,90\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Dashed rotated state 1 (rotated ~35 deg clockwise around B(130,130)) -->\n    <g transform=\"rotate(35, 130, 130)\">\n      <polygon points=\"50,130 130,130 130,90 50,90\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.3\" stroke-dasharray=\"3,3\"/>\n    </g>\n\n    <!-- Dashed rotated state 2 (rotated ~65 deg clockwise around B(130,130)) -->\n    <g transform=\"rotate(65, 130, 130)\">\n      <polygon points=\"50,130 130,130 130,90 50,90\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.3\" stroke-dasharray=\"3,3\"/>\n    </g>\n\n    <!-- Clockwise curved arrow -->\n    <path d=\"M 68,36 Q 95,20 120,24\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <polygon points=\"126,26 116,21 119,29\" fill=\"#0f172a\"/>\n\n    <!-- Point Labels -->\n    <!-- Point A(0,0) -->\n    <text x=\"40\" y=\"146\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">A</text>\n\n    <!-- Point B(2,0) -->\n    <circle cx=\"130\" cy=\"130\" r=\"2.5\" fill=\"#0f172a\"/>\n    <text x=\"130\" y=\"146\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">B</text>\n\n    <!-- Point C(2,1) -->\n    <text x=\"140\" y=\"94\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">C</text>\n\n    <!-- Point D(0,1) -->\n    <text x=\"40\" y=\"94\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">D</text>\n  </svg>\n</div>\n"
        }
      ]
    },
    {
      "levelId": "07-practice-2",
      "levelName": "練功房 2--二元一次方程式的圖形",
      "questions": [
        {
          "id": "07-p2-1",
          "source": "99 基測 II 第 11 題",
          "questionText": "下圖有四直線 \\(L_1、L_2、L_3、L_4\\)，其中有一直線為方程式 \\(13x - 25y = 62\\) 的圖形，則此方程式的圖形為何？",
          "options": [
            {
              "text": "\\(L_4\\)",
              "isCorrect": true
            },
            {
              "text": "\\(L_3\\)",
              "isCorrect": false
            },
            {
              "text": "\\(L_2\\)",
              "isCorrect": false
            },
            {
              "text": "\\(L_1\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\n求直線方程式 \\(13x - 25y = 62\\) 與兩坐標軸的交點：<br>\n1. **\\(x\\) 軸交點**：令 \\(y = 0 \\implies 13x = 62 \\implies x = \\frac{62}{13} > 0\\)（與 \\(x\\) 軸交於**正向**）。<br>\n2. **\\(y\\) 軸交點**：令 \\(x = 0 \\implies -25y = 62 \\implies y = -\\frac{62}{25} < 0\\)（與 \\(y\\) 軸交於**負向**）。<br>\n由交點符號可知此直線通過第一、三、四象限，交 \\(x\\) 軸於正向、交 \\(y\\) 軸於負向，對應為直線 **\\(L_4\\)**。<br>\n故選 (C)（或「\\(L_4\\)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 480 135\" class=\"w-full max-w-xl mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Sub-diagram 1: L1 -->\n    <g transform=\"translate(0, 0)\">\n      <!-- Axes -->\n      <line x1=\"15\" y1=\"75\" x2=\"100\" y2=\"75\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n      <polygon points=\"104,75 97,72 97,78\" fill=\"#0f172a\"/>\n      <text x=\"108\" y=\"79\" font-size=\"12\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">x</text>\n\n      <line x1=\"60\" y1=\"120\" x2=\"60\" y2=\"28\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n      <polygon points=\"60,24 57,31 63,31\" fill=\"#0f172a\"/>\n      <text x=\"60\" y=\"18\" font-size=\"12\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n\n      <text x=\"52\" y=\"88\" font-size=\"11\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">O</text>\n\n      <!-- Line L1 (x>0, y>0) -->\n      <line x1=\"20\" y1=\"40\" x2=\"95\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <text x=\"25\" y=\"32\" font-size=\"13\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">L<tspan font-size=\"9\" dy=\"3\">1</tspan></text>\n    </g>\n\n    <!-- Sub-diagram 2: L2 -->\n    <g transform=\"translate(120, 0)\">\n      <!-- Axes -->\n      <line x1=\"15\" y1=\"75\" x2=\"100\" y2=\"75\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n      <polygon points=\"104,75 97,72 97,78\" fill=\"#0f172a\"/>\n      <text x=\"108\" y=\"79\" font-size=\"12\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">x</text>\n\n      <line x1=\"60\" y1=\"120\" x2=\"60\" y2=\"28\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n      <polygon points=\"60,24 57,31 63,31\" fill=\"#0f172a\"/>\n      <text x=\"60\" y=\"18\" font-size=\"12\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n\n      <text x=\"52\" y=\"88\" font-size=\"11\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">O</text>\n\n      <!-- Line L2 (x<0, y>0) -->\n      <line x1=\"25\" y1=\"88\" x2=\"100\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <text x=\"95\" y=\"32\" font-size=\"13\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">L<tspan font-size=\"9\" dy=\"3\">2</tspan></text>\n    </g>\n\n    <!-- Sub-diagram 3: L3 -->\n    <g transform=\"translate(240, 0)\">\n      <!-- Axes -->\n      <line x1=\"15\" y1=\"75\" x2=\"100\" y2=\"75\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n      <polygon points=\"104,75 97,72 97,78\" fill=\"#0f172a\"/>\n      <text x=\"108\" y=\"79\" font-size=\"12\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">x</text>\n\n      <line x1=\"60\" y1=\"120\" x2=\"60\" y2=\"28\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n      <polygon points=\"60,24 57,31 63,31\" fill=\"#0f172a\"/>\n      <text x=\"60\" y=\"18\" font-size=\"12\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n\n      <text x=\"68\" y=\"88\" font-size=\"11\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">O</text>\n\n      <!-- Line L3 (x<0, y<0) -->\n      <line x1=\"20\" y1=\"62\" x2=\"95\" y2=\"110\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <text x=\"98\" y=\"118\" font-size=\"13\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">L<tspan font-size=\"9\" dy=\"3\">3</tspan></text>\n    </g>\n\n    <!-- Sub-diagram 4: L4 -->\n    <g transform=\"translate(360, 0)\">\n      <!-- Axes -->\n      <line x1=\"15\" y1=\"75\" x2=\"100\" y2=\"75\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n      <polygon points=\"104,75 97,72 97,78\" fill=\"#0f172a\"/>\n      <text x=\"108\" y=\"79\" font-size=\"12\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">x</text>\n\n      <line x1=\"60\" y1=\"120\" x2=\"60\" y2=\"28\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n      <polygon points=\"60,24 57,31 63,31\" fill=\"#0f172a\"/>\n      <text x=\"60\" y=\"18\" font-size=\"12\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n\n      <text x=\"52\" y=\"88\" font-size=\"11\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">O</text>\n\n      <!-- Line L4 (x>0, y<0) -->\n      <line x1=\"25\" y1=\"110\" x2=\"100\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <text x=\"18\" y=\"122\" font-size=\"13\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">L<tspan font-size=\"9\" dy=\"3\">4</tspan></text>\n    </g>\n  </svg>\n</div>\n"
        },
        {
          "id": "07-p2-2",
          "source": "100 基測 II 第 15 題",
          "questionText": "右圖的坐標平面上有四直線 \\(L_1、L_2、L_3、L_4\\)。若這四直線中，有一直線為方程式 \\(3x - 5y + 15 = 0\\) 的圖形，則此直線為何？",
          "options": [
            {
              "text": "\\(L_1\\)",
              "isCorrect": true
            },
            {
              "text": "\\(L_2\\)",
              "isCorrect": false
            },
            {
              "text": "\\(L_4\\)",
              "isCorrect": false
            },
            {
              "text": "\\(L_3\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\n求直線方程式 \\(3x - 5y + 15 = 0\\) 的截距：<br>\n1. **\\(x\\) 軸交點**：令 \\(y = 0 \\implies 3x + 15 = 0 \\implies x = -5\\)，交點為 \\((-5, 0)\\)。<br>\n2. **\\(y\\) 軸交點**：令 \\(x = 0 \\implies -5y + 15 = 0 \\implies y = 3\\)，交點為 \\((0, 3)\\)。<br>\n觀察圖中四條直線：<br>\n- **\\(L_1\\)**：交 \\(x\\) 軸於 \\((-5, 0)\\)、交 \\(y\\) 軸於 \\((0, 3)\\)，完全符合。<br>\n- \\(L_2\\)：交 \\(x\\) 軸於 \\((-3, 0)\\)、交 \\(y\\) 軸於 \\((0, 5)\\)。<br>\n- \\(L_3\\)：交 \\(x\\) 軸於 \\((5, 0)\\)、交 \\(y\\) 軸於 \\((0, -3)\\)。<br>\n- \\(L_4\\)：交 \\(x\\) 軸於 \\((3, 0)\\)、交 \\(y\\) 軸於 \\((0, -5)\\)。<br>\n故選 (D)（或「\\(L_1\\)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 235 235\" class=\"w-52 h-52 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Grid Frame & Lines -->\n    <rect x=\"20\" y=\"20\" width=\"180\" height=\"180\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n    <line x1=\"20\" y1=\"20\" x2=\"200\" y2=\"20\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"20\" y1=\"20\" x2=\"20\" y2=\"200\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"20\" y1=\"35\" x2=\"200\" y2=\"35\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"35\" y1=\"20\" x2=\"35\" y2=\"200\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"20\" y1=\"50\" x2=\"200\" y2=\"50\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"50\" y1=\"20\" x2=\"50\" y2=\"200\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"20\" y1=\"65\" x2=\"200\" y2=\"65\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"65\" y1=\"20\" x2=\"65\" y2=\"200\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"20\" y1=\"80\" x2=\"200\" y2=\"80\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"80\" y1=\"20\" x2=\"80\" y2=\"200\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"20\" y1=\"95\" x2=\"200\" y2=\"95\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"95\" y1=\"20\" x2=\"95\" y2=\"200\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"20\" y1=\"110\" x2=\"200\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"110\" y1=\"20\" x2=\"110\" y2=\"200\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"20\" y1=\"125\" x2=\"200\" y2=\"125\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"125\" y1=\"20\" x2=\"125\" y2=\"200\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"20\" y1=\"140\" x2=\"200\" y2=\"140\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"140\" y1=\"20\" x2=\"140\" y2=\"200\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"20\" y1=\"155\" x2=\"200\" y2=\"155\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"155\" y1=\"20\" x2=\"155\" y2=\"200\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"20\" y1=\"170\" x2=\"200\" y2=\"170\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"170\" y1=\"20\" x2=\"170\" y2=\"200\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"20\" y1=\"185\" x2=\"200\" y2=\"185\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"185\" y1=\"20\" x2=\"185\" y2=\"200\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"20\" y1=\"200\" x2=\"200\" y2=\"200\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n<line x1=\"200\" y1=\"20\" x2=\"200\" y2=\"200\" stroke=\"#cbd5e1\" stroke-width=\"0.9\"/>\n\n\n    <!-- X-axis -->\n    <line x1=\"12\" y1=\"110\" x2=\"208\" y2=\"110\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"214,110 206,106 206,114\" fill=\"#0f172a\"/>\n    <text x=\"217\" y=\"114\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">x</text>\n\n    <!-- Y-axis -->\n    <line x1=\"110\" y1=\"208\" x2=\"110\" y2=\"12\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"110,7 106,15 114,15\" fill=\"#0f172a\"/>\n    <text x=\"110\" y=\"5\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n\n    <!-- Scale ticks & labels (1, 1) -->\n    <line x1=\"125\" y1=\"107\" x2=\"125\" y2=\"113\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <text x=\"125\" y=\"126\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">1</text>\n\n    <line x1=\"107\" y1=\"95\" x2=\"113\" y2=\"95\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <text x=\"103\" y=\"99\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"end\">1</text>\n\n    <!-- Line L1 (passes (-5, 0) and (0, 3)) -->\n    <line x1=\"20\" y1=\"119\" x2=\"185\" y2=\"20\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <text x=\"16\" y=\"116\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">L<tspan font-size=\"10\" dy=\"3\">1</tspan></text>\n\n    <!-- Line L2 (passes (-3, 0) and (0, 5)) -->\n    <line x1=\"20\" y1=\"185\" x2=\"120\" y2=\"20\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <text x=\"16\" y=\"190\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">L<tspan font-size=\"10\" dy=\"3\">2</tspan></text>\n\n    <!-- Line L3 (passes (0, -3) and (5, 0)) -->\n    <line x1=\"35\" y1=\"200\" x2=\"200\" y2=\"101\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <text x=\"35\" y=\"216\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">L<tspan font-size=\"10\" dy=\"3\">3</tspan></text>\n\n    <!-- Line L4 (passes (0, -5) and (3, 0)) -->\n    <line x1=\"101\" y1=\"200\" x2=\"200\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <text x=\"95\" y=\"216\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">L<tspan font-size=\"10\" dy=\"3\">4</tspan></text>\n  </svg>\n</div>\n"
        },
        {
          "id": "07-p2-3",
          "source": "96 基測第 12 題",
          "questionText": "附圖是四直線 \\(L_1、L_2、L_3、L_4\\) 在坐標平面上的位置，其中有一條直線為方程式 \\(y + 4 = 0\\) 的圖形，求此方程式圖形為何？",
          "options": [
            {
              "text": "\\(L_1\\)",
              "isCorrect": true
            },
            {
              "text": "\\(L_2\\)",
              "isCorrect": false
            },
            {
              "text": "\\(L_4\\)",
              "isCorrect": false
            },
            {
              "text": "\\(L_3\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **方程式分析**：<br>\n   方程式 \\(y + 4 = 0 \\implies y = -4\\)。<br>\n2. **圖形特徵**：<br>\n   - \\(y = -4\\) 的圖形為一條垂直於 \\(y\\) 軸（平行於 \\(x\\) 軸）的水平直線。<br>\n   - 因為常數 \\(-4 < 0\\)，該直線位於 \\(x\\) 軸的下方。<br>\n3. **對照各直線**：<br>\n   - \\(L_3\\)：垂直於 \\(y\\) 軸但位於 \\(x\\) 軸上方（\\(y > 0\\)）。<br>\n   - **\\(L_1\\)**：垂直於 \\(y\\) 軸且位於 \\(x\\) 軸下方（\\(y < 0\\)），完全符合 \\(y = -4\\)。<br>\n   - \\(L_2, L_4\\)：為垂直於 \\(x\\) 軸的鉛直線（\\(x = c\\)）。<br>\n故選 (C)（或「\\(L_1\\)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 240 225\" class=\"w-48 h-48 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- X-axis -->\n    <line x1=\"15\" y1=\"110\" x2=\"210\" y2=\"110\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"215,110 207,106 207,114\" fill=\"#0f172a\"/>\n    <text x=\"218\" y=\"114\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">x</text>\n\n    <!-- Y-axis -->\n    <line x1=\"110\" y1=\"210\" x2=\"110\" y2=\"15\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"110,10 106,18 114,18\" fill=\"#0f172a\"/>\n    <text x=\"110\" y=\"6\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n\n    <!-- Origin O -->\n    <text x=\"98\" y=\"125\" font-size=\"13\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">O</text>\n\n    <!-- Horizontal line L3 (y > 0) -->\n    <line x1=\"30\" y1=\"60\" x2=\"190\" y2=\"60\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <text x=\"195\" y=\"64\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">L<tspan font-size=\"10\" dy=\"3\">3</tspan></text>\n    <!-- Right angle symbol at (110, 60) -->\n    <polyline points=\"110,70 120,70 120,60\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <!-- Horizontal line L1 (y < 0) -->\n    <line x1=\"30\" y1=\"160\" x2=\"190\" y2=\"160\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <text x=\"195\" y=\"164\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">L<tspan font-size=\"10\" dy=\"3\">1</tspan></text>\n    <!-- Right angle symbol at (110, 160) -->\n    <polyline points=\"110,150 120,150 120,160\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <!-- Vertical line L4 (x < 0) -->\n    <line x1=\"50\" y1=\"45\" x2=\"50\" y2=\"180\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <text x=\"50\" y=\"200\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">L<tspan font-size=\"10\" dy=\"3\">4</tspan></text>\n    <!-- Right angle symbol at (50, 110) -->\n    <polyline points=\"50,100 60,100 60,110\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <!-- Vertical line L2 (x > 0) -->\n    <line x1=\"170\" y1=\"45\" x2=\"170\" y2=\"180\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <text x=\"170\" y=\"200\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">L<tspan font-size=\"10\" dy=\"3\">2</tspan></text>\n    <!-- Right angle symbol at (170, 110) -->\n    <polyline points=\"170,100 180,100 180,110\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n  </svg>\n</div>\n"
        },
        {
          "id": "07-p2-4",
          "source": "104 會考第 2 題",
          "questionText": "已知直線 \\(L\\) 的方程式為 \\(x = 3\\)，直線 \\(M\\) 的方程式為 \\(y = -2\\)，判斷下列何者為直線 \\(L、M\\) 畫在坐標平面上的圖形？",
          "options": [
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
            },
            {
              "text": "(A)",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **直線 \\(L: x = 3\\)**：<br>\n   為垂直於 \\(x\\) 軸（平行於 \\(y\\) 軸）的鉛直線，位於 \\(y\\) 軸右方 3 單位處。<br>\n2. **直線 \\(M: y = -2\\)**：<br>\n   為垂直於 \\(y\\) 軸（平行於 \\(x\\) 軸）的水平線，位於 \\(x\\) 軸下方 2 單位處。<br>\n綜合上述，\\(L\\) 為右方的鉛直線，\\(M\\) 為下方的水平線，對應選項為 **(B)**。<br>\n故選 (C)（或「(B)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-2\">【104 會考第 2 題 各選項圖形】</div>\n  <svg viewBox=\"0 0 480 155\" class=\"w-full max-w-xl mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- (A): L: x=3, M: y=2 -->\n    \n    <g>\n      <!-- Background grid border -->\n      <rect x=\"25\" y=\"40\" width=\"70\" height=\"70\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"25\" y1=\"45\" x2=\"95\" y2=\"45\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"30\" y1=\"40\" x2=\"30\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"25\" y1=\"55\" x2=\"95\" y2=\"55\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"40\" y1=\"40\" x2=\"40\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"25\" y1=\"65\" x2=\"95\" y2=\"65\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"50\" y1=\"40\" x2=\"50\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"25\" y1=\"75\" x2=\"95\" y2=\"75\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"60\" y1=\"40\" x2=\"60\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"25\" y1=\"85\" x2=\"95\" y2=\"85\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"70\" y1=\"40\" x2=\"70\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"25\" y1=\"95\" x2=\"95\" y2=\"95\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"80\" y1=\"40\" x2=\"80\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"25\" y1=\"105\" x2=\"95\" y2=\"105\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"90\" y1=\"40\" x2=\"90\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/>\n      \n      <line x1=\"18\" y1=\"75\" x2=\"102\" y2=\"75\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n      <polygon points=\"105,75 99,72.5 99,77.5\" fill=\"#0f172a\"/>\n      <text x=\"108\" y=\"78.5\" font-size=\"9\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">x</text>\n\n      <line x1=\"60\" y1=\"117\" x2=\"60\" y2=\"33\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n      <polygon points=\"60,30 57.5,36 62.5,36\" fill=\"#0f172a\"/>\n      <text x=\"60\" y=\"27\" font-size=\"9\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n\n      <text x=\"55\" y=\"85\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">O</text>\n    \n      \n        <line x1=\"90\" y1=\"37\" x2=\"90\" y2=\"113\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <text x=\"90\" y=\"35\" font-size=\"10\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">L</text>\n      \n      \n        <line x1=\"22\" y1=\"55\" x2=\"98\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <text x=\"103\" y=\"58.5\" font-size=\"10\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">M</text>\n      \n      <text x=\"60\" y=\"133\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">(A)</text>\n    </g>\n    \n\n    <!-- (B): L: x=3, M: y=-2 (Correct) -->\n    \n    <g>\n      <!-- Background grid border -->\n      <rect x=\"145\" y=\"40\" width=\"70\" height=\"70\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"145\" y1=\"45\" x2=\"215\" y2=\"45\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"150\" y1=\"40\" x2=\"150\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"145\" y1=\"55\" x2=\"215\" y2=\"55\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"160\" y1=\"40\" x2=\"160\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"145\" y1=\"65\" x2=\"215\" y2=\"65\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"170\" y1=\"40\" x2=\"170\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"145\" y1=\"75\" x2=\"215\" y2=\"75\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"180\" y1=\"40\" x2=\"180\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"145\" y1=\"85\" x2=\"215\" y2=\"85\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"190\" y1=\"40\" x2=\"190\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"145\" y1=\"95\" x2=\"215\" y2=\"95\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"200\" y1=\"40\" x2=\"200\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"145\" y1=\"105\" x2=\"215\" y2=\"105\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"210\" y1=\"40\" x2=\"210\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/>\n      \n      <line x1=\"138\" y1=\"75\" x2=\"222\" y2=\"75\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n      <polygon points=\"225,75 219,72.5 219,77.5\" fill=\"#0f172a\"/>\n      <text x=\"228\" y=\"78.5\" font-size=\"9\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">x</text>\n\n      <line x1=\"180\" y1=\"117\" x2=\"180\" y2=\"33\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n      <polygon points=\"180,30 177.5,36 182.5,36\" fill=\"#0f172a\"/>\n      <text x=\"180\" y=\"27\" font-size=\"9\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n\n      <text x=\"175\" y=\"85\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">O</text>\n    \n      \n        <line x1=\"210\" y1=\"37\" x2=\"210\" y2=\"113\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <text x=\"210\" y=\"35\" font-size=\"10\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">L</text>\n      \n      \n        <line x1=\"142\" y1=\"95\" x2=\"218\" y2=\"95\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <text x=\"223\" y=\"98.5\" font-size=\"10\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">M</text>\n      \n      <text x=\"180\" y=\"133\" font-size=\"12\" font-weight=\"bold\" fill=\"#16a34a\" text-anchor=\"middle\">(B) ★</text>\n    </g>\n    \n\n    <!-- (C): L: y=3, M: x=2 -->\n    \n    <g>\n      <!-- Background grid border -->\n      <rect x=\"265\" y=\"40\" width=\"70\" height=\"70\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"265\" y1=\"45\" x2=\"335\" y2=\"45\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"270\" y1=\"40\" x2=\"270\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"265\" y1=\"55\" x2=\"335\" y2=\"55\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"280\" y1=\"40\" x2=\"280\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"265\" y1=\"65\" x2=\"335\" y2=\"65\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"290\" y1=\"40\" x2=\"290\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"265\" y1=\"75\" x2=\"335\" y2=\"75\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"300\" y1=\"40\" x2=\"300\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"265\" y1=\"85\" x2=\"335\" y2=\"85\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"310\" y1=\"40\" x2=\"310\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"265\" y1=\"95\" x2=\"335\" y2=\"95\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"320\" y1=\"40\" x2=\"320\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"265\" y1=\"105\" x2=\"335\" y2=\"105\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"330\" y1=\"40\" x2=\"330\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/>\n      \n      <line x1=\"258\" y1=\"75\" x2=\"342\" y2=\"75\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n      <polygon points=\"345,75 339,72.5 339,77.5\" fill=\"#0f172a\"/>\n      <text x=\"348\" y=\"78.5\" font-size=\"9\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">x</text>\n\n      <line x1=\"300\" y1=\"117\" x2=\"300\" y2=\"33\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n      <polygon points=\"300,30 297.5,36 302.5,36\" fill=\"#0f172a\"/>\n      <text x=\"300\" y=\"27\" font-size=\"9\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n\n      <text x=\"295\" y=\"85\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">O</text>\n    \n      \n        <line x1=\"262\" y1=\"45\" x2=\"338\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <text x=\"343\" y=\"48.5\" font-size=\"10\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">L</text>\n      \n      \n        <line x1=\"320\" y1=\"37\" x2=\"320\" y2=\"113\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <text x=\"320\" y=\"35\" font-size=\"10\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">M</text>\n      \n      <text x=\"300\" y=\"133\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">(C)</text>\n    </g>\n    \n\n    <!-- (D): L: y=3, M: x=-2 -->\n    \n    <g>\n      <!-- Background grid border -->\n      <rect x=\"385\" y=\"40\" width=\"70\" height=\"70\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1\"/>\n      <line x1=\"385\" y1=\"45\" x2=\"455\" y2=\"45\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"390\" y1=\"40\" x2=\"390\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"385\" y1=\"55\" x2=\"455\" y2=\"55\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"400\" y1=\"40\" x2=\"400\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"385\" y1=\"65\" x2=\"455\" y2=\"65\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"410\" y1=\"40\" x2=\"410\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"385\" y1=\"75\" x2=\"455\" y2=\"75\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"420\" y1=\"40\" x2=\"420\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"385\" y1=\"85\" x2=\"455\" y2=\"85\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"430\" y1=\"40\" x2=\"430\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"385\" y1=\"95\" x2=\"455\" y2=\"95\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"440\" y1=\"40\" x2=\"440\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"385\" y1=\"105\" x2=\"455\" y2=\"105\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/><line x1=\"450\" y1=\"40\" x2=\"450\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"0.8\"/>\n      \n      <line x1=\"378\" y1=\"75\" x2=\"462\" y2=\"75\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n      <polygon points=\"465,75 459,72.5 459,77.5\" fill=\"#0f172a\"/>\n      <text x=\"468\" y=\"78.5\" font-size=\"9\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">x</text>\n\n      <line x1=\"420\" y1=\"117\" x2=\"420\" y2=\"33\" stroke=\"#0f172a\" stroke-width=\"1.3\"/>\n      <polygon points=\"420,30 417.5,36 422.5,36\" fill=\"#0f172a\"/>\n      <text x=\"420\" y=\"27\" font-size=\"9\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n\n      <text x=\"415\" y=\"85\" font-size=\"8\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">O</text>\n    \n      \n        <line x1=\"382\" y1=\"45\" x2=\"458\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <text x=\"463\" y=\"48.5\" font-size=\"10\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">L</text>\n      \n      \n        <line x1=\"400\" y1=\"37\" x2=\"400\" y2=\"113\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <text x=\"400\" y=\"35\" font-size=\"10\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">M</text>\n      \n      <text x=\"420\" y=\"133\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">(D)</text>\n    </g>\n    \n  </svg>\n</div>\n"
        },
        {
          "id": "07-p2-5",
          "source": "92 基測 II 第 4 題",
          "questionText": "如圖，直線 \\(L\\) 的方程式為 \\(x + y - 3 = 0\\)。請問 \\(P、Q、R、S\\) 四點中，哪一個點的坐標是此方程式的解？",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 220 215\" class=\"w-48 h-48 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- X-axis -->\n    <line x1=\"20\" y1=\"140\" x2=\"185\" y2=\"140\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"190,140 182,136 182,144\" fill=\"#0f172a\"/>\n    <text x=\"194\" y=\"144\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">x</text>\n\n    <!-- Y-axis -->\n    <line x1=\"100\" y1=\"190\" x2=\"100\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"100,20 96,28 104,28\" fill=\"#0f172a\"/>\n    <text x=\"100\" y=\"15\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n\n    <!-- X-axis tick marks: -3, -2, -1, 1, 2, 3 (step=16, origin at (100, 140)) -->\n    <line x1=\"52\" y1=\"137\" x2=\"52\" y2=\"143\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"68\" y1=\"137\" x2=\"68\" y2=\"143\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"84\" y1=\"137\" x2=\"84\" y2=\"143\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"116\" y1=\"137\" x2=\"116\" y2=\"143\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"132\" y1=\"137\" x2=\"132\" y2=\"143\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"148\" y1=\"137\" x2=\"148\" y2=\"143\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <!-- Y-axis tick marks: -2, -1, 1, 2, 3 -->\n    <line x1=\"97\" y1=\"172\" x2=\"103\" y2=\"172\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"97\" y1=\"156\" x2=\"103\" y2=\"156\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"97\" y1=\"124\" x2=\"103\" y2=\"124\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"97\" y1=\"108\" x2=\"103\" y2=\"108\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n    <line x1=\"97\" y1=\"92\" x2=\"103\" y2=\"92\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <!-- Origin O -->\n    <text x=\"92\" y=\"153\" font-size=\"13\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">O</text>\n\n    <!-- Line L (x + y - 3 = 0, passes (100, 92) and (148, 140)) -->\n    <line x1=\"68\" y1=\"60\" x2=\"172\" y2=\"164\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <text x=\"62\" y=\"56\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">L</text>\n\n    <!-- Point P(2, 1) on Line L -->\n    <circle cx=\"132\" cy=\"124\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"139\" y=\"120\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">P</text>\n\n    <!-- Point Q(4, 3) -->\n    <circle cx=\"164\" cy=\"92\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"171\" y=\"94\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">Q</text>\n\n    <!-- Point R(-3, 2) -->\n    <circle cx=\"52\" cy=\"108\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"45\" y=\"112\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">R</text>\n\n    <!-- Point S(1, -1) -->\n    <circle cx=\"119\" cy=\"159\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"126\" y=\"163\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">S</text>\n  </svg>\n</div>\n",
          "options": [
            {
              "text": "P",
              "isCorrect": true
            },
            {
              "text": "Q",
              "isCorrect": false
            },
            {
              "text": "R",
              "isCorrect": false
            },
            {
              "text": "S",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **直線方程式特性**：<br>\n   直線方程式 \\(x + y - 3 = 0 \\implies x + y = 3\\)。<br>\n   若點在直線上，則該點坐標代入必滿足此方程式（即為方程式的解）。<br>\n2. **觀察圖形**：<br>\n   - \\(P\\) 點剛好落在直線 \\(L\\) 上（坐標為 \\((2, 1)\\)，且 \\(2 + 1 - 3 = 0\\) 成立）。<br>\n   - \\(Q\\)、\\(R\\)、\\(S\\) 三點均不落在直線 \\(L\\) 上。<br>\n故 \\(P\\) 點的坐標為此方程式的解。<br>\n故選 (A)（或「P」）。\n"
        },
        {
          "id": "07-p2-6",
          "source": "94 基測 I 第 2 題",
          "questionText": "坐標平面上，若點 \\((-4, 2)\\) 在直線 \\(3x + ay = 4\\) 上，則 \\(a = ?\\)",
          "options": [
            {
              "text": "-8",
              "isCorrect": false
            },
            {
              "text": "\\(-\\frac{1}{2}\\)",
              "isCorrect": false
            },
            {
              "text": "4",
              "isCorrect": false
            },
            {
              "text": "8",
              "isCorrect": true
            }
          ],
          "explanation": "將 \\((-4, 2)\\) 代入：\\(3(-4) + a(2) = 4 \\implies -12 + 2a = 4 \\implies 2a = 16 \\implies a = 8\\)。故選 (D)。"
        },
        {
          "id": "07-p2-7",
          "source": "95 基測 2 第 3 題",
          "questionText": "在坐標平面上，下列哪一個點在方程式 \\(3x - 2y = 7\\) 的圖形上？",
          "options": [
            {
              "text": "(-3, -8)",
              "isCorrect": true
            },
            {
              "text": "(-1, 5)",
              "isCorrect": false
            },
            {
              "text": "(-2, 1)",
              "isCorrect": false
            },
            {
              "text": "(-2, -1)",
              "isCorrect": false
            }
          ],
          "explanation": "代入 \\((-3, -8)\\)：\\(3(-3) - 2(-8) = -9 + 16 = 7\\)，等式成立。故選 (A)。"
        },
        {
          "id": "07-p2-8",
          "source": "98 基測 1 第 2 題",
          "questionText": "坐標平面上，點 \\(P(2, 3)\\) 在直線 \\(L\\) 上，其中直線 \\(L\\) 的方程式為 \\(2x + by = 7\\)，求 \\(b = ?\\)",
          "options": [
            {
              "text": "1",
              "isCorrect": true
            },
            {
              "text": "3",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{1}{2}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{1}{3}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "代入 \\((2, 3)\\)：\\(2(2) + b(3) = 7 \\implies 4 + 3b = 7 \\implies 3b = 3 \\implies b = 1\\)。故選 (A)。"
        },
        {
          "id": "07-p2-9",
          "source": "100 基測 1 第 1 題",
          "questionText": "坐標平面上，若點 \\((3, b)\\) 在方程式 \\(3y = 2x - 9\\) 的圖形上，則 \\(b\\) 值為何？",
          "options": [
            {
              "text": "-1",
              "isCorrect": true
            },
            {
              "text": "2",
              "isCorrect": false
            },
            {
              "text": "3",
              "isCorrect": false
            },
            {
              "text": "9",
              "isCorrect": false
            }
          ],
          "explanation": "代入 \\(x = 3\\)：\\(3b = 2(3) - 9 = 6 - 9 = -3 \\implies b = -1\\)。故選 (A)。"
        },
        {
          "id": "07-p2-10",
          "source": "108 會考第 7 題",
          "questionText": "圖(四)的坐標平面上有原點 \\(O\\) 與 \\(A、B、C、D\\) 四點。若有一直線 \\(L\\) 通過點 \\((-3, 4)\\) 且與 \\(y\\) 軸垂直，則 \\(L\\) 也會通過下列哪一點？",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 190 215\" class=\"w-44 h-48 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Grid Lines -->\n    <line x1=\"20\" y1=\"20\" x2=\"164\" y2=\"20\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"20\" y1=\"20\" x2=\"20\" y2=\"164\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"20\" y1=\"38\" x2=\"164\" y2=\"38\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"38\" y1=\"20\" x2=\"38\" y2=\"164\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"20\" y1=\"56\" x2=\"164\" y2=\"56\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"56\" y1=\"20\" x2=\"56\" y2=\"164\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"20\" y1=\"74\" x2=\"164\" y2=\"74\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"74\" y1=\"20\" x2=\"74\" y2=\"164\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"20\" y1=\"92\" x2=\"164\" y2=\"92\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"92\" y1=\"20\" x2=\"92\" y2=\"164\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"20\" y1=\"110\" x2=\"164\" y2=\"110\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"110\" y1=\"20\" x2=\"110\" y2=\"164\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"20\" y1=\"128\" x2=\"164\" y2=\"128\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"128\" y1=\"20\" x2=\"128\" y2=\"164\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"20\" y1=\"146\" x2=\"164\" y2=\"146\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"146\" y1=\"20\" x2=\"146\" y2=\"164\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"20\" y1=\"164\" x2=\"164\" y2=\"164\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"164\" y1=\"20\" x2=\"164\" y2=\"164\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n\n\n    <!-- X-axis -->\n    <line x1=\"12\" y1=\"92\" x2=\"173\" y2=\"92\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <polygon points=\"178,92 170,88 170,96\" fill=\"#0f172a\"/>\n    <text x=\"180\" y=\"96\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">x</text>\n\n    <!-- Y-axis -->\n    <line x1=\"92\" y1=\"172\" x2=\"92\" y2=\"17\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <polygon points=\"92,12 88,20 96,20\" fill=\"#0f172a\"/>\n    <text x=\"92\" y=\"8\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n\n    <!-- Scale ticks & markers (1, 1) -->\n    <line x1=\"110\" y1=\"89\" x2=\"110\" y2=\"95\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n    <text x=\"110\" y=\"108\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">1</text>\n    \n    <line x1=\"89\" y1=\"74\" x2=\"95\" y2=\"74\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n    <text x=\"85\" y=\"78\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"end\">1</text>\n\n    <!-- Origin O -->\n    <text x=\"84\" y=\"106\" font-size=\"13\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">O</text>\n\n    <!-- Points A, B, C, D -->\n    <!-- Point A(-3, 0) -->\n    <circle cx=\"38\" cy=\"92\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"44\" y=\"86\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">A</text>\n\n    <!-- Point B(0, -3) -->\n    <circle cx=\"92\" cy=\"146\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"98\" y=\"142\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">B</text>\n\n    <!-- Point C(4, 0) -->\n    <circle cx=\"164\" cy=\"92\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"160\" y=\"86\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">C</text>\n\n    <!-- Point D(0, 4) -->\n    <circle cx=\"92\" cy=\"20\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"98\" y=\"32\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">D</text>\n\n    <!-- Figure label -->\n    <text x=\"92\" y=\"200\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 ( 四 )</text>\n  </svg>\n</div>\n",
          "options": [
            {
              "text": "D",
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
              "text": "B",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **判斷直線 \\(L\\) 的方程式**：<br>\n   直線 \\(L\\) 通過點 \\((-3, 4)\\) 且與 \\(y\\) 軸垂直，為一條水平線，其方程式為 \\(y = 4\\)。<br>\n2. **判斷各點坐標**：<br>\n   由圖(四)之方格坐標可知：<br>\n   - \\(A(-3, 0)\\)<br>\n   - \\(B(0, -3)\\)<br>\n   - \\(C(4, 0)\\)<br>\n   - \\(D(0, 4)\\)<br>\n   其中只有 \\(D(0, 4)\\) 的 \\(y\\) 坐標為 4，滿足直線 \\(L: y = 4\\)。<br>\n故選 (C)（或「D」）。\n"
        },
        {
          "id": "07-p2-11",
          "source": "90 基測 I 第 7 題",
          "questionText": "如右圖，四邊形 \\(ABCD\\) 為矩形，已知 \\(A(-2, 3)\\)，\\(B(-2, -3)\\)，\\(D(4, 3)\\)，則下列四個選項中，何者為直線 \\(BC\\) 的方程式？",
          "options": [
            {
              "text": "y + 3 = 0",
              "isCorrect": true
            },
            {
              "text": "y - 3 = 0",
              "isCorrect": false
            },
            {
              "text": "x - 4 = 0",
              "isCorrect": false
            },
            {
              "text": "x - 1 = 0",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **矩形邊長與頂點性質**：<br>\n   矩形 \\(ABCD\\) 的各邊分別與坐標軸平行或垂直：<br>\n   - 上邊 \\(\\overline{AD}\\) 位於水平線 \\(y = 3\\)（即 \\(y - 3 = 0\\)）。<br>\n   - 左邊 \\(\\overline{AB}\\) 位於鉛直線 \\(x = -2\\)。<br>\n   - 下邊 \\(\\overline{BC}\\) 為通過 \\(B(-2, -3)\\) 且平行於 \\(x\\) 軸的水平直線。<br>\n2. **直線 \\(BC\\) 的方程式**：<br>\n   由於直線 \\(BC\\) 上的所有點 \\(y\\) 坐標皆為 \\(-3\\)，<br>\n   因此直線 \\(BC\\) 的方程式為：<br>\n   \\[\n   y = -3 \\implies y + 3 = 0\n   \\]\n故選 (D)（或「\\(y + 3 = 0\\)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 250 210\" class=\"w-52 h-48 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- X-axis -->\n    <line x1=\"30\" y1=\"110\" x2=\"190\" y2=\"110\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"195,110 187,106 187,114\" fill=\"#0f172a\"/>\n    <text x=\"200\" y=\"114\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">x</text>\n\n    <!-- Y-axis -->\n    <line x1=\"90\" y1=\"195\" x2=\"90\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"90,20 86,28 94,28\" fill=\"#0f172a\"/>\n    <text x=\"90\" y=\"14\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">y</text>\n\n    <!-- Origin O -->\n    <circle cx=\"90\" cy=\"110\" r=\"2.5\" fill=\"#0f172a\"/>\n    <text x=\"98\" y=\"105\" font-size=\"13\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">O</text>\n\n    <!-- Rectangle ABCD -->\n    <polygon points=\"58,62 154,62 154,158 58,158\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Vertex A(-2, 3) -->\n    <circle cx=\"58\" cy=\"62\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"40\" y=\"52\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">A ( -2 , 3 )</text>\n\n    <!-- Vertex B(-2, -3) -->\n    <circle cx=\"58\" cy=\"158\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"40\" y=\"178\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">B ( -2 , -3 )</text>\n\n    <!-- Vertex D(4, 3) -->\n    <circle cx=\"154\" cy=\"62\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"175\" y=\"52\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">D ( 4 , 3 )</text>\n\n    <!-- Vertex C -->\n    <circle cx=\"154\" cy=\"158\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"160\" y=\"175\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">C</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "07-p2-12",
          "source": "91 基測 1 第 7 題",
          "questionText": "坐標平面上的相異三條直線 \\(L_1: y = 2x - 4\\)、\\(L_2: x = 3\\)、\\(L_3: ax + 2y = 16\\) 有共同的交點，則 \\(a = ?\\)",
          "options": [
            {
              "text": "2",
              "isCorrect": false
            },
            {
              "text": "3",
              "isCorrect": false
            },
            {
              "text": "4",
              "isCorrect": true
            },
            {
              "text": "5",
              "isCorrect": false
            }
          ],
          "explanation": "求 \\(L_1, L_2\\) 交點：將 \\(x = 3\\) 代入 \\(L_1 \\implies y = 2(3) - 4 = 2\\)，交點為 \\((3, 2)\\)。代入 \\(L_3\\)：\\(a(3) + 2(2) = 16 \\implies 3a + 4 = 16 \\implies 3a = 12 \\implies a = 4\\)。故選 (C)。"
        },
        {
          "id": "07-p2-13",
          "source": "105 會考第 11 題",
          "questionText": "坐標平面上有一個二元一次方程式的圖形，此圖形通過 \\((-3, 0)、(0, -5)\\) 兩點。判斷此圖形與下列哪一個方程式的圖形的交點在第三象限？",
          "options": [
            {
              "text": "\\(x - 4 = 0\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x + 4 = 0\\)",
              "isCorrect": false
            },
            {
              "text": "\\(y - 4 = 0\\)",
              "isCorrect": false
            },
            {
              "text": "\\(y + 4 = 0\\)",
              "isCorrect": true
            }
          ],
          "explanation": "直線方程式為 \\(5x + 3y = -15\\)。代入 \\(y + 4 = 0 \\implies y = -4\\)：\\(5x + 3(-4) = -15 \\implies 5x = -3 \\implies x = -0.6 < 0\\)。交點 \\((-0.6, -4)\\) 落在第三象限。故選 (D)。"
        },
        {
          "id": "07-p2-14",
          "source": "106 會考第 5 題",
          "questionText": "已知坐標平面上有兩直線相交於一點 \\((2, a)\\)，且兩直線的方程式分別為 \\(2x + 3y = 7、3x - 2y = b\\)，其中 \\(a、b\\) 為兩數。求 \\(a + b\\) 之值為何？",
          "options": [
            {
              "text": "1",
              "isCorrect": false
            },
            {
              "text": "-1",
              "isCorrect": false
            },
            {
              "text": "5",
              "isCorrect": true
            },
            {
              "text": "-5",
              "isCorrect": false
            }
          ],
          "explanation": "將 \\((2, a)\\) 代入第 1 式：\\(2(2) + 3a = 7 \\implies 3a = 3 \\implies a = 1\\)。將 \\((2, 1)\\) 代入第 2 式：\\(3(2) - 2(1) = b \\implies b = 4\\)。\\(a + b = 1 + 4 = 5\\)。故選 (C)。"
        }
      ]
    }
  ]
};