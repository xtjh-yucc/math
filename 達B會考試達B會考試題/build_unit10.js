const fs = require('fs');

// ==================== UNIT 10 ====================
const unit10 = {
  unitId: "10",
  unitName: "10-乘法公式與多項式",
  bookInfo: "第三冊第 1 章",
  novelTheme: "雪山飛狐 (清乾隆·胡家刀訣·苗家劍法)",
  levels: [
    {
      levelId: "10-exam",
      levelName: "歷屆會考精選",
      questions: [
        {
          id: "10-exam-1",
          source: "111會考 第二題",
          questionText: "計算多項式 \\(6x^2 + 4x\\) 除以 \\(2x^2\\) 後，得到的餘式為何？",
          options: [
            { text: "2", isCorrect: false },
            { text: "4", isCorrect: false },
            { text: "2x", isCorrect: false },
            { text: "4x", isCorrect: true }
          ],
          explanation: "\\(6x^2 + 4x = 3 \\times (2x^2) + 4x\\)。商式為 3，餘式為 \\(4x\\)。故選 (D)。"
        },
        {
          id: "10-exam-2",
          source: "111會考(補) 第七題",
          questionText: "計算 \\(x^3 - 2x^2(1 - 3x)\\) 的結果，與下列哪一個式子相同？",
          options: [
            { text: "\\(-5x^3 - 2x^2\\)", isCorrect: false },
            { text: "\\(7x^3 - 2x^2\\)", isCorrect: true },
            { text: "\\(x^3 - 4x^2\\)", isCorrect: false },
            { text: "\\(x^3 - 2x^2 - 3x\\)", isCorrect: false }
          ],
          explanation: "\\(x^3 - 2x^2(1 - 3x) = x^3 - 2x^2 + 6x^3 = 7x^3 - 2x^2\\)。故選 (B)。"
        },
        {
          id: "10-exam-3",
          source: "111會考(補) 第九題",
          questionText: "判斷下列各式的值，何者最大？",
          options: [
            { text: "\\(8 \\times 199 \\times 201\\)", isCorrect: false },
            { text: "\\(6 \\times 299 \\times 301\\)", isCorrect: false },
            { text: "\\(4 \\times 399 \\times 401\\)", isCorrect: true },
            { text: "\\(2 \\times 499 \\times 501\\)", isCorrect: false }
          ],
          explanation: "利用平方差公式：<br>(A) \\(2 \\times 4 \\times (200^2 - 1) = 2 \\times (160000 - 4) = 320000 - 8\\)<br>(B) \\(6 \\times (300^2 - 1) = 540000 - 6\\)<br>(C) \\(4 \\times (400^2 - 1) = 640000 - 4\\)<br>(D) \\(2 \\times (500^2 - 1) = 500000 - 2\\)<br>最大值為 (C)。故選 (C)。"
        },
        {
          id: "10-exam-4",
          source: "112會考 第二題",
          questionText: "下列何者為多項式 \\(x^2 - 36\\) 的因式？",
          options: [
            { text: "x - 3", isCorrect: false },
            { text: "x - 4", isCorrect: false },
            { text: "x - 6", isCorrect: true },
            { text: "x - 9", isCorrect: false }
          ],
          explanation: "\\(x^2 - 36 = (x - 6)(x + 6)\\)，故 \\(x - 6\\) 為其因式。故選 (C)。"
        },
        {
          id: "10-exam-5",
          source: "112會考大陸考場 第三題",
          questionText: "計算 \\(x \\cdot (5 + 3x) \\cdot 2x\\) 的結果，與下列哪一個式子相同？",
          options: [
            { text: "\\(16x^2\\)", isCorrect: false },
            { text: "\\(16x^3\\)", isCorrect: false },
            { text: "\\(6x^2 + 5x\\)", isCorrect: false },
            { text: "\\(6x^3 + 10x^2\\)", isCorrect: true }
          ],
          explanation: "\\(x \\cdot (5 + 3x) \\cdot 2x = 2x^2(3x + 5) = 6x^3 + 10x^2\\)。故選 (D)。"
        },
        {
          id: "10-exam-6",
          source: "114會考 第二題",
          questionText: "計算 \\((5x^2 - 2x) - (4 - 3x)\\) 的結果，與下列何者相同？",
          options: [
            { text: "\\(5x^2 - 3x\\)", isCorrect: false },
            { text: "\\(5x^2 + x - 4\\)", isCorrect: true },
            { text: "\\(5x^2 - 5x + 4\\)", isCorrect: false },
            { text: "\\(5x^2 - 5x - 4\\)", isCorrect: false }
          ],
          explanation: "\\(5x^2 - 2x - 4 + 3x = 5x^2 + x - 4\\)。故選 (B)。"
        },
        {
          id: "10-exam-7",
          source: "114會考 第十題",
          questionText: "利用乘法公式判斷，下列算式之值，何者與其他不相同？",
          options: [
            { text: "\\((106^2 - 4^2) \\times (108^2 - 2^2)\\)", isCorrect: true },
            { text: "\\((107^2 - 3^2) \\times (107^2 - 1^2)\\)", isCorrect: false },
            { text: "\\((108^2 - 2^2) \\times (106^2 - 2^2)\\)", isCorrect: false },
            { text: "\\((109^2 - 1^2) \\times (105^2 - 1^2)\\)", isCorrect: false }
          ],
          explanation: "因式分解：<br>(A) \\((110 \\times 102) \\times (110 \\times 106) = 110^2 \\times 102 \\times 106\\)<br>(B) \\((110 \\times 104) \\times (108 \\times 106) = 110 \\times 108 \\times 106 \\times 104\\)<br>(C) \\((110 \\times 106) \\times (108 \\times 104) = 110 \\times 108 \\times 106 \\times 104\\)<br>(D) \\((110 \\times 108) \\times (106 \\times 104) = 110 \\times 108 \\times 106 \\times 104\\)<br>只有 (A) 與其他不同。故選 (A)。"
        },
        {
          id: "10-exam-8",
          source: "115會考 第五題",
          questionText: "算式 \\(2.45 \\times 98.7 - (-0.55) \\times 98.7\\) 之值介於下列哪兩個數之間？",
          options: [
            { text: "150，200", isCorrect: false },
            { text: "200，250", isCorrect: false },
            { text: "250，300", isCorrect: true },
            { text: "300，350", isCorrect: false }
          ],
          explanation: "提出公因數：\\((2.45 + 0.55) \\times 98.7 = 3 \\times 98.7 = 296.1\\)，介於 250 與 300 之間。故選 (C)。"
        },
        {
          id: "10-exam-9",
          source: "115會考 第七題",
          questionText: "計算多項式 \\(4x^2 - 3x - 5\\) 除以 \\(x + 2\\) 後，所得商式與餘式兩者之和為何？",
          options: [
            { text: "4x + 6", isCorrect: true },
            { text: "4x + 10", isCorrect: false },
            { text: "-7x - 5", isCorrect: false },
            { text: "-11x - 1", isCorrect: false }
          ],
          explanation: "\\(4x^2 - 3x - 5 = (x + 2)(4x - 11) + 17\\)。商式為 \\(4x - 11\\)，餘式為 17。兩者之和 \\(= (4x - 11) + 17 = 4x + 6\\)。故選 (A)。"
        }
      ]
    },
    {
      levelId: "10-practice-1",
      levelName: "練功房 1：乘法公式",
      questions: [
        {
          id: "10-p1-1",
          source: "92 基測 II 第 13 題",
          questionText: "求 \\(2001 \\times 2002 - 1999 \\times 2004\\) 之值為何？",
          options: [
            { text: "6", isCorrect: true },
            { text: "16", isCorrect: false },
            { text: "26", isCorrect: false },
            { text: "36", isCorrect: false }
          ],
          explanation: "設 \\(x = 2000\\)，原式 \\(= (x + 1)(x + 2) - (x - 1)(x + 4) = (x^2 + 3x + 2) - (x^2 + 3x - 4) = 2 - (-4) = 6\\)。故選 (A)。"
        },
        {
          id: "10-p1-2",
          source: "103 會考第 5 題",
          questionText: "算式 \\(743 \\times 369 - 741 \\times 370\\) 之值為何？",
          options: [
            { text: "-3", isCorrect: true },
            { text: "-2", isCorrect: false },
            { text: "2", isCorrect: false },
            { text: "3", isCorrect: false }
          ],
          explanation: "\\((741 + 2) \\times 369 - 741 \\times (369 + 1) = 741 \\times 369 + 738 - 741 \\times 369 - 741 = 738 - 741 = -3\\)。故選 (A)。"
        },
        {
          id: "10-p1-3",
          source: "101 基測第 13 題",
          questionText: "計算 \\((-1000\\frac{1}{5}) \\times (5 - 10)\\) 之值為何？",
          options: [
            { text: "1000", isCorrect: false },
            { text: "1001", isCorrect: false },
            { text: "4999", isCorrect: false },
            { text: "5001", isCorrect: true }
          ],
          explanation: "\\((-1000.2) \\times (-5) = 1000.2 \\times 5 = 5001\\)。故選 (D)。"
        },
        {
          id: "10-p1-4",
          source: "110 年會考第 8 題",
          questionText: "利用乘法公式判斷，下列等式何者成立？",
          options: [
            { text: "\\(248^2 + 248 \\times 52 + 52^2 = 300^2\\)", isCorrect: false },
            { text: "\\(248^2 - 248 \\times 48 - 48^2 = 200^2\\)", isCorrect: false },
            { text: "\\(248^2 + 2 \\times 248 \\times 52 + 52^2 = 300^2\\)", isCorrect: true },
            { text: "\\(248^2 - 2 \\times 248 \\times 48 - 48^2 = 200^2\\)", isCorrect: false }
          ],
          explanation: "\\((a + b)^2 = a^2 + 2ab + b^2\\)。\\(248^2 + 2 \\times 248 \\times 52 + 52^2 = (248 + 52)^2 = 300^2\\)。故選 (C)。"
        },
        {
          id: "10-p1-5",
          source: "90 基測試辦 I 第 12 題",
          questionText: "下列有關多項式乘法的運算，哪一個選項是正確的？",
          options: [
            { text: "\\((11x - 1)^2 = 121x^2 - 11x + 1\\)", isCorrect: false },
            { text: "\\((3x + 2)^2 = 9x^2 + 4\\)", isCorrect: false },
            { text: "\\((3x - 1)(x + 4) = 3x^2 - 4x\\)", isCorrect: false },
            { text: "\\((3x - 2)(3x + 2) = 9x^2 - 4\\)", isCorrect: true }
          ],
          explanation: "平方差公式：\\((3x - 2)(3x + 2) = (3x)^2 - 2^2 = 9x^2 - 4\\)。故選 (D)。"
        },
        {
          id: "10-p1-6",
          source: "100 基測 I 第 8 題",
          questionText: "若 \\((7x - a)^2 = 49x^2 - bx + 9\\)，則 \\(|a + b|\\) 之值為何？",
          options: [
            { text: "18", isCorrect: false },
            { text: "24", isCorrect: false },
            { text: "39", isCorrect: false },
            { text: "45", isCorrect: true }
          ],
          explanation: "\\((7x - a)^2 = 49x^2 - 14ax + a^2\\)。對照得 \\(a^2 = 9 \\implies a = 3\\)，\\(b = 14a = 42\\)。\\(|a + b| = 3 + 42 = 45\\)。故選 (D)。"
        },
        {
          id: "10-p1-7",
          source: "94 基測 I 第 8 題",
          questionText: "計算 \\(899^2 - 101^2\\) 之值為何？",
          options: [
            { text: "788000", isCorrect: false },
            { text: "798000", isCorrect: true },
            { text: "888000", isCorrect: false },
            { text: "898000", isCorrect: false }
          ],
          explanation: "\\(899^2 - 101^2 = (899 + 101)(899 - 101) = 1000 \\times 798 = 798000\\)。故選 (B)。"
        },
        {
          id: "10-p1-8",
          source: "96 基測 II 第 26 題",
          questionText: "下列四個式子，哪一個值最大？",
          options: [
            { text: "\\(777^2 - 27^2\\)", isCorrect: false },
            { text: "\\(852^2 - 48^2\\)", isCorrect: true },
            { text: "\\(1001^2 - 599^2\\)", isCorrect: false },
            { text: "\\(1006^2 - 604^2\\)", isCorrect: false }
          ],
          explanation: "(A) \\(804 \\times 750 = 603000\\)；(B) \\(900 \\times 804 = 723600\\)；(C) \\(1600 \\times 402 = 643200\\)；(D) \\(1610 \\times 402 = 647220\\)。最大值為 (B)。故選 (B)。"
        },
        {
          id: "10-p1-9",
          source: "93 基測 II 第 14 題",
          questionText: "若 \\(1999^2 - 2000^2 = 1333 \\cdot a\\)，則 \\(a = ?\\)",
          options: [
            { text: "1", isCorrect: false },
            { text: "-1", isCorrect: false },
            { text: "3", isCorrect: false },
            { text: "-3", isCorrect: true }
          ],
          explanation: "\\(1999^2 - 2000^2 = (1999 - 2000)(1999 + 2000) = (-1)(3999) = -3999\\)。\\(a = \\frac{-3999}{1333} = -3\\)。故選 (D)。"
        },
        {
          id: "10-p1-10",
          source: "97 基測 I 第 13 題",
          questionText: "如圖，阿倉用一張邊長為 27.6 公分的正方形厚紙板，剪下邊長皆為 3.8 公分的四個正方形，形成一個有眼、鼻、口的面具。求此面具的面積為多少平方公分？",
          options: [
            { text: "552", isCorrect: false },
            { text: "566.44", isCorrect: false },
            { text: "656.88", isCorrect: false },
            { text: "704", isCorrect: true }
          ],
          explanation: "面積 \\(= 27.6^2 - 4 \\times 3.8^2 = 27.6^2 - (2 \\times 3.8)^2 = 27.6^2 - 7.6^2 = (27.6 + 7.6)(27.6 - 7.6) = 35.2 \\times 20 = 704\\)。故選 (D)。"
        },
        {
          id: "10-p1-11",
          source: "97 基測 II 第 8 題",
          questionText: "計算 \\((320^2 - 160^2) \\times \\frac{1}{160}\\) 之值為何？",
          options: [
            { text: "3", isCorrect: false },
            { text: "160", isCorrect: false },
            { text: "320", isCorrect: false },
            { text: "480", isCorrect: true }
          ],
          explanation: "\\((320 - 160)(320 + 160) \\times \\frac{1}{160} = 160 \\times 480 \\times \\frac{1}{160} = 480\\)。故選 (D)。"
        },
        {
          id: "10-p1-12",
          source: "104 會考第 16 題",
          questionText: "判斷下列各式的值，何者最大？",
          options: [
            { text: "\\(25 \\times 13^2 - 15^2\\)", isCorrect: false },
            { text: "\\(16 \\times 17^2 - 18^2\\)", isCorrect: true },
            { text: "\\(9 \\times 21^2 - 13^2\\)", isCorrect: false },
            { text: "\\(4 \\times 31^2 - 12^2\\)", isCorrect: false }
          ],
          explanation: "(A) \\(65^2 - 15^2 = 80 \\times 50 = 4000\\)；(B) \\(68^2 - 18^2 = 86 \\times 50 = 4300\\)；(C) \\(63^2 - 13^2 = 76 \\times 50 = 3800\\)；(D) \\(62^2 - 12^2 = 74 \\times 50 = 3700\\)。最大值為 (B)。故選 (B)。"
        },
        {
          id: "10-p1-13",
          source: "95 基測 I 第 17 題",
          questionText: "\\((69\\frac{17}{23}) \\times (70\\frac{6}{23}) = a + b\\)，若 \\(a\\) 為正整數且 \\(0 < b < 1\\)，則 \\(a = ?\\)",
          options: [
            { text: "3583", isCorrect: false },
            { text: "3584", isCorrect: false },
            { text: "4899", isCorrect: true },
            { text: "4900", isCorrect: false }
          ],
          explanation: "\\((70 - \\frac{6}{23})(70 + \\frac{6}{23}) = 70^2 - (\\frac{6}{23})^2 = 4900 - \\frac{36}{529} = 4899 + \\frac{493}{529}\\)。故 \\(a = 4899\\)。故選 (C)。"
        },
        {
          id: "10-p1-14",
          source: "90 基測 II 第 17 題",
          questionText: "如圖，守守將邊長為 \\(3a\\) 的正方形沿著虛線剪成二塊正方形及二塊長方形，如果拿掉邊長為 \\(2b\\) 的小正方形後，再將剩下的三塊拼成一塊矩形，則此塊矩形較長的邊長為何？",
          options: [
            { text: "\\(3a + 2b\\)", isCorrect: true },
            { text: "\\(3a + 4b\\)", isCorrect: false },
            { text: "\\(6a + 2b\\)", isCorrect: false },
            { text: "\\(6a + 4b\\)", isCorrect: false }
          ],
          explanation: "剩餘面積 \\(= (3a)^2 - (2b)^2 = (3a + 2b)(3a - 2b)\\)。拼成之矩形兩邊長為 \\(3a + 2b\\) 與 \\(3a - 2b\\)，較長邊為 \\(3a + 2b\\)。故選 (A)。"
        },
        {
          id: "10-p1-15",
          source: "96 基測 I 第 6 題",
          questionText: "已知 \\(119 \\times 21 = 2499\\)，求 \\(119 \\times 21^3 - 2498 \\times 21^2 = ?\\)",
          options: [
            { text: "431", isCorrect: false },
            { text: "441", isCorrect: true },
            { text: "451", isCorrect: false },
            { text: "461", isCorrect: false }
          ],
          explanation: "\\(21^2(119 \\times 21 - 2498) = 21^2(2499 - 2498) = 441 \\times 1 = 441\\)。故選 (B)。"
        }
      ]
    },
    {
      levelId: "10-practice-2",
      levelName: "練功房 2：多項式的運算",
      questions: [
        {
          id: "10-p2-1",
          source: "98 基測 II 第 3 題",
          questionText: "化簡 \\((4x^2 - 5x + 7) - (-2x^2 + x - 4)\\) 之後，可得下列哪一個結果？",
          options: [
            { text: "\\(2x^2 - 4x + 3\\)", isCorrect: false },
            { text: "\\(2x^2 - 6x + 11\\)", isCorrect: false },
            { text: "\\(6x^2 - 4x + 3\\)", isCorrect: false },
            { text: "\\(6x^2 - 6x + 11\\)", isCorrect: true }
          ],
          explanation: "\\(4x^2 - 5x + 7 + 2x^2 - x + 4 = 6x^2 - 6x + 11\\)。故選 (D)。"
        },
        {
          id: "10-p2-2",
          source: "92 基測 I 第 8 題",
          questionText: "下列四個敘述，哪一個是正確的？",
          options: [
            { text: "\\(3x\\) 表示 \\(3 + x\\)", isCorrect: false },
            { text: "\\(x^2\\) 表示 \\(x + x\\)", isCorrect: false },
            { text: "\\(3x^2\\) 表示 \\(3x \\cdot 3x\\)", isCorrect: false },
            { text: "\\(3x + 5\\) 表示 \\(x + x + x + 5\\)", isCorrect: true }
          ],
          explanation: "\\(3x + 5 = x + x + x + 5\\)。故選 (D)。"
        },
        {
          id: "10-p2-3",
          source: "99 基測 I 第 17 題",
          questionText: "已知有一多項式與 \\(2x^2 + 5x - 2\\) 的和為 \\(2x^2 + 5x + 4\\)，求此多項式為何？",
          options: [
            { text: "2", isCorrect: false },
            { text: "6", isCorrect: true },
            { text: "10x + 6", isCorrect: false },
            { text: "\\(4x^2 + 10x + 2\\)", isCorrect: false }
          ],
          explanation: "\\((2x^2 + 5x + 4) - (2x^2 + 5x - 2) = 4 - (-2) = 6\\)。故選 (B)。"
        },
        {
          id: "10-p2-4",
          source: "99 基測 II 第 7 題",
          questionText: "化簡 \\(\\frac{x - 1}{3} - \\frac{3x + 1}{2} + 1\\)，可得下列哪一個結果？",
          options: [
            { text: "-7x + 7", isCorrect: false },
            { text: "-7x + 11", isCorrect: false },
            { text: "\\(\\frac{-7x + 7}{6}\\)", isCorrect: false },
            { text: "\\(\\frac{-7x + 1}{6}\\)", isCorrect: true }
          ],
          explanation: "\\(\\frac{2(x-1) - 3(3x+1) + 6}{6} = \\frac{2x-2-9x-3+6}{6} = \\frac{-7x+1}{6}\\)。故選 (D)。"
        },
        {
          id: "10-p2-5",
          source: "102 會考(試辦)第 6 題",
          questionText: "若 \\(A、B\\) 分別表示多項式 \\(2x - 3\\) 與 \\(3x + 1\\)，則 \\(\\frac{3A + B}{2} - \\frac{A - 3B}{3}\\) 與下列哪一個式子相同？",
          options: [
            { text: "\\(\\frac{13x - 12}{6}\\)", isCorrect: false },
            { text: "\\(\\frac{41x - 12}{6}\\)", isCorrect: true },
            { text: "\\(\\frac{13x - 36}{6}\\)", isCorrect: false },
            { text: "\\(\\frac{41x - 36}{6}\\)", isCorrect: false }
          ],
          explanation: "\\(\\frac{3(3A+B) - 2(A-3B)}{6} = \\frac{7A + 9B}{6} = \\frac{7(2x-3) + 9(3x+1)}{6} = \\frac{14x-21+27x+9}{6} = \\frac{41x-12}{6}\\)。故選 (B)。"
        },
        {
          id: "10-p2-6",
          source: "109 會考(補考)第 4 題",
          questionText: "\\((2x^2 + 5) - (x + 5)\\) 經化簡後可得到下列何者？",
          options: [
            { text: "\\(x^2\\)", isCorrect: false },
            { text: "2x", isCorrect: false },
            { text: "\\(2x^2 - x\\)", isCorrect: true },
            { text: "\\(2x^2 - x + 10\\)", isCorrect: false }
          ],
          explanation: "\\(2x^2 + 5 - x - 5 = 2x^2 - x\\)。故選 (C)。"
        },
        {
          id: "10-p2-7",
          source: "108 會考第 3 題",
          questionText: "計算 \\((2x - 3)(3x + 4)\\) 的結果，與下列哪一個式子相同？",
          options: [
            { text: "-7x + 4", isCorrect: false },
            { text: "-7x - 12", isCorrect: false },
            { text: "\\(6x^2 - 12\\)", isCorrect: false },
            { text: "\\(6x^2 - x - 12\\)", isCorrect: true }
          ],
          explanation: "\\(6x^2 + 8x - 9x - 12 = 6x^2 - x - 12\\)。故選 (D)。"
        },
        {
          id: "10-p2-8",
          source: "91 基測 II 第 3 題",
          questionText: "如右圖，ㄅ、ㄆ、ㄇ、ㄈ是四個長方形。若用 \\(x\\) 的多項式來表示它們的面積，則下列哪一個長方形的面積不是 \\(6x\\)？",
          options: [
            { text: "ㄅ", isCorrect: false },
            { text: "ㄆ", isCorrect: false },
            { text: "ㄇ", isCorrect: false },
            { text: "ㄈ", isCorrect: true }
          ],
          explanation: "依圖中各長方形邊長標示計算，只有「ㄈ」的面積不等於 \\(6x\\)。故選 (D)。"
        },
        {
          id: "10-p2-9",
          source: "92 基測 I 第 11 題",
          questionText: "化簡 \\(2(3x - 1) - 3(x + 2)\\) 之後，可得下列哪一個結果？",
          options: [
            { text: "3x - 8", isCorrect: true },
            { text: "3x + 4", isCorrect: false },
            { text: "3x + 5", isCorrect: false },
            { text: "9x + 4", isCorrect: false }
          ],
          explanation: "\\(6x - 2 - 3x - 6 = 3x - 8\\)。故選 (A)。"
        },
        {
          id: "10-p2-10",
          source: "105 會考第 3 題",
          questionText: "計算 \\((2x + 1)(x - 1) - (x^2 + x - 2)\\) 的結果，與下列哪一個式子相同？",
          options: [
            { text: "\\(x^2 - 2x + 1\\)", isCorrect: true },
            { text: "\\(x^2 - 2x - 3\\)", isCorrect: false },
            { text: "\\(x^2 + x - 3\\)", isCorrect: false },
            { text: "\\(x^2 - 3\\)", isCorrect: false }
          ],
          explanation: "\\((2x^2 - x - 1) - (x^2 + x - 2) = x^2 - 2x + 1\\)。故選 (A)。"
        },
        {
          id: "10-p2-11",
          source: "105 會考(補考)第 3 題",
          questionText: "計算 \\((2x^2 - 4)(2x - 1 - \\frac{3}{2}x)\\) 的結果，與下列哪一個式子相同？",
          options: [
            { text: "\\(-x^2 + 2\\)", isCorrect: false },
            { text: "\\(x^3 + 4\\)", isCorrect: false },
            { text: "\\(x^3 - 4x + 4\\)", isCorrect: false },
            { text: "\\(x^3 - 2x^2 - 2x + 4\\)", isCorrect: true }
          ],
          explanation: "\\((2x^2 - 4)(\\frac{1}{2}x - 1) = x^3 - 2x^2 - 2x + 4\\)。故選 (D)。"
        },
        {
          id: "10-p2-12",
          source: "106 會考第 3 題",
          questionText: "計算 \\(6x \\cdot (3 - 2x)\\) 的結果，與下列哪一個式子相同？",
          options: [
            { text: "\\(-12x^2 + 18x\\)", isCorrect: true },
            { text: "\\(-12x^2 + 3\\)", isCorrect: false },
            { text: "16x", isCorrect: false },
            { text: "6x", isCorrect: false }
          ],
          explanation: "\\(18x - 12x^2 = -12x^2 + 18x\\)。故選 (A)。"
        },
        {
          id: "10-p2-13",
          source: "110 會考(補考)第 3 題",
          questionText: "計算 \\((3x - 2)(x + 1)\\) 的結果，與下列哪一個式子相同？",
          options: [
            { text: "\\(3x^2 + x - 1\\)", isCorrect: false },
            { text: "\\(3x^2 + x - 2\\)", isCorrect: true },
            { text: "\\(3x^2 - 2x + 1\\)", isCorrect: false },
            { text: "\\(3x^2 - 2x - 2\\)", isCorrect: false }
          ],
          explanation: "\\(3x^2 + 3x - 2x - 2 = 3x^2 + x - 2\\)。故選 (B)。"
        },
        {
          id: "10-p2-14",
          source: "104 會考第 6 題",
          questionText: "計算多項式 \\(-2x(3x - 2)^2 + 3\\) 除以 \\(3x - 2\\) 後，所得商式與餘式兩者之和為何？",
          options: [
            { text: "-2x - 3", isCorrect: false },
            { text: "\\(-6x^2 + 4x\\)", isCorrect: false },
            { text: "\\(-6x^2 + 4x + 3\\)", isCorrect: true },
            { text: "\\(-6x^2 - 4x + 3\\)", isCorrect: false }
          ],
          explanation: "\\(-2x(3x - 2)^2 + 3 = (3x - 2)[-2x(3x - 2)] + 3\\)。商式為 \\(-6x^2 + 4x\\)，餘式為 3。兩者之和為 \\(-6x^2 + 4x + 3\\)。故選 (C)。"
        },
        {
          id: "10-p2-15",
          source: "92 基測 II 第 5 題",
          questionText: "下列哪一個選項為 \\([(2x^2 + x - 3) - (-x^2 - 3x + 4)] \\div (x - 1)\\) 的商式？",
          options: [
            { text: "3x - 7", isCorrect: false },
            { text: "3x + 7", isCorrect: true },
            { text: "x - 1", isCorrect: false },
            { text: "x + 1", isCorrect: false }
          ],
          explanation: "被除式 \\(= 3x^2 + 4x - 7 = (x - 1)(3x + 7)\\)。商式為 \\(3x + 7\\)。故選 (B)。"
        },
        {
          id: "10-p2-16",
          source: "100 北北基第 5 題",
          questionText: "計算 \\(x^2(3x + 8)\\) 除以 \\(x^3\\) 後，得商式和餘式分別為何？",
          options: [
            { text: "商式為 3，餘式為 \\(8x^2\\)", isCorrect: true },
            { text: "商式為 3，餘式為 8", isCorrect: false },
            { text: "商式為 \\(3x + 8\\)，餘式為 \\(8x^2\\)", isCorrect: false },
            { text: "商式為 \\(3x + 8\\)，餘式為 0", isCorrect: false }
          ],
          explanation: "\\(3x^3 + 8x^2 = 3 \\cdot x^3 + 8x^2\\)。商式為 3，餘式為 \\(8x^2\\)。故選 (A)。"
        },
        {
          id: "10-p2-17",
          source: "103 會考第 15 題",
          questionText: "計算多項式 \\(10x^3 + 7x^2 + 15x - 5\\) 除以 \\(5x^2\\) 後，得餘式為何？",
          options: [
            { text: "\\(\\frac{15x - 5}{5x^2}\\)", isCorrect: false },
            { text: "\\(2x^2 + 15x - 5\\)", isCorrect: false },
            { text: "3x - 1", isCorrect: false },
            { text: "15x - 5", isCorrect: true }
          ],
          explanation: "\\(10x^3 + 7x^2 + 15x - 5 = (2x + \\frac{7}{5}) \\cdot (5x^2) + (15x - 5)\\)。餘式為 \\(15x - 5\\)。故選 (D)。"
        },
        {
          id: "10-p2-18",
          source: "109 會考第 7 題",
          questionText: "計算 \\(2x^2 - 3\\) 除以 \\(x + 1\\) 後，得商式和餘式分別為何？",
          options: [
            { text: "商式為 2，餘式為 -5", isCorrect: false },
            { text: "商式為 2x - 5，餘式為 5", isCorrect: false },
            { text: "商式為 2x + 2，餘式為 -1", isCorrect: false },
            { text: "商式為 2x - 2，餘式為 -1", isCorrect: true }
          ],
          explanation: "\\(2x^2 - 3 = (x + 1)(2x - 2) - 1\\)。商式為 \\(2x - 2\\)，餘式為 \\(-1\\)。故選 (D)。"
        },
        {
          id: "10-p2-19",
          source: "93 基測 II 第 16 題",
          questionText: "若多項式 \\(A\\) 除以 \\(2x + 1\\) 得商式為 \\(3x - 4\\)，餘式為 5，則 \\(A = ?\\)",
          options: [
            { text: "\\(6x^2 - 5x - 4\\)", isCorrect: false },
            { text: "\\(6x^2 - 5x - 9\\)", isCorrect: false },
            { text: "\\(6x^2 + 5x + 1\\)", isCorrect: false },
            { text: "\\(6x^2 - 5x + 1\\)", isCorrect: true }
          ],
          explanation: "\\(A = (2x + 1)(3x - 4) + 5 = 6x^2 - 5x - 4 + 5 = 6x^2 - 5x + 1\\)。故選 (D)。"
        },
        {
          id: "10-p2-20",
          source: "99 基測 II 第 12 題",
          questionText: "若 \\(4x^2 + 3x - 16\\) 除以一多項式，得商式為 \\(x + 2\\)，餘式為 -6，則此多項式為何？",
          options: [
            { text: "4x - 5", isCorrect: true },
            { text: "4x - 11", isCorrect: false },
            { text: "\\(4x^3 + 11x^2 - 10x - 26\\)", isCorrect: false },
            { text: "\\(4x^3 + 11x^2 - 10x - 38\\)", isCorrect: false }
          ],
          explanation: "除式 \\(= [(4x^2 + 3x - 16) - (-6)] \\div (x + 2) = (4x^2 + 3x - 10) \\div (x + 2) = 4x - 5\\)。故選 (A)。"
        },
        {
          id: "10-p2-21",
          source: "100 基測 II 第 13 題",
          questionText: "若多項式 \\(2x^3 - 10x^2 + 20x\\) 除以 \\(ax + b\\)，得商式為 \\(x^2 + 10\\)，餘式為 100，則 \\(\\frac{b}{a}\\) 之值為何？",
          options: [
            { text: "0", isCorrect: false },
            { text: "-5", isCorrect: true },
            { text: "-10", isCorrect: false },
            { text: "-15", isCorrect: false }
          ],
          explanation: "\\((2x^3 - 10x^2 + 20x - 100) \\div (x^2 + 10) = 2x - 10\\)。因此 \\(ax + b = 2x - 10 \\implies a = 2, b = -10\\)。\\(\\frac{b}{a} = \\frac{-10}{2} = -5\\)。故選 (B)。"
        },
        {
          id: "10-p2-22",
          source: "102 基測第 4 題",
          questionText: "若一多項式除以 \\(2x^2 - 3\\)，得到的商式為 \\(7x - 4\\)，餘式為 \\(-5x + 2\\)，則此多項式為何？",
          options: [
            { text: "\\(14x^3 - 8x^2 - 26x + 14\\)", isCorrect: true },
            { text: "\\(14x^3 - 8x^2 - 26x - 10\\)", isCorrect: false },
            { text: "\\(-10x^3 + 4x^2 - 8x - 10\\)", isCorrect: false },
            { text: "\\(-10x^3 + 4x^2 + 22x - 10\\)", isCorrect: false }
          ],
          explanation: "被除式 \\(= (2x^2 - 3)(7x - 4) + (-5x + 2) = (14x^3 - 8x^2 - 21x + 12) - 5x + 2 = 14x^3 - 8x^2 - 26x + 14\\)。故選 (A)。"
        }
      ]
    }
  ]
};

fs.writeFileSync('d:/達B會考試題/quiz_data/unit10.js', 'module.exports = ' + JSON.stringify(unit10, null, 2) + ';');
console.log('Unit 10 built successfully');
