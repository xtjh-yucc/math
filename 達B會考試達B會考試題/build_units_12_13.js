const fs = require('fs');

// ==================== UNIT 12 ====================
const unit12 = {
  unitId: "12",
  unitName: "12-簡單的十字交乘法",
  bookInfo: "第三冊第 3 章",
  novelTheme: "連城訣 (清代·神照經·連城劍法)",
  levels: [
    {
      levelId: "12-exam",
      levelName: "歷屆會考精選",
      questions: [
        {
          id: "12-exam-1",
          source: "111會考 第八題",
          questionText: "多項式 \\(39x^2 + 5x - 14\\) 可因式分解成 \\((3x + a)(bx + c)\\)，其中 \\(a、b、c\\) 均為整數，求 \\(a + 2c\\) 之值為何？",
          options: [
            { text: "-12", isCorrect: false },
            { text: "-3", isCorrect: false },
            { text: "3", isCorrect: false },
            { text: "12", isCorrect: true }
          ],
          explanation: "\\(39x^2 + 5x - 14 = (3x - 2)(13x + 7)\\)。\\(a = -2, b = 13, c = 7 \\implies a + 2c = -2 + 2(7) = 12\\)。故選 (D)。"
        },
        {
          id: "12-exam-2",
          source: "112會考大陸考場 第十題",
          questionText: "若多項式 \\(19x^2 - 4x - 23\\) 可因式分解成 \\((x + a)(bx + c)\\)，其中 \\(a、b、c\\) 均為整數，則 \\(c\\) 值為何？",
          options: [
            { text: "-23", isCorrect: true },
            { text: "-1", isCorrect: false },
            { text: "1", isCorrect: false },
            { text: "23", isCorrect: false }
          ],
          explanation: "\\(19x^2 - 4x - 23 = (x + 1)(19x - 23)\\)。\\(a = 1, b = 19, c = -23\\)。故選 (A)。"
        },
        {
          id: "12-exam-3",
          source: "113會考 第十題",
          questionText: "下列何者為多項式 \\(5x(5x - 2) - 4(5x - 2)^2\\) 的因式分解？",
          options: [
            { text: "\\((5x - 2)(25x - 8)\\)", isCorrect: false },
            { text: "\\((5x - 2)(5x - 4)\\)", isCorrect: false },
            { text: "\\((5x - 2)(-15x + 8)\\)", isCorrect: true },
            { text: "\\((5x - 2)(-20x + 4)\\)", isCorrect: false }
          ],
          explanation: "提出公因式 \\((5x - 2)\\)：\\((5x - 2)[5x - 4(5x - 2)] = (5x - 2)(5x - 20x + 8) = (5x - 2)(-15x + 8)\\)。故選 (C)。"
        }
      ]
    },
    {
      levelId: "12-practice-1",
      levelName: "練功房 1：因式分解",
      questions: [
        {
          id: "12-p1-1",
          source: "93 基測 II 第 15 題",
          questionText: "已知 \\(3x^2 - x - 10 = (3x + 5)(x - 2)\\)，請問下列哪一個敘述是正確的？",
          options: [
            { text: "\\(3x^2 - x - 10\\) 為 \\(x - 2\\) 的倍式", isCorrect: true },
            { text: "\\(x - 2\\) 為 \\(3x^2 - x - 10\\) 的倍式", isCorrect: false },
            { text: "\\(3x + 5\\) 為 \\(3x^2 - x - 10\\) 的倍式", isCorrect: false },
            { text: "\\(3x^2 - x - 10\\) 為 \\(3x + 5\\) 的因式", isCorrect: false }
          ],
          explanation: "由 \\(3x^2 - x - 10 = (3x + 5)(x - 2)\\) 可知，\\(3x^2 - x - 10\\) 是 \\(x - 2\\) 與 \\(3x + 5\\) 的倍式。故選 (A)。"
        },
        {
          id: "12-p1-2",
          source: "100 聯測第 24 題",
          questionText: "下列四個多項式，哪一個是 \\(33x + 7\\) 的倍式？",
          options: [
            { text: "\\(33x^2 - 49\\)", isCorrect: false },
            { text: "\\(33x^2 + 49\\)", isCorrect: false },
            { text: "\\(33x^2 + 7x\\)", isCorrect: true },
            { text: "\\(33x^2 + 14x\\)", isCorrect: false }
          ],
          explanation: "\\(33x^2 + 7x = x(33x + 7)\\)，為 \\(33x + 7\\) 的倍式。故選 (C)。"
        },
        {
          id: "12-p1-3",
          source: "90 基測 I 第 23 題",
          questionText: "如圖，有甲（\\(x \\times x\\)）、乙（\\(x \\times b\\)）、丙（\\(x \\times 1\\)）、丁（\\(b \\times 1\\)）四種不相似的矩形，其中有 2 個甲，1 個乙，2 個丙，1 個丁。今將這 6 個圖形拼成一個大的矩形，則其兩鄰邊的邊長分別為多少？",
          options: [
            { text: "\\(2x + 1，x + 6\\)", isCorrect: false },
            { text: "\\(2x + b，x + 1\\)", isCorrect: true },
            { text: "\\(x + 2b，2x + 1\\)", isCorrect: false },
            { text: "\\(x + 1，2x + 2b\\)", isCorrect: false }
          ],
          explanation: "總面積 \\(= 2x^2 + bx + 2x + b = x(2x + b) + 1(2x + b) = (2x + b)(x + 1)\\)。兩鄰邊長為 \\(2x + b\\) 與 \\(x + 1\\)。故選 (B)。"
        },
        {
          id: "12-p1-4",
          source: "108 會考第 8 題",
          questionText: "若多項式 \\(5x^2 + 17x - 12\\) 可因式分解成 \\((x + a)(bx + c)\\)，其中 \\(a、b、c\\) 均為整數，則 \\(a + c\\) 之值為何？",
          options: [
            { text: "1", isCorrect: true },
            { text: "7", isCorrect: false },
            { text: "11", isCorrect: false },
            { text: "13", isCorrect: false }
          ],
          explanation: "\\(5x^2 + 17x - 12 = (x + 4)(5x - 3)\\)。\\(a = 4, b = 5, c = -3 \\implies a + c = 4 + (-3) = 1\\)。故選 (A)。"
        },
        {
          id: "12-p1-5",
          source: "92 基測 I 第 15 題",
          questionText: "若 \\(481x^2 + 2x - 3\\) 可因式分解成 \\((13x + a)(bx + c)\\)，其中 \\(a、b、c\\) 均為整數，則下列敘述何者正確？",
          options: [
            { text: "a = 1", isCorrect: false },
            { text: "b = 468", isCorrect: false },
            { text: "c = -3", isCorrect: false },
            { text: "a + b + c = 39", isCorrect: true }
          ],
          explanation: "\\(481 \\div 13 = 37\\)。\\(481x^2 + 2x - 3 = (13x - 1)(37x + 3)\\)。\\(a = -1, b = 37, c = 3 \\implies a + b + c = -1 + 37 + 3 = 39\\)。故選 (D)。"
        },
        {
          id: "12-p1-6",
          source: "99 基測 I 第 6 題",
          questionText: "下列何者為 \\(5x^2 + 17x - 12\\) 的因式？",
          options: [
            { text: "x + 1", isCorrect: false },
            { text: "x - 1", isCorrect: false },
            { text: "x + 4", isCorrect: true },
            { text: "x - 4", isCorrect: false }
          ],
          explanation: "\\(5x^2 + 17x - 12 = (5x - 3)(x + 4)\\)，故 \\(x + 4\\) 為其因式。故選 (C)。"
        },
        {
          id: "12-p1-7",
          source: "100 基測 I 第 5 題",
          questionText: "下列四個多項式，哪一個是 \\(2x^2 + 5x - 3\\) 的因式？",
          options: [
            { text: "2x - 1", isCorrect: true },
            { text: "2x - 3", isCorrect: false },
            { text: "x - 1", isCorrect: false },
            { text: "x - 3", isCorrect: false }
          ],
          explanation: "\\(2x^2 + 5x - 3 = (2x - 1)(x + 3)\\)。故選 (A)。"
        },
        {
          id: "12-p1-8",
          source: "101 基測第 14 題",
          questionText: "下列四個選項中，哪一個為多項式 \\(8x^2 - 10x + 2\\) 的因式？",
          options: [
            { text: "2x - 2", isCorrect: true },
            { text: "2x + 2", isCorrect: false },
            { text: "4x + 1", isCorrect: false },
            { text: "4x + 2", isCorrect: false }
          ],
          explanation: "\\(8x^2 - 10x + 2 = 2(4x^2 - 5x + 1) = 2(4x - 1)(x - 1) = (4x - 1)(2x - 2)\\)。故選 (A)。"
        },
        {
          id: "12-p1-9",
          source: "105 會考第 6 題",
          questionText: "多項式 \\(77x^2 - 13x - 30\\) 可因式分解成 \\((7x + a)(bx + c)\\)，其中 \\(a、b、c\\) 均為整數，求 \\(a + b + c\\) 之值為何？",
          options: [
            { text: "0", isCorrect: false },
            { text: "10", isCorrect: false },
            { text: "12", isCorrect: true },
            { text: "22", isCorrect: false }
          ],
          explanation: "\\(77x^2 - 13x - 30 = (7x - 5)(11x + 6)\\)。\\(a = -5, b = 11, c = 6 \\implies a + b + c = -5 + 11 + 6 = 12\\)。故選 (C)。"
        },
        {
          id: "12-p1-10",
          source: "99 基測 II 第 9 題",
          questionText: "因式分解 \\((6x^2 - 3x) - 2(7x - 5)\\)，可得下列哪一個結果？",
          options: [
            { text: "\\((6x - 5)(x - 2)\\)", isCorrect: true },
            { text: "\\((6x + 5)(x + 2)\\)", isCorrect: false },
            { text: "\\((3x + 1)(2x + 5)\\)", isCorrect: false },
            { text: "\\((3x - 1)(2x - 5)\\)", isCorrect: false }
          ],
          explanation: "\\(6x^2 - 3x - 14x + 10 = 6x^2 - 17x + 10 = (6x - 5)(x - 2)\\)。故選 (A)。"
        },
        {
          id: "12-p1-11",
          source: "90 基測 II 第 2 題",
          questionText: "將 \\(4x^2 - ax + 9\\) 因式分解，可得 \\((2x - b)^2\\) 的形式。若 \\(a\\) 為正整數，則 \\(2a - b = ?\\)",
          options: [
            { text: "9", isCorrect: false },
            { text: "15", isCorrect: false },
            { text: "21", isCorrect: true },
            { text: "27", isCorrect: false }
          ],
          explanation: "\\((2x - b)^2 = 4x^2 - 4bx + b^2\\)。\\(b^2 = 9 \\implies b = 3\\)；\\(a = 4b = 12\\)。\\(2a - b = 2(12) - 3 = 21\\)。故選 (C)。"
        },
        {
          id: "12-p1-12",
          source: "97 基測 I 第 7 題",
          questionText: "有兩個多項式 \\(M = 2x^2 + 3x + 1\\)，\\(N = 4x^2 - 4x - 3\\)，則下列哪一個為 \\(M\\) 與 \\(N\\) 的公因式？",
          options: [
            { text: "x + 1", isCorrect: false },
            { text: "x - 2", isCorrect: false },
            { text: "2x + 1", isCorrect: true },
            { text: "2x - 1", isCorrect: false }
          ],
          explanation: "\\(M = (2x + 1)(x + 1)\\)，\\(N = (2x + 1)(2x - 3)\\)。公因式為 \\(2x + 1\\)。故選 (C)。"
        },
        {
          id: "12-p1-13",
          source: "105 會考補考第 13 題",
          questionText: "已知甲、乙、丙均為 \\(x\\) 的一次多項式，且其一次項的係數皆為正整數。若甲與乙相乘為 \\(x^2 - 4\\)，乙與丙相乘為 \\(x^2 + 15x - 34\\)，則甲與丙相加的結果與下列哪一個式子相同？",
          options: [
            { text: "2x + 19", isCorrect: true },
            { text: "2x - 19", isCorrect: false },
            { text: "2x + 15", isCorrect: false },
            { text: "2x - 15", isCorrect: false }
          ],
          explanation: "甲 \\(\\times\\) 乙 \\(= (x - 2)(x + 2)\\)；乙 \\(\\times\\) 丙 \\(= (x - 2)(x + 17)\\)。因此 乙 \\(= x - 2\\)，甲 \\(= x + 2\\)，丙 \\(= x + 17\\)。甲 \\(+\\) 丙 \\(= (x + 2) + (x + 17) = 2x + 19\\)。故選 (A)。"
        },
        {
          id: "12-p1-14",
          source: "110 會考補考第 10 題",
          questionText: "將多項式 \\(A = (3x^2 + 10x - 8)(3x^2 + 4x - 4)\\)，下列何者為 \\(A\\) 的因式？",
          options: [
            { text: "\\((x + 2)^2\\)", isCorrect: false },
            { text: "\\((x + 4)^2\\)", isCorrect: false },
            { text: "\\((3x - 2)^2\\)", isCorrect: true },
            { text: "\\((3x - 4)^2\\)", isCorrect: false }
          ],
          explanation: "\\(3x^2 + 10x - 8 = (3x - 2)(x + 4)\\)；\\(3x^2 + 4x - 4 = (3x - 2)(x + 2)\\)。相乘得 \\(A = (3x - 2)^2(x + 4)(x + 2)\\)，故 \\((3x - 2)^2\\) 為其因式。故選 (C)。"
        }
      ]
    }
  ]
};

// ==================== UNIT 13 ====================
const unit13 = {
  unitId: "13",
  unitName: "13-找規律—數列與級數",
  bookInfo: "第四冊第 1 章",
  novelTheme: "俠客行 (明代·石破天太玄經·俠客島)",
  levels: [
    {
      levelId: "13-exam",
      levelName: "歷屆會考精選",
      questions: [
        {
          id: "13-exam-1",
          source: "113會考 第五題",
          questionText: "阿賢利用便利貼拼成一個聖誕樹圖案，聖誕樹圖案共有 10 層，每一層由三列的便利貼拼成，前 3 層如圖(三)所示。若同一層中每一列皆比前一列多 2 張，且每一層第一列皆比前一層第一列多 2 張，則此聖誕樹圖案由多少張便利貼拼成？",
          options: [
            { text: "354", isCorrect: false },
            { text: "360", isCorrect: true },
            { text: "384", isCorrect: false },
            { text: "390", isCorrect: false }
          ],
          explanation: "第 1 層三列張數為 1、3、5，總和為 9。第 \\(k\\) 層三列張數分別為 \\(1+2(k-1)\\)、\\(3+2(k-1)\\)、\\(5+2(k-1)\\)，第 \\(k\\) 層總和為 \\(9 + 6(k-1) = 6k + 3\\)。10 層總張數 \\(= \\sum_{k=1}^{10} (6k + 3) = 6 \\times \\frac{10 \\times 11}{2} + 30 = 330 + 30 = 360\\) 張。故選 (B)。"
        },
        {
          id: "13-exam-2",
          source: "114會考 第九題",
          questionText: "某園區想將 20 個無障礙停車位設置在出入口附近，為了符合規定，規劃每個停車位的長度為 600 公分，寬度為 200 公分，並且停車位旁需設置寬度為 150 公分的下車區，相鄰的停車位可以共用下車區。若以圖(五)的方式讓這些停車位相鄰，且兩側相鄰的停車位之間皆有下車區（左右兩端也皆有下車區），則圖中的停車位及下車區的總寬度是多少公分？",
          options: [
            { text: "6850", isCorrect: false },
            { text: "7000", isCorrect: false },
            { text: "7150", isCorrect: true },
            { text: "7200", isCorrect: false }
          ],
          explanation: "20 個停車位總共需要 21 個下車區。總寬度 \\(= 20 \\times 200 + 21 \\times 150 = 4000 + 3150 = 7150\\) 公分。故選 (C)。"
        }
      ]
    },
    {
      levelId: "13-practice-1",
      levelName: "練功房 1：數列",
      questions: [
        {
          id: "13-p1-1",
          source: "96 基測 I 第 16 題",
          questionText: "將 \\(\\frac{19}{27}\\) 化成小數，則小數點後第 122 位數為何？",
          options: [
            { text: "0", isCorrect: true },
            { text: "3", isCorrect: false },
            { text: "7", isCorrect: false },
            { text: "9", isCorrect: false }
          ],
          explanation: "\\(\\frac{19}{27} = 0.\\overline{703}\\)，循環節為「7, 0, 3」長度為 3。\\(122 \\div 3 = 40 \\dots 2\\)，故第 122 位數字與第 2 位相同，為 0。故選 (A)。"
        },
        {
          id: "13-p1-2",
          source: "94 基測 I 第 21 題",
          questionText: "某客運公司每天早上 5：30 發第一班車，已知早上 7：00～9：00 時段每 5 分鐘發一班車，其他時段每 15 分鐘發一班車。請問早上 7：34～9：34 該公司共發了幾班車？",
          options: [
            { text: "16", isCorrect: false },
            { text: "18", isCorrect: false },
            { text: "20", isCorrect: true },
            { text: "24", isCorrect: false }
          ],
          explanation: "7:35~9:00 每 5 分鐘一班：\\(\\frac{9:00 - 7:35}{5} + 1 = 18\\) 班。9:00~9:34 每 15 分鐘一班：9:15、9:30 共 2 班。合計 \\(18 + 2 = 20\\) 班。故選 (C)。"
        },
        {
          id: "13-p1-3",
          source: "94 基測 II 第 17 題",
          questionText: "如圖(一)，\\(P\\) 點在 \\(O\\) 點正北方。一機器狗從 \\(P\\) 點依逆時針方向繞著 \\(O\\) 點作等速率圓周運動，經過 1 分鐘轉了 45°。若經過 101 分鐘，則機器狗的位置可用下列哪一個圖形表示？",
          options: [
            { text: "(A)", isCorrect: false },
            { text: "(B)", isCorrect: false },
            { text: "(C)", isCorrect: false },
            { text: "(D)", isCorrect: true }
          ],
          explanation: "101 分鐘共旋轉 \\(101 \\times 45^\\circ = 4545^\\circ = 12 \\times 360^\\circ + 225^\\circ\\)。從正北逆時針轉 225° 落在西南方向，對應選項 (D)。故選 (D)。"
        },
        {
          id: "13-p1-4",
          source: "100 基測 I 第 15 題",
          questionText: "附圖的坐標平面上有一正五邊形 \\(ABCDE\\)，其中 \\(C、D\\) 兩點坐標分別為 \\((1, 0)、(2, 0)\\)。若在沒有滑動的情況下，將此正五邊形沿著 \\(x\\) 軸向右滾動，則滾動過程中，下列何者會經過點 \\((75, 0)\\)？",
          options: [
            { text: "A", isCorrect: false },
            { text: "B", isCorrect: true },
            { text: "C", isCorrect: false },
            { text: "D", isCorrect: false }
          ],
          explanation: "滾動接觸 \\(x\\) 軸點的週期為 5：\\(C(1), D(2), E(3), A(4), B(5)\\)。\\(75 \\pmod 5 = 0\\)，對應第 5 個頂點 \\(B\\)。故選 (B)。"
        },
        {
          id: "13-p1-5",
          source: "110 會考補考第 7 題",
          questionText: "下列選項中的數列，哪一個不是等差數列？",
          options: [
            { text: "\\(1\\frac{1}{7}、2\\frac{1}{7}、3\\frac{1}{7}、4\\frac{1}{7}\\)", isCorrect: false },
            { text: "\\(1\\frac{1}{7}、2\\frac{2}{7}、3\\frac{3}{7}、4\\frac{4}{7}\\)", isCorrect: false },
            { text: "\\(1\\frac{3}{7}、2\\frac{4}{7}、4\\frac{5}{7}、5\\frac{6}{7}\\)", isCorrect: true },
            { text: "\\(1\\frac{2}{7}、2\\frac{4}{7}、3\\frac{6}{7}、5\\frac{1}{7}\\)", isCorrect: false }
          ],
          explanation: "(C) 項之間差為 \\(1\\frac{1}{7}\\)、\\(2\\frac{1}{7}\\)、\\(1\\frac{1}{7}\\)，公差不固定，不是等差數列。故選 (C)。"
        },
        {
          id: "13-p1-6",
          source: "99 基測 I 第 10 題",
          questionText: "下列四個選項中的數列，哪一個不是等差數列？",
          options: [
            { text: "\\(\\sqrt{5}, \\sqrt{5}, \\sqrt{5}, \\sqrt{5}, \\sqrt{5}\\)", isCorrect: false },
            { text: "\\(\\sqrt{1}, \\sqrt{4}, \\sqrt{9}, \\sqrt{16}, \\sqrt{25}\\)", isCorrect: false },
            { text: "\\(\\sqrt{5}, 2\\sqrt{5}, 3\\sqrt{5}, 4\\sqrt{5}, 5\\sqrt{5}\\)", isCorrect: false },
            { text: "\\(\\sqrt{1}, 2\\sqrt{2}, 3\\sqrt{3}, 4\\sqrt{4}, 5\\sqrt{5}\\)", isCorrect: true }
          ],
          explanation: "(D) 項數值為 \\(1, 2.828, 5.196, 8, 11.18\\)，相鄰項差不相等，不是等差數列。故選 (D)。"
        },
        {
          id: "13-p1-7",
          source: "93 基測 I 第 6 題",
          questionText: "從 \\(-41、-16、25、66\\) 四個數中刪掉一個數，剩下的三個數由小而大，依序排列為一等差數列。請問刪掉的是哪一個數？",
          options: [
            { text: "-41", isCorrect: true },
            { text: "-16", isCorrect: false },
            { text: "25", isCorrect: false },
            { text: "66", isCorrect: false }
          ],
          explanation: "若刪掉 \\(-41\\)，剩下 \\(-16, 25, 66\\)，公差 \\(= 25 - (-16) = 41 = 66 - 25\\)，為等差數列。故選 (A)。"
        },
        {
          id: "13-p1-8",
          source: "93 基測 II 第 5 題",
          questionText: "若數列 \\(a、b、c\\) 為等差數列，公差為 2，則下列敘述何者錯誤？",
          options: [
            { text: "數列 \\(a+5、b+5、c+5\\) 也是等差數列", isCorrect: false },
            { text: "數列 \\(5a、5b、5c\\) 也是等差數列", isCorrect: false },
            { text: "數列 \\(a-1、b-1、c-1\\) 也是等差數列", isCorrect: false },
            { text: "數列 \\(a^2、b^2、c^2\\) 也是等差數列", isCorrect: true }
          ],
          explanation: "例如 \\(1, 3, 5\\) 為等差，平方後 \\(1, 9, 25\\) 不是等差數列。故 (D) 錯誤。故選 (D)。"
        },
        {
          id: "13-p1-9",
          source: "92 基測 II 第 11 題",
          questionText: "數列 \\(a, b, c\\) 為等差數列，公差為 3。若數列 \\(a+5, b+10, c+15\\) 也為等差數列，則公差為何？",
          options: [
            { text: "3", isCorrect: false },
            { text: "5", isCorrect: false },
            { text: "8", isCorrect: true },
            { text: "15", isCorrect: false }
          ],
          explanation: "新公差 \\(= (b + 10) - (a + 5) = (b - a) + 5 = 3 + 5 = 8\\)。故選 (C)。"
        },
        {
          id: "13-p1-10",
          source: "98 基測 II 第 14 題",
          questionText: "等差數列 \\(a_1, a_2, a_3, \\dots, a_n\\) 中，若 \\(a_3 - a_2 = 6\\)，則 \\(a_{330} - a_{20} = ?\\)",
          options: [
            { text: "6", isCorrect: false },
            { text: "1854", isCorrect: false },
            { text: "1860", isCorrect: true },
            { text: "1866", isCorrect: false }
          ],
          explanation: "公差 \\(d = 6\\)。\\(a_{330} - a_{20} = (330 - 20)d = 310 \\times 6 = 1860\\)。故選 (C)。"
        },
        {
          id: "13-p1-11",
          source: "109 會考補考第 23 題",
          questionText: "已知甲、乙兩個等差級數的首項皆為 45，公差皆為 \\(-4\\)，且甲比乙少一項。若甲的級數和與乙的級數和相差 7，則甲有多少項？",
          options: [
            { text: "9", isCorrect: false },
            { text: "10", isCorrect: false },
            { text: "12", isCorrect: false },
            { text: "13", isCorrect: true }
          ],
          explanation: "設乙有 \\(n\\) 項，則乙比甲多出第 \\(n\\) 項 \\(a_n\\)。\\(|a_n| = 7 \\implies 45 + (n-1)(-4) = -7 \\implies 4(n-1) = 52 \\implies n - 1 = 13\\)。甲有 \\(n - 1 = 13\\) 項。故選 (D)。"
        },
        {
          id: "13-p1-12",
          source: "97 基測 II 第 16 題",
          questionText: "將 1～100 的正整數中，除以 4 餘 3 的數由小到大排列。若第 15 個數為 \\(a\\)，第 20 個數為 \\(b\\)，則 \\(b - a = ?\\)",
          options: [
            { text: "11", isCorrect: false },
            { text: "15", isCorrect: false },
            { text: "16", isCorrect: false },
            { text: "20", isCorrect: true }
          ],
          explanation: "公差 \\(d = 4\\)。\\(b - a = (20 - 15) \\times 4 = 20\\)。故選 (D)。"
        },
        {
          id: "13-p1-13",
          source: "99 基測 II 第 10 題",
          questionText: "右圖數線上的 \\(A、B、C、D\\) 四點所表示的數分別為 \\(a、b、20、d\\)。若 \\(a、b、20、d\\) 為等差數列，且 \\(|a - d| = 12\\)，則 \\(a\\) 值為何？",
          options: [
            { text: "11", isCorrect: false },
            { text: "12", isCorrect: true },
            { text: "13", isCorrect: false },
            { text: "14", isCorrect: false }
          ],
          explanation: "\\(d - a = 3 \\times \\text{公差} = 12 \\implies \\text{公差} = 4\\)。因為 \\(a < b < 20 < d\\)，所以 \\(a = 20 - 2(4) = 12\\)。故選 (B)。"
        },
        {
          id: "13-p1-14",
          source: "105 會考第 9 題",
          questionText: "小昱和阿帆均從同一本書的第 1 頁開始寫數。小昱第 1 頁寫 1，之後每頁加 2；阿帆第 1 頁寫 1，之後每頁加 7。若小昱在某頁寫的數為 101，則阿帆在該頁寫的數為何？",
          options: [
            { text: "350", isCorrect: false },
            { text: "351", isCorrect: true },
            { text: "356", isCorrect: false },
            { text: "358", isCorrect: false }
          ],
          explanation: "小昱：\\(1 + 2(n - 1) = 101 \\implies 2(n - 1) = 100 \\implies n = 51\\) 頁。阿帆在第 51 頁寫 \\(1 + 7(51 - 1) = 1 + 350 = 351\\)。故選 (B)。"
        },
        {
          id: "13-p1-15",
          source: "104 會考第 17 題",
          questionText: "已知 \\(A\\) 地在 \\(B\\) 地西方，道路全長 400 公里。距 \\(A\\) 地 12 公里處設第 1 個看板，之後每 27 公里設一個。若某車從距 \\(A\\) 地 19 公里處出發向東直行 320 公里後停止，則此車停止前經過的最後一個看板距離 \\(A\\) 地多少公里？",
          options: [
            { text: "309", isCorrect: false },
            { text: "316", isCorrect: false },
            { text: "336", isCorrect: true },
            { text: "339", isCorrect: false }
          ],
          explanation: "車停止位置為 \\(19 + 320 = 339\\) 公里。看板位置為 \\(12 + 27k \\le 339 \\implies 27k \\le 327 \\implies k = 12\\)。最後一個看板位置為 \\(12 + 27(12) = 12 + 324 = 336\\) 公里。故選 (C)。"
        },
        {
          id: "13-p1-16",
          source: "107 會考第 16 題",
          questionText: "若小舒從 1～50 的整數中挑選 4 個數，使其由小到大排序後形成一等差數列，且 4 個數中最小的是 7，則下列哪一個數不可能出現在小舒挑選的數之中？",
          options: [
            { text: "20", isCorrect: false },
            { text: "25", isCorrect: false },
            { text: "30", isCorrect: true },
            { text: "35", isCorrect: false }
          ],
          explanation: "數列為 \\(7, 7+d, 7+2d, 7+3d \\le 50 \\implies 3d \\le 43 \\implies d \\le 14\\)。若包含 30：\\(30 - 7 = 23\\) 不是 1、2、3 的倍數，因此 30 無法作為數列的第 2、3 或 4 項。故選 (C)。"
        },
        {
          id: "13-p1-17",
          source: "90 基測 II 第 16 題",
          questionText: "用等長的吸管依次向右排出相連的三角形，請問排第十個圖形需要幾根吸管？",
          options: [
            { text: "19", isCorrect: false },
            { text: "21", isCorrect: true },
            { text: "23", isCorrect: false },
            { text: "30", isCorrect: false }
          ],
          explanation: "第 1 個圖形 3 根，之後每加一個三角形多 2 根吸管。第 10 個圖形需要 \\(3 + (10 - 1) \\times 2 = 21\\) 根。故選 (B)。"
        },
        {
          id: "13-p1-18",
          source: "97 基測 I 第 12 題",
          questionText: "有一長條型鏈子由正六邊形排列而成，每個黑色六邊形與 6 個白色六邊形相鄰。若鏈子上有 35 個黑色六邊形，則此鏈子共有幾個白色六邊形？",
          options: [
            { text: "140", isCorrect: false },
            { text: "142", isCorrect: true },
            { text: "210", isCorrect: false },
            { text: "212", isCorrect: false }
          ],
          explanation: "1 個黑六邊形配 6 個白六邊形，每增加 1 個黑六邊形增加 4 個白六邊形。35 個黑六邊形共有 \\(6 + (35 - 1) \\times 4 = 6 + 136 = 142\\) 個白六邊形。故選 (B)。"
        },
        {
          id: "13-p1-19",
          source: "91 基測 II 第 14 題",
          questionText: "小玉玩棋子排列遊戲：第 1 次放 1 顆，第 2 次放 9 顆排正方形，第 3 次放 25 顆排正方形... 每次正方形每邊棋子數比前次多 2 顆。請問第十次比第九次多放了幾顆棋子？",
          options: [
            { text: "\\(10^2 - 9^2\\)", isCorrect: false },
            { text: "\\(11^2 - 9^2\\)", isCorrect: false },
            { text: "\\(19^2 - 17^2\\)", isCorrect: true },
            { text: "\\(21^2 - 19^2\\)", isCorrect: false }
          ],
          explanation: "第 \\(n\\) 次正方形每邊棋子數為 \\(2n - 1\\)。第 10 次每邊 19 顆（共 \\(19^2\\) 顆），第 9 次每邊 17 顆（共 \\(17^2\\) 顆）。多放了 \\(19^2 - 17^2\\) 顆。故選 (C)。"
        },
        {
          id: "13-p1-20",
          source: "95 基測 II 第 15 題",
          questionText: "在坐標平面上，小明從 \\(A(0, -8)\\) 出發，每天皆向右走 1 單位，向上走 3 單位。第一天由 \\(A\\) 走到 \\(A_1\\)，第二天走到 \\(A_2\\)... 求小明第九天會到達下列哪一點？",
          options: [
            { text: "(8, 16)", isCorrect: false },
            { text: "(8, 19)", isCorrect: false },
            { text: "(9, 16)", isCorrect: false },
            { text: "(9, 19)", isCorrect: true }
          ],
          explanation: "第九天位置為 \\((0 + 9 \\times 1, -8 + 9 \\times 3) = (9, -8 + 27) = (9, 19)\\)。故選 (D)。"
        },
        {
          id: "13-p1-21",
          source: "108 會考第 9 題",
          questionText: "公園內有一矩形步道，使用相同的灰色正方形地磚與相同的白色等腰直角三角形地磚排列而成。正方形地磚為連續排列且總共有 40 個。求步道上總共使用多少個三角形地磚？",
          options: [
            { text: "84", isCorrect: true },
            { text: "86", isCorrect: false },
            { text: "160", isCorrect: false },
            { text: "162", isCorrect: false }
          ],
          explanation: "40 個正方形地磚上下兩側各需 40 個三角形地磚，兩端各有 2 個三角形地磚，總共 \\(2 \\times 40 + 4 = 84\\) 個。故選 (A)。"
        },
        {
          id: "13-p1-22",
          source: "109 會考第 23 題",
          questionText: "已知若干片相同的拼圖依同方向緊密拼成一列，4 片拼圖長度為 23 公分，10 片拼圖長度為 56 公分。求一片拼圖的長度為多少公分？",
          options: [
            { text: "5.5", isCorrect: false },
            { text: "5.6", isCorrect: false },
            { text: "5.75", isCorrect: false },
            { text: "6.5", isCorrect: true }
          ],
          explanation: "設每片拼圖長度為 \\(x\\)，每多拼 1 片增加 \\(d\\) 公分。\\(x + 3d = 23\\)，\\(x + 9d = 56\\)。兩式相減得 \\(6d = 33 \\implies d = 5.5\\)。\\(x = 23 - 3(5.5) = 23 - 16.5 = 6.5\\) 公分。故選 (D)。"
        }
      ]
    },
    {
      levelId: "13-practice-2",
      levelName: "練功房 2：等比數列",
      questions: [
        {
          id: "13-p2-1",
          source: "92 基測 I 第 3 題",
          questionText: "下列四個數列中，哪一個是等比數列？",
          options: [
            { text: "\\(1^2, 2^2, 3^2, 4^2, 5^2\\)", isCorrect: false },
            { text: "\\(2^1, 2^2, 2^3, 2^4, 2^5\\)", isCorrect: true },
            { text: "\\(3, 6, 9, 12, 15\\)", isCorrect: false },
            { text: "\\(1, 3, 5, 7, 9\\)", isCorrect: false }
          ],
          explanation: "\\(2^1, 2^2, 2^3, 2^4, 2^5\\) 相鄰兩項的比值皆為 2，為公比為 2 的等比數列。故選 (B)。"
        },
        {
          id: "13-p2-2",
          source: "90 基測 II 第 6 題",
          questionText: "下列哪一選項中的數列是等差數列也是等比數列？",
          options: [
            { text: "\\(\\frac{1}{2}, 1, 2, 4, 6, 8, 10\\)", isCorrect: false },
            { text: "\\(1, 2, 3, 4, 5, 6, 7, 8\\)", isCorrect: false },
            { text: "\\(2, 2, 2, 2, 2, 2, 2, 2\\)", isCorrect: true },
            { text: "\\(0, 1, 0, 1, 0, 1, 0, 1\\)", isCorrect: false }
          ],
          explanation: "常數數列 \\(2, 2, 2, \\dots\\) 公差為 0，公比為 1，既是等差數列也是等比數列。故選 (C)。"
        },
        {
          id: "13-p2-3",
          source: "等比數列觀念題",
          questionText: "下列哪些數列為等比數列？",
          options: [
            { text: "\\(1, 2, 3, 4, 5\\)", isCorrect: false },
            { text: "\\(1, 2, 4, 6, 8\\)", isCorrect: false },
            { text: "\\(2, -2, 2, -2, 2\\)", isCorrect: true },
            { text: "\\(1^2, 2^2, 4^2, 6^2, 8^2\\)", isCorrect: false }
          ],
          explanation: "\\(2, -2, 2, -2, 2\\) 公比為 \\(-1\\)，為等比數列。故選 (C)。"
        }
      ]
    },
    {
      levelId: "13-practice-3",
      levelName: "練功房 3：等差級數",
      questions: [
        {
          id: "13-p3-1",
          source: "93 基測 II 第 18 題",
          questionText: "求等差級數 \\(4 + 7 + 10 + \\dots + 100\\) 的和為何？",
          options: [
            { text: "1568", isCorrect: false },
            { text: "1664", isCorrect: false },
            { text: "1716", isCorrect: true },
            { text: "1768", isCorrect: false }
          ],
          explanation: "項數 \\(n = \\frac{100 - 4}{3} + 1 = 33\\)。級數和 \\(= \\frac{(4 + 100) \\times 33}{2} = 52 \\times 33 = 1716\\)。故選 (C)。"
        },
        {
          id: "13-p3-2",
          source: "91 基測 I 第 11 題",
          questionText: "有一樓梯，每一階的長度、寬度與增加的高度都相等。第一階貼了 4 塊磁磚，第二階貼了 8 塊磁磚，……，依此規則貼了 112 塊磁磚後，剛好貼完此樓梯的一側。請問此樓梯總共有多少階？",
          options: [
            { text: "5", isCorrect: false },
            { text: "6", isCorrect: false },
            { text: "7", isCorrect: true },
            { text: "8", isCorrect: false }
          ],
          explanation: "級數和 \\(= 4 + 8 + \\dots + 4n = 2n(n + 1) = 112 \\implies n(n + 1) = 56 \\implies n = 7\\) 階。故選 (C)。"
        },
        {
          id: "13-p3-3",
          source: "92 基測 II 第 18 題",
          questionText: "有若干學生排出正五邊形的隊形，由內而外共排了 6 圈。最內圈每邊 3 人（共 10 人），往外每圈每邊增加 2 人（第 2 圈每邊 5 人共 20 人，第 3 圈每邊 7 人共 30 人...）。請問此隊形的學生共有多少人？",
          options: [
            { text: "210", isCorrect: true },
            { text: "240", isCorrect: false },
            { text: "285", isCorrect: false },
            { text: "630", isCorrect: false }
          ],
          explanation: "各圈人數為 \\(10, 20, 30, 40, 50, 60\\)。總人數 \\(= 10 + 20 + 30 + 40 + 50 + 60 = 210\\) 人。故選 (A)。"
        },
        {
          id: "13-p3-4",
          source: "97 基測 II 第 18 題",
          questionText: "表演台前共有 15 排座位，第一排有 30 個，且每一排均比前一排多 2 個座位。某校有 1～25 班，每班 20 人，依班級順序排滿前排才排下排。請問哪一班的學生全部都坐在第 8 排？",
          options: [
            { text: "第 12 班", isCorrect: false },
            { text: "第 13 班", isCorrect: false },
            { text: "第 14 班", isCorrect: true },
            { text: "第 15 班", isCorrect: false }
          ],
          explanation: "前 7 排座位總數 \\(= \\frac{7 \\times (2 \\times 30 + 6 \\times 2)}{2} = 252\\) 個。第 8 排座位數為 \\(30 + 7 \\times 2 = 44\\) 個（座位號 253～296）。第 14 班學生座位為 261～280 號，全部落在第 8 排。故選 (C)。"
        },
        {
          id: "13-p3-5",
          source: "98 基測 II 第 8 題",
          questionText: "圓 \\(O\\) 上依序有 \\(A、B、C、D、E\\) 五點，且扇形 \\(OAB、OBC、OCD、ODE、OEA\\) 的面積恰成為一等差數列。若 \\(\\angle AOB = 24^\\circ\\)，則 \\(\\angle DOE = ?\\)",
          options: [
            { text: "72°", isCorrect: false },
            { text: "84°", isCorrect: false },
            { text: "96°", isCorrect: true },
            { text: "108°", isCorrect: false }
          ],
          explanation: "5 個圓心角之和為 360°，第 3 項 \\(a_3 = 360^\\circ \\div 5 = 72^\\circ\\)。公差 \\(d = \\frac{72^\\circ - 24^\\circ}{2} = 24^\\circ\\)。\\(\\angle DOE = a_4 = 24^\\circ + 3(24^\\circ) = 96^\\circ\\)。故選 (C)。"
        },
        {
          id: "13-p3-6",
          source: "102 會考第 9 題",
          questionText: "已知一等差數列的公差是 2，前 20 項和是 500，求此等差數列的首項為何？",
          options: [
            { text: "5", isCorrect: false },
            { text: "6", isCorrect: true },
            { text: "10", isCorrect: false },
            { text: "12", isCorrect: false }
          ],
          explanation: "\\(S_{20} = \\frac{20(2a_1 + 19 \\times 2)}{2} = 10(2a_1 + 38) = 500 \\implies 2a_1 + 38 = 50 \\implies 2a_1 = 12 \\implies a_1 = 6\\)。故選 (B)。"
        }
      ]
    }
  ]
};

fs.writeFileSync('d:/達B會考試題/quiz_data/unit12.js', 'module.exports = ' + JSON.stringify(unit12, null, 2) + ';');
fs.writeFileSync('d:/達B會考試題/quiz_data/unit13.js', 'module.exports = ' + JSON.stringify(unit13, null, 2) + ';');
console.log('Units 12 & 13 built successfully');
