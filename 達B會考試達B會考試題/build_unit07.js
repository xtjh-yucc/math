const fs = require('fs');

// ==================== UNIT 07 ====================
const unit07 = {
  unitId: "07",
  unitName: "07-直角座標與直線",
  bookInfo: "第二冊第 2 章",
  novelTheme: "鹿鼎記 (清康熙·韋小寶神行百變·天地會)",
  levels: [
    {
      levelId: "07-exam",
      levelName: "歷屆會考精選",
      questions: [
        {
          id: "07-exam-1",
          source: "111會考 第七題",
          questionText: "已知坐標平面上有一直線 \\(L\\) 與一點 \\(A\\)，若 \\(L\\) 的方程式為 \\(x = -2\\)，\\(A\\) 點坐標為 \\((6, 5)\\)，則 \\(A\\) 點到直線 \\(L\\) 的距離為何？",
          options: [
            { text: "3", isCorrect: false },
            { text: "4", isCorrect: false },
            { text: "7", isCorrect: false },
            { text: "8", isCorrect: true }
          ],
          explanation: "\\(A(6, 5)\\) 到鉛直線 \\(x = -2\\) 的水平距離為 \\(|6 - (-2)| = 8\\)。故選 (D)。"
        },
        {
          id: "07-exam-2",
          source: "111會考(補) 第一題",
          questionText: "圖(一)為一坐標平面，若從坐標平面上的點 \\((-1, 2)\\) 出發，則下列哪一種方式可以移動到點 \\((3, -1)\\)？",
          options: [
            { text: "向左移動 3 單位，向下移動 4 單位", isCorrect: false },
            { text: "向左移動 3 單位，向上移動 4 單位", isCorrect: false },
            { text: "向右移動 4 單位，向下移動 3 單位", isCorrect: true },
            { text: "向右移動 4 單位，向上移動 3 單位", isCorrect: false }
          ],
          explanation: "\\(x\\) 坐標從 \\(-1\\) 到 \\(3\\)：向右 \\(3 - (-1) = 4\\) 單位；\\(y\\) 坐標從 \\(2\\) 到 \\(-1\\)：向下 \\(2 - (-1) = 3\\) 單位。故選 (C)。"
        },
        {
          id: "07-exam-3",
          source: "112會考 第五題",
          questionText: "坐標平面上，一次函數 \\(y = -2x - 6\\) 的圖形通過下列哪一個點？",
          options: [
            { text: "(-4, 1)", isCorrect: false },
            { text: "(-4, 2)", isCorrect: true },
            { text: "(-4, -1)", isCorrect: false },
            { text: "(-4, -2)", isCorrect: false }
          ],
          explanation: "將 \\(x = -4\\) 代入：\\(y = -2(-4) - 6 = 8 - 6 = 2\\)，故通過點 \\((-4, 2)\\)。故選 (B)。"
        },
        {
          id: "07-exam-4",
          source: "112會考 第七題",
          questionText: "如圖(二)，坐標平面上直線 \\(L\\) 的方程式為 \\(x = -5\\)，直線 \\(M\\) 的方程式為 \\(y = -3\\)，\\(P\\) 點的坐標為 \\((a, b)\\)。根據圖(二)中 \\(P\\) 點位置（位於直線 \\(L\\) 左方且在直線 \\(M\\) 下方），下列關係何者正確？",
          diagramSvg: `<div class="p-2 text-center"><svg viewBox="0 0 180 120" class="w-44 h-28 mx-auto"><line x1="20" y1="80" x2="160" y2="80" stroke="#334155" stroke-width="1.5"/><line x1="120" y1="15" x2="120" y2="105" stroke="#334155" stroke-width="1.5"/><text x="165" y="83" font-size="9">x</text><text x="120" y="10" font-size="9" text-anchor="middle">y</text><text x="115" y="75" font-size="8">O</text><line x1="70" y1="15" x2="70" y2="105" stroke="#be123c" stroke-width="1.5"/><text x="70" y="12" font-size="8" fill="#be123c" text-anchor="middle">L</text><line x1="20" y1="95" x2="160" y2="95" stroke="#0891b2" stroke-width="1.5"/><text x="165" y="98" font-size="8" fill="#0891b2">M</text><circle cx="50" cy="102" r="3" fill="#be123c"/><text x="45" y="105" font-size="9" font-weight="bold">P</text></svg></div>`,
          options: [
            { text: "\\(a < -5，b > -3\\)", isCorrect: false },
            { text: "\\(a < -5，b < -3\\)", isCorrect: true },
            { text: "\\(a > -5，b > -3\\)", isCorrect: false },
            { text: "\\(a > -5，b < -3\\)", isCorrect: false }
          ],
          explanation: "\\(P\\) 點在鉛直線 \\(L(x=-5)\\) 的左側，故 \\(a < -5\\)；在水平線 \\(M(y=-3)\\) 的下方，故 \\(b < -3\\)。故選 (B)。"
        },
        {
          id: "07-exam-5",
          source: "112會考大陸考場 第五題",
          questionText: "圖(一)的方格紙中，每個方格的邊長為 1，且有三個黑棋和一個白棋在方格紙格線的交點上。今在此方格紙上建立直角坐標平面，並以邊長 1 作為 \\(x\\) 軸與 \\(y\\) 軸的單位長。若在 \\((-1, 3)\\) 的位置再放上一個黑棋後，四個黑棋恰好是一個正方形的四個頂點，則根據圖(一)，白棋所在位置的坐標為何？",
          options: [
            { text: "(2, -2)", isCorrect: true },
            { text: "(2, -8)", isCorrect: false },
            { text: "(4, -2)", isCorrect: false },
            { text: "(4, -8)", isCorrect: false }
          ],
          explanation: "放入 \\((-1, 3)\\) 與原三黑棋構成正方形頂點，可確定原點 \\(O(0, 0)\\) 與坐標軸方向，白棋坐標對應為 \\((2, -2)\\)。故選 (A)。"
        },
        {
          id: "07-exam-6",
          source: "113會考 第四題",
          questionText: "若想在方格紙上沿著格線畫出坐標平面的 \\(x\\) 軸、\\(y\\) 軸並標記原點，且以小方格邊長為單位長，則下列哪一種畫法可在方格紙的範圍內標出 \\((5, 3)、(-4, -4)、(-3, 4)、(3, -5)\\) 四點？",
          options: [
            { text: "(A)", isCorrect: false },
            { text: "(B)", isCorrect: true },
            { text: "(C)", isCorrect: false },
            { text: "(D)", isCorrect: false }
          ],
          explanation: "四點涵蓋 \\(x\\) 軸 \\([-4, 5]\\) 與 \\(y\\) 軸 \\([-5, 4]\\)，原點 \\(O\\) 必須設置在中央偏中下位置，選項 (B) 的軸線配置能完全容納這四點。故選 (B)。"
        },
        {
          id: "07-exam-7",
          source: "114會考 第六題",
          questionText: "圖(三)為一坐標平面，若從平面上的點 \\((-1, 2)\\) 出發，向下移動再向右移動，則可能移動到下列哪一點？",
          options: [
            { text: "(4, 1)", isCorrect: true },
            { text: "(4, 3)", isCorrect: false },
            { text: "(-4, 1)", isCorrect: false },
            { text: "(-4, 3)", isCorrect: false }
          ],
          explanation: "從 \\((-1, 2)\\) 向下移動表示 \\(y < 2\\)，向右移動表示 \\(x > -1\\)。選項中只有 \\((4, 1)\\) 符合 \\(x = 4 > -1\\) 且 \\(y = 1 < 2\\)。故選 (A)。"
        }
      ]
    },
    {
      levelId: "07-practice-1",
      levelName: "練功房 1--直角座標平面",
      questions: [
        {
          id: "07-p1-1",
          source: "93 基測 II 第 8 題",
          questionText: "如圖，若坐標平面上 \\(P\\) 點的坐標為 \\((a, b)\\)（圖中 \\(P\\) 點在第四象限，向右 3 格，向下 5 格），則 \\(a - b = ?\\)",
          diagramSvg: `<div class="p-2 text-center"><svg viewBox="0 0 160 120" class="w-36 h-28 mx-auto"><line x1="20" y1="50" x2="140" y2="50" stroke="#334155" stroke-width="1.5"/><line x1="60" y1="15" x2="60" y2="105" stroke="#334155" stroke-width="1.5"/><text x="145" y="53" font-size="9">x</text><text x="60" y="10" font-size="9" text-anchor="middle">y</text><text x="52" y="45" font-size="8">O</text><circle cx="105" cy="95" r="3" fill="#be123c"/><text x="105" y="110" font-size="9" font-weight="bold">P(a, b)</text></svg></div>`,
          options: [
            { text: "8", isCorrect: true },
            { text: "2", isCorrect: false },
            { text: "-2", isCorrect: false },
            { text: "-8", isCorrect: false }
          ],
          explanation: "由圖格線可讀出 \\(P(3, -5)\\)，即 \\(a = 3, b = -5\\)。\\(a - b = 3 - (-5) = 8\\)。故選 (A)。"
        },
        {
          id: "07-p1-2",
          source: "90 基測 I 第 19 題",
          questionText: "坐標平面上，下列哪一個數對所表示的點，與 \\(x\\) 軸距離最近？",
          options: [
            { text: "(1, 3)", isCorrect: false },
            { text: "(5, -2)", isCorrect: true },
            { text: "(-3, 5)", isCorrect: false },
            { text: "(0, -4)", isCorrect: false }
          ],
          explanation: "點 \\((x, y)\\) 到 \\(x\\) 軸的距離為 \\(|y|\\)。各選項距離分別為 3、2、5、4。其中 2 最小，故 \\((5, -2)\\) 最近。故選 (B)。"
        },
        {
          id: "07-p1-3",
          source: "99 基測 I 第 15 題",
          questionText: "坐標平面上，在第二象限內有一點 \\(P\\)，且 \\(P\\) 點到 \\(x\\) 軸的距離是 4，到 \\(y\\) 軸的距離是 5，則 \\(P\\) 點坐標為何？",
          options: [
            { text: "(-5, 4)", isCorrect: true },
            { text: "(-4, 5)", isCorrect: false },
            { text: "(4, 5)", isCorrect: false },
            { text: "(5, -4)", isCorrect: false }
          ],
          explanation: "第二象限點 \\(x < 0, y > 0\\)。到 \\(x\\) 軸距離為 \\(|y| = 4 \\implies y = 4\\)；到 \\(y\\) 軸距離為 \\(|x| = 5 \\implies x = -5\\)。故 \\(P(-5, 4)\\)。故選 (A)。"
        },
        {
          id: "07-p1-4",
          source: "102 基測第 11 題",
          questionText: "坐標平面上有一點 \\(A\\)，且 \\(A\\) 點到 \\(x\\) 軸的距離為 3，\\(A\\) 點到 \\(y\\) 軸的距離恰為到 \\(x\\) 軸距離的 3 倍。若 \\(A\\) 點在第二象限，則 \\(A\\) 點坐標為何？",
          options: [
            { text: "(-9, 3)", isCorrect: true },
            { text: "(-3, 1)", isCorrect: false },
            { text: "(-3, 9)", isCorrect: false },
            { text: "(-1, 3)", isCorrect: false }
          ],
          explanation: "在第二象限：\\(|y| = 3 \\implies y = 3\\)；到 \\(y\\) 軸距離 \\(|x| = 3 \\times 3 = 9 \\implies x = -9\\)。故 \\(A(-9, 3)\\)。故選 (A)。"
        },
        {
          id: "07-p1-5",
          source: "109 會考第 9 題",
          questionText: "已知小薇住家的西方 100 公尺處為車站，住家的北方 200 公尺處為學校，且從學校往東方走 100 公尺，再往南方走 400 公尺可到達公園。若小薇將住家、車站、學校分別標示在坐標平面上的 \\((2, 0)、(0, 0)、(2, 4)\\) 三點，則公園應標示在此坐標平面上的哪一點？",
          options: [
            { text: "(4, -4)", isCorrect: true },
            { text: "(4, 12)", isCorrect: false },
            { text: "(0, -4)", isCorrect: false },
            { text: "(0, 12)", isCorrect: false }
          ],
          explanation: "由住家 \\((2, 0)\\) 與車站 \\((0, 0)\\) 可知 100 公尺對應 2 單位長。學校坐標為 \\((2, 4)\\)。公園在學校東方 100 公尺（向右 2 單位）、南方 400 公尺（向下 8 單位），坐標為 \\((2 + 2, 4 - 8) = (4, -4)\\)。故選 (A)。"
        },
        {
          id: "07-p1-6",
          source: "97 基測 II 第 2 題",
          questionText: "小華從 \\(A(-1, -2)\\) 出發，沿 \\(ABCDEF\\) 路線行走。已知 \\(B(9, -2)\\)，且 \\(\\overline{AB} = 10\\)，\\(\\overline{BC} = 8\\)（向北），\\(\\overline{CD} = 6\\)（向西），\\(\\overline{DE} = 4\\)（向南），\\(\\overline{EF} = 2\\)（向東），則終點 \\(F\\) 坐標為何？",
          options: [
            { text: "(6, 4)", isCorrect: false },
            { text: "(5, 2)", isCorrect: true },
            { text: "(4, 1)", isCorrect: false },
            { text: "(2, 1)", isCorrect: false }
          ],
          explanation: "\\(B(9, -2) \\to C(9, 6) \\to D(3, 6) \\to E(3, 2) \\to F(5, 2)\\)。故選 (B)。"
        },
        {
          id: "07-p1-7",
          source: "100 基測 I 第 15 題",
          questionText: "下圖的坐標平面上有一正五邊形 \\(ABCDE\\)，其中 \\(C、D\\) 兩點坐標分別為 \\((1, 0)、(2, 0)\\)。若沒有滑動的情況下，將此正五邊形沿著 \\(x\\) 軸向右滾動，則滾動過程中，下列何者會經過點 \\((75, 0)\\)？",
          options: [
            { text: "A", isCorrect: false },
            { text: "B", isCorrect: true },
            { text: "C", isCorrect: false },
            { text: "D", isCorrect: false }
          ],
          explanation: "滾動接觸 \\(x\\) 軸點的順序為：\\(C(1,0), D(2,0), E(3,0), A(4,0), B(5,0), C(6,0) \\dots\\)。以 5 為週期，\\(75 \\div 5 = 15\\) 餘 0，與第 5 點 \\(B(5, 0)\\) 相同。故選 (B)。"
        },
        {
          id: "07-p1-8",
          source: "103 會考第 13 題",
          questionText: "小杰與小智對話：小杰說「下公車之後，往前直走 400 公尺後，右轉直走 300 公尺到我家」。小智下車後朝東方走到了郵局（東400公尺，南300公尺）。小杰說「要朝北方走才能到我家（北400公尺，東300公尺）」。若要從郵局出發走到小杰家，則走法為何？",
          options: [
            { text: "向北直走 700 公尺，再向西直走 100 公尺", isCorrect: true },
            { text: "向北直走 100 公尺，再向東直走 700 公尺", isCorrect: false },
            { text: "向北直走 300 公尺，再向西直走 400 公尺", isCorrect: false },
            { text: "向北直走 400 公尺，再向東直走 300 公尺", isCorrect: false }
          ],
          explanation: "設公車站為原點 \\((0, 0)\\)。郵局在 \\((400, -300)\\)；小杰家在 \\((300, 400)\\)。從郵局到小杰家：\\(x\\) 坐標 \\(300 - 400 = -100\\)（向西 100 公尺），\\(y\\) 坐標 \\(400 - (-300) = 700\\)（向北 700 公尺）。故選 (A)。"
        },
        {
          id: "07-p1-9",
          source: "106 會考第 13 題",
          questionText: "已知坐標平面上有一長方形 \\(ABCD\\)，其坐標分別為 \\(A(0, 0)、B(2, 0)、C(2, 1)、D(0, 1)\\)。今固定 \\(B\\) 點並將此長方形依順時針方向旋轉。若旋轉後 \\(C\\) 點的坐標為 \\((3, 0)\\)，則旋轉後 \\(D\\) 點的坐標為何？",
          options: [
            { text: "(2, 2)", isCorrect: false },
            { text: "(2, 3)", isCorrect: false },
            { text: "(3, 3)", isCorrect: false },
            { text: "(3, 2)", isCorrect: true }
          ],
          explanation: "長方形長為 2，寬為 1。原 \\(\\overline{BC} = 1\\) 垂直 \\(x\\) 軸，旋轉後 \\(C\\) 點在 \\((3, 0)\\)，表示 \\(\\overline{BC}\\) 躺平在 \\(x\\) 軸上，旋轉了 90 度。此時 \\(\\overline{CD} = 2\\) 向上垂直 \\(x\\) 軸，故 \\(D\\) 點坐標為 \\((3, 0 + 2) = (3, 2)\\)。故選 (D)。"
        }
      ]
    },
    {
      levelId: "07-practice-2",
      levelName: "練功房 2--二元一次方程式的圖形",
      questions: [
        {
          id: "07-p2-1",
          source: "99 基測 II 第 11 題",
          questionText: "下圖有四直線 \\(L_1、L_2、L_3、L_4\\)，其中有一直線為方程式 \\(13x - 25y = 62\\) 的圖形，則此方程式的圖形為何？",
          options: [
            { text: "\\(L_1\\)", isCorrect: false },
            { text: "\\(L_2\\)", isCorrect: false },
            { text: "\\(L_3\\)", isCorrect: false },
            { text: "\\(L_4\\)", isCorrect: true }
          ],
          explanation: "令 \\(x = 0 \\implies y = -\\frac{62}{25} < 0\\)；令 \\(y = 0 \\implies x = \\frac{62}{13} > 0\\)。直線通過第一、三、四象限，與 \\(y\\) 軸交於負向，對應為 \\(L_4\\)。故選 (D)。"
        },
        {
          id: "07-p2-2",
          source: "100 基測 II 第 15 題",
          questionText: "右圖的坐標平面上有四直線 \\(L_1、L_2、L_3、L_4\\)。若這四直線中，有一直線為方程式 \\(3x - 5y + 15 = 0\\) 的圖形，則此直線為何？",
          options: [
            { text: "\\(L_1\\)", isCorrect: true },
            { text: "\\(L_2\\)", isCorrect: false },
            { text: "\\(L_3\\)", isCorrect: false },
            { text: "\\(L_4\\)", isCorrect: false }
          ],
          explanation: "\\(x = 0 \\implies y = 3\\)；\\(y = 0 \\implies x = -5\\)。圖形通過 \\((-5, 0)\\) 與 \\((0, 3)\\)，通過第一、二、三象限，對應為 \\(L_1\\)。故選 (A)。"
        },
        {
          id: "07-p2-3",
          source: "96 基測第 12 題",
          questionText: "附圖是四直線 \\(L_1、L_2、L_3、L_4\\) 在坐標平面上的位置，其中有一條直線為方程式 \\(y + 4 = 0\\) 的圖形，求此方程式圖形為何？",
          options: [
            { text: "\\(L_1\\)", isCorrect: true },
            { text: "\\(L_2\\)", isCorrect: false },
            { text: "\\(L_3\\)", isCorrect: false },
            { text: "\\(L_4\\)", isCorrect: false }
          ],
          explanation: "\\(y = -4\\) 為一條平行於 \\(x\\) 軸且位於 \\(x\\) 軸下方的水平直線，對應圖中之 \\(L_1\\)。故選 (A)。"
        },
        {
          id: "07-p2-4",
          source: "104 會考第 2 題",
          questionText: "已知直線 \\(L\\) 的方程式為 \\(x = 3\\)，直線 \\(M\\) 的方程式為 \\(y = -2\\)，判斷下列何者為直線 \\(L、M\\) 畫在坐標平面上的圖形？",
          options: [
            { text: "(A)", isCorrect: false },
            { text: "(B)", isCorrect: true },
            { text: "(C)", isCorrect: false },
            { text: "(D)", isCorrect: false }
          ],
          explanation: "\\(L: x = 3\\) 為在 \\(y\\) 軸右方的鉛直線，\\(M: y = -2\\) 為在 \\(x\\) 軸下方的水平線，選項 (B) 正確。故選 (B)。"
        },
        {
          id: "07-p2-5",
          source: "92 基測 II 第 4 題",
          questionText: "如圖，直線 \\(L\\) 的方程式為 \\(x + y - 3 = 0\\)。請問 \\(P、Q、R、S\\) 四點中，哪一個點的坐標是此方程式的解？",
          diagramSvg: `<div class="p-2 text-center"><svg viewBox="0 0 160 120" class="w-36 h-28 mx-auto"><line x1="20" y1="80" x2="140" y2="80" stroke="#334155" stroke-width="1.5"/><line x1="80" y1="15" x2="80" y2="105" stroke="#334155" stroke-width="1.5"/><line x1="45" y1="15" x2="135" y2="105" stroke="#be123c" stroke-width="2"/><circle cx="110" cy="80" r="3" fill="#be123c"/><text x="110" y="70" font-size="9" font-weight="bold">P</text><circle cx="130" cy="30" r="2.5" fill="#64748b"/><text x="135" y="30" font-size="9">Q</text><circle cx="40" cy="45" r="2.5" fill="#64748b"/><text x="35" y="45" font-size="9">R</text><circle cx="100" cy="95" r="2.5" fill="#64748b"/><text x="105" y="95" font-size="9">S</text></svg></div>`,
          options: [
            { text: "P", isCorrect: true },
            { text: "Q", isCorrect: false },
            { text: "R", isCorrect: false },
            { text: "S", isCorrect: false }
          ],
          explanation: "方程式的解即為直線 \\(L\\) 上的點，圖中 \\(P\\) 點恰落在直線 \\(L\\) 上。故選 (A)。"
        },
        {
          id: "07-p2-6",
          source: "94 基測 I 第 2 題",
          questionText: "坐標平面上，若點 \\((-4, 2)\\) 在直線 \\(3x + ay = 4\\) 上，則 \\(a = ?\\)",
          options: [
            { text: "-8", isCorrect: false },
            { text: "\\(-\\frac{1}{2}\\)", isCorrect: false },
            { text: "4", isCorrect: false },
            { text: "8", isCorrect: true }
          ],
          explanation: "將 \\((-4, 2)\\) 代入：\\(3(-4) + a(2) = 4 \\implies -12 + 2a = 4 \\implies 2a = 16 \\implies a = 8\\)。故選 (D)。"
        },
        {
          id: "07-p2-7",
          source: "95 基測 2 第 3 題",
          questionText: "在坐標平面上，下列哪一個點在方程式 \\(3x - 2y = 7\\) 的圖形上？",
          options: [
            { text: "(-3, -8)", isCorrect: true },
            { text: "(-1, 5)", isCorrect: false },
            { text: "(-2, 1)", isCorrect: false },
            { text: "(-2, -1)", isCorrect: false }
          ],
          explanation: "代入 \\((-3, -8)\\)：\\(3(-3) - 2(-8) = -9 + 16 = 7\\)，等式成立。故選 (A)。"
        },
        {
          id: "07-p2-8",
          source: "98 基測 1 第 2 題",
          questionText: "坐標平面上，點 \\(P(2, 3)\\) 在直線 \\(L\\) 上，其中直線 \\(L\\) 的方程式為 \\(2x + by = 7\\)，求 \\(b = ?\\)",
          options: [
            { text: "1", isCorrect: true },
            { text: "3", isCorrect: false },
            { text: "\\(\\frac{1}{2}\\)", isCorrect: false },
            { text: "\\(\\frac{1}{3}\\)", isCorrect: false }
          ],
          explanation: "代入 \\((2, 3)\\)：\\(2(2) + b(3) = 7 \\implies 4 + 3b = 7 \\implies 3b = 3 \\implies b = 1\\)。故選 (A)。"
        },
        {
          id: "07-p2-9",
          source: "100 基測 1 第 1 題",
          questionText: "坐標平面上，若點 \\((3, b)\\) 在方程式 \\(3y = 2x - 9\\) 的圖形上，則 \\(b\\) 值為何？",
          options: [
            { text: "-1", isCorrect: true },
            { text: "2", isCorrect: false },
            { text: "3", isCorrect: false },
            { text: "9", isCorrect: false }
          ],
          explanation: "代入 \\(x = 3\\)：\\(3b = 2(3) - 9 = 6 - 9 = -3 \\implies b = -1\\)。故選 (A)。"
        },
        {
          id: "07-p2-10",
          source: "108 會考第 7 題",
          questionText: "圖(四)的坐標平面上有原點 \\(O\\) 與 \\(A、B、C、D\\) 四點。若有一直線 \\(L\\) 通過點 \\((-3, 4)\\) 且與 \\(y\\) 軸垂直，則 \\(L\\) 也會通過下列哪一點？",
          diagramSvg: `<div class="p-2 text-center"><svg viewBox="0 0 160 120" class="w-36 h-28 mx-auto"><line x1="20" y1="60" x2="140" y2="60" stroke="#334155" stroke-width="1.5"/><line x1="80" y1="15" x2="80" y2="105" stroke="#334155" stroke-width="1.5"/><circle cx="80" cy="25" r="3" fill="#be123c"/><text x="90" y="28" font-size="9" font-weight="bold">D(0, 4)</text><circle cx="45" cy="60" r="2.5" fill="#64748b"/><text x="45" y="55" font-size="9">A</text><circle cx="90" cy="90" r="2.5" fill="#64748b"/><text x="90" y="102" font-size="9">B</text><circle cx="130" cy="60" r="2.5" fill="#64748b"/><text x="130" y="55" font-size="9">C</text></svg></div>`,
          options: [
            { text: "A", isCorrect: false },
            { text: "B", isCorrect: false },
            { text: "C", isCorrect: false },
            { text: "D", isCorrect: true }
          ],
          explanation: "通過 \\((-3, 4)\\) 且與 \\(y\\) 軸垂直的直線方程式為 \\(y = 4\\)。圖中 \\(D\\) 點坐標為 \\((0, 4)\\)，故直線 \\(L\\) 通過 \\(D\\) 點。故選 (D)。"
        },
        {
          id: "07-p2-11",
          source: "90 基測 I 第 7 題",
          questionText: "如右圖，四邊形 \\(ABCD\\) 為矩形，已知 \\(A(-2, 3)\\)，\\(B(-2, -3)\\)，\\(D(4, 3)\\)，則下列四個選項中，何者為直線 \\(BC\\) 的方程式？",
          options: [
            { text: "\\(y - 3 = 0\\)", isCorrect: false },
            { text: "\\(y + 3 = 0\\)", isCorrect: true },
            { text: "\\(x - 1 = 0\\)", isCorrect: false },
            { text: "\\(x - 4 = 0\\)", isCorrect: false }
          ],
          explanation: "矩形對邊平行，\\(C\\) 點坐標為 \\((4, -3)\\)。直線 \\(BC\\) 通過 \\((-2, -3)\\) 與 \\((4, -3)\\)，方程式為水平線 \\(y = -3 \\implies y + 3 = 0\\)。故選 (B)。"
        },
        {
          id: "07-p2-12",
          source: "91 基測 1 第 7 題",
          questionText: "坐標平面上的相異三條直線 \\(L_1: y = 2x - 4\\)、\\(L_2: x = 3\\)、\\(L_3: ax + 2y = 16\\) 有共同的交點，則 \\(a = ?\\)",
          options: [
            { text: "2", isCorrect: false },
            { text: "3", isCorrect: false },
            { text: "4", isCorrect: true },
            { text: "5", isCorrect: false }
          ],
          explanation: "求 \\(L_1, L_2\\) 交點：將 \\(x = 3\\) 代入 \\(L_1 \\implies y = 2(3) - 4 = 2\\)，交點為 \\((3, 2)\\)。代入 \\(L_3\\)：\\(a(3) + 2(2) = 16 \\implies 3a + 4 = 16 \\implies 3a = 12 \\implies a = 4\\)。故選 (C)。"
        },
        {
          id: "07-p2-13",
          source: "105 會考第 11 題",
          questionText: "坐標平面上有一個二元一次方程式的圖形，此圖形通過 \\((-3, 0)、(0, -5)\\) 兩點。判斷此圖形與下列哪一個方程式的圖形的交點在第三象限？",
          options: [
            { text: "\\(x - 4 = 0\\)", isCorrect: false },
            { text: "\\(x + 4 = 0\\)", isCorrect: false },
            { text: "\\(y - 4 = 0\\)", isCorrect: false },
            { text: "\\(y + 4 = 0\\)", isCorrect: true }
          ],
          explanation: "直線方程式為 \\(5x + 3y = -15\\)。代入 \\(y + 4 = 0 \\implies y = -4\\)：\\(5x + 3(-4) = -15 \\implies 5x = -3 \\implies x = -0.6 < 0\\)。交點 \\((-0.6, -4)\\) 落在第三象限。故選 (D)。"
        },
        {
          id: "07-p2-14",
          source: "106 會考第 5 題",
          questionText: "已知坐標平面上有兩直線相交於一點 \\((2, a)\\)，且兩直線的方程式分別為 \\(2x + 3y = 7、3x - 2y = b\\)，其中 \\(a、b\\) 為兩數。求 \\(a + b\\) 之值為何？",
          options: [
            { text: "1", isCorrect: false },
            { text: "-1", isCorrect: false },
            { text: "5", isCorrect: true },
            { text: "-5", isCorrect: false }
          ],
          explanation: "將 \\((2, a)\\) 代入第 1 式：\\(2(2) + 3a = 7 \\implies 3a = 3 \\implies a = 1\\)。將 \\((2, 1)\\) 代入第 2 式：\\(3(2) - 2(1) = b \\implies b = 4\\)。\\(a + b = 1 + 4 = 5\\)。故選 (C)。"
        }
      ]
    }
  ]
};

fs.writeFileSync('d:/達B會考試題/quiz_data/unit07.js', 'module.exports = ' + JSON.stringify(unit07, null, 2) + ';');
console.log('Unit 07 built successfully');
