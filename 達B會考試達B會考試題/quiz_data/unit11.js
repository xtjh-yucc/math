module.exports = {
  "unitId": "11",
  "unitName": "11-平方根與解方程式",
  "bookInfo": "第三冊第 2、4 章",
  "novelTheme": "鴛鴦刀 (清代·鴛鴦雙刀·仁者無敵)",
  "levels": [
    {
      "levelId": "11-exam",
      "levelName": "歷屆會考精選",
      "questions": [
        {
          "id": "11-exam-1",
          "source": "111會考 第六題",
          "questionText": "\\(\\sqrt{2022}\\) 的值介於下列哪兩個數之間？",
          "options": [
            {
              "text": "25，30",
              "isCorrect": false
            },
            {
              "text": "30，35",
              "isCorrect": false
            },
            {
              "text": "35，40",
              "isCorrect": false
            },
            {
              "text": "40，45",
              "isCorrect": true
            }
          ],
          "explanation": "\\(44^2 = 1936\\)，\\(45^2 = 2025\\)。因為 \\(1936 < 2022 < 2025\\)，所以 \\(44 < \\sqrt{2022} < 45\\)，介於 40 與 45 之間。故選 (D)。"
        },
        {
          "id": "11-exam-2",
          "source": "111會考 第十題",
          "questionText": "已知一元二次方程式 \\((x - 2)^2 = 3\\) 的兩根為 \\(a、b\\)，且 \\(a > b\\)，求 \\(2a + b\\) 之值為何？",
          "options": [
            {
              "text": "9",
              "isCorrect": false
            },
            {
              "text": "-3",
              "isCorrect": false
            },
            {
              "text": "\\(6 + \\sqrt{3}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(6 + \\sqrt{3}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(x - 2 = \\pm\\sqrt{3} \\implies x = 2 \\pm \\sqrt{3}\\)。\\(a = 2 + \\sqrt{3}, b = 2 - \\sqrt{3}\\)。\\(2a + b = 2(2 + \\sqrt{3}) + (2 - \\sqrt{3}) = 4 + 2\\sqrt{3} + 2 - \\sqrt{3} = 6 + \\sqrt{3}\\)。故選 (C)。"
        },
        {
          "id": "11-exam-3",
          "source": "111會考(補) 第四題",
          "questionText": "算式 \\(\\sqrt{50} + \\sqrt{48} - \\sqrt{18} - \\sqrt{12}\\) 之值為何？",
          "options": [
            {
              "text": "\\(2\\sqrt{17}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(4\\sqrt{17}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2\\sqrt{2} + 2\\sqrt{3}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(16\\sqrt{2} + 12\\sqrt{3}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(5\\sqrt{2} + 4\\sqrt{3} - 3\\sqrt{2} - 2\\sqrt{3} = (5-3)\\sqrt{2} + (4-2)\\sqrt{3} = 2\\sqrt{2} + 2\\sqrt{3}\\)。故選 (C)。"
        },
        {
          "id": "11-exam-4",
          "source": "111會考(補) 第八題",
          "questionText": "若一元二次方程式 \\(9x^2 = 4\\) 的兩根分別為 \\(a、b\\)，其中 \\(a > b\\)，則 \\(a - b\\) 之值為何？",
          "options": [
            {
              "text": "\\(\\frac{2}{3}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{4}{3}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\frac{4}{9}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{8}{9}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(x^2 = \\frac{4}{9} \\implies x = \\pm\\frac{2}{3}\\)。\\(a = \\frac{2}{3}, b = -\\frac{2}{3} \\implies a - b = \\frac{2}{3} - (-\\frac{2}{3}) = \\frac{4}{3}\\)。故選 (B)。"
        },
        {
          "id": "11-exam-5",
          "source": "112會考 第四題",
          "questionText": "化簡 \\(\\sqrt{135}\\) 的結果為下列何者？",
          "options": [
            {
              "text": "\\(3\\sqrt{5}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(27\\sqrt{5}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(3\\sqrt{15}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(9\\sqrt{15}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\sqrt{135} = \\sqrt{9 \\times 15} = 3\\sqrt{15}\\)。故選 (C)。"
        },
        {
          "id": "11-exam-6",
          "source": "112會考 第十題",
          "questionText": "利用公式解可得一元二次方程式 \\(3x^2 - 11x - 1 = 0\\) 的兩解為 \\(a、b\\)，且 \\(a > b\\)，求 \\(a\\) 值為何？",
          "options": [
            {
              "text": "\\(\\frac{-1 + \\sqrt{109}}{6}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{-11 + \\sqrt{133}}{6}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{11 + \\sqrt{109}}{6}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{11 + \\sqrt{133}}{6}\\)",
              "isCorrect": true
            }
          ],
          "explanation": "\\(x = \\frac{-(-11) \\pm \\sqrt{(-11)^2 - 4(3)(-1)}}{2(3)} = \\frac{11 \\pm \\sqrt{121 + 12}}{6} = \\frac{11 \\pm \\sqrt{133}}{6}\\)。因為 \\(a > b\\)，故 \\(a = \\frac{11 + \\sqrt{133}}{6}\\)。故選 (D)。"
        },
        {
          "id": "11-exam-7",
          "source": "112會考大陸考場 第四題",
          "questionText": "若 \\(\\sqrt{a} = \\frac{1}{7}\\)，則 \\(a\\) 值為何？",
          "options": [
            {
              "text": "\\(\\frac{1}{49}\\)",
              "isCorrect": true
            },
            {
              "text": "49",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{1}{\\sqrt{7}}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\sqrt{7}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "兩邊平方得 \\(a = (\\frac{1}{7})^2 = \\frac{1}{49}\\)。故選 (A)。"
        },
        {
          "id": "11-exam-8",
          "source": "114會考 第八題",
          "questionText": "計算 \\((2\\sqrt{3} + \\sqrt{6}) \\times \\sqrt{2}\\) 的結果，與下列何者相同？",
          "options": [
            {
              "text": "\\(4\\sqrt{3}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(6\\sqrt{3}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2\\sqrt{3} + 2\\sqrt{6}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(4\\sqrt{3} + 2\\sqrt{6}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(2\\sqrt{3} \\times \\sqrt{2} + \\sqrt{6} \\times \\sqrt{2} = 2\\sqrt{6} + \\sqrt{12} = 2\\sqrt{6} + 2\\sqrt{3} = 2\\sqrt{3} + 2\\sqrt{6}\\)。故選 (C)。"
        },
        {
          "id": "11-exam-9",
          "source": "115會考 第三題",
          "questionText": "若 \\(\\sqrt{504}\\) 的最簡根式為 \\(a\\sqrt{b}\\)，則 \\(a + b\\) 之值為何？",
          "options": [
            {
              "text": "13",
              "isCorrect": false
            },
            {
              "text": "19",
              "isCorrect": false
            },
            {
              "text": "20",
              "isCorrect": true
            },
            {
              "text": "50",
              "isCorrect": false
            }
          ],
          "explanation": "\\(504 = 36 \\times 14 \\implies \\sqrt{504} = 6\\sqrt{14}\\)。\\(a = 6, b = 14 \\implies a + b = 20\\)。故選 (C)。"
        },
        {
          "id": "11-exam-10",
          "source": "115會考 第九題",
          "questionText": "已知一元二次方程式 \\(2x(x + 7) - 10(x + 7) = 0\\) 的兩根為 \\(a、b\\)，且 \\(a > b\\)，求 \\(a + 2b\\) 之值為何？",
          "options": [
            {
              "text": "-13",
              "isCorrect": false
            },
            {
              "text": "-9",
              "isCorrect": true
            },
            {
              "text": "-4",
              "isCorrect": false
            },
            {
              "text": "-3",
              "isCorrect": false
            }
          ],
          "explanation": "提出公因式 \\((x + 7)(2x - 10) = 0 \\implies x = -7\\) 或 \\(x = 5\\)。\\(a = 5, b = -7 \\implies a + 2b = 5 + 2(-7) = -9\\)。故選 (B)。"
        }
      ]
    },
    {
      "levelId": "11-practice-1",
      "levelName": "練功房 1：平方根",
      "questions": [
        {
          "id": "11-p1-1",
          "source": "105 會考第 13 題",
          "questionText": "若一正方形的面積為 20 平方公分，周長為 \\(x\\) 公分，則 \\(x\\) 的值介於下列哪兩個整數之間？",
          "options": [
            {
              "text": "16，17",
              "isCorrect": false
            },
            {
              "text": "17，18",
              "isCorrect": true
            },
            {
              "text": "18，19",
              "isCorrect": false
            },
            {
              "text": "19，20",
              "isCorrect": false
            }
          ],
          "explanation": "正方形邊長為 \\(\\sqrt{20}\\) 公分，周長 \\(x = 4\\sqrt{20} = \\sqrt{320}\\)。\\(17^2 = 289, 18^2 = 324\\)，因為 \\(289 < 320 < 324\\)，故 \\(17 < x < 18\\)。故選 (B)。"
        },
        {
          "id": "11-p1-2",
          "source": "90 基測 II 第 7 題",
          "questionText": "已知直角三角形中，兩股長的平方和等於斜邊長的平方。若一直角三角形的兩股長各為 2 公分及 3 公分，且斜邊長為 \\(a\\) 公分，則下列哪一個選項是正確的？",
          "options": [
            {
              "text": "\\(3.0 < a < 3.5\\)",
              "isCorrect": false
            },
            {
              "text": "\\(3.5 < a < 4.0\\)",
              "isCorrect": true
            },
            {
              "text": "\\(4.0 < a < 4.5\\)",
              "isCorrect": false
            },
            {
              "text": "\\(4.5 < a < 5.0\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(a = \\sqrt{2^2 + 3^2} = \\sqrt{13}\\)。\\(3.5^2 = 12.25, 4.0^2 = 16\\)，故 \\(3.5 < a < 4.0\\)。故選 (B)。",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 140 100\" class=\"w-36 h-28 mx-auto\">\n    <polygon points=\"30,20 30,80 110,80\" fill=\"#fef3c7\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n    <path d=\"M 30,70 L 40,70 L 40,80\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n    <text x=\"18\" y=\"55\" font-size=\"9\" font-weight=\"bold\">2</text>\n    <text x=\"70\" y=\"93\" font-size=\"9\" font-weight=\"bold\">3</text>\n    <text x=\"75\" y=\"45\" font-size=\"9\" font-weight=\"bold\" fill=\"#be123c\">a</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "11-p1-3",
          "source": "92 基測 I 第 10 題",
          "questionText": "下列有關 \\(\\sqrt{10}\\) 的敘述，何者不正確？",
          "options": [
            {
              "text": "\\(\\sqrt{10}\\) 是方程式 \\(x^2 = 10\\) 的一個解",
              "isCorrect": false
            },
            {
              "text": "在數線上可以找到坐標為 \\(\\sqrt{10}\\) 的點",
              "isCorrect": false
            },
            {
              "text": "\\(\\sqrt{10} = 2\\sqrt{5}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\sqrt{10} < 4\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(2\\sqrt{5} = \\sqrt{20} \\ne \\sqrt{10}\\)，故 (C) 敘述不正確。故選 (C)。"
        },
        {
          "id": "11-p1-4",
          "source": "94 基測 I 第 5 題",
          "questionText": "下列哪一個數值最接近 530 的正平方根？",
          "options": [
            {
              "text": "21",
              "isCorrect": false
            },
            {
              "text": "22",
              "isCorrect": false
            },
            {
              "text": "23",
              "isCorrect": true
            },
            {
              "text": "24",
              "isCorrect": false
            }
          ],
          "explanation": "\\(23^2 = 529\\)，最接近 530。故選 (C)。"
        },
        {
          "id": "11-p1-5",
          "source": "97 基測 I 第 15 題",
          "questionText": "\\(\\sqrt{19}\\) 的值介於下列哪兩數之間？",
          "options": [
            {
              "text": "4.2，4.3",
              "isCorrect": false
            },
            {
              "text": "4.3，4.4",
              "isCorrect": true
            },
            {
              "text": "4.4，4.5",
              "isCorrect": false
            },
            {
              "text": "4.5，4.6",
              "isCorrect": false
            }
          ],
          "explanation": "\\(4.3^2 = 18.49\\)，\\(4.4^2 = 19.36\\)。\\(18.49 < 19 < 19.36\\)，故介於 4.3 與 4.4 之間。故選 (B)。"
        },
        {
          "id": "11-p1-6",
          "source": "97 基測 II 第 12 題",
          "questionText": "若 \\(a\\) 是 200.4 的正平方根，則下列關係式何者正確？",
          "options": [
            {
              "text": "\\(14 < a < 15\\)",
              "isCorrect": true
            },
            {
              "text": "\\(20.0 < a < 20.1\\)",
              "isCorrect": false
            },
            {
              "text": "\\(200 < a < 201\\)",
              "isCorrect": false
            },
            {
              "text": "\\(40000 < a < 40401\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(14^2 = 196, 15^2 = 225\\)。\\(196 < 200.4 < 225 \\implies 14 < a < 15\\)。故選 (A)。"
        },
        {
          "id": "11-p1-7",
          "source": "98 基測 I 第 5 題",
          "questionText": "對於 \\(\\sqrt{5678}\\) 的值，下列關係式何者正確？",
          "options": [
            {
              "text": "\\(55 < \\sqrt{5678} < 60\\)",
              "isCorrect": false
            },
            {
              "text": "\\(65 < \\sqrt{5678} < 70\\)",
              "isCorrect": false
            },
            {
              "text": "\\(75 < \\sqrt{5678} < 80\\)",
              "isCorrect": true
            },
            {
              "text": "\\(85 < \\sqrt{5678} < 90\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(75^2 = 5625\\)，\\(80^2 = 6400\\)。\\(5625 < 5678 < 6400 \\implies 75 < \\sqrt{5678} < 80\\)。故選 (C)。"
        },
        {
          "id": "11-p1-8",
          "source": "98 基測 II 第 4 題",
          "questionText": "右圖的數線上有 \\(A、B、C、D\\) 四點，其中哪一點所表示的數最接近 \\(\\sqrt{13.1}\\)？",
          "options": [
            {
              "text": "A",
              "isCorrect": true
            },
            {
              "text": "B",
              "isCorrect": false
            },
            {
              "text": "C",
              "isCorrect": false
            },
            {
              "text": "D",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **估算 \\(\\sqrt{13.1}\\) 的數值**：<br>\n   因為 \\(3.6^2 = 12.96\\)，\\(3.7^2 = 13.69\\)，<br>\n   所以 \\(\\sqrt{13.1} \\approx 3.62\\)。<br>\n2. **比較數線上各點的位置**：<br>\n   - 點 \\(A\\) 在 \\(3.5\\) 處，\\(|3.62 - 3.5| = 0.12\\)。<br>\n   - 點 \\(B\\) 在約 \\(4.2\\) 處，\\(|4.2 - 3.62| = 0.58\\)。<br>\n   - 點 \\(C\\) 與點 \\(D\\) 皆大於 \\(5\\)。<br>\n   因此與 \\(\\sqrt{13.1}\\) 最接近的點為 **\\(A\\)**。<br>\n故選 (B)（或選項 [B] 對應的「A」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 310 65\" class=\"w-full max-w-md mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Number line with arrow -->\n    <line x1=\"15\" y1=\"28\" x2=\"280\" y2=\"28\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"287,28 278,24 278,32\" fill=\"#0f172a\"/>\n\n    <!-- Ticks & Labels: 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7 -->\n    <!-- 3 (x=35) -->\n    <line x1=\"35\" y1=\"22\" x2=\"35\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <text x=\"35\" y=\"50\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">3</text>\n\n    <!-- 3.5 (x=65) -->\n    <line x1=\"65\" y1=\"22\" x2=\"65\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <text x=\"65\" y=\"50\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">3.5</text>\n\n    <!-- 4 (x=95) -->\n    <line x1=\"95\" y1=\"22\" x2=\"95\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <text x=\"95\" y=\"50\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">4</text>\n\n    <!-- 4.5 (x=125) -->\n    <line x1=\"125\" y1=\"22\" x2=\"125\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <text x=\"125\" y=\"50\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">4.5</text>\n\n    <!-- 5 (x=155) -->\n    <line x1=\"155\" y1=\"22\" x2=\"155\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <text x=\"155\" y=\"50\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5</text>\n\n    <!-- 5.5 (x=185) -->\n    <line x1=\"185\" y1=\"22\" x2=\"185\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <text x=\"185\" y=\"50\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5.5</text>\n\n    <!-- 6 (x=215) -->\n    <line x1=\"215\" y1=\"22\" x2=\"215\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <text x=\"215\" y=\"50\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">6</text>\n\n    <!-- 6.5 (x=245) -->\n    <line x1=\"245\" y1=\"22\" x2=\"245\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <text x=\"245\" y=\"50\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">6.5</text>\n\n    <!-- 7 (x=275) -->\n    <line x1=\"275\" y1=\"22\" x2=\"275\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <text x=\"275\" y=\"50\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">7</text>\n\n    <!-- Points A, B, C, D -->\n    <!-- Point A (at 3.5 -> x=65) -->\n    <circle cx=\"65\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"65\" y=\"16\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">A</text>\n\n    <!-- Point B (at 4.2 -> x=107) -->\n    <circle cx=\"107\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"107\" y=\"16\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">B</text>\n\n    <!-- Point C (at 5.25 -> x=170) -->\n    <circle cx=\"170\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"170\" y=\"16\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">C</text>\n\n    <!-- Point D (at 6.5 -> x=245) -->\n    <circle cx=\"245\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"245\" y=\"16\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">D</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "11-p1-9",
          "source": "100 基測 I 第 11 題",
          "questionText": "右圖數線上有 \\(O(0)、A(2.5)、B(3.6)、C(4.7)、D(5.8)\\) 五點，根據圖中各點所表示的數，判斷 \\(\\sqrt{18}\\) 在數線上的位置會落在下列哪一線段上？",
          "options": [
            {
              "text": "\\overline{BC}",
              "isCorrect": true
            },
            {
              "text": "\\overline{OA}",
              "isCorrect": false
            },
            {
              "text": "\\overline{AB}",
              "isCorrect": false
            },
            {
              "text": "\\overline{CD}",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **估算 \\(\\sqrt{18}\\) 的近似值**：<br>\n   因為 \\(4^2 = 16\\)，\\(4.2^2 = 17.64\\)，\\(4.3^2 = 18.49\\)，<br>\n   所以 \\(4.2 < \\sqrt{18} < 4.3\\)（約等於 \\(4.24\\)）。<br>\n2. **判斷落在的線段區間**：<br>\n   觀察數線上各點的坐標：<br>\n   \\[\n   B(3.6) < \\sqrt{18} \\approx 4.24 < C(4.7)\n   \\]\n   因此 \\(\\sqrt{18}\\) 必定落在線段 **\\(\\overline{BC}\\)** 上。<br>\n故選 (C)（或「\\(\\overline{BC}\\)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 320 65\" class=\"w-full max-w-sm mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Number line with arrow -->\n    <line x1=\"15\" y1=\"28\" x2=\"295\" y2=\"28\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"302,28 293,24 293,32\" fill=\"#0f172a\"/>\n\n    <!-- Point O (0) -->\n    <circle cx=\"45\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"45\" y=\"16\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">O</text>\n    <text x=\"45\" y=\"49\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">0</text>\n\n    <!-- Point A (2.5) -->\n    <circle cx=\"132\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"132\" y=\"16\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">A</text>\n    <text x=\"132\" y=\"49\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">2.5</text>\n\n    <!-- Point B (3.6) -->\n    <circle cx=\"171\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"171\" y=\"16\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">B</text>\n    <text x=\"171\" y=\"49\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">3.6</text>\n\n    <!-- Point C (4.7) -->\n    <circle cx=\"210\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"210\" y=\"16\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">C</text>\n    <text x=\"210\" y=\"49\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">4.7</text>\n\n    <!-- Point D (5.8) -->\n    <circle cx=\"248\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"248\" y=\"16\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">D</text>\n    <text x=\"248\" y=\"49\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">5.8</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "11-p1-10",
          "source": "100 基測 II 第 9 題",
          "questionText": "下列哪一選項的值介於 0.2 與 0.3 之間？",
          "options": [
            {
              "text": "\\(\\sqrt{4.84}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\sqrt{0.484}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\sqrt{0.0484}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\sqrt{0.00484}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(0.2^2 = 0.04, 0.3^2 = 0.09\\)。\\(0.0484\\) 介於 0.04 與 0.09 之間，\\(\\sqrt{0.0484} = 0.22\\)。故選 (C)。"
        },
        {
          "id": "11-p1-11",
          "source": "103 會考第 11 題",
          "questionText": "如圖，數線上有 \\(A、B、C、D\\) 四點，根據圖中各點的位置，判斷哪一點所表示的數與 \\(11 - 2\\sqrt{39}\\) 最接近？",
          "options": [
            {
              "text": "B",
              "isCorrect": true
            },
            {
              "text": "A",
              "isCorrect": false
            },
            {
              "text": "C",
              "isCorrect": false
            },
            {
              "text": "D",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **估算 \\(2\\sqrt{39}\\) 的數值**：<br>\n   \\[\n   2\\sqrt{39} = \\sqrt{4 \\times 39} = \\sqrt{156}\n   \\]\n   因為 \\(12.4^2 = 153.76\\)，\\(12.5^2 = 156.25\\)，<br>\n   所以 \\(\\sqrt{156} \\approx 12.49\\)（約等於 \\(12.5\\)）。<br>\n2. **計算算式的值**：<br>\n   \\[\n   11 - 2\\sqrt{39} = 11 - \\sqrt{156} \\approx 11 - 12.49 = \\mathbf{-1.49}\n   \\]\n3. **比對數線上各點的位置**：<br>\n   - \\(A \\approx -2.5\\)<br>\n   - \\(B \\approx -1.5\\)<br>\n   - \\(C \\approx -0.5\\)<br>\n   - \\(D \\approx 0.5\\)<br>\n   因此 \\(-1.49\\) 與點 **\\(B\\)** 最接近。<br>\n故選 (C)（或選項 [C] 對應的「B」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 290 65\" class=\"w-full max-w-sm mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Number line with arrow -->\n    <line x1=\"15\" y1=\"28\" x2=\"265\" y2=\"28\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"272,28 263,24 263,32\" fill=\"#0f172a\"/>\n\n    <!-- Ticks and Integer Labels: -3, -2, -1, 0, 1 -->\n    <!-- -3 at x=40 -->\n    <line x1=\"40\" y1=\"22\" x2=\"40\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"40\" y=\"50\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">-3</text>\n\n    <!-- -2 at x=85 -->\n    <line x1=\"85\" y1=\"22\" x2=\"85\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"85\" y=\"50\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">-2</text>\n\n    <!-- -1 at x=130 -->\n    <line x1=\"130\" y1=\"22\" x2=\"130\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"130\" y=\"50\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">-1</text>\n\n    <!-- 0 at x=175 -->\n    <line x1=\"175\" y1=\"22\" x2=\"175\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"175\" y=\"50\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">0</text>\n\n    <!-- 1 at x=220 -->\n    <line x1=\"220\" y1=\"22\" x2=\"220\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"220\" y=\"50\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">1</text>\n\n    <!-- Points A, B, C, D -->\n    <!-- Point A (-2.5) -->\n    <circle cx=\"62.5\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"62.5\" y=\"16\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">A</text>\n\n    <!-- Point B (-1.5) -->\n    <circle cx=\"107.5\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"107.5\" y=\"16\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">B</text>\n\n    <!-- Point C (-0.5) -->\n    <circle cx=\"152.5\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"152.5\" y=\"16\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">C</text>\n\n    <!-- Point D (0.5) -->\n    <circle cx=\"197.5\" cy=\"28\" r=\"3.5\" fill=\"#0f172a\"/>\n    <text x=\"197.5\" y=\"16\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">D</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "11-p1-12",
          "source": "109 會考(補考)第 5 題",
          "questionText": "判斷 \\(\\sqrt{29.5}\\) 之值介於下列哪兩個數之間？",
          "options": [
            {
              "text": "5，5.5",
              "isCorrect": true
            },
            {
              "text": "5.5，6",
              "isCorrect": false
            },
            {
              "text": "14，14.5",
              "isCorrect": false
            },
            {
              "text": "14.5，15",
              "isCorrect": false
            }
          ],
          "explanation": "\\(5^2 = 25, 5.5^2 = 30.25\\)。\\(25 < 29.5 < 30.25 \\implies 5 < \\sqrt{29.5} < 5.5\\)。故選 (A)。"
        },
        {
          "id": "11-p1-13",
          "source": "92 基測 II 第 9 題",
          "questionText": "比較 \\(\\frac{5}{2}、\\sqrt{\\frac{5}{2}}、\\frac{5}{\\sqrt{2}}、\\frac{\\sqrt{5}}{2}\\) 四數的值，何者最大？",
          "options": [
            {
              "text": "\\(\\frac{5}{2}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\sqrt{\\frac{5}{2}}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{5}{\\sqrt{2}}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\frac{\\sqrt{5}}{2}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "平方比較：\\((\\frac{5}{2})^2 = 6.25\\)；\\((\\sqrt{\\frac{5}{2}})^2 = 2.5\\)；\\((\\frac{5}{\\sqrt{2}})^2 = \\frac{25}{2} = 12.5\\)；\\((\\frac{\\sqrt{5}}{2})^2 = 1.25\\)。最大為 \\(\\frac{5}{\\sqrt{2}}\\)。故選 (C)。"
        },
        {
          "id": "11-p1-14",
          "source": "101 基測第 4 題",
          "questionText": "已知甲、乙、丙三數，甲 \\(= 5 + \\sqrt{15}\\)，乙 \\(= 3 + \\sqrt{17}\\)，丙 \\(= 1 + \\sqrt{19}\\)，則甲、乙、丙的大小關係，下列何者正確？",
          "options": [
            {
              "text": "丙 ＜ 乙 ＜ 甲",
              "isCorrect": true
            },
            {
              "text": "乙 ＜ 甲 ＜ 丙",
              "isCorrect": false
            },
            {
              "text": "甲 ＜ 乙 ＜ 丙",
              "isCorrect": false
            },
            {
              "text": "甲 ＝ 乙 ＝ 丙",
              "isCorrect": false
            }
          ],
          "explanation": "甲 \\(= \\sqrt{25} + \\sqrt{15} \\approx 5 + 3.87 = 8.87\\)；乙 \\(= \\sqrt{9} + \\sqrt{17} \\approx 3 + 4.12 = 7.12\\)；丙 \\(= \\sqrt{1} + \\sqrt{19} \\approx 1 + 4.36 = 5.36\\)。因此 丙 ＜ 乙 ＜ 甲。故選 (A)。"
        },
        {
          "id": "11-p1-15",
          "source": "106 會考第 2 題",
          "questionText": "下列哪一個選項中的等式成立？",
          "options": [
            {
              "text": "\\(\\sqrt{2^2} = 2\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\sqrt{3^3} = 3\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\sqrt{4^4} = 4\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\sqrt{5^5} = 5\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\sqrt{2^2} = 2\\) 成立。\\(\\sqrt{3^3} = 3\\sqrt{3} \\ne 3\\)；\\(\\sqrt{4^4} = 4^2 = 16 \\ne 4\\)；\\(\\sqrt{5^5} = 25\\sqrt{5} \\ne 5\\)。故選 (A)。"
        },
        {
          "id": "11-p1-16",
          "source": "102 基測第 3 題",
          "questionText": "\\(k、m、n\\) 為三整數，若 \\(\\sqrt{135} = k\\sqrt{15}\\)，\\(\\sqrt{450} = 15\\sqrt{m}\\)，\\(\\sqrt{180} = 6\\sqrt{n}\\)，則下列有關 \\(k、m、n\\) 的大小關係，何者正確？",
          "options": [
            {
              "text": "\\(k < m = n\\)",
              "isCorrect": false
            },
            {
              "text": "\\(m = n < k\\)",
              "isCorrect": false
            },
            {
              "text": "\\(m < n < k\\)",
              "isCorrect": false
            },
            {
              "text": "\\(m < k < n\\)",
              "isCorrect": true
            }
          ],
          "explanation": "\\(\\sqrt{135} = 3\\sqrt{15} \\implies k = 3\\)；\\(\\sqrt{450} = 15\\sqrt{2} \\implies m = 2\\)；\\(\\sqrt{180} = 6\\sqrt{5} \\implies n = 5\\)。故 \\(m < k < n\\)。故選 (D)。"
        },
        {
          "id": "11-p1-17",
          "source": "104 會考第 8 題",
          "questionText": "下列哪一個選項中的等式不成立？",
          "options": [
            {
              "text": "\\(\\sqrt{3^8} = 3^4\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\sqrt{(-5)^6} = (-5)^3\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\sqrt{3^4 \\times 5^{10}} = 3^2 \\times 5^5\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\sqrt{(-3)^4 \\times (-5)^8} = (-3)^2 \\times (-5)^4\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\sqrt{(-5)^6} = \\sqrt{5^6} = 5^3 = 125\\)，而 \\((-5)^3 = -125\\)，兩者不相等。故選 (B)。"
        },
        {
          "id": "11-p1-18",
          "source": "108 會考第 5 題",
          "questionText": "若 \\(\\sqrt{44} = 2\\sqrt{a}\\)，\\(\\sqrt{54} = 3\\sqrt{b}\\)，則 \\(a + b\\) 之值為何？",
          "options": [
            {
              "text": "13",
              "isCorrect": false
            },
            {
              "text": "17",
              "isCorrect": true
            },
            {
              "text": "24",
              "isCorrect": false
            },
            {
              "text": "40",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\sqrt{44} = 2\\sqrt{11} \\implies a = 11\\)；\\(\\sqrt{54} = 3\\sqrt{6} \\implies b = 6\\)。\\(a + b = 11 + 6 = 17\\)。故選 (B)。"
        }
      ]
    },
    {
      "levelId": "11-practice-2",
      "levelName": "練功房 2：平方根的運算",
      "questions": [
        {
          "id": "11-p2-1",
          "source": "100 聯測第 4 題",
          "questionText": "計算 \\(\\sqrt{147} - \\sqrt{75} + \\sqrt{27}\\) 之值為何？",
          "options": [
            {
              "text": "\\(5\\sqrt{3}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(33\\sqrt{3}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(3\\sqrt{11}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(9\\sqrt{11}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(7\\sqrt{3} - 5\\sqrt{3} + 3\\sqrt{3} = 5\\sqrt{3}\\)。故選 (A)。"
        },
        {
          "id": "11-p2-2",
          "source": "99 基測 I 第 16 題",
          "questionText": "計算 \\(\\sqrt{1\\frac{9}{16}} + \\sqrt{4\\frac{25}{36}}\\) 之值為何？",
          "options": [
            {
              "text": "\\(2\\frac{5}{12}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(3\\frac{5}{12}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(4\\frac{7}{12}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(5\\frac{7}{12}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\sqrt{\\frac{25}{16}} + \\sqrt{\\frac{169}{36}} = \\frac{5}{4} + \\frac{13}{6} = \\frac{15 + 26}{12} = \\frac{41}{12} = 3\\frac{5}{12}\\)。故選 (B)。"
        },
        {
          "id": "11-p2-3",
          "source": "110 會考第 6 題",
          "questionText": "下列等式何者不成立？",
          "options": [
            {
              "text": "\\(4\\sqrt{3} + 2\\sqrt{3} = 6\\sqrt{3}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(4\\sqrt{3} - 2\\sqrt{3} = 2\\sqrt{3}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(4\\sqrt{3} \\times 2\\sqrt{3} = 8\\sqrt{3}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(4\\sqrt{3} \\div 2\\sqrt{3} = 2\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(4\\sqrt{3} \\times 2\\sqrt{3} = 8 \\times 3 = 24 \\ne 8\\sqrt{3}\\)。故選 (C)。"
        },
        {
          "id": "11-p2-4",
          "source": "110 會考(補考)第 6 題",
          "questionText": "算式 \\(\\sqrt{5} + \\sqrt{25} + \\sqrt{45}\\) 之值為何？",
          "options": [
            {
              "text": "\\(5\\sqrt{5}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(15\\sqrt{5}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(5 + 4\\sqrt{5}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(5 + 10\\sqrt{5}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\sqrt{5} + 5 + 3\\sqrt{5} = 5 + 4\\sqrt{5}\\)。故選 (C)。"
        },
        {
          "id": "11-p2-5",
          "source": "107 會考第 7 題",
          "questionText": "算式 \\(\\sqrt{6} \\times (\\frac{1}{\\sqrt{3}} - 1)\\) 之值為何？",
          "options": [
            {
              "text": "\\(\\sqrt{2} - \\sqrt{6}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\sqrt{2} - 1\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2 - \\sqrt{6}\\)",
              "isCorrect": false
            },
            {
              "text": "1",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\frac{\\sqrt{6}}{\\sqrt{3}} - \\sqrt{6} = \\sqrt{2} - \\sqrt{6}\\)。故選 (A)。"
        },
        {
          "id": "11-p2-6",
          "source": "90 基測 I 第 1 題",
          "questionText": "計算 \\((-\\sqrt{\\frac{5}{6}}) \\times \\sqrt{\\frac{24}{25}} \\div (-\\sqrt{\\frac{3}{5}})\\) 之後，可得下列哪一個結果？",
          "options": [
            {
              "text": "\\(-\\sqrt{\\frac{4}{3}}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{\\sqrt{4}}{\\sqrt{3}}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(-\\frac{\\sqrt{4}}{3}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{\\sqrt{4}}{3}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "負負得正：\\(\\sqrt{\\frac{5}{6} \\times \\frac{24}{25} \\times \\frac{5}{3}} = \\sqrt{\\frac{4}{3}} = \\frac{\\sqrt{4}}{\\sqrt{3}}\\)。故選 (B)。"
        },
        {
          "id": "11-p2-7",
          "source": "100 基測 I 第 17 題",
          "questionText": "計算 \\(\\frac{\\sqrt{9}}{\\sqrt{12}} \\div \\frac{\\sqrt{54}}{\\sqrt{12}} \\times \\frac{\\sqrt{3}}{\\sqrt{6}}\\) 之值為何？",
          "options": [
            {
              "text": "\\(\\frac{\\sqrt{3}}{12}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{\\sqrt{3}}{6}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\frac{\\sqrt{3}}{3}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{3\\sqrt{3}}{4}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\frac{3}{\\sqrt{54}} \\times \\frac{\\sqrt{3}}{\\sqrt{6}} = \\frac{3\\sqrt{3}}{\\sqrt{324}} = \\frac{3\\sqrt{3}}{18} = \\frac{\\sqrt{3}}{6}\\)。故選 (B)。"
        },
        {
          "id": "11-p2-8",
          "source": "99 基測 II 第 27 題",
          "questionText": "下列選項中表示的數，哪一個不是整數？",
          "options": [
            {
              "text": "\\(\\sqrt{98} + \\sqrt{2}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\sqrt{98} \\times \\sqrt{2}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\sqrt{196} - \\sqrt{4}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\sqrt{196} \\div \\sqrt{4}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\sqrt{98} + \\sqrt{2} = 7\\sqrt{2} + \\sqrt{2} = 8\\sqrt{2}\\) 為無理數（非整數）。故選 (A)。"
        },
        {
          "id": "11-p2-9",
          "source": "102 基測第 10 題",
          "questionText": "\\(\\sqrt{15} \\times \\sqrt{40}\\) 之值會介於下列哪兩個整數之間？",
          "options": [
            {
              "text": "22、23",
              "isCorrect": false
            },
            {
              "text": "23、24",
              "isCorrect": false
            },
            {
              "text": "24、25",
              "isCorrect": true
            },
            {
              "text": "25、26",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\sqrt{15 \\times 40} = \\sqrt{600}\\)。\\(24^2 = 576, 25^2 = 625 \\implies 24 < \\sqrt{600} < 25\\)。故選 (C)。"
        },
        {
          "id": "11-p2-10",
          "source": "103 會考第 1 題",
          "questionText": "算式 \\((\\sqrt{6} + \\sqrt{10} \\times \\sqrt{15}) \\times \\sqrt{3}\\) 之值為何？",
          "options": [
            {
              "text": "\\(2\\sqrt{42}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(12\\sqrt{5}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(12\\sqrt{3}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(18\\sqrt{2}\\)",
              "isCorrect": true
            }
          ],
          "explanation": "\\((\\sqrt{6} + \\sqrt{150}) \\times \\sqrt{3} = (\\sqrt{6} + 5\\sqrt{6}) \\times \\sqrt{3} = 6\\sqrt{6} \\times \\sqrt{3} = 6\\sqrt{18} = 18\\sqrt{2}\\)。故選 (D)。"
        },
        {
          "id": "11-p2-11",
          "source": "109 會考第 4 題",
          "questionText": "算式 \\(\\sqrt{2} \\times (\\sqrt{48} - \\sqrt{12})\\) 之值為何？",
          "options": [
            {
              "text": "\\(6\\sqrt{2}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2\\sqrt{6}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(2\\sqrt{21}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(4\\sqrt{6} - 2\\sqrt{3}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\sqrt{2} \\times (4\\sqrt{3} - 2\\sqrt{3}) = \\sqrt{2} \\times 2\\sqrt{3} = 2\\sqrt{6}\\)。故選 (B)。"
        }
      ]
    },
    {
      "levelId": "11-practice-3",
      "levelName": "練功房 3：畢氏定理",
      "questions": [
        {
          "id": "11-p3-1",
          "source": "91 基測 II 第 22 題",
          "questionText": "如圖，\\(ABCD\\) 為一四邊形，\\(\\angle A = \\angle C = 90^\\circ\\)，\\(\\overline{BC} = \\overline{CD} = 5\\)，\\(\\overline{AD} = 2\\)，\\(\\overline{AB}\\) 的長會落在下列哪一個範圍內？",
          "options": [
            {
              "text": "6 < \\overline{AB} < 7",
              "isCorrect": true
            },
            {
              "text": "5 < \\overline{AB} < 6",
              "isCorrect": false
            },
            {
              "text": "7 < \\overline{AB} < 8",
              "isCorrect": false
            },
            {
              "text": "8 < \\overline{AB} < 9",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **連接對角線 \\(\\overline{BD}\\)**：<br>\n   在直角 \\(\\triangle BCD\\) 中（\\(\\angle C = 90^\\circ\\)）：<br>\n   \\[\n   \\overline{BD}^2 = \\overline{BC}^2 + \\overline{CD}^2 = 5^2 + 5^2 = 25 + 25 = 50\n   \\]\n2. **在直角 \\(\\triangle ABD\\) 中求 \\(\\overline{AB}\\)**：<br>\n   已知 \\(\\angle A = 90^\\circ\\)，斜邊為 \\(\\overline{BD}\\)：<br>\n   \\[\n   \\overline{AB}^2 + \\overline{AD}^2 = \\overline{BD}^2\n   \\]\n   \\[\n   \\overline{AB}^2 + 2^2 = 50 \\implies \\overline{AB}^2 = 50 - 4 = 46\n   \\]\n   \\[\n   \\overline{AB} = \\sqrt{46}\n   \\]\n3. **估算 \\(\\overline{AB}\\) 的範圍**：<br>\n   因為 \\(6^2 = 36 < 46 < 7^2 = 49\\)，所以：<br>\n   \\[\n   \\mathbf{6 < \\overline{AB} < 7}\n   \\]\n故選 (A)（或「\\(6 < \\overline{AB} < 7\\)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 190 170\" class=\"w-48 h-44 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Quadrilateral ABCD -->\n    <polygon points=\"109,32 140,50 140,140 50,140\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Right angle at C(140, 140) -->\n    <polyline points=\"140,131 131,131 131,140\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <!-- Right angle at A(109, 32) -->\n    <polyline points=\"116,36 112,43 105,39\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <!-- Vertex Labels -->\n    <!-- A -->\n    <text x=\"105\" y=\"22\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">A</text>\n\n    <!-- D -->\n    <text x=\"152\" y=\"50\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">D</text>\n\n    <!-- C -->\n    <text x=\"152\" y=\"146\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">C</text>\n\n    <!-- B -->\n    <text x=\"36\" y=\"146\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"end\">B</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "11-p3-2",
          "source": "95 基測 II 第 10 題",
          "questionText": "如圖，\\(\\overline{AB} \\perp \\overline{BC}\\)，\\(\\overline{AD} \\perp \\overline{CD}\\)，且 \\(\\overline{AB} = 7\\)，\\(\\overline{BC} = a\\)，\\(\\overline{CD} = b\\)，\\(\\overline{AD} = 9\\)，求 \\((a + b)(a - b) = ?\\)",
          "options": [
            {
              "text": "32",
              "isCorrect": true
            },
            {
              "text": "16",
              "isCorrect": false
            },
            {
              "text": "63",
              "isCorrect": false
            },
            {
              "text": "130",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **連接共用斜邊 \\(\\overline{AC}\\)**：<br>\n   - 在直角 \\(\\triangle ABC\\) 中（\\(\\angle B = 90^\\circ\\)）：<br>\n     \\[\n     \\overline{AC}^2 = \\overline{AB}^2 + \\overline{BC}^2 = 7^2 + a^2 = 49 + a^2\n     \\]\n   - 在直角 \\(\\triangle ADC\\) 中（\\(\\angle D = 90^\\circ\\)）：<br>\n     \\[\n     \\overline{AC}^2 = \\overline{AD}^2 + \\overline{CD}^2 = 9^2 + b^2 = 81 + b^2\n     \\]\n2. **利用畢氏定理列等式與平方差公式**：<br>\n   \\[\n   49 + a^2 = 81 + b^2 \\implies a^2 - b^2 = 81 - 49 = 32\n   \\]\n   根據平方差公式：<br>\n   \\[\n   (a + b)(a - b) = a^2 - b^2 = \\mathbf{32}\n   \\]\n故選 (C)（或選項 [C] 對應的「32」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 230 175\" class=\"w-56 h-44 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Quadrilateral ABCD -->\n    <polygon points=\"45,30 58,140 170,125 182,65\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Right angle at B -->\n    <polyline points=\"57,131 66,130 67,139\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <!-- Right angle at D -->\n    <polyline points=\"173,63 171.5,71.5 180,74\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <!-- Vertex Labels -->\n    <text x=\"36\" y=\"28\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">A</text>\n    <text x=\"46\" y=\"156\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">B</text>\n    <text x=\"178\" y=\"140\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">C</text>\n    <text x=\"194\" y=\"65\" font-size=\"15\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">D</text>\n\n    <!-- Side Length Labels -->\n    <text x=\"38\" y=\"88\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">7</text>\n    <text x=\"120\" y=\"26\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">9</text>\n    <text x=\"114\" y=\"152\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">a</text>\n    <text x=\"190\" y=\"100\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">b</text>\n  </svg>\n</div>\n"
        },
        {
          "id": "11-p3-3",
          "source": "94 基測 I 第 17 題",
          "questionText": "某車由甲地等速前往丁地：自甲向東直行 8 分鐘至乙後，朝東偏南直行 8 分鐘至丙，左轉 90 度直行 15 分鐘至丁。若此車由甲地以原來的速率向東直行可到達丁地，則此車程需多少分鐘？",
          "options": [
            {
              "text": "25",
              "isCorrect": true
            },
            {
              "text": "19.5",
              "isCorrect": false
            },
            {
              "text": "28",
              "isCorrect": false
            },
            {
              "text": "24",
              "isCorrect": false
            }
          ],
          "explanation": "\n因車輛維持等速行駛，可行駛的「分鐘數」直接代表「距離比例」：<br>\n1. **分析直角 \\(\\triangle \\text{乙丙丁}\\)**：<br>\n   - \\(\\overline{\\text{乙丙}} = 8\\) 分鐘<br>\n   - \\(\\overline{\\text{丙丁}} = 15\\) 分鐘<br>\n   - 於丙處左轉 \\(90^\\circ\\)，故 \\(\\angle \\text{乙丙丁} = 90^\\circ\\)<br>\n   由畢氏定理可得斜邊 \\(\\overline{\\text{乙丁}}\\)：<br>\n   \\[\n   \\overline{\\text{乙丁}} = \\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = \\sqrt{289} = \\mathbf{17}\\text{ 分鐘}\n   \\]\n2. **由甲地直接向東直行至丁地**：<br>\n   已知「甲 \\(\\to\\) 乙」為向東直行，且「甲 \\(\\to\\) 丁」亦為向東直行，表示甲、乙、丁三點共線：<br>\n   \\[\n   \\overline{\\text{甲丁}} = \\overline{\\text{甲乙}} + \\overline{\\text{乙丁}} = 8 + 17 = \\mathbf{25}\\text{ 分鐘}\n   \\]\n故選 (B)（或選項 [B] 對應的「25」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 310 145\" class=\"w-full max-w-sm mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Path 甲 -> 乙 -> 丙 -> 丁 -->\n    <polyline points=\"31,55 95,55 125.1,111.5 231,55\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Right angle at 丙 -->\n    <polyline points=\"121.3,104.5 128.3,100.7 132.1,107.7\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n\n    <!-- Points -->\n    <circle cx=\"31\" cy=\"55\" r=\"3\" fill=\"#0f172a\"/>\n    <circle cx=\"95\" cy=\"55\" r=\"3\" fill=\"#0f172a\"/>\n    <circle cx=\"125.1\" cy=\"111.5\" r=\"3\" fill=\"#0f172a\"/>\n    <circle cx=\"231\" cy=\"55\" r=\"3\" fill=\"#0f172a\"/>\n\n    <!-- Labels -->\n    <text x=\"31\" y=\"42\" font-size=\"16\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">甲</text>\n    <text x=\"95\" y=\"42\" font-size=\"16\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">乙</text>\n    <text x=\"125\" y=\"132\" font-size=\"16\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">丙</text>\n    <text x=\"247\" y=\"60\" font-size=\"16\" font-weight=\"bold\" fill=\"#0f172a\">丁</text>\n\n    <!-- Compass (North Arrow) -->\n    <g transform=\"translate(285, 30)\">\n      <line x1=\"0\" y1=\"55\" x2=\"0\" y2=\"15\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n      <polygon points=\"0,8 -4,18 4,18\" fill=\"#0f172a\"/>\n      <line x1=\"-5\" y1=\"40\" x2=\"5\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <text x=\"0\" y=\"4\" font-size=\"14\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">N</text>\n    </g>\n  </svg>\n</div>\n"
        },
        {
          "id": "11-p3-4",
          "source": "103 會考第 3 題",
          "questionText": "梯形 \\(ABCD\\) 中，\\(\\overline{AD} // \\overline{BC}\\)，\\(E\\) 點在 \\(\\overline{BC}\\) 上，且 \\(\\overline{AE} \\perp \\overline{BC}\\)。若 \\(\\overline{AB} = 10\\)，\\(\\overline{BE} = 8\\)，\\(\\overline{DE} = 6\\sqrt{3}\\)，則 \\(\\overline{AD}\\) 的長度為何？",
          "options": [
            {
              "text": "6\\sqrt{2}",
              "isCorrect": true
            },
            {
              "text": "6\\sqrt{3}",
              "isCorrect": false
            },
            {
              "text": "9",
              "isCorrect": false
            },
            {
              "text": "8",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **在直角 \\(\\triangle ABE\\) 中求高 \\(\\overline{AE}\\)**：<br>\n   已知 \\(\\overline{AE} \\perp \\overline{BC}\\)，\\(\\overline{AB} = 10\\)，\\(\\overline{BE} = 8\\)：<br>\n   \\[\n   \\overline{AE} = \\sqrt{\\overline{AB}^2 - \\overline{BE}^2} = \\sqrt{10^2 - 8^2} = \\sqrt{100 - 64} = \\sqrt{36} = \\mathbf{6}\n   \\]\n2. **在直角 \\(\\triangle ADE\\) 中求 \\(\\overline{AD}\\)**：<br>\n   因為 \\(\\overline{AD} // \\overline{BC}\\) 且 \\(\\overline{AE} \\perp \\overline{BC}\\)，所以 \\(\\overline{AE} \\perp \\overline{AD}\\)（\\(\\angle DAE = 90^\\circ\\)）。<br>\n   在直角 \\(\\triangle ADE\\) 中，斜邊為 \\(\\overline{DE} = 6\\sqrt{3}\\)，股為 \\(\\overline{AE} = 6\\)：<br>\n   \\[\n   \\overline{AD} = \\sqrt{\\overline{DE}^2 - \\overline{AE}^2} = \\sqrt{(6\\sqrt{3})^2 - 6^2}\n   \\]\n   \\[\n   = \\sqrt{108 - 36} = \\sqrt{72} = \\mathbf{6\\sqrt{2}}\n   \\]\n故選 (C)（或選項 [C] 對應的「\\(6\\sqrt{2}\\)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 230 150\" class=\"w-56 h-40 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Trapezoid ABCD outer frame -->\n    <polygon points=\"90,38 175,38 208,98 12,98\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Altitude AE -->\n    <line x1=\"90\" y1=\"38\" x2=\"90\" y2=\"98\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n\n    <!-- Segment DE -->\n    <line x1=\"175\" y1=\"38\" x2=\"90\" y2=\"98\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n\n    <!-- Right angle mark at E -->\n    <polyline points=\"82,98 82,90 90,90\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.3\"/>\n\n    <!-- Vertex Labels -->\n    <text x=\"90\" y=\"28\" font-size=\"16\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">A</text>\n    <text x=\"175\" y=\"28\" font-size=\"16\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">D</text>\n    <text x=\"4\" y=\"104\" font-size=\"16\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">B</text>\n    <text x=\"90\" y=\"116\" font-size=\"16\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">E</text>\n    <text x=\"214\" y=\"104\" font-size=\"16\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\">C</text>\n\n    <!-- Bottom Caption -->\n    <text x=\"110\" y=\"140\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 ( 一 )</text>\n  </svg>\n</div>\n"
        }
      ]
    },
    {
      "levelId": "11-practice-4",
      "levelName": "練功房 4：解一元二次方程式",
      "questions": [
        {
          "id": "11-p4-1",
          "source": "94 基測 I 第 7 題",
          "questionText": "若 \\(a、b\\) 為方程式 \\(x(3x + 7) = 0\\) 的兩根，且 \\(a > b\\)，則 \\(b - a = ?\\)",
          "options": [
            {
              "text": "\\(\\frac{7}{3}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{3}{7}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(-\\frac{7}{3}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(-\\frac{3}{7}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(x = 0\\) 或 \\(x = -\\frac{7}{3}\\)。\\(a = 0, b = -\\frac{7}{3} \\implies b - a = -\\frac{7}{3} - 0 = -\\frac{7}{3}\\)。故選 (C)。"
        },
        {
          "id": "11-p4-2",
          "source": "95 基測 II 第 14 題",
          "questionText": "已知方程式 \\((\\frac{x}{3} - 1)(x + 2) = 0\\) 的兩根為 \\(a、b\\)，其中 \\(a > b\\)，則下列哪一個選項是正確的？",
          "options": [
            {
              "text": "\\(3a = -6\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2b = 6\\)",
              "isCorrect": false
            },
            {
              "text": "\\(a + b = 1\\)",
              "isCorrect": true
            },
            {
              "text": "\\(a - b = -1\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(x = 3\\) 或 \\(x = -2\\)。\\(a = 3, b = -2 \\implies a + b = 3 + (-2) = 1\\)。故選 (C)。"
        },
        {
          "id": "11-p4-3",
          "source": "93 基測 I 第 5 題",
          "questionText": "\\(x = 2\\) 不是下列哪一個方程式的解？",
          "options": [
            {
              "text": "\\(3(x - 2) = 0\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2x^2 - 3x = 2\\)",
              "isCorrect": false
            },
            {
              "text": "\\((x - 2)(x + 2) = 0\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x^2 - x + 2 = 0\\)",
              "isCorrect": true
            }
          ],
          "explanation": "將 \\(x = 2\\) 代入 (D)：\\(2^2 - 2 + 2 = 4 \\ne 0\\)，等式不成立。故選 (D)。"
        },
        {
          "id": "11-p4-4",
          "source": "91 基測 I 第 13 題",
          "questionText": "對於方程式 \\((2x + 5)(x + 1) = (3x - 2)(x + 1)\\) 根的敘述，下列何者正確？",
          "options": [
            {
              "text": "方程式只有一根，而且這個根是正數",
              "isCorrect": false
            },
            {
              "text": "方程式有兩根，而且兩根的正、負號相同",
              "isCorrect": false
            },
            {
              "text": "方程式一根為正數，一根為負數",
              "isCorrect": true
            },
            {
              "text": "方程式無解",
              "isCorrect": false
            }
          ],
          "explanation": "\\((x + 1)(2x + 5 - 3x + 2) = 0 \\implies (x + 1)(-x + 7) = 0 \\implies x = -1\\) 或 \\(x = 7\\)。一正一負。故選 (C)。"
        },
        {
          "id": "11-p4-5",
          "source": "96 基測 I 第 8 題",
          "questionText": "下列何者為一元二次方程式 \\((2x + 3)(x + 1) = (x + 1)(x + 3)\\) 的解？",
          "options": [
            {
              "text": "\\(x = 0\\) 或 \\(x = -1\\)",
              "isCorrect": true
            },
            {
              "text": "\\(x = -1\\) 或 \\(x = -3\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x = -\\frac{3}{2}\\) 或 \\(x = -1\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x = -3\\) 或 \\(x = -\\frac{3}{2}\\) 或 \\(x = -1\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\((x + 1)(2x + 3 - x - 3) = 0 \\implies x(x + 1) = 0 \\implies x = 0\\) 或 \\(x = -1\\)。故選 (A)。"
        },
        {
          "id": "11-p4-6",
          "source": "107 會考第 8 題",
          "questionText": "若一元二次方程式 \\(x^2 - 8x - 3 \\times 11 = 0\\) 的兩根為 \\(a、b\\)，且 \\(a > b\\)，則 \\(a - 2b\\) 之值為何？",
          "options": [
            {
              "text": "-25",
              "isCorrect": false
            },
            {
              "text": "-19",
              "isCorrect": false
            },
            {
              "text": "5",
              "isCorrect": false
            },
            {
              "text": "17",
              "isCorrect": true
            }
          ],
          "explanation": "\\(x^2 - 8x - 33 = (x - 11)(x + 3) = 0 \\implies a = 11, b = -3\\)。\\(a - 2b = 11 - 2(-3) = 17\\)。故選 (D)。"
        },
        {
          "id": "11-p4-7",
          "source": "95 基測 I 第 12 題",
          "questionText": "下列哪一個選項為方程式 \\(4x^2 - 16x + 15 = 0\\) 的兩根？",
          "options": [
            {
              "text": "\\(\\frac{3}{2}、\\frac{5}{2}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\frac{3}{2}、-\\frac{5}{2}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(-\\frac{3}{2}、\\frac{5}{2}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(-\\frac{3}{2}、-\\frac{5}{2}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\((2x - 3)(2x - 5) = 0 \\implies x = \\frac{3}{2}\\) 或 \\(x = \\frac{5}{2}\\)。故選 (A)。"
        },
        {
          "id": "11-p4-8",
          "source": "98 基測 I 第 16 題",
          "questionText": "若 \\(a、b\\) 為方程式 \\(x^2 - 4(x + 1) = 1\\) 的兩根，且 \\(a > b\\)，則 \\(\\frac{a}{b} = ?\\)",
          "options": [
            {
              "text": "-5",
              "isCorrect": true
            },
            {
              "text": "-4",
              "isCorrect": false
            },
            {
              "text": "1",
              "isCorrect": false
            },
            {
              "text": "3",
              "isCorrect": false
            }
          ],
          "explanation": "\\(x^2 - 4x - 5 = 0 \\implies (x - 5)(x + 1) = 0 \\implies a = 5, b = -1\\)。\\(\\frac{a}{b} = \\frac{5}{-1} = -5\\)。故選 (A)。"
        }
      ]
    },
    {
      "levelId": "11-practice-5",
      "levelName": "練功房 5：配方法與公式解",
      "questions": [
        {
          "id": "11-p5-1",
          "source": "109 會考第 10 題",
          "questionText": "若一元二次方程式 \\(5(x - 4)^2 = 125\\) 的解為 \\(a、b\\)，且 \\(a > b\\)，則 \\(2a + b\\) 之值為何？",
          "options": [
            {
              "text": "-7",
              "isCorrect": false
            },
            {
              "text": "-1",
              "isCorrect": false
            },
            {
              "text": "11",
              "isCorrect": false
            },
            {
              "text": "17",
              "isCorrect": true
            }
          ],
          "explanation": "\\((x - 4)^2 = 25 \\implies x - 4 = \\pm 5 \\implies x = 9\\) 或 \\(x = -1\\)。\\(a = 9, b = -1 \\implies 2a + b = 2(9) + (-1) = 17\\)。故選 (D)。"
        },
        {
          "id": "11-p5-2",
          "source": "99 基測 I 第 26 題",
          "questionText": "若 \\(a\\) 為方程式 \\((x - \\sqrt{17})^2 = 100\\) 的一根，\\(b\\) 為方程式 \\((y - 4)^2 = 17\\) 的一根，且 \\(a、b\\) 都是正數，則 \\(a - b\\) 之值為何？",
          "options": [
            {
              "text": "5",
              "isCorrect": false
            },
            {
              "text": "6",
              "isCorrect": true
            },
            {
              "text": "\\(\\sqrt{83}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(10 - \\sqrt{17}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(a = \\sqrt{17} + 10\\)，\\(b = 4 + \\sqrt{17}\\)。\\(a - b = (\\sqrt{17} + 10) - (4 + \\sqrt{17}) = 6\\)。故選 (B)。"
        },
        {
          "id": "11-p5-3",
          "source": "104 會考第 14 題",
          "questionText": "判斷一元二次方程式 \\(x^2 - 8x - a = 0\\) 中的 \\(a\\) 為下列哪一個數時，可使得此方程式的兩根均為整數？",
          "options": [
            {
              "text": "12",
              "isCorrect": false
            },
            {
              "text": "16",
              "isCorrect": false
            },
            {
              "text": "20",
              "isCorrect": true
            },
            {
              "text": "24",
              "isCorrect": false
            }
          ],
          "explanation": "判別式 \\(D = (-8)^2 - 4(1)(-a) = 64 + 4a = 4(16 + a)\\) 必須為完全平方數。當 \\(a = 20\\) 時，\\(16 + 20 = 36 = 6^2\\)，\\(D = 4 \\times 36 = 144 = 12^2\\)，兩根為整數。故選 (C)。"
        },
        {
          "id": "11-p5-4",
          "source": "109 會考補考第 12 題",
          "questionText": "一元二次方程式 \\(x^2 + 5x = 0\\) 可配方成 \\((x + a)^2 = b\\) 的形式，其中 \\(a、b\\) 為兩數，求 \\(a + b\\) 之值為何？",
          "options": [
            {
              "text": "\\(-\\frac{15}{4}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{35}{4}\\)",
              "isCorrect": true
            },
            {
              "text": "0",
              "isCorrect": false
            },
            {
              "text": "5",
              "isCorrect": false
            }
          ],
          "explanation": "\\(x^2 + 5x + (\\frac{5}{2})^2 = \\frac{25}{4} \\implies (x + \\frac{5}{2})^2 = \\frac{25}{4}\\)。\\(a = \\frac{5}{2}, b = \\frac{25}{4} \\implies a + b = \\frac{10}{4} + \\frac{25}{4} = \\frac{35}{4}\\)。故選 (B)。"
        },
        {
          "id": "11-p5-5",
          "source": "96 基測 I 第 17 題",
          "questionText": "將一元二次方程式 \\(x^2 - 6x - 5 = 0\\) 化成 \\((x + a)^2 = b\\) 的型式，則 \\(b = ?\\)",
          "options": [
            {
              "text": "-4",
              "isCorrect": false
            },
            {
              "text": "4",
              "isCorrect": false
            },
            {
              "text": "-14",
              "isCorrect": false
            },
            {
              "text": "14",
              "isCorrect": true
            }
          ],
          "explanation": "\\(x^2 - 6x + 9 = 5 + 9 \\implies (x - 3)^2 = 14\\)，故 \\(b = 14\\)。故選 (D)。"
        },
        {
          "id": "11-p5-6",
          "source": "92 基測 II 第 15 題",
          "questionText": "若一元二次方程式 \\(x^2 - 2x - 323 = 0\\) 的兩根為 \\(a、b\\)，且 \\(a > b\\)，則 \\(2a + b = ?\\)",
          "options": [
            {
              "text": "-53",
              "isCorrect": false
            },
            {
              "text": "15",
              "isCorrect": false
            },
            {
              "text": "55",
              "isCorrect": false
            },
            {
              "text": "21",
              "isCorrect": true
            }
          ],
          "explanation": "\\((x - 1)^2 = 324 = 18^2 \\implies x = 1 \\pm 18 \\implies a = 19, b = -17\\)。\\(2a + b = 38 - 17 = 21\\)。故選 (D)。"
        },
        {
          "id": "11-p5-7",
          "source": "94 基測 II 第 12 題",
          "questionText": "已知 \\(x^2 - 6x + b = 0\\) 可配方成 \\((x - a)^2 = 7\\) 的形式，請問 \\(x^2 - 6x + b = 2\\) 可配方成下列何種形式？",
          "options": [
            {
              "text": "\\((x - a)^2 = 5\\)",
              "isCorrect": false
            },
            {
              "text": "\\((x - a)^2 = 9\\)",
              "isCorrect": true
            },
            {
              "text": "\\((x - a + 2)^2 = 9\\)",
              "isCorrect": false
            },
            {
              "text": "\\((x - a + 2)^2 = 5\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(x^2 - 6x + b = (x - a)^2 - 7\\)。將等式右邊換成 2：\\((x - a)^2 - 7 = 2 \\implies (x - a)^2 = 9\\)。故選 (B)。"
        },
        {
          "id": "11-p5-8",
          "source": "95 基測 II 第 18 題",
          "questionText": "已知方程式 \\(x^2 - 5625 = 0\\) 的兩根為 \\(\\pm 75\\)，則下列何者可為方程式 \\(x^2 + 6x - 5616 = 0\\) 的解？",
          "options": [
            {
              "text": "x = 69",
              "isCorrect": false
            },
            {
              "text": "x = 72",
              "isCorrect": true
            },
            {
              "text": "x = 77",
              "isCorrect": false
            },
            {
              "text": "x = 81",
              "isCorrect": false
            }
          ],
          "explanation": "\\(x^2 + 6x - 5616 = (x + 3)^2 - 9 - 5616 = (x + 3)^2 - 5625 = 0 \\implies x + 3 = \\pm 75 \\implies x = 72\\) 或 \\(-78\\)。故選 (B)。"
        },
        {
          "id": "11-p5-9",
          "source": "106 會考第 12 題",
          "questionText": "一元二次方程式 \\(x^2 - 8x = 48\\) 可表示成 \\((x - a)^2 = 48 + b\\) 的形式，其中 \\(a、b\\) 為整數。求 \\(a + b\\) 之值為何？",
          "options": [
            {
              "text": "20",
              "isCorrect": true
            },
            {
              "text": "12",
              "isCorrect": false
            },
            {
              "text": "-12",
              "isCorrect": false
            },
            {
              "text": "-20",
              "isCorrect": false
            }
          ],
          "explanation": "\\(x^2 - 8x + 16 = 48 + 16 \\implies (x - 4)^2 = 48 + 16\\)。\\(a = 4, b = 16 \\implies a + b = 20\\)。故選 (A)。"
        },
        {
          "id": "11-p5-10",
          "source": "110 會考補考第 4 題",
          "questionText": "下列哪一個一元二次方程式有重根（兩根相等）？",
          "options": [
            {
              "text": "\\(x^2 + 4x + 1 = 0\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x^2 + 4x + 2 = 0\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x^2 + 4x + 3 = 0\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x^2 + 4x + 4 = 0\\)",
              "isCorrect": true
            }
          ],
          "explanation": "\\(x^2 + 4x + 4 = (x + 2)^2 = 0 \\implies x = -2\\)（重根）。判別式 \\(D = 16 - 16 = 0\\)。故選 (D)。"
        },
        {
          "id": "11-p5-11",
          "source": "會考模擬練習 11",
          "questionText": "下列何者沒有實數解？",
          "options": [
            {
              "text": "\\(-x^2 + 2x + 3 = 0\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x^2 - 4x + 1 = 0\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x^2 - \\sqrt{3}x + 2 = 0\\)",
              "isCorrect": true
            },
            {
              "text": "\\(x^2 - 5 = 0\\)",
              "isCorrect": false
            }
          ],
          "explanation": "(C) 的判別式 \\(D = (-\\sqrt{3})^2 - 4(1)(2) = 3 - 8 = -5 < 0\\)，沒有實數解。故選 (C)。"
        },
        {
          "id": "11-p5-12",
          "source": "會考模擬練習 12",
          "questionText": "下列哪些方程式無解？",
          "options": [
            {
              "text": "\\(2x^2 + 4x = 3\\)",
              "isCorrect": false
            },
            {
              "text": "\\(-2x^2 + 5x = 3\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2x^2 + 4x + 3 = 0\\)",
              "isCorrect": true
            },
            {
              "text": "\\((x + 1)^2 = 5\\)",
              "isCorrect": false
            }
          ],
          "explanation": "(C) 判別式 \\(D = 4^2 - 4(2)(3) = 16 - 24 = -8 < 0\\)，無實數解。故選 (C)。"
        }
      ]
    },
    {
      "levelId": "11-practice-6",
      "levelName": "練功房 6：應用問題",
      "questions": [
        {
          "id": "11-p6-1",
          "source": "97 基測 II 第 1 題",
          "questionText": "阿信帶 500 元去買每本 \\(x\\) 元的作業簿，買 \\((x + 2)\\) 本，並找回 17 元。依題意可列出下列哪一個方程式？",
          "options": [
            {
              "text": "\\(x(x + 2) = 500 - 17\\)",
              "isCorrect": true
            },
            {
              "text": "\\(x(x - 2) = 500 + 17\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x(x + 2) = 500 + 17\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x(x - 2) = 500 - 17\\)",
              "isCorrect": false
            }
          ],
          "explanation": "購買花費為 \\(x(x + 2)\\) 元，花費等於總額減找回金額：\\(x(x + 2) = 500 - 17\\)。故選 (A)。"
        },
        {
          "id": "11-p6-2",
          "source": "90 基測 II 第 19 題",
          "questionText": "小傑用長為 \\(x\\) 公分的竹筷去量一張長方形的紙，發現紙的長度比竹筷的兩倍長少 1 公分，寬比竹筷長多 2 公分。已知紙的面積為 3000 平方公分，依題意下列哪一個一元二次方程式是正確的？",
          "options": [
            {
              "text": "\\((x - 2)(2x + 1) = 3000\\)",
              "isCorrect": false
            },
            {
              "text": "\\((x + 2)(2x - 1) + 3000 = 0\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2x^2 - 3x = 3002\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2x^2 + 3x - 3002 = 0\\)",
              "isCorrect": true
            }
          ],
          "explanation": "長度為 \\(2x - 1\\)，寬度為 \\(x + 2\\)。面積 \\(= (2x - 1)(x + 2) = 2x^2 + 3x - 2 = 3000 \\implies 2x^2 + 3x - 3002 = 0\\)。故選 (D)。"
        },
        {
          "id": "11-p6-3",
          "source": "91 基測 II 第 16 題",
          "questionText": "小風想用一個遊戲的方法問出兩位朋友的年齡。他說：「將你的年齡，先減 5，再平方，最後加上 25。所出現的數字將會是你今天的幸運數字喔！」阿珠說：「我是 89 耶！」阿花說：「我的是 146！」若阿珠的年齡是 \\(a\\)，阿花的年齡是 \\(b\\)，則 \\(a + b\\) 的值會落在下列哪一個範圍內？",
          "options": [
            {
              "text": "\\(18 \\le a + b < 21\\)",
              "isCorrect": false
            },
            {
              "text": "\\(21 \\le a + b < 24\\)",
              "isCorrect": false
            },
            {
              "text": "\\(24 \\le a + b < 27\\)",
              "isCorrect": false
            },
            {
              "text": "\\(27 \\le a + b < 30\\)",
              "isCorrect": true
            }
          ],
          "explanation": "阿珠：\\((a - 5)^2 + 25 = 89 \\implies (a - 5)^2 = 64 \\implies a - 5 = 8 \\implies a = 13\\)。阿花：\\((b - 5)^2 + 25 = 146 \\implies (b - 5)^2 = 121 \\implies b - 5 = 11 \\implies b = 16\\)。\\(a + b = 13 + 16 = 29\\)，落在 \\(27 \\le a + b < 30\\) 內。故選 (D)。"
        }
      ]
    }
  ]
};