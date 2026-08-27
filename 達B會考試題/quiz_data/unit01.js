module.exports = {
  unitId: "01",
  unitName: "01-簡單計算",
  bookInfo: "第一冊第 1、2 章",
  novelTheme: "越女劍 (春秋·越女阿青劍法)",
  levels: [
    {
      levelId: "01-exam",
      levelName: "歷屆會考精選",
      questions: [
        {
          id: "01-exam-1",
          source: "111會考 第5題",
          questionText: "算式 \\(\\frac{9}{22} + \\frac{11}{18} - (\\frac{23}{22} - \\frac{7}{18})\\) 之值為何？",
          options: [
            { text: "\\(\\frac{4}{11}\\)", isCorrect: true },
            { text: "\\(\\frac{9}{10}\\)", isCorrect: false },
            { text: "\\(\\frac{1}{9}\\)", isCorrect: false },
            { text: "\\(\\frac{5}{4}\\)", isCorrect: false }
          ],
          explanation: "去括號變號：\\(\\frac{9}{22} + \\frac{11}{18} - \\frac{23}{22} + \\frac{7}{18} = (\\frac{9}{22} - \\frac{23}{22}) + (\\frac{11}{18} + \\frac{7}{18}) = -\\frac{14}{22} + \\frac{18}{18} = -\\frac{7}{11} + 1 = \\frac{4}{11}\\)。故選 (A)。"
        },
        {
          id: "01-exam-2",
          source: "111會考(補) 第2題",
          questionText: "算式 \\(1 + |(-5) - (-3)|\\) 之值為何？",
          options: [
            { text: "3", isCorrect: true },
            { text: "9", isCorrect: false },
            { text: "-1", isCorrect: false },
            { text: "-7", isCorrect: false }
          ],
          explanation: "\\(1 + |(-5) - (-3)| = 1 + |-5 + 3| = 1 + |-2| = 1 + 2 = 3\\)。故選 (A)。"
        },
        {
          id: "01-exam-3",
          source: "112會考 第6題",
          questionText: "已知 \\(a = -1\\)，\\(b = -1\\frac{3}{4}\\)，\\(c = -1\\frac{5}{8}\\)，下列關於 \\(a、b、c\\) 三數的大小關係，何者正確？",
          options: [
            { text: "\\(a > c > b\\)", isCorrect: true },
            { text: "\\(a > b > c\\)", isCorrect: false },
            { text: "\\(b > c > a\\)", isCorrect: false },
            { text: "\\(c > b > a\\)", isCorrect: false }
          ],
          explanation: "化為小數或通分比較：\\(a = -1\\)，\\(b = -1.75\\)，\\(c = -1.625\\)。在負數中，絕對值越小其值越大，因為 \\(1 < 1.625 < 1.75\\)，所以 \\(-1 > -1.625 > -1.75\\)，即 \\(a > c > b\\)。故選 (A)。"
        },
        {
          id: "01-exam-4",
          source: "112會考大陸考場 第2題",
          questionText: "算式 \\((\\frac{3}{8} + \\frac{1}{12}) \\times (-4)\\) 之值為何？",
          options: [
            { text: "\\(-\\frac{4}{5}\\)", isCorrect: false },
            { text: "\\(-\\frac{11}{6}\\)", isCorrect: true },
            { text: "\\(\\frac{1}{24}\\)", isCorrect: false },
            { text: "\\(\\frac{17}{24}\\)", isCorrect: false }
          ],
          explanation: "括號內通分：\\(\\frac{3}{8} + \\frac{1}{12} = \\frac{9}{24} + \\frac{2}{24} = \\frac{11}{24}\\)。\\(\\frac{11}{24} \\times (-4) = -\\frac{11}{6}\\)。故選 (B)。"
        },
        {
          id: "01-exam-5",
          source: "113會考 第1題",
          questionText: "算式 \\(\\frac{3}{7} - (-\\frac{1}{4})\\) 之值為何？",
          options: [
            { text: "\\(\\frac{19}{28}\\)", isCorrect: true },
            { text: "\\(\\frac{5}{28}\\)", isCorrect: false },
            { text: "\\(\\frac{4}{11}\\)", isCorrect: false },
            { text: "\\(\\frac{2}{3}\\)", isCorrect: false }
          ],
          explanation: "負負得正：\\(\\frac{3}{7} - (-\\frac{1}{4}) = \\frac{3}{7} + \\frac{1}{4} = \\frac{12}{28} + \\frac{7}{28} = \\frac{19}{28}\\)。故選 (A)。"
        }
      ]
    },
    {
      levelId: "01-practice-1",
      levelName: "練功房 1--整數的四則運算",
      questions: [
        {
          id: "01-p1-1",
          source: "109 會考 1",
          questionText: "已知 \\(a = (-12) \\times (-23) \\times (-34) \\times (-45)\\)，\\(b = (-123) \\times (-234) \\times (-345)\\)，判斷下列敘述何者正確？",
          options: [
            { text: "\\(a、b\\) 皆為正數", isCorrect: false },
            { text: "\\(a、b\\) 皆為負數", isCorrect: false },
            { text: "\\(a\\) 為正數，\\(b\\) 為負數", isCorrect: true },
            { text: "\\(a\\) 為負數，\\(b\\) 為正數", isCorrect: false }
          ],
          explanation: "\\(a\\) 有 4 個負數相乘，負負得正，結果為正數（\\(a > 0\\)）；\\(b\\) 有 3 個負數相乘，結果為負數（\\(b < 0\\)）。故選 (C)。"
        },
        {
          id: "01-p1-2",
          source: "96 基測 II 第 5 題",
          questionText: "已知 \\(10 \\times 11 \\times 12 \\times 13 \\times 14 = 240240\\)，則 \\((-11) \\times (-12) \\times (-13) \\times (-14) \\times (-15) = ?\\)",
          options: [
            { text: "320320", isCorrect: false },
            { text: "360360", isCorrect: false },
            { text: "-320320", isCorrect: false },
            { text: "-360360", isCorrect: true }
          ],
          explanation: "5個負數相乘結果為負數。\\(11 \\times 12 \\times 13 \\times 14 \\times 15 = \\frac{240240}{10} \\times 15 = 24024 \\times 15 = 360360\\)。故結果為 \\(-360360\\)。故選 (D)。"
        },
        {
          id: "01-p1-3",
          source: "99 基測 I 第 18 題",
          questionText: "右圖數線上的 \\(A、B、C\\) 三點所表示的數分別為 \\(a、b、c\\)。根據圖中各點位置（\\(c < -1 < 0 < a < 1 < b\\)），判斷下列各式何者正確？",
          diagramSvg: `<div class="p-2 text-center"><svg viewBox="0 0 260 50" class="w-64 h-12 mx-auto"><line x1="20" y1="25" x2="240" y2="25" stroke="#334155" stroke-width="2"/><circle cx="50" cy="25" r="3" fill="#be123c"/><text x="50" y="40" font-size="10" text-anchor="middle">c</text><text x="75" y="40" font-size="10" text-anchor="middle">-1</text><line x1="75" y1="20" x2="75" y2="30" stroke="#334155"/><circle cx="120" cy="25" r="3" fill="#334155"/><text x="120" y="40" font-size="10" text-anchor="middle">0</text><circle cx="145" cy="25" r="3" fill="#be123c"/><text x="145" y="40" font-size="10" text-anchor="middle">a</text><text x="180" y="40" font-size="10" text-anchor="middle">1</text><line x1="180" y1="20" x2="180" y2="30" stroke="#334155"/><circle cx="210" cy="25" r="3" fill="#be123c"/><text x="210" y="40" font-size="10" text-anchor="middle">b</text><text x="50" y="15" font-size="10" text-anchor="middle" font-weight="bold">C</text><text x="145" y="15" font-size="10" text-anchor="middle" font-weight="bold">A</text><text x="210" y="15" font-size="10" text-anchor="middle" font-weight="bold">B</text></svg></div>`,
          options: [
            { text: "\\((a - 1)(b - 1) > 0\\)", isCorrect: false },
            { text: "\\((b - 1)(c - 1) > 0\\)", isCorrect: false },
            { text: "\\((a + 1)(b + 1) < 0\\)", isCorrect: false },
            { text: "\\((b + 1)(c + 1) < 0\\)", isCorrect: true }
          ],
          explanation: "由數線可知：\\(c < -1\\)，\\(0 < a < 1\\)，\\(b > 1\\)。因此 \\(b + 1 > 0\\)，而 \\(c < -1 \\implies c + 1 < 0\\)。正數乘負數小於 0，故 \\((b + 1)(c + 1) < 0\\) 正確。故選 (D)。"
        },
        {
          id: "01-p1-4",
          source: "103 會考第 5 題",
          questionText: "\\(743 \\times 369 - 741 \\times 370\\) 之值為何？",
          options: [
            { text: "-3", isCorrect: true },
            { text: "-2", isCorrect: false },
            { text: "2", isCorrect: false },
            { text: "3", isCorrect: false }
          ],
          explanation: "\\(743 \\times 369 - 741 \\times 370 = (741 + 2) \\times 369 - 741 \\times (369 + 1) = 741 \\times 369 + 2 \\times 369 - 741 \\times 369 - 741 = 738 - 741 = -3\\)。故選 (A)。"
        },
        {
          id: "01-p1-5",
          source: "91 基測 II 第 1 題",
          questionText: "計算 \\(9 + (-2) \\times [18 - (-3) \\times 2] \\div 4\\) 之值為何？",
          options: [
            { text: "-3", isCorrect: true },
            { text: "3", isCorrect: false },
            { text: "21", isCorrect: false },
            { text: "42", isCorrect: false }
          ],
          explanation: "先算括號內：\\(18 - (-6) = 24\\)。原式 \\(= 9 + (-2) \\times 24 \\div 4 = 9 + (-48) \\div 4 = 9 + (-12) = -3\\)。故選 (A)。"
        },
        {
          id: "01-p1-6",
          source: "95 基測 I 第 1 題",
          questionText: "計算 \\((-12) + (-18) \\div (-6) - (-3) \\times 2\\) 之值為何？",
          options: [
            { text: "-15", isCorrect: false },
            { text: "-3", isCorrect: true },
            { text: "11", isCorrect: false },
            { text: "16", isCorrect: false }
          ],
          explanation: "先乘除後加減：\\((-12) + 3 - (-6) = -12 + 3 + 6 = -3\\)。故選 (B)。"
        },
        {
          id: "01-p1-7",
          source: "96 基測 I 第 1 題",
          questionText: "計算 \\(19 - (-2) \\times [(-12) - 7]\\) 之值為何？",
          options: [
            { text: "-1", isCorrect: false },
            { text: "-19", isCorrect: true },
            { text: "19", isCorrect: false },
            { text: "47", isCorrect: false }
          ],
          explanation: "中括號內：\\((-12) - 7 = -19\\)。原式 \\(= 19 - (-2) \\times (-19) = 19 - 38 = -19\\)。故選 (B)。"
        },
        {
          id: "01-p1-8",
          source: "98 基測 I 第 1 題",
          questionText: "計算 \\(12 - 7 \\times (-32) + 16 \\div (-4)\\) 之值為何？",
          options: [
            { text: "36", isCorrect: false },
            { text: "-164", isCorrect: false },
            { text: "-216", isCorrect: false },
            { text: "232", isCorrect: true }
          ],
          explanation: "先乘除：\\(7 \\times (-32) = -224\\)，\\(16 \\div (-4) = -4\\)。原式 \\(= 12 - (-224) + (-4) = 12 + 224 - 4 = 232\\)。故選 (D)。"
        },
        {
          id: "01-p1-9",
          source: "102 基測第 1 題",
          questionText: "計算 \\(12 \\div (-3) - 2 \\times (-3)\\) 之值為何？",
          options: [
            { text: "-18", isCorrect: false },
            { text: "-10", isCorrect: false },
            { text: "2", isCorrect: true },
            { text: "18", isCorrect: false }
          ],
          explanation: "\\(12 \\div (-3) - 2 \\times (-3) = (-4) - (-6) = -4 + 6 = 2\\)。故選 (C)。"
        },
        {
          id: "01-p1-10",
          source: "106 會考第 1 題",
          questionText: "算式 \\((-2) \\times |-5| - |-3|\\) 之值為何？",
          options: [
            { text: "13", isCorrect: false },
            { text: "7", isCorrect: false },
            { text: "-13", isCorrect: true },
            { text: "-7", isCorrect: false }
          ],
          explanation: "\\(|-5| = 5\\)，\\(|-3| = 3\\)。原式 \\(= (-2) \\times 5 - 3 = -10 - 3 = -13\\)。故選 (C)。"
        }
      ]
    },
    {
      levelId: "01-practice-2",
      levelName: "練功房 2--分數的四則運算",
      questions: [
        {
          id: "01-p2-1",
          source: "91 基測 II 第 6 題",
          questionText: "已知甲 \\(= -2\\frac{3}{8}\\)，乙 \\(= -2 + \\frac{3}{8}\\)，丙 \\(= -1.375\\)，請問下列哪一個選項是正確的？",
          options: [
            { text: "甲 ＝ 乙", isCorrect: false },
            { text: "乙 ＝ 丙", isCorrect: false },
            { text: "甲 ＜ 乙 ＜ 丙", isCorrect: true },
            { text: "甲 ＜ 丙 ＜ 乙", isCorrect: false }
          ],
          explanation: "甲 \\(= -2.375\\)；乙 \\(= -1.625\\)；丙 \\(= -1.375\\)。因為 \\(-2.375 < -1.625 < -1.375\\)，所以 甲 ＜ 乙 ＜ 丙。故選 (C)。"
        },
        {
          id: "01-p2-2",
          source: "93 基測 I 第 1 題",
          questionText: "已知甲 \\(= 4\\frac{3}{8}\\)、乙 \\(= 4 \\times \\frac{3}{8}\\)、丙 \\(= 4 + \\frac{3}{8}\\)，比較甲、乙、丙三數的大小，下列敘述何者正確？",
          options: [
            { text: "甲 ＝ 乙", isCorrect: false },
            { text: "甲 ＝ 丙", isCorrect: true },
            { text: "甲 ＜ 乙", isCorrect: false },
            { text: "甲 ＜ 丙", isCorrect: false }
          ],
          explanation: "帶分數 \\(4\\frac{3}{8} = 4 + \\frac{3}{8}\\)，故 甲 ＝ 丙。故選 (B)。"
        },
        {
          id: "01-p2-3",
          source: "108 會考第 1 題",
          questionText: "算式 \\(-\\frac{5}{3} - (-\\frac{1}{6})\\) 之值為何？",
          options: [
            { text: "\\(-\\frac{3}{2}\\)", isCorrect: true },
            { text: "\\(-\\frac{4}{3}\\)", isCorrect: false },
            { text: "\\(-\\frac{11}{6}\\)", isCorrect: false },
            { text: "\\(-\\frac{4}{9}\\)", isCorrect: false }
          ],
          explanation: "\\(-\\frac{5}{3} + \\frac{1}{6} = -\\frac{10}{6} + \\frac{1}{6} = -\\frac{9}{6} = -\\frac{3}{2}\\)。故選 (A)。"
        },
        {
          id: "01-p2-4",
          source: "100 基測 2 第 2 題",
          questionText: "計算 \\(\\frac{5}{6} - \\frac{3}{8} + (-2\\frac{7}{8})\\) 之值為何？",
          options: [
            { text: "\\(-\\frac{2}{3}\\)", isCorrect: false },
            { text: "\\(-2\\frac{5}{12}\\)", isCorrect: true },
            { text: "\\(-\\frac{31}{24}\\)", isCorrect: false },
            { text: "\\(-14\\frac{11}{24}\\)", isCorrect: false }
          ],
          explanation: "\\(\\frac{5}{6} - (\\frac{3}{8} + 2\\frac{7}{8}) = \\frac{5}{6} - 3\\frac{2}{8} = \\frac{5}{6} - \\frac{13}{4} = \\frac{10}{12} - \\frac{39}{12} = -\\frac{29}{12} = -2\\frac{5}{12}\\)。故選 (B)。"
        },
        {
          id: "01-p2-5",
          source: "109 會考補第 1 題",
          questionText: "算式 \\(\\frac{11}{4} - (-1\\frac{5}{6})\\) 之值為何？",
          options: [
            { text: "\\(\\frac{11}{5}\\)", isCorrect: false },
            { text: "\\(\\frac{11}{12}\\)", isCorrect: false },
            { text: "\\(\\frac{35}{12}\\)", isCorrect: false },
            { text: "\\(\\frac{55}{12}\\)", isCorrect: true }
          ],
          explanation: "\\(\\frac{11}{4} + \\frac{11}{6} = \\frac{33}{12} + \\frac{22}{12} = \\frac{55}{12}\\)。故選 (D)。"
        },
        {
          id: "01-p2-6",
          source: "98 基測 2 第 16 題",
          questionText: "一數線以右方為正向。在此數線上，\\(A\\) 點所表示的數為 \\(2\\frac{1}{4}\\)，從 \\(A\\) 點先向右移動 \\(3\\frac{1}{3}\\) 單位，再向左移動 \\(6\\frac{1}{5}\\) 單位到達 \\(B\\) 點，則 \\(B\\) 點所表示的數介於哪兩數之間？",
          options: [
            { text: "0 和 －1", isCorrect: true },
            { text: "－1 和 －2", isCorrect: false },
            { text: "－2 和 －3", isCorrect: false },
            { text: "－3 和 －4", isCorrect: false }
          ],
          explanation: "\\(B = 2.25 + 3.333 - 6.2 = 5.583 - 6.2 = -0.617\\)，介於 0 和 -1 之間。故選 (A)。"
        },
        {
          id: "01-p2-7",
          source: "95 基測 I 第 9 題",
          questionText: "下列哪一個式子是錯誤的？",
          options: [
            { text: "\\(\\frac{2}{25} + \\frac{3}{35} + \\frac{4}{45} = \\frac{3}{35} + \\frac{2}{25} + \\frac{4}{45}\\)", isCorrect: false },
            { text: "\\(\\frac{2}{25} - \\frac{3}{35} - \\frac{4}{45} = \\frac{2}{25} - \\frac{4}{45} - \\frac{3}{35}\\)", isCorrect: false },
            { text: "\\(\\frac{2}{25} \\times \\frac{3}{35} \\times \\frac{4}{45} = \\frac{4}{45} \\times \\frac{3}{35} \\times \\frac{2}{25}\\)", isCorrect: false },
            { text: "\\(\\frac{2}{25} \\div \\frac{3}{35} \\div \\frac{4}{45} = \\frac{3}{35} \\div \\frac{2}{25} \\div \\frac{4}{45}\\)", isCorrect: true }
          ],
          explanation: "除法不具交換律，\\(\\frac{2}{25} \\div \\frac{3}{35} \\ne \\frac{3}{35} \\div \\frac{2}{25}\\)，故 (D) 錯誤。故選 (D)。"
        },
        {
          id: "01-p2-8",
          source: "107 會考第 2 題",
          questionText: "已知 \\(a = (\\frac{3}{14} - \\frac{2}{15}) - \\frac{1}{16}\\)，\\(b = \\frac{3}{14} - (\\frac{2}{15} - \\frac{1}{16})\\)，\\(c = \\frac{3}{14} - \\frac{2}{15} - \\frac{1}{16}\\)，判斷下列敘述何者正確？",
          options: [
            { text: "\\(a = c，b = c\\)", isCorrect: false },
            { text: "\\(a = c，b \\ne c\\)", isCorrect: true },
            { text: "\\(a \\ne c，b = c\\)", isCorrect: false },
            { text: "\\(a \\ne c，b \\ne c\\)", isCorrect: false }
          ],
          explanation: "\\(a = \\frac{3}{14} - \\frac{2}{15} - \\frac{1}{16} = c\\)；而 \\(b = \\frac{3}{14} - \\frac{2}{15} + \\frac{1}{16} \\ne c\\)。故 \\(a = c, b \\ne c\\)。故選 (B)。"
        },
        {
          id: "01-p2-9",
          source: "94 基測 I 第 6 題",
          questionText: "\\(7\\frac{1}{3} \\div 1\\frac{2}{5}\\) 可表示成下列哪一個式子？",
          options: [
            { text: "\\(7 \\times \\frac{1}{3} \\div 1 \\times \\frac{2}{5}\\)", isCorrect: false },
            { text: "\\((7 + \\frac{1}{3}) \\div (1 + \\frac{2}{5})\\)", isCorrect: true },
            { text: "\\(7 + \\frac{1}{3} \\div 1 + \\frac{2}{5}\\)", isCorrect: false },
            { text: "\\((7 \\times \\frac{1}{3}) \\div (1 \\times \\frac{2}{5})\\)", isCorrect: false }
          ],
          explanation: "帶分數 \\(7\\frac{1}{3} = 7 + \\frac{1}{3}\\)，\\(1\\frac{2}{5} = 1 + \\frac{2}{5}\\)，兩者相除即為 \\((7 + \\frac{1}{3}) \\div (1 + \\frac{2}{5})\\)。故選 (B)。"
        },
        {
          id: "01-p2-10",
          source: "94 基測 II 第 7 題",
          questionText: "計算 \\(6\\frac{3}{8} \\div (\\frac{7}{11} + 2)\\) 的過程，下列哪一個是正確的？",
          options: [
            { text: "\\(\\frac{9}{4} \\div (\\frac{7}{11} + 2) = \\frac{9}{4} \\times \\frac{11}{7} + \\frac{9}{4} \\times \\frac{1}{2}\\)", isCorrect: false },
            { text: "\\(\\frac{9}{4} \\div (\\frac{7+22}{11}) = \\frac{9}{4} \\times \\frac{11}{29}\\)", isCorrect: false },
            { text: "\\(\\frac{51}{8} \\div (\\frac{7}{11} + 2) = \\frac{51}{8} \\times \\frac{11}{7} + \\frac{51}{8} \\times \\frac{1}{2}\\)", isCorrect: false },
            { text: "\\(\\frac{51}{8} \\div (\\frac{7+22}{11}) = \\frac{51}{8} \\times \\frac{11}{29}\\)", isCorrect: true }
          ],
          explanation: "\\(6\\frac{3}{8} = \\frac{51}{8}\\)，且 \\(\\frac{7}{11} + 2 = \\frac{7+22}{11} = \\frac{29}{11}\\)，除以分數等於乘以倒數 \\(\\frac{51}{8} \\times \\frac{11}{29}\\)。故選 (D)。"
        },
        {
          id: "01-p2-11",
          source: "104 會考第 1 題",
          questionText: "計算 \\((-1\\frac{1}{2}) \\times (-3\\frac{1}{4}) \\times \\frac{2}{3}\\) 之值為何？",
          options: [
            { text: "\\(\\frac{1}{4}\\)", isCorrect: false },
            { text: "\\(\\frac{11}{12}\\)", isCorrect: false },
            { text: "\\(\\frac{11}{4}\\)", isCorrect: false },
            { text: "\\(\\frac{13}{4}\\)", isCorrect: true }
          ],
          explanation: "負負得正：\\(\\frac{3}{2} \\times \\frac{13}{4} \\times \\frac{2}{3} = \\frac{13}{4}\\)。故選 (D)。"
        },
        {
          id: "01-p2-12",
          source: "99 基測 2 第 3 題",
          questionText: "計算 \\(4\\frac{3}{8} \\div 2\\frac{1}{4} \\div 2\\) 之值為何？",
          options: [
            { text: "\\(\\frac{5}{2}\\)", isCorrect: false },
            { text: "\\(\\frac{7}{4}\\)", isCorrect: false },
            { text: "\\(\\frac{35}{9}\\)", isCorrect: false },
            { text: "\\(\\frac{35}{36}\\)", isCorrect: true }
          ],
          explanation: "\\(\\frac{35}{8} \\div \\frac{9}{4} \\div 2 = \\frac{35}{8} \\times \\frac{4}{9} \\times \\frac{1}{2} = \\frac{35}{36}\\)。故選 (D)。"
        },
        {
          id: "01-p2-13",
          source: "93 基測 I 第 2 題",
          questionText: "計算 \\((-\\frac{1}{7}) \\div \\frac{1}{42} \\times \\frac{5}{6} \\div (-\\frac{5}{8})\\) 之值為何？",
          options: [
            { text: "8", isCorrect: true },
            { text: "-8", isCorrect: false },
            { text: "\\(\\frac{288}{25}\\)", isCorrect: false },
            { text: "-\\(\\frac{288}{25}\\)", isCorrect: false }
          ],
          explanation: "負負得正：\\(\\frac{1}{7} \\times 42 \\times \\frac{5}{6} \\times \\frac{8}{5} = 6 \\times \\frac{5}{6} \\times \\frac{8}{5} = 8\\)。故選 (A)。"
        },
        {
          id: "01-p2-14",
          source: "92 基測 I 第 7 題",
          questionText: "求 \\((1 + \\frac{1}{3}) \\div (\\frac{1}{3} - 1) \\times \\frac{3}{8}\\) 之值為何？",
          options: [
            { text: "\\(-\\frac{3}{4}\\)", isCorrect: true },
            { text: "\\(-\\frac{3}{8}\\)", isCorrect: false },
            { text: "\\(-\\frac{1}{3}\\)", isCorrect: false },
            { text: "\\(-\\frac{16}{3}\\)", isCorrect: false }
          ],
          explanation: "\\(\\frac{4}{3} \\div (-\\frac{2}{3}) \\times \\frac{3}{8} = \\frac{4}{3} \\times (-\\frac{3}{2}) \\times \\frac{3}{8} = (-2) \\times \\frac{3}{8} = -\\frac{3}{4}\\)。故選 (A)。"
        },
        {
          id: "01-p2-15",
          source: "94 基測 I 第 4 題",
          questionText: "計算 \\(3 \\times (-9) - 18 \\times (\\frac{1}{9} - \\frac{1}{3})\\) 之值為何？",
          options: [
            { text: "-31", isCorrect: false },
            { text: "-23", isCorrect: true },
            { text: "-10", isCorrect: false },
            { text: "10", isCorrect: false }
          ],
          explanation: "\\(3 \\times (-9) = -27\\)。\\(-18 \\times (\\frac{1}{9} - \\frac{3}{9}) = -18 \\times (-\\frac{2}{9}) = 4\\)。原式 \\(= -27 + 4 = -23\\)。故選 (B)。"
        }
      ]
    }
  ]
};
