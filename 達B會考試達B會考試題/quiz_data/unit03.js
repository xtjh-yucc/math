module.exports = {
  "unitId": "03",
  "unitName": "03-指數與科學記號",
  "bookInfo": "第一冊第 1 章",
  "novelTheme": "射鵰英雄傳 (南宋·降龍十八掌·九陰真經)",
  "levels": [
    {
      "levelId": "03-exam",
      "levelName": "歷屆會考精選",
      "questions": [
        {
          "id": "03-exam-1",
          "source": "112會考 第1題",
          "questionText": "算式 \\((-3)^3\\) 之值為何？",
          "options": [
            {
              "text": "-27",
              "isCorrect": true
            },
            {
              "text": "-9",
              "isCorrect": false
            },
            {
              "text": "9",
              "isCorrect": false
            },
            {
              "text": "27",
              "isCorrect": false
            }
          ],
          "explanation": "\\((-3)^3 = (-3) \\times (-3) \\times (-3) = -27\\)。故選 (A)。"
        },
        {
          "id": "03-exam-2",
          "source": "112會考大陸考場 第6題",
          "questionText": "算式 \\(0.0789 \\times 100000000\\) 之值的科學記號表示法為何？",
          "options": [
            {
              "text": "\\(7.89 \\times 10^6\\)",
              "isCorrect": true
            },
            {
              "text": "\\(7.89 \\times 10^{10}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(789 \\times 10^4\\)",
              "isCorrect": false
            },
            {
              "text": "\\(789 \\times 10^{12}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(0.0789 \\times 10^8 = (7.89 \\times 10^{-2}) \\times 10^8 = 7.89 \\times 10^6\\)。故選 (A)。"
        },
        {
          "id": "03-exam-3",
          "source": "113會考 第8題",
          "questionText": "若 \\(a = 3.2 \\times 10^{-5}\\)，\\(b = 7.5 \\times 10^{-5}\\)，\\(c = 6.3 \\times 10^{-6}\\)，則 \\(a、b、c\\) 三數的大小關係為何？",
          "options": [
            {
              "text": "\\(a < b < c\\)",
              "isCorrect": false
            },
            {
              "text": "\\(a < c < b\\)",
              "isCorrect": false
            },
            {
              "text": "\\(c < a < b\\)",
              "isCorrect": true
            },
            {
              "text": "\\(c < b < a\\)",
              "isCorrect": false
            }
          ],
          "explanation": "統一指數為 \\(10^{-6}\\)：\\(a = 32 \\times 10^{-6}\\)，\\(b = 75 \\times 10^{-6}\\)，\\(c = 6.3 \\times 10^{-6}\\)。因為 \\(6.3 < 32 < 75\\)，所以 \\(c < a < b\\)。故選 (C)。"
        },
        {
          "id": "03-exam-4",
          "source": "114會考 第1題",
          "questionText": "算式 \\(7^{10} \\times 7^2 \\div 7^4\\) 之值可用下列何者表示？",
          "options": [
            {
              "text": "\\(7^3\\)",
              "isCorrect": false
            },
            {
              "text": "\\(7^5\\)",
              "isCorrect": false
            },
            {
              "text": "\\(7^8\\)",
              "isCorrect": true
            },
            {
              "text": "\\(7^{16}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "同底數相乘指數相加，相除指數相減：\\(7^{10 + 2 - 4} = 7^8\\)。故選 (C)。"
        },
        {
          "id": "03-exam-5",
          "source": "115會考 第8題",
          "questionText": "有一培養皿上均勻分布細菌，圖(二)是培養皿與其俯視圖，生物學家在培養皿上選定四個圓形區域，區域面積越大所含細菌數越多。若圖中甲、乙、丙三個區域細菌的數量分別為 \\(4.4 \\times 10^5\\) 個、\\(7.3 \\times 10^6\\) 個、\\(5.4 \\times 10^7\\) 個，則下列何者可能是丁區域細菌的數量？",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 320 170\" class=\"w-full max-w-sm mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- ==================== Left: 3D Petri Dish ==================== -->\n    <g transform=\"translate(10, 20)\">\n      <!-- Top rim / body of petri dish -->\n      <ellipse cx=\"50\" cy=\"40\" rx=\"42\" ry=\"14\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <line x1=\"8\" y1=\"40\" x2=\"8\" y2=\"58\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <line x1=\"92\" y1=\"40\" x2=\"92\" y2=\"58\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <path d=\"M 8,58 A 42,14 0 0,0 92,58\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n\n      <!-- Lower dish / base -->\n      <ellipse cx=\"50\" cy=\"48\" rx=\"43\" ry=\"14\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\" stroke-dasharray=\"2,2\"/>\n      <line x1=\"7\" y1=\"48\" x2=\"7\" y2=\"66\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <line x1=\"93\" y1=\"48\" x2=\"93\" y2=\"66\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <path d=\"M 7,66 A 43,14 0 0,0 93,66\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n\n      <!-- Label -->\n      <text x=\"50\" y=\"92\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">培養皿</text>\n    </g>\n\n    <!-- Arrow -->\n    <polygon points=\"128,68 116,63 116,73\" fill=\"#0f172a\"/>\n    <line x1=\"108\" y1=\"68\" x2=\"124\" y2=\"68\" stroke=\"#0f172a\" stroke-width=\"2.5\"/>\n\n    <!-- ==================== Right: Top-down View ==================== -->\n    <g transform=\"translate(145, 5)\">\n      <!-- Petri dish boundary circle -->\n      <circle cx=\"80\" cy=\"70\" r=\"66\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n      <!-- Region 丙 (Huge: r=28) -->\n      <circle cx=\"50\" cy=\"56\" r=\"28\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.6\"/>\n      <text x=\"50\" y=\"24\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">丙</text>\n\n      <!-- Region 乙 (Small: r=10) -->\n      <circle cx=\"112\" cy=\"48\" r=\"10\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n      <text x=\"112\" y=\"34\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">乙</text>\n\n      <!-- Region 丁 (Medium: r=16) -->\n      <circle cx=\"82\" cy=\"104\" r=\"16\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n      <text x=\"82\" y=\"84\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">丁</text>\n\n      <!-- Region 甲 (Tiny: r=3) -->\n      <circle cx=\"116\" cy=\"100\" r=\"3\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/>\n      <text x=\"116\" y=\"93\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">甲</text>\n    </g>\n\n    <!-- Figure Caption -->\n    <text x=\"160\" y=\"162\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">圖 ( 二 )</text>\n  </svg>\n</div>\n",
          "options": [
            {
              "text": "1.7 × 10⁷ 個",
              "isCorrect": true
            },
            {
              "text": "1.7 × 10⁵ 個",
              "isCorrect": false
            },
            {
              "text": "1.7 × 10⁶ 個",
              "isCorrect": false
            },
            {
              "text": "1.7 × 10⁸ 個",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **由俯視圖判斷四個區域面積的大小關係**：<br>\n   觀察圖(二)中各圓形區域的大小：<br>\n   \\[\n   \\text{甲} < \\text{乙} < \\text{丁} < \\text{丙}\n   \\]\n2. **比較細菌數量範圍**：<br>\n   已知細菌均勻分布，區域面積越大細菌數越多：<br>\n   - 乙區域細菌數 \\(= 7.3 \\times 10^6\\) 個<br>\n   - 丙區域細菌數 \\(= 5.4 \\times 10^7\\) 個<br>\n   因此丁區域的細菌數必定介於乙與丙之間：<br>\n   \\[\n   7.3 \\times 10^6 < \\text{丁} < 5.4 \\times 10^7\n   \\]\n   化為相同次方比較：<br>\n   \\[\n   0.73 \\times 10^7 < \\text{丁} < 5.4 \\times 10^7\n   \\]\n3. **比對選項**：<br>\n   只有 **\\(1.7 \\times 10^7\\)** 落在此範圍內（\\(0.73 \\times 10^7 < 1.7 \\times 10^7 < 5.4 \\times 10^7\\)）。<br>\n故選 (B)（或「\\(1.7 \\times 10^7\\) 個」）。\n"
        }
      ]
    },
    {
      "levelId": "03-practice-1",
      "levelName": "練功房 1--指數記法與科學記號",
      "questions": [
        {
          "id": "03-p1-1",
          "source": "100 基測 I 第 2 題",
          "questionText": "計算 \\(7^3 + (-4)^3\\) 之值為何？",
          "options": [
            {
              "text": "9",
              "isCorrect": false
            },
            {
              "text": "27",
              "isCorrect": false
            },
            {
              "text": "279",
              "isCorrect": true
            },
            {
              "text": "407",
              "isCorrect": false
            }
          ],
          "explanation": "\\(7^3 = 343\\)，\\((-4)^3 = -64\\)。\\(343 + (-64) = 279\\)。故選 (C)。"
        },
        {
          "id": "03-p1-2",
          "source": "100 聯測第 2 題",
          "questionText": "計算 \\((-3)^3 + 5^2 - (-2)^2\\) 之值為何？",
          "options": [
            {
              "text": "2",
              "isCorrect": false
            },
            {
              "text": "5",
              "isCorrect": false
            },
            {
              "text": "-3",
              "isCorrect": false
            },
            {
              "text": "-6",
              "isCorrect": true
            }
          ],
          "explanation": "\\((-27) + 25 - 4 = -2 - 4 = -6\\)。故選 (D)。"
        },
        {
          "id": "03-p1-3",
          "source": "104 會考第 4 題",
          "questionText": "算式 \\((-3)^4 - 7^2 - \\frac{2^6}{(-2)^3}\\) 之值為何？",
          "options": [
            {
              "text": "-138",
              "isCorrect": false
            },
            {
              "text": "-122",
              "isCorrect": false
            },
            {
              "text": "24",
              "isCorrect": false
            },
            {
              "text": "40",
              "isCorrect": true
            }
          ],
          "explanation": "\\((-3)^4 = 81\\)，\\(7^2 = 49\\)，\\(\\frac{2^6}{(-2)^3} = \\frac{64}{-8} = -8\\)。原式 \\(= 81 - 49 - (-8) = 32 + 8 = 40\\)。故選 (D)。"
        },
        {
          "id": "03-p1-4",
          "source": "109 會考第 2 題",
          "questionText": "算式 \\(2^3 \\times 5^3\\) 之值為何？",
          "options": [
            {
              "text": "30",
              "isCorrect": false
            },
            {
              "text": "90",
              "isCorrect": false
            },
            {
              "text": "1000",
              "isCorrect": true
            },
            {
              "text": "1000000",
              "isCorrect": false
            }
          ],
          "explanation": "\\(2^3 \\times 5^3 = (2 \\times 5)^3 = 10^3 = 1000\\)。故選 (C)。"
        },
        {
          "id": "03-p1-5",
          "source": "95 基測 2 第 1 題",
          "questionText": "計算 \\(11 - 3^2 \\times [2 - (-3)^2] + 6\\) 之值為何？",
          "options": [
            {
              "text": "-82",
              "isCorrect": false
            },
            {
              "text": "-8",
              "isCorrect": false
            },
            {
              "text": "28",
              "isCorrect": false
            },
            {
              "text": "80",
              "isCorrect": true
            }
          ],
          "explanation": "\\(2 - (-3)^2 = 2 - 9 = -7\\)。原式 \\(= 11 - 9 \\times (-7) + 6 = 11 + 63 + 6 = 80\\)。故選 (D)。"
        },
        {
          "id": "03-p1-6",
          "source": "99 基測 2 第 8 題",
          "questionText": "計算 \\((-1)^3 \\times (-2)^4 \\div (-3)^3\\) 之值為何？",
          "options": [
            {
              "text": "\\(-\\frac{8}{3}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(-\\frac{16}{27}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{16}{81}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{16}{27}\\)",
              "isCorrect": true
            }
          ],
          "explanation": "\\((-1) \\times 16 \\div (-27) = -16 \\div (-27) = \\frac{16}{27}\\)。故選 (D)。"
        },
        {
          "id": "03-p1-7",
          "source": "94 基測 I 第 12 題",
          "questionText": "用科學符號（即科學記號）可將 1234 表示成「\\(1.234 \\times 10^3\\)」。若 \\(A\\) 的科學符號可表示成「\\(1.23456 \\times 10^8\\)」，則 \\(A\\) 為幾位數？",
          "options": [
            {
              "text": "6",
              "isCorrect": false
            },
            {
              "text": "7",
              "isCorrect": false
            },
            {
              "text": "8",
              "isCorrect": false
            },
            {
              "text": "9",
              "isCorrect": true
            }
          ],
          "explanation": "\\(1.23456 \\times 10^8 = 123456000\\)，共有 9 位數。故選 (D)。"
        },
        {
          "id": "03-p1-8",
          "source": "96 基測 II 第 2 題",
          "questionText": "將 \\(4.31 \\times 10^{-5}\\) 寫成小數形式，則其小數點後第四位數字為何？",
          "options": [
            {
              "text": "0",
              "isCorrect": true
            },
            {
              "text": "1",
              "isCorrect": false
            },
            {
              "text": "3",
              "isCorrect": false
            },
            {
              "text": "4",
              "isCorrect": false
            }
          ],
          "explanation": "\\(4.31 \\times 10^{-5} = 0.0000431\\)，小數點後第 1~4 位皆為 0，第 5 位為 4。故第四位數字為 0。故選 (A)。"
        },
        {
          "id": "03-p1-9",
          "source": "95 基測 I 第 2 題",
          "questionText": "下列何者為 \\(\\frac{2}{25}\\) 的科學符號（即科學記號）？",
          "options": [
            {
              "text": "\\(8 \\times 10^{-1}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(8 \\times 10^{-2}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(2.3 \\times 10^{-1}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2.3 \\times 10^{-2}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\frac{2}{25} = 0.08 = 8 \\times 10^{-2}\\)。故選 (B)。"
        },
        {
          "id": "03-p1-10",
          "source": "96 基測 I 第 13 題",
          "questionText": "下列哪一個數值最小？",
          "options": [
            {
              "text": "\\(9.5 \\times 10^{-9}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2.5 \\times 10^{-9}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(9.5 \\times 10^{-8}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2.5 \\times 10^{-8}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(10^{-9} < 10^{-8}\\)，在 \\(10^{-9}\\) 中，\\(2.5 < 9.5\\)，因此 \\(2.5 \\times 10^{-9}\\) 最小。故選 (B)。"
        },
        {
          "id": "03-p1-11",
          "source": "99 基測 I 第 1 題",
          "questionText": "下列何者是 0.000815 的科學記號？",
          "options": [
            {
              "text": "\\(8.15 \\times 10^{-3}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(8.15 \\times 10^{-4}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(815 \\times 10^{-3}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(815 \\times 10^{-6}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "小數點向右移動 4 位得 8.15，故為 \\(8.15 \\times 10^{-4}\\)。故選 (B)。"
        },
        {
          "id": "03-p1-12",
          "source": "101 基測第 7 題",
          "questionText": "已知某公司去年的營業額為四千零七十億元，則此營業額可用下列何者表示？",
          "options": [
            {
              "text": "\\(4.07 \\times 10^9\\) 元",
              "isCorrect": false
            },
            {
              "text": "\\(4.07 \\times 10^{10}\\) 元",
              "isCorrect": false
            },
            {
              "text": "\\(4.07 \\times 10^{11}\\) 元",
              "isCorrect": true
            },
            {
              "text": "\\(4.07 \\times 10^{12}\\) 元",
              "isCorrect": false
            }
          ],
          "explanation": "四千零七十億 \\(= 4070 \\times 10^8 = 4.07 \\times 10^3 \\times 10^8 = 4.07 \\times 10^{11}\\)。故選 (C)。"
        },
        {
          "id": "03-p1-13",
          "source": "108 會考第 6 題",
          "questionText": "民國 106 年 8 月 15 日，大潭發電廠因跳電導致供電短少約 430 萬瓩，造成全臺灣多處地方停電。已知 1 瓩等於 1 千瓦，求 430 萬瓩等於多少瓦？",
          "options": [
            {
              "text": "\\(4.3 \\times 10^7\\)",
              "isCorrect": false
            },
            {
              "text": "\\(4.3 \\times 10^8\\)",
              "isCorrect": false
            },
            {
              "text": "\\(4.3 \\times 10^9\\)",
              "isCorrect": true
            },
            {
              "text": "\\(4.3 \\times 10^{10}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "430 萬瓩 \\(= 430 \\times 10^4 \\times 10^3 = 430 \\times 10^7 = 4.3 \\times 10^9\\) 瓦。故選 (C)。"
        },
        {
          "id": "03-p1-14",
          "source": "106 會考第 20 題",
          "questionText": "下圖的數線上有 \\(O、A、B\\) 三點，其中 \\(O\\) 為原點，\\(A\\) 點所表示的數為 \\(10^6\\)。根據圖中數線上這三點之間的實際距離進行估計，下列何者最接近 \\(B\\) 點所表示的數？",
          "diagramSvg": "<div class=\"p-2 text-center\"><svg viewBox=\"0 0 280 50\" class=\"w-64 h-12 mx-auto\"><line x1=\"20\" y1=\"25\" x2=\"260\" y2=\"25\" stroke=\"#334155\" stroke-width=\"2\"/><circle cx=\"50\" cy=\"25\" r=\"3\" fill=\"#334155\"/><text x=\"50\" y=\"15\" font-size=\"10\" text-anchor=\"middle\">O</text><text x=\"50\" y=\"40\" font-size=\"9\" text-anchor=\"middle\">0</text><circle cx=\"60\" cy=\"25\" r=\"2.5\" fill=\"#334155\"/><text x=\"60\" y=\"15\" font-size=\"10\" text-anchor=\"middle\">A</text><text x=\"60\" y=\"40\" font-size=\"9\" text-anchor=\"middle\">10⁶</text><circle cx=\"240\" cy=\"25\" r=\"3\" fill=\"#be123c\"/><text x=\"240\" y=\"15\" font-size=\"10\" text-anchor=\"middle\" font-weight=\"bold\">B</text></svg></div>",
          "options": [
            {
              "text": "\\(2 \\times 10^6\\)",
              "isCorrect": false
            },
            {
              "text": "\\(4 \\times 10^6\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2 \\times 10^7\\)",
              "isCorrect": true
            },
            {
              "text": "\\(4 \\times 10^8\\)",
              "isCorrect": false
            }
          ],
          "explanation": "量測圖中 \\(\\overline{OB}\\) 長度約為 \\(\\overline{OA}\\) 長度的 20 倍。故 \\(B \\approx 20 \\times 10^6 = 2 \\times 10^7\\)。故選 (C)。"
        }
      ]
    },
    {
      "levelId": "03-practice-2",
      "levelName": "練功房 2--指數律",
      "questions": [
        {
          "id": "03-p2-1",
          "source": "109 會考第 2 題",
          "questionText": "算式 \\(2^3 \\times 5^3\\) 之值為何？",
          "options": [
            {
              "text": "30",
              "isCorrect": false
            },
            {
              "text": "90",
              "isCorrect": false
            },
            {
              "text": "1000",
              "isCorrect": true
            },
            {
              "text": "1000000",
              "isCorrect": false
            }
          ],
          "explanation": "\\(2^3 \\times 5^3 = (2 \\times 5)^3 = 10^3 = 1000\\)。故選 (C)。"
        },
        {
          "id": "03-p2-2",
          "source": "99 基測 I 第 7 題",
          "questionText": "計算 \\(10^6 \\times (10^2)^3 \\div 10^4\\) 之值為？",
          "options": [
            {
              "text": "\\(10^8\\)",
              "isCorrect": true
            },
            {
              "text": "\\(10^9\\)",
              "isCorrect": false
            },
            {
              "text": "\\(10^{10}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(10^{12}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(10^6 \\times 10^6 \\div 10^4 = 10^{6+6-4} = 10^8\\)。故選 (A)。"
        },
        {
          "id": "03-p2-3",
          "source": "100 基測 I 第 12 題",
          "questionText": "判斷 \\(3^{12}\\) 是 \\(9^6\\) 的幾倍？",
          "options": [
            {
              "text": "1",
              "isCorrect": true
            },
            {
              "text": "\\((\\frac{1}{3})^2\\)",
              "isCorrect": false
            },
            {
              "text": "\\((\\frac{1}{3})^6\\)",
              "isCorrect": false
            },
            {
              "text": "\\((-6)^2\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(9^6 = (3^2)^6 = 3^{12}\\)。\\(3^{12} \\div 3^{12} = 1\\) 倍。故選 (A)。"
        },
        {
          "id": "03-p2-4",
          "source": "100 基測 II 第 18 題",
          "questionText": "已知 \\(a = -3^4\\)，\\(b = (-3)^4\\)，\\(c = (2^3)^4\\)，\\(d = (2^2)^6\\)，則下列四數關係的判斷，何者正確？",
          "options": [
            {
              "text": "\\(a = b，c = d\\)",
              "isCorrect": false
            },
            {
              "text": "\\(a = b，c \\ne d\\)",
              "isCorrect": false
            },
            {
              "text": "\\(a \\ne b，c = d\\)",
              "isCorrect": true
            },
            {
              "text": "\\(a \\ne b，c \\ne d\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(a = -81\\)，\\(b = 81 \\implies a \\ne b\\)；\\(c = 2^{12}\\)，\\(d = 2^{12} \\implies c = d\\)。故選 (C)。"
        },
        {
          "id": "03-p2-5",
          "source": "109 會考補考第 7 題",
          "questionText": "算式 \\((2^3 \\times 3^4)^2 \\times (2^4 \\times 3^2)\\) 之值可用下列哪一個選項表示？",
          "options": [
            {
              "text": "\\(2^9 \\times 3^8\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2^{10} \\times 3^{10}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(2^{13} \\times 3^{18}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2^{24} \\times 3^{16}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\((2^6 \\times 3^8) \\times (2^4 \\times 3^2) = 2^{6+4} \\times 3^{8+2} = 2^{10} \\times 3^{10}\\)。故選 (B)。"
        },
        {
          "id": "03-p2-6",
          "source": "91 基測 I 第 1 題",
          "questionText": "計算 \\(4 \\div (-\\frac{1}{2})^3 \\times (-\\frac{3}{16}) + (-3)^2\\) 之值為何？",
          "options": [
            {
              "text": "3",
              "isCorrect": false
            },
            {
              "text": "15",
              "isCorrect": true
            },
            {
              "text": "\\(\\frac{285}{32}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{291}{32}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(4 \\div (-\\frac{1}{8}) \\times (-\\frac{3}{16}) + 9 = (-32) \\times (-\\frac{3}{16}) + 9 = 6 + 9 = 15\\)。故選 (B)。"
        },
        {
          "id": "03-p2-7",
          "source": "104 會考第 4 題",
          "questionText": "算式 \\((-3)^4 - 7^2 - \\frac{2^6}{(-2)^3}\\) 之值為何？",
          "options": [
            {
              "text": "-138",
              "isCorrect": false
            },
            {
              "text": "-122",
              "isCorrect": false
            },
            {
              "text": "24",
              "isCorrect": false
            },
            {
              "text": "40",
              "isCorrect": true
            }
          ],
          "explanation": "\\(81 - 49 - \\frac{64}{-8} = 32 - (-8) = 40\\)。故選 (D)。"
        },
        {
          "id": "03-p2-8",
          "source": "98 基測 2 第 10 題",
          "questionText": "計算 \\((-\\frac{1}{3})^3 \\times (-18) + \\frac{3}{4} \\div (-3)\\) 之值為何？",
          "options": [
            {
              "text": "\\(-\\frac{17}{36}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(-\\frac{11}{12}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{5}{12}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\frac{7}{4}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\((-\\frac{1}{27}) \\times (-18) + \\frac{3}{4} \\times (-\\frac{1}{3}) = \\frac{2}{3} - \\frac{1}{4} = \\frac{8 - 3}{12} = \\frac{5}{12}\\)。故選 (C)。"
        },
        {
          "id": "03-p2-9",
          "source": "102 基測第 15 題",
          "questionText": "計算 \\((\\frac{21}{26})^3 \\times (\\frac{13}{14})^4 \\times (\\frac{4}{3})^5\\) 之值與下列何者相同？",
          "options": [
            {
              "text": "\\(\\frac{13}{3^3}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{13^2}{3^3}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{2 \\times 13}{7 \\times 3}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{13 \\times 2^3}{7 \\times 3^2}\\)",
              "isCorrect": true
            }
          ],
          "explanation": "質因數分解化簡：\\(\\frac{3^3 \\cdot 7^3}{2^3 \\cdot 13^3} \\times \\frac{13^4}{2^4 \\cdot 7^4} \\times \\frac{2^{10}}{3^5} = 2^{10-3-4} \\cdot 3^{3-5} \\cdot 7^{3-4} \\cdot 13^{4-3} = 2^3 \\cdot 3^{-2} \\cdot 7^{-1} \\cdot 13 = \\frac{13 \\times 2^3}{7 \\times 3^2}\\)。故選 (D)。"
        },
        {
          "id": "03-p2-10",
          "source": "105 會考補第 23 題",
          "questionText": "已知 \\(a = (-\\frac{1}{2.78})^{67}\\)，\\(b = (-\\frac{1}{2.78})^{68}\\)，\\(c = (-\\frac{1}{2.78})^{69}\\)，比較三數的大小？",
          "options": [
            {
              "text": "\\(a > b > c\\)",
              "isCorrect": false
            },
            {
              "text": "\\(b > a > c\\)",
              "isCorrect": false
            },
            {
              "text": "\\(b > c > a\\)",
              "isCorrect": true
            },
            {
              "text": "\\(c > b > a\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(b\\) 指數為偶數，其值為正數，故 \\(b\\) 最大。\\(a\\) 與 \\(c\\) 指數為奇數，其值為負數。底數絕對值 \\(\\frac{1}{2.78} < 1\\)，次方越高絕對值越小，故 \\(|c| < |a| \\implies c > a\\)。因此 \\(b > c > a\\)。故選 (C)。"
        }
      ]
    }
  ]
};