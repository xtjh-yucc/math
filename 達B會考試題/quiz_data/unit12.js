module.exports = {
  "unitId": "12",
  "unitName": "12-簡單的十字交乘法",
  "bookInfo": "第三冊第 3 章",
  "novelTheme": "連城訣 (清代·神照經·連城劍法)",
  "levels": [
    {
      "levelId": "12-exam",
      "levelName": "歷屆會考精選",
      "questions": [
        {
          "id": "12-exam-1",
          "source": "111會考 第八題",
          "questionText": "多項式 \\(39x^2 + 5x - 14\\) 可因式分解成 \\((3x + a)(bx + c)\\)，其中 \\(a、b、c\\) 均為整數，求 \\(a + 2c\\) 之值為何？",
          "options": [
            {
              "text": "-12",
              "isCorrect": false
            },
            {
              "text": "-3",
              "isCorrect": false
            },
            {
              "text": "3",
              "isCorrect": false
            },
            {
              "text": "12",
              "isCorrect": true
            }
          ],
          "explanation": "\\(39x^2 + 5x - 14 = (3x - 2)(13x + 7)\\)。\\(a = -2, b = 13, c = 7 \\implies a + 2c = -2 + 2(7) = 12\\)。故選 (D)。"
        },
        {
          "id": "12-exam-2",
          "source": "112會考大陸考場 第十題",
          "questionText": "若多項式 \\(19x^2 - 4x - 23\\) 可因式分解成 \\((x + a)(bx + c)\\)，其中 \\(a、b、c\\) 均為整數，則 \\(c\\) 值為何？",
          "options": [
            {
              "text": "-23",
              "isCorrect": true
            },
            {
              "text": "-1",
              "isCorrect": false
            },
            {
              "text": "1",
              "isCorrect": false
            },
            {
              "text": "23",
              "isCorrect": false
            }
          ],
          "explanation": "\\(19x^2 - 4x - 23 = (x + 1)(19x - 23)\\)。\\(a = 1, b = 19, c = -23\\)。故選 (A)。"
        },
        {
          "id": "12-exam-3",
          "source": "113會考 第十題",
          "questionText": "下列何者為多項式 \\(5x(5x - 2) - 4(5x - 2)^2\\) 的因式分解？",
          "options": [
            {
              "text": "\\((5x - 2)(25x - 8)\\)",
              "isCorrect": false
            },
            {
              "text": "\\((5x - 2)(5x - 4)\\)",
              "isCorrect": false
            },
            {
              "text": "\\((5x - 2)(-15x + 8)\\)",
              "isCorrect": true
            },
            {
              "text": "\\((5x - 2)(-20x + 4)\\)",
              "isCorrect": false
            }
          ],
          "explanation": "提出公因式 \\((5x - 2)\\)：\\((5x - 2)[5x - 4(5x - 2)] = (5x - 2)(5x - 20x + 8) = (5x - 2)(-15x + 8)\\)。故選 (C)。"
        }
      ]
    },
    {
      "levelId": "12-practice-1",
      "levelName": "練功房 1：因式分解",
      "questions": [
        {
          "id": "12-p1-1",
          "source": "93 基測 II 第 15 題",
          "questionText": "已知 \\(3x^2 - x - 10 = (3x + 5)(x - 2)\\)，請問下列哪一個敘述是正確的？",
          "options": [
            {
              "text": "\\(3x^2 - x - 10\\) 為 \\(x - 2\\) 的倍式",
              "isCorrect": true
            },
            {
              "text": "\\(x - 2\\) 為 \\(3x^2 - x - 10\\) 的倍式",
              "isCorrect": false
            },
            {
              "text": "\\(3x + 5\\) 為 \\(3x^2 - x - 10\\) 的倍式",
              "isCorrect": false
            },
            {
              "text": "\\(3x^2 - x - 10\\) 為 \\(3x + 5\\) 的因式",
              "isCorrect": false
            }
          ],
          "explanation": "由 \\(3x^2 - x - 10 = (3x + 5)(x - 2)\\) 可知，\\(3x^2 - x - 10\\) 是 \\(x - 2\\) 與 \\(3x + 5\\) 的倍式。故選 (A)。"
        },
        {
          "id": "12-p1-2",
          "source": "100 聯測第 24 題",
          "questionText": "下列四個多項式，哪一個是 \\(33x + 7\\) 的倍式？",
          "options": [
            {
              "text": "\\(33x^2 - 49\\)",
              "isCorrect": false
            },
            {
              "text": "\\(33x^2 + 49\\)",
              "isCorrect": false
            },
            {
              "text": "\\(33x^2 + 7x\\)",
              "isCorrect": true
            },
            {
              "text": "\\(33x^2 + 14x\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(33x^2 + 7x = x(33x + 7)\\)，為 \\(33x + 7\\) 的倍式。故選 (C)。"
        },
        {
          "id": "12-p1-3",
          "source": "90 基測 I 第 23 題",
          "questionText": "如右圖，有甲、乙、丙、丁四種不相似的矩形，已知邊長均為正整數，其中有 2 個甲，1 個乙，2 個丙，1 個丁，今將這 6 個圖形，拼成一個大的矩形，則其兩鄰邊的邊長分別為多少？",
          "options": [
            {
              "text": "2x + 1\\ ,\\ x + 6",
              "isCorrect": false
            },
            {
              "text": "2x + b\\ ,\\ x + 1",
              "isCorrect": true
            },
            {
              "text": "x + 2b\\ ,\\ 2x + 1",
              "isCorrect": false
            },
            {
              "text": "x + 1\\ ,\\ 2x + 2b",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **計算 6 個圖形的總面積**：<br>\n   - 2 個甲：\\(2 \\times (x \\cdot x) = 2x^2\\)<br>\n   - 1 個乙：\\(1 \\times (b \\cdot x) = bx\\)<br>\n   - 2 個丙：\\(2 \\times (x \\cdot 1) = 2x\\)<br>\n   - 1 個丁：\\(1 \\times (b \\cdot 1) = b\\)<br>\n   \\[\n   \\text{總面積} = 2x^2 + bx + 2x + b\n   \\]\n2. **利用分組提公因式進行因式分解**：<br>\n   \\[\n   2x^2 + bx + 2x + b = (2x^2 + 2x) + (bx + b)\n   \\]\n   \\[\n   = 2x(x + 1) + b(x + 1) = \\mathbf{(2x + b)(x + 1)}\n   \\]\n因此拼成的大矩形兩鄰邊長分別為 **\\(2x + b\\)** 與 **\\(x + 1\\)**。<br>\n故選 (B)（或選項 [D] 對應的「\\(2x + b\\ ,\\ x + 1\\)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 160 225\" class=\"w-44 h-56 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- ==================== Row 1: 甲 (2 pieces) ==================== -->\n    <!-- 甲 1 -->\n    <path d=\"M 20,10 Q 38,3 56,10\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n    <text x=\"38\" y=\"7\" font-size=\"12\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">x</text>\n    <path d=\"M 16,14 Q 9,32 16,50\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n    <text x=\"7\" y=\"35\" font-size=\"12\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">x</text>\n    <rect x=\"20\" y=\"14\" width=\"36\" height=\"36\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"38\" y=\"37\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">甲</text>\n\n    <!-- 甲 2 -->\n    <path d=\"M 100,10 Q 118,3 136,10\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n    <text x=\"118\" y=\"7\" font-size=\"12\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">x</text>\n    <path d=\"M 96,14 Q 89,32 96,50\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n    <text x=\"87\" y=\"35\" font-size=\"12\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">x</text>\n    <rect x=\"100\" y=\"14\" width=\"36\" height=\"36\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"118\" y=\"37\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">甲</text>\n\n    <!-- ==================== Row 2: 乙 (1 piece) ==================== -->\n    <path d=\"M 20,68 Q 50,61 80,68\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n    <text x=\"50\" y=\"65\" font-size=\"12\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">b</text>\n    <path d=\"M 16,72 Q 9,90 16,108\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n    <text x=\"7\" y=\"93\" font-size=\"12\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">x</text>\n    <rect x=\"20\" y=\"72\" width=\"60\" height=\"36\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"50\" y=\"95\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">乙</text>\n\n    <!-- ==================== Row 3: 丙 (2 pieces) ==================== -->\n    <!-- 丙 1 -->\n    <path d=\"M 20,126 Q 38,119 56,126\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n    <text x=\"38\" y=\"123\" font-size=\"12\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">x</text>\n    <path d=\"M 16,130 Q 10,140 16,150\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n    <text x=\"8\" y=\"143\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">1</text>\n    <rect x=\"20\" y=\"130\" width=\"36\" height=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"38\" y=\"145\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">丙</text>\n\n    <!-- 丙 2 -->\n    <path d=\"M 100,126 Q 118,119 136,126\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n    <text x=\"118\" y=\"123\" font-size=\"12\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">x</text>\n    <path d=\"M 96,130 Q 90,140 96,150\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n    <text x=\"88\" y=\"143\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">1</text>\n    <rect x=\"100\" y=\"130\" width=\"36\" height=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"118\" y=\"145\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">丙</text>\n\n    <!-- ==================== Row 4: 丁 (1 piece) ==================== -->\n    <path d=\"M 20,172 Q 50,165 80,172\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n    <text x=\"50\" y=\"169\" font-size=\"12\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">b</text>\n    <path d=\"M 16,176 Q 10,186 16,196\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n    <text x=\"8\" y=\"189\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">1</text>\n    <rect x=\"20\" y=\"176\" width=\"60\" height=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"50\" y=\"191\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">丁</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "12-p1-4",
          "source": "108 會考第 8 題",
          "questionText": "若多項式 \\(5x^2 + 17x - 12\\) 可因式分解成 \\((x + a)(bx + c)\\)，其中 \\(a、b、c\\) 均為整數，則 \\(a + c\\) 之值為何？",
          "options": [
            {
              "text": "1",
              "isCorrect": true
            },
            {
              "text": "7",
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
          "explanation": "\\(5x^2 + 17x - 12 = (x + 4)(5x - 3)\\)。\\(a = 4, b = 5, c = -3 \\implies a + c = 4 + (-3) = 1\\)。故選 (A)。"
        },
        {
          "id": "12-p1-5",
          "source": "92 基測 I 第 15 題",
          "questionText": "若 \\(481x^2 + 2x - 3\\) 可因式分解成 \\((13x + a)(bx + c)\\)，其中 \\(a、b、c\\) 均為整數，則下列敘述何者正確？",
          "options": [
            {
              "text": "a = 1",
              "isCorrect": false
            },
            {
              "text": "b = 468",
              "isCorrect": false
            },
            {
              "text": "c = -3",
              "isCorrect": false
            },
            {
              "text": "a + b + c = 39",
              "isCorrect": true
            }
          ],
          "explanation": "\\(481 \\div 13 = 37\\)。\\(481x^2 + 2x - 3 = (13x - 1)(37x + 3)\\)。\\(a = -1, b = 37, c = 3 \\implies a + b + c = -1 + 37 + 3 = 39\\)。故選 (D)。"
        },
        {
          "id": "12-p1-6",
          "source": "99 基測 I 第 6 題",
          "questionText": "下列何者為 \\(5x^2 + 17x - 12\\) 的因式？",
          "options": [
            {
              "text": "x + 1",
              "isCorrect": false
            },
            {
              "text": "x - 1",
              "isCorrect": false
            },
            {
              "text": "x + 4",
              "isCorrect": true
            },
            {
              "text": "x - 4",
              "isCorrect": false
            }
          ],
          "explanation": "\\(5x^2 + 17x - 12 = (5x - 3)(x + 4)\\)，故 \\(x + 4\\) 為其因式。故選 (C)。"
        },
        {
          "id": "12-p1-7",
          "source": "100 基測 I 第 5 題",
          "questionText": "下列四個多項式，哪一個是 \\(2x^2 + 5x - 3\\) 的因式？",
          "options": [
            {
              "text": "2x - 1",
              "isCorrect": true
            },
            {
              "text": "2x - 3",
              "isCorrect": false
            },
            {
              "text": "x - 1",
              "isCorrect": false
            },
            {
              "text": "x - 3",
              "isCorrect": false
            }
          ],
          "explanation": "\\(2x^2 + 5x - 3 = (2x - 1)(x + 3)\\)。故選 (A)。"
        },
        {
          "id": "12-p1-8",
          "source": "101 基測第 14 題",
          "questionText": "下列四個選項中，哪一個為多項式 \\(8x^2 - 10x + 2\\) 的因式？",
          "options": [
            {
              "text": "2x - 2",
              "isCorrect": true
            },
            {
              "text": "2x + 2",
              "isCorrect": false
            },
            {
              "text": "4x + 1",
              "isCorrect": false
            },
            {
              "text": "4x + 2",
              "isCorrect": false
            }
          ],
          "explanation": "\\(8x^2 - 10x + 2 = 2(4x^2 - 5x + 1) = 2(4x - 1)(x - 1) = (4x - 1)(2x - 2)\\)。故選 (A)。"
        },
        {
          "id": "12-p1-9",
          "source": "105 會考第 6 題",
          "questionText": "多項式 \\(77x^2 - 13x - 30\\) 可因式分解成 \\((7x + a)(bx + c)\\)，其中 \\(a、b、c\\) 均為整數，求 \\(a + b + c\\) 之值為何？",
          "options": [
            {
              "text": "0",
              "isCorrect": false
            },
            {
              "text": "10",
              "isCorrect": false
            },
            {
              "text": "12",
              "isCorrect": true
            },
            {
              "text": "22",
              "isCorrect": false
            }
          ],
          "explanation": "\\(77x^2 - 13x - 30 = (7x - 5)(11x + 6)\\)。\\(a = -5, b = 11, c = 6 \\implies a + b + c = -5 + 11 + 6 = 12\\)。故選 (C)。"
        },
        {
          "id": "12-p1-10",
          "source": "99 基測 II 第 9 題",
          "questionText": "因式分解 \\((6x^2 - 3x) - 2(7x - 5)\\)，可得下列哪一個結果？",
          "options": [
            {
              "text": "\\((6x - 5)(x - 2)\\)",
              "isCorrect": true
            },
            {
              "text": "\\((6x + 5)(x + 2)\\)",
              "isCorrect": false
            },
            {
              "text": "\\((3x + 1)(2x + 5)\\)",
              "isCorrect": false
            },
            {
              "text": "\\((3x - 1)(2x - 5)\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(6x^2 - 3x - 14x + 10 = 6x^2 - 17x + 10 = (6x - 5)(x - 2)\\)。故選 (A)。"
        },
        {
          "id": "12-p1-11",
          "source": "90 基測 II 第 2 題",
          "questionText": "將 \\(4x^2 - ax + 9\\) 因式分解，可得 \\((2x - b)^2\\) 的形式。若 \\(a\\) 為正整數，則 \\(2a - b = ?\\)",
          "options": [
            {
              "text": "9",
              "isCorrect": false
            },
            {
              "text": "15",
              "isCorrect": false
            },
            {
              "text": "21",
              "isCorrect": true
            },
            {
              "text": "27",
              "isCorrect": false
            }
          ],
          "explanation": "\\((2x - b)^2 = 4x^2 - 4bx + b^2\\)。\\(b^2 = 9 \\implies b = 3\\)；\\(a = 4b = 12\\)。\\(2a - b = 2(12) - 3 = 21\\)。故選 (C)。"
        },
        {
          "id": "12-p1-12",
          "source": "97 基測 I 第 7 題",
          "questionText": "有兩個多項式 \\(M = 2x^2 + 3x + 1\\)，\\(N = 4x^2 - 4x - 3\\)，則下列哪一個為 \\(M\\) 與 \\(N\\) 的公因式？",
          "options": [
            {
              "text": "x + 1",
              "isCorrect": false
            },
            {
              "text": "x - 2",
              "isCorrect": false
            },
            {
              "text": "2x + 1",
              "isCorrect": true
            },
            {
              "text": "2x - 1",
              "isCorrect": false
            }
          ],
          "explanation": "\\(M = (2x + 1)(x + 1)\\)，\\(N = (2x + 1)(2x - 3)\\)。公因式為 \\(2x + 1\\)。故選 (C)。"
        },
        {
          "id": "12-p1-13",
          "source": "105 會考補考第 13 題",
          "questionText": "已知甲、乙、丙均為 \\(x\\) 的一次多項式，且其一次項的係數皆為正整數。若甲與乙相乘為 \\(x^2 - 4\\)，乙與丙相乘為 \\(x^2 + 15x - 34\\)，則甲與丙相加的結果與下列哪一個式子相同？",
          "options": [
            {
              "text": "2x + 19",
              "isCorrect": true
            },
            {
              "text": "2x - 19",
              "isCorrect": false
            },
            {
              "text": "2x + 15",
              "isCorrect": false
            },
            {
              "text": "2x - 15",
              "isCorrect": false
            }
          ],
          "explanation": "甲 \\(\\times\\) 乙 \\(= (x - 2)(x + 2)\\)；乙 \\(\\times\\) 丙 \\(= (x - 2)(x + 17)\\)。因此 乙 \\(= x - 2\\)，甲 \\(= x + 2\\)，丙 \\(= x + 17\\)。甲 \\(+\\) 丙 \\(= (x + 2) + (x + 17) = 2x + 19\\)。故選 (A)。"
        },
        {
          "id": "12-p1-14",
          "source": "110 會考補考第 10 題",
          "questionText": "將多項式 \\(A = (3x^2 + 10x - 8)(3x^2 + 4x - 4)\\)，下列何者為 \\(A\\) 的因式？",
          "options": [
            {
              "text": "\\((x + 2)^2\\)",
              "isCorrect": false
            },
            {
              "text": "\\((x + 4)^2\\)",
              "isCorrect": false
            },
            {
              "text": "\\((3x - 2)^2\\)",
              "isCorrect": true
            },
            {
              "text": "\\((3x - 4)^2\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(3x^2 + 10x - 8 = (3x - 2)(x + 4)\\)；\\(3x^2 + 4x - 4 = (3x - 2)(x + 2)\\)。相乘得 \\(A = (3x - 2)^2(x + 4)(x + 2)\\)，故 \\((3x - 2)^2\\) 為其因式。故選 (C)。"
        }
      ]
    }
  ]
};