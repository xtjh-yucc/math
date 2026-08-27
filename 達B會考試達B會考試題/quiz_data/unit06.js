module.exports = {
  "unitId": "06",
  "unitName": "06-解二元一次聯立方程式",
  "bookInfo": "第二冊第 1 章",
  "novelTheme": "碧血劍 (明末·金蛇郎君·金蛇劍法)",
  "levels": [
    {
      "levelId": "06-exam",
      "levelName": "歷屆會考精選",
      "questions": [
        {
          "id": "06-exam-1",
          "source": "113會考 第三題",
          "questionText": "若二元一次聯立方程式 \\(\\begin{cases} 5x - 3y = 28 \\\\ y = -3x \\end{cases}\\) 的解為 \\(x = a, y = b\\)，則 \\(a + b\\) 之值為何？",
          "options": [
            {
              "text": "-28",
              "isCorrect": false
            },
            {
              "text": "-14",
              "isCorrect": false
            },
            {
              "text": "-4",
              "isCorrect": true
            },
            {
              "text": "14",
              "isCorrect": false
            }
          ],
          "explanation": "將 \\(y = -3x\\) 代入第 1 式：\\(5x - 3(-3x) = 28 \\implies 14x = 28 \\implies x = 2\\)。\\(y = -3(2) = -6\\)。因此 \\(a + b = 2 + (-6) = -4\\)。故選 (C)。"
        },
        {
          "id": "06-exam-2",
          "source": "114會考 第四題",
          "questionText": "若二元一次聯立方程式 \\(\\begin{cases} 37x + 2y = 81 \\\\ 23x - 2y = 39 \\end{cases}\\) 的解為 \\(x = a, y = b\\)，則 \\(a + 2b\\) 之值為何？",
          "options": [
            {
              "text": "33",
              "isCorrect": false
            },
            {
              "text": "9",
              "isCorrect": true
            },
            {
              "text": "-3",
              "isCorrect": false
            },
            {
              "text": "-27",
              "isCorrect": false
            }
          ],
          "explanation": "兩式相加：\\(60x = 120 \\implies x = 2\\)。代入第 1 式：\\(37(2) + 2y = 81 \\implies 74 + 2y = 81 \\implies 2y = 7\\)。所求 \\(a + 2b = x + 2y = 2 + 7 = 9\\)。故選 (B)。"
        },
        {
          "id": "06-exam-3",
          "source": "115會考 第一題",
          "questionText": "解二元一次聯立方程式 \\(\\begin{cases} x + 2y = 5 \\\\ 2x - 2y = 1 \\end{cases}\\)，得 \\(x\\) 值為何？",
          "options": [
            {
              "text": "-4",
              "isCorrect": false
            },
            {
              "text": "-2",
              "isCorrect": false
            },
            {
              "text": "2",
              "isCorrect": true
            },
            {
              "text": "4",
              "isCorrect": false
            }
          ],
          "explanation": "兩式相加：\\(3x = 6 \\implies x = 2\\)。故選 (C)。"
        }
      ]
    },
    {
      "levelId": "06-practice-1",
      "levelName": "練功房 1--二元一次方程式",
      "questions": [
        {
          "id": "06-p1-1",
          "source": "97 基測 I 第 11 題",
          "questionText": "若大軍買了數支 10 元及 15 元的原子筆，共花費 90 元，則這兩種原子筆的數量可能相差幾支？",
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
          "explanation": "設 10 元買 \\(x\\) 支，15 元買 \\(y\\) 支（\\(x, y\\) 為正整數）：\\(10x + 15y = 90 \\implies 2x + 3y = 18\\)。解為 \\((x, y) = (6, 2)\\) 或 \\((3, 4)\\)。相差 \\(|6 - 2| = 4\\) 支或 \\(|3 - 4| = 1\\) 支。選項中有 4 支。故選 (C)。"
        },
        {
          "id": "06-p1-2",
          "source": "109 會考補考第 3 題",
          "questionText": "下列何者為二元一次方程式 \\(x - 2y = 10\\) 的解？",
          "options": [
            {
              "text": "\\(x = 4, y = -7\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x = 4, y = -3\\)",
              "isCorrect": true
            },
            {
              "text": "\\(x = 4, y = 5\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x = 4, y = 7\\)",
              "isCorrect": false
            }
          ],
          "explanation": "將 \\(x = 4, y = -3\\) 代入：\\(4 - 2(-3) = 4 + 6 = 10\\)，等式成立。故選 (B)。"
        },
        {
          "id": "06-p1-3",
          "source": "105 會考第 1 題",
          "questionText": "\\(x = -3, y = 1\\)，為下列哪一個二元一次方程式的解？",
          "options": [
            {
              "text": "\\(x + 2y = -1\\)",
              "isCorrect": true
            },
            {
              "text": "\\(x - 2y = 1\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2x + 3y = 6\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2x - 3y = -6\\)",
              "isCorrect": false
            }
          ],
          "explanation": "代入 (A)：\\(-3 + 2(1) = -1\\)，等式成立。故選 (A)。"
        },
        {
          "id": "06-p1-4",
          "source": "90 基測 I 第 4 題",
          "questionText": "某商店促銷活動，買 3 包餅乾和 2 個麵包，僅需 105 元。若小芬至此商店購買 6 包餅乾和 4 個麵包，付 500 元鈔票一張，應可找回多少元？",
          "options": [
            {
              "text": "290",
              "isCorrect": true
            },
            {
              "text": "395",
              "isCorrect": false
            },
            {
              "text": "105",
              "isCorrect": false
            },
            {
              "text": "210",
              "isCorrect": false
            }
          ],
          "explanation": "6 包餅乾和 4 個麵包價格為 \\(2 \\times 105 = 210\\) 元。找回 \\(500 - 210 = 290\\) 元。故選 (A)。"
        },
        {
          "id": "06-p1-5",
          "source": "92 基測 I 第 1 題",
          "questionText": "小玲的錢包內有佰元鈔票 \\(x\\) 張，拾元硬幣 \\(y\\) 個，請問錢包內有多少元？",
          "options": [
            {
              "text": "\\(x + y\\)",
              "isCorrect": false
            },
            {
              "text": "\\(10x + y\\)",
              "isCorrect": false
            },
            {
              "text": "\\(100x + 10y\\)",
              "isCorrect": true
            },
            {
              "text": "\\(110(x + y)\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(x\\) 張 100 元為 \\(100x\\) 元，\\(y\\) 個 10 元為 \\(10y\\) 元，總金額為 \\(100x + 10y\\) 元。故選 (C)。"
        }
      ]
    },
    {
      "levelId": "06-practice-2",
      "levelName": "練功房 2--二元一次聯立方程式",
      "questions": [
        {
          "id": "06-p2-1",
          "source": "96 基測 I 第 4 題",
          "questionText": "若二元一次聯立方程式 \\(\\begin{cases} x + y = 3 \\\\ 3x - 2y = 4 \\end{cases}\\) 的解為 \\(x = a, y = b\\)，則 \\(a - b\\) 之值為何？",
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
              "text": "\\(-\\frac{1}{5}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{17}{5}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "第 1 式乘 2 加第 2 式：\\(5x = 10 \\implies x = 2\\)。\\(y = 3 - 2 = 1\\)。\\(a - b = 2 - 1 = 1\\)。故選 (A)。"
        },
        {
          "id": "06-p2-2",
          "source": "97 基測 I 第 8 題",
          "questionText": "若二元一次聯立方程式 \\(\\begin{cases} 2x - y = 3 \\\\ 3x - 4y = 3 \\end{cases}\\) 的解為 \\(x = a, y = b\\)，則 \\(a + b = ?\\)",
          "options": [
            {
              "text": "1",
              "isCorrect": false
            },
            {
              "text": "6",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{3}{5}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{12}{5}\\)",
              "isCorrect": true
            }
          ],
          "explanation": "第 1 式乘 4 減第 2 式：\\(5x = 9 \\implies x = \\frac{9}{5}\\)。\\(y = 2(\\frac{9}{5}) - 3 = \\frac{3}{5}\\)。\\(a + b = \\frac{9}{5} + \\frac{3}{5} = \\frac{12}{5}\\)。故選 (D)。"
        },
        {
          "id": "06-p2-3",
          "source": "97 基測 II 第 3 題",
          "questionText": "若二元一次聯立方程式 \\(\\begin{cases} 2x + \\frac{5}{6}y = 7 \\\\ y = 18 \\end{cases}\\) 的解為 \\(x = a, y = b\\)，則 \\(a + b = ?\\)",
          "options": [
            {
              "text": "0",
              "isCorrect": false
            },
            {
              "text": "7",
              "isCorrect": false
            },
            {
              "text": "14",
              "isCorrect": true
            },
            {
              "text": "22",
              "isCorrect": false
            }
          ],
          "explanation": "將 \\(y = 18\\) 代入第 1 式：\\(2x + \\frac{5}{6}(18) = 7 \\implies 2x + 15 = 7 \\implies 2x = -8 \\implies x = -4\\)。\\(a + b = -4 + 18 = 14\\)。故選 (C)。"
        },
        {
          "id": "06-p2-4",
          "source": "99 基測 I 第 12 題",
          "questionText": "解二元一次聯立方程式 \\(\\begin{cases} 8x + 6y = 3 \\\\ 6x - 4y = 5 \\end{cases}\\)，得 \\(y = ?\\)",
          "options": [
            {
              "text": "\\(-\\frac{11}{2}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(-\\frac{2}{17}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(-\\frac{2}{34}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(-\\frac{11}{34}\\)",
              "isCorrect": true
            }
          ],
          "explanation": "第 1 式乘 3：\\(24x + 18y = 9\\)；第 2 式乘 4：\\(24x - 16y = 20\\)。相減得 \\(34y = -11 \\implies y = -\\frac{11}{34}\\)。故選 (D)。"
        },
        {
          "id": "06-p2-5",
          "source": "100 基測 II 第 4 題",
          "questionText": "若二元一次聯立方程式 \\(\\begin{cases} 2x + y = 4 \\\\ x - 2y = 7 \\end{cases}\\) 的解為 \\(x = a, y = b\\)，則 \\(a + b\\) 之值為何？",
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
              "text": "4",
              "isCorrect": false
            },
            {
              "text": "6",
              "isCorrect": false
            }
          ],
          "explanation": "第 1 式加第 2 式乘 2：\\(2x + 2x = 4 + 14 = 18 \\implies 5x = 18 ...\\) 改由 \\(x = 2y + 7\\) 代入第 1 式：\\(2(2y+7) + y = 4 \\implies 5y = -10 \\implies y = -2\\)。\\(x = 3\\)。\\(a + b = 3 + (-2) = 1\\)。故選 (A)。"
        },
        {
          "id": "06-p2-6",
          "source": "101 基測第 3 題",
          "questionText": "解二元一次聯立方程式 \\(\\begin{cases} 197x + 4y = 11 \\\\ 197x = 19 - 2y \\end{cases}\\)，得 \\(y = ?\\)",
          "options": [
            {
              "text": "-4",
              "isCorrect": true
            },
            {
              "text": "\\(-\\frac{4}{3}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{5}{3}\\)",
              "isCorrect": false
            },
            {
              "text": "5",
              "isCorrect": false
            }
          ],
          "explanation": "將 \\(197x = 19 - 2y\\) 代入第 1 式：\\((19 - 2y) + 4y = 11 \\implies 2y = -8 \\implies y = -4\\)。故選 (A)。"
        },
        {
          "id": "06-p2-7",
          "source": "103 會考第 6 題",
          "questionText": "若二元一次聯立方程式 \\(\\begin{cases} 5x - y = 5 \\\\ y = \\frac{1}{5}x \\end{cases}\\) 的解為 \\(x = a, y = b\\)，則 \\(a + b\\) 之值為何？",
          "options": [
            {
              "text": "\\(\\frac{5}{4}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\frac{75}{13}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{31}{25}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{29}{25}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "將 \\(y = \\frac{1}{5}x\\) 代入第 1 式：\\(5x - \\frac{1}{5}x = 5 \\implies \\frac{24}{5}x = 5 \\implies x = \\frac{25}{24}\\)。\\(y = \\frac{5}{24}\\)。\\(a + b = \\frac{25}{24} + \\frac{5}{24} = \\frac{30}{24} = \\frac{5}{4}\\)。故選 (A)。"
        },
        {
          "id": "06-p2-8",
          "source": "107 會考第 5 題",
          "questionText": "若二元一次聯立方程式 \\(\\begin{cases} 7x - 3y = 8 \\\\ 3x - y = 8 \\end{cases}\\) 的解為 \\(x = a, y = b\\)，則 \\(a + b\\) 之值為何？",
          "options": [
            {
              "text": "24",
              "isCorrect": true
            },
            {
              "text": "0",
              "isCorrect": false
            },
            {
              "text": "-4",
              "isCorrect": false
            },
            {
              "text": "-8",
              "isCorrect": false
            }
          ],
          "explanation": "第 2 式乘 3 減第 1 式：\\(9x - 3y - (7x - 3y) = 24 - 8 \\implies 2x = 16 \\implies x = 8\\)。代入第 2 式：\\(3(8) - y = 8 \\implies y = 16\\)。\\(a + b = 8 + 16 = 24\\)。故選 (A)。"
        },
        {
          "id": "06-p2-9",
          "source": "100 基測 I 第 9 題",
          "questionText": "在早餐店裡，王伯伯買 5 顆饅頭，3 顆包子，老闆少拿 2 元，只要 50 元。李太太買了 11 顆饅頭，5 顆包子，老闆以售價的九折優待，只要 90 元。若饅頭每顆 \\(x\\) 元，包子每顆 \\(y\\) 元，則下列哪一個二元一次聯立方程式可表示題目中的數量關係？",
          "options": [
            {
              "text": "\\(\\begin{cases} 5x + 3y = 50 + 2 \\\\ 11x + 5y = 90 \\times 0.9 \\end{cases}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\begin{cases} 5x + 3y = 50 + 2 \\\\ 11x + 5y = 90 \\div 0.9 \\end{cases}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\begin{cases} 5x + 3y = 50 - 2 \\\\ 11x + 5y = 90 \\times 0.9 \\end{cases}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\begin{cases} 5x + 3y = 50 - 2 \\\\ 11x + 5y = 90 \\div 0.9 \\end{cases}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "王伯伯原價為 \\(50 + 2\\) 元；李太太原價打九折為 90 元，故原價為 \\(90 \\div 0.9\\) 元。聯立方程式為 \\(\\begin{cases} 5x + 3y = 50 + 2 \\\\ 11x + 5y = 90 \\div 0.9 \\end{cases}\\)。故選 (B)。"
        }
      ]
    }
  ]
};