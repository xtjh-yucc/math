module.exports = {
  "unitId": "04",
  "unitName": "04-因數與倍數",
  "bookInfo": "第一冊第 2 章",
  "novelTheme": "神鵰俠侶 (南宋末·玄鐵重劍·古墓玉女)",
  "levels": [
    {
      "levelId": "04-exam",
      "levelName": "歷屆會考精選",
      "questions": [
        {
          "id": "04-exam-1",
          "source": "111會考 第三題",
          "questionText": "下列何者為 156 的質因數？",
          "options": [
            {
              "text": "11",
              "isCorrect": false
            },
            {
              "text": "12",
              "isCorrect": false
            },
            {
              "text": "13",
              "isCorrect": true
            },
            {
              "text": "14",
              "isCorrect": false
            }
          ],
          "explanation": "\\(156 = 2^2 \\times 3 \\times 13\\)，156 的質因數有 2、3、13。選項中只有 13 是質因數。故選 (C)。"
        },
        {
          "id": "04-exam-2",
          "source": "111會考(補) 第五題",
          "questionText": "已知春日麵包店的紅豆麵包、奶油麵包、巧克力麵包的單價分別為 15、25、35 元。某日麵包店打烊後分別計算各種麵包當日賣出的收入金額，若紅豆麵包、奶油麵包、巧克力麵包的收入金額均相等，則此金額可能在下列哪一個範圍？",
          "options": [
            {
              "text": "1～250 元",
              "isCorrect": false
            },
            {
              "text": "251～500 元",
              "isCorrect": false
            },
            {
              "text": "501～750 元",
              "isCorrect": true
            },
            {
              "text": "751～1000 元",
              "isCorrect": false
            }
          ],
          "explanation": "三種麵包收入金額相等，故必為 15、25、35 的公倍數。\\[[15, 25, 35] = 5 \\times 3 \\times 5 \\times 7 = 525\\]525 元落在 501～750 元之間。故選 (C)。"
        },
        {
          "id": "04-exam-3",
          "source": "112會考 第九題",
          "questionText": "有多少個正整數是 18 的倍數，同時也是 216 的因數？",
          "options": [
            {
              "text": "2",
              "isCorrect": false
            },
            {
              "text": "6",
              "isCorrect": true
            },
            {
              "text": "10",
              "isCorrect": false
            },
            {
              "text": "12",
              "isCorrect": false
            }
          ],
          "explanation": "設該數為 \\(18k\\)，因為 \\(18k\\) 是 216 的因數，故 \\(k\\) 必須是 \\(\\frac{216}{18} = 12\\) 的正因數。12 的正因數有 1、2、3、4、6、12 共 6 個。故選 (B)。"
        },
        {
          "id": "04-exam-4",
          "source": "112會考大陸考場 第八題",
          "questionText": "下列哪一個數與 42 互質？",
          "options": [
            {
              "text": "15",
              "isCorrect": false
            },
            {
              "text": "13",
              "isCorrect": true
            },
            {
              "text": "7",
              "isCorrect": false
            },
            {
              "text": "4",
              "isCorrect": false
            }
          ],
          "explanation": "\\(42 = 2 \\times 3 \\times 7\\)。15 有公因數 3；7 有公因數 7；4 有公因數 2。只有 13 與 42 的最大公因數為 1（互質）。故選 (B)。"
        }
      ]
    },
    {
      "levelId": "04-practice-1",
      "levelName": "練功房 1--因數與倍數",
      "questions": [
        {
          "id": "04-p1-1",
          "source": "96 基測 II 第 29 題",
          "questionText": "將正整數 \\(N\\) 的所有正因數由小至大排列如下：1、\\(a\\)、3、\\(b\\)、\\(c\\)、\\(d\\)、\\(e\\)、\\(f\\)、\\(g\\)、42、\\(h\\)、\\(N\\)。判斷下列敘述何者正確？",
          "options": [
            {
              "text": "\\(d\\) 是 \\(a\\) 的 3 倍",
              "isCorrect": false
            },
            {
              "text": "\\(e\\) 是 3 的 3 倍",
              "isCorrect": false
            },
            {
              "text": "\\(f\\) 是 \\(b\\) 的 3 倍",
              "isCorrect": true
            },
            {
              "text": "42 是 \\(d\\) 的 3 倍",
              "isCorrect": false
            }
          ],
          "explanation": "因為因數頭尾相乘 \\(1 \\times N = a \\times h = 3 \\times 42 = 126\\)，所以 \\(N = 126\\)。126 的所有因數為：1, 2, 3, 6, 7, 9, 14, 18, 21, 42, 63, 126。對應得 \\(a=2, b=6, c=7, d=9, e=14, f=18, g=21, h=63\\)。檢驗 \\(f=18\\) 是 \\(b=6\\) 的 3 倍正確。故選 (C)。"
        },
        {
          "id": "04-p1-2",
          "source": "92 基測 II 第 8 題",
          "questionText": "若 45 可分解為 \\(a \\times b\\)，其中 \\(a、b\\) 均為正整數，則下列哪一個不可能是 \\(a + b\\) 的值？",
          "options": [
            {
              "text": "46",
              "isCorrect": false
            },
            {
              "text": "42",
              "isCorrect": true
            },
            {
              "text": "18",
              "isCorrect": false
            },
            {
              "text": "14",
              "isCorrect": false
            }
          ],
          "explanation": "45 的正因數乘積組合：\\(1 \\times 45 \\implies 1 + 45 = 46\\)；\\(3 \\times 15 \\implies 3 + 15 = 18\\)；\\(5 \\times 9 \\implies 5 + 9 = 14\\)。不可能為 42。故選 (B)。"
        },
        {
          "id": "04-p1-3",
          "source": "96 基測 I 第 7 題",
          "questionText": "下列四個數，哪一個不是質數？",
          "options": [
            {
              "text": "41",
              "isCorrect": false
            },
            {
              "text": "61",
              "isCorrect": false
            },
            {
              "text": "71",
              "isCorrect": false
            },
            {
              "text": "91",
              "isCorrect": true
            }
          ],
          "explanation": "\\(91 = 7 \\times 13\\)，有因數 7 與 13，故不是質數。故選 (D)。"
        },
        {
          "id": "04-p1-4",
          "source": "99 基測 II 第 2 題",
          "questionText": "下列選項中表示的數，哪一個是質數？",
          "options": [
            {
              "text": "\\(2 \\times 13\\)",
              "isCorrect": false
            },
            {
              "text": "\\(1 \\times 12\\)",
              "isCorrect": false
            },
            {
              "text": "\\(1 \\times 79\\)",
              "isCorrect": true
            },
            {
              "text": "\\(7 \\times 13\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(1 \\times 79 = 79\\)，79 只有 1 和 79 兩個正因數，為質數。故選 (C)。"
        },
        {
          "id": "04-p1-5",
          "source": "109 會考第 8 題",
          "questionText": "下列何者可表示成兩個質數的乘積？",
          "options": [
            {
              "text": "81",
              "isCorrect": false
            },
            {
              "text": "82",
              "isCorrect": true
            },
            {
              "text": "83",
              "isCorrect": false
            },
            {
              "text": "84",
              "isCorrect": false
            }
          ],
          "explanation": "\\(82 = 2 \\times 41\\)，2 與 41 皆為質數。81=\\(3^4\\)；83為質數；84=\\(2^2 \\times 3 \\times 7\\)。故選 (B)。"
        },
        {
          "id": "04-p1-6",
          "source": "95 基測 1 第 8 題",
          "questionText": "將 231192 做質因數分解後可得 \\(2^a \\times 3^2 \\times c^2 \\times 19\\)，求 \\(a + c = ?\\)",
          "options": [
            {
              "text": "10",
              "isCorrect": false
            },
            {
              "text": "14",
              "isCorrect": false
            },
            {
              "text": "16",
              "isCorrect": true
            },
            {
              "text": "20",
              "isCorrect": false
            }
          ],
          "explanation": "\\(231192 \\div 19 = 12168\\)；\\(12168 \\div 9 = 1352\\)；\\(1352 = 8 \\times 169 = 2^3 \\times 13^2\\)。故 \\(a = 3, c = 13 \\implies a + c = 16\\)。故選 (C)。"
        },
        {
          "id": "04-p1-7",
          "source": "90 基測 II 第 15 題",
          "questionText": "某生將一正整數 \\(a\\) 分解成質因數相乘，計算過程短除法依序被 2、2、2、3、3、5、5 整除最後得 7。則下列哪一個選項是正確的？",
          "options": [
            {
              "text": "\\(b = 2^2 \\times 3^2 \\times 5^2 \\times 7\\)",
              "isCorrect": true
            },
            {
              "text": "\\(c = 3^2 \\times 5^2 \\times 7\\)",
              "isCorrect": false
            },
            {
              "text": "\\(e = 3^2 \\times 5^2 \\times 7\\)",
              "isCorrect": false
            },
            {
              "text": "\\(f = 5 \\times 7\\)",
              "isCorrect": false
            }
          ],
          "explanation": "短除法由下往上：\\(g = 5 \\times 7\\)，\\(f = 5 \\times g = 5^2 \\times 7\\)，\\(e = 3 \\times f = 3 \\times 5^2 \\times 7\\)，\\(d = 3 \\times e = 3^2 \\times 5^2 \\times 7\\)，\\(c = 2 \\times d = 2 \\times 3^2 \\times 5^2 \\times 7\\)，\\(b = 2 \\times c = 2^2 \\times 3^2 \\times 5^2 \\times 7\\)。故選 (A)。",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"text-xs font-bold text-amber-900 mb-1\">【短除法求質因數分解】</div>\n  <div class=\"inline-block bg-white p-3 rounded-xl border border-amber-300 font-mono text-xs text-left\">\n    2 ) <u> a </u><br>\n    2 ) <u> b </u><br>\n    2 ) <u> c </u><br>\n    3 ) <u> d </u><br>\n    3 ) <u> e </u><br>\n    5 ) <u> f </u><br>\n    5 ) <u> g </u><br>\n    &nbsp;&nbsp;&nbsp;&nbsp; 7\n  </div>\n</div>\n"
        },
        {
          "id": "04-p1-8",
          "source": "99 基測 I 第 21 題",
          "questionText": "已知 \\(456456 = 2^3 \\times a \\times 7 \\times 11 \\times 13 \\times b\\)，其中 \\(a、b\\) 均為質數。若 \\(b > a\\)，則 \\(b - a\\) 之值為何？",
          "options": [
            {
              "text": "12",
              "isCorrect": false
            },
            {
              "text": "14",
              "isCorrect": false
            },
            {
              "text": "16",
              "isCorrect": true
            },
            {
              "text": "18",
              "isCorrect": false
            }
          ],
          "explanation": "\\(7 \\times 11 \\times 13 = 1001\\)。\\(456456 = 456 \\times 1001\\)。\\(456 = 8 \\times 57 = 2^3 \\times 3 \\times 19\\)。因此 \\(a = 3, b = 19 \\implies b - a = 19 - 3 = 16\\)。故選 (C)。"
        },
        {
          "id": "04-p1-9",
          "source": "103 會考第 2 題",
          "questionText": "若 \\(A\\) 為一數，且 \\(A = 2^5 \\times 7^6 \\times 11^4\\)，則下列選項中所表示的數，何者是 \\(A\\) 的因數？",
          "options": [
            {
              "text": "\\(2^4 \\times 5\\)",
              "isCorrect": false
            },
            {
              "text": "\\(7^7 \\times 11^3\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2^4 \\times 7^4 \\times 11^4\\)",
              "isCorrect": true
            },
            {
              "text": "\\(2^6 \\times 7^6 \\times 11^6\\)",
              "isCorrect": false
            }
          ],
          "explanation": "因數的質因數次方不能超過 \\(A\\) 的質因數次方且不能含有其他質因數。\\(2^4 \\times 7^4 \\times 11^4\\) 各質因數次方皆小於等於 \\(A\\)，為 \\(A\\) 的因數。故選 (C)。"
        },
        {
          "id": "04-p1-10",
          "source": "95 基測 2 第 13 題",
          "questionText": "小娟想用 60 塊邊長為 1 的正方形紙板，緊密地拼成面積為 60 的長方形，則此長方形的周長最小可為多少？",
          "options": [
            {
              "text": "30",
              "isCorrect": false
            },
            {
              "text": "32",
              "isCorrect": true
            },
            {
              "text": "45",
              "isCorrect": false
            },
            {
              "text": "60",
              "isCorrect": false
            }
          ],
          "explanation": "面積為 60 的長方形，長寬越接近周長越小。\\(60 = 6 \\times 10\\)，此時周長 \\(= 2 \\times (6 + 10) = 32\\)。故選 (B)。"
        }
      ]
    },
    {
      "levelId": "04-practice-2",
      "levelName": "練功房 2--最大公因數與最小公倍數",
      "questions": [
        {
          "id": "04-p2-1",
          "source": "95 基測 II 第 6 題",
          "questionText": "下列哪一選項中的兩數互質？",
          "options": [
            {
              "text": "14、35",
              "isCorrect": false
            },
            {
              "text": "20、21",
              "isCorrect": true
            },
            {
              "text": "22、33",
              "isCorrect": false
            },
            {
              "text": "42、51",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\gcd(20, 21) = 1\\)，相鄰兩正整數必互質。故選 (B)。"
        },
        {
          "id": "04-p2-2",
          "source": "93 基測 I 第 7 題",
          "questionText": "下列四個數中，哪一個與 55 互質？",
          "options": [
            {
              "text": "21",
              "isCorrect": true
            },
            {
              "text": "30",
              "isCorrect": false
            },
            {
              "text": "35",
              "isCorrect": false
            },
            {
              "text": "77",
              "isCorrect": false
            }
          ],
          "explanation": "\\(55 = 5 \\times 11\\)。21 的質因數為 3、7，與 55 無公因數，\\(\\gcd(21, 55) = 1\\)。故選 (A)。"
        },
        {
          "id": "04-p2-3",
          "source": "102 會考試辦第 7 題",
          "questionText": "在 30~50 的正整數中，將與 48 互質的數由小到大排列，則第 5 個數為何？",
          "options": [
            {
              "text": "37",
              "isCorrect": false
            },
            {
              "text": "41",
              "isCorrect": false
            },
            {
              "text": "43",
              "isCorrect": true
            },
            {
              "text": "47",
              "isCorrect": false
            }
          ],
          "explanation": "\\(48 = 2^4 \\times 3\\)，與 48 互質代表不是 2 或 3 的倍數。30~50 中依序為：31 (第1)、35 (第2)、37 (第3)、41 (第4)、43 (第5)、47 (第6)、49 (第7)。第 5 個數為 43。故選 (C)。"
        },
        {
          "id": "04-p2-4",
          "source": "90 基測 I 第 11 題",
          "questionText": "\\(a\\) 是一個正整數，其所有正因數有：1、2、4、7、14、28。則 \\(a\\) 與 210 的最大公因數為何？",
          "options": [
            {
              "text": "4",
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
              "text": "28",
              "isCorrect": false
            }
          ],
          "explanation": "最大的因數為其本身，故 \\(a = 28\\)。\\(28 = 2^2 \\times 7\\)，\\(210 = 2 \\times 3 \\times 5 \\times 7\\)。\\(\\gcd(28, 210) = 2 \\times 7 = 14\\)。故選 (C)。"
        },
        {
          "id": "04-p2-5",
          "source": "106 會考第 8 題",
          "questionText": "下列選項中所表示的數，哪一個與 252 的最大公因數為 42？",
          "options": [
            {
              "text": "\\(2 \\times 3 \\times 5^2 \\times 7^2\\)",
              "isCorrect": true
            },
            {
              "text": "\\(2 \\times 3^2 \\times 5 \\times 7^2\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2^2 \\times 3 \\times 5^2 \\times 7\\)",
              "isCorrect": false
            },
            {
              "text": "\\(2^2 \\times 3^2 \\times 5 \\times 7\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(252 = 2^2 \\times 3^2 \\times 7\\)，\\(42 = 2^1 \\times 3^1 \\times 7^1\\)。選項 (A) 中 2 的次方為 1、3 的次方為 1、7 的次方為 2，與 252 之公因數恰為 \\(2^1 \\times 3^1 \\times 7^1 = 42\\)。故選 (A)。"
        },
        {
          "id": "04-p2-6",
          "source": "105 會考補考第 5 題",
          "questionText": "若兩正整數 \\(a\\) 和 \\(b\\) 的最大公因數為 405，則下列哪一個數不是 \\(a\\) 和 \\(b\\) 的公因數？",
          "options": [
            {
              "text": "45",
              "isCorrect": false
            },
            {
              "text": "75",
              "isCorrect": true
            },
            {
              "text": "81",
              "isCorrect": false
            },
            {
              "text": "135",
              "isCorrect": false
            }
          ],
          "explanation": "\\(405 = 3^4 \\times 5\\)。\\(a\\) 和 \\(b\\) 的公因數必定是 405 的因數。75 \\(= 3 \\times 5^2\\)，含有 \\(5^2\\) 不是 405 的因數。故選 (B)。"
        },
        {
          "id": "04-p2-7",
          "source": "94 基測 I 第 13 題",
          "questionText": "將 182 個面積為 1 的正方形，分別緊密地拼成面積為 84 與 98 的兩長方形 \\(ABCD\\) 與 \\(EFGH\\)。若 \\(\\overline{AB} = \\overline{EF}\\) 且 \\(\\overline{EF} > 10\\)，則 \\(\\overline{AB} = ?\\)",
          "options": [
            {
              "text": "12",
              "isCorrect": false
            },
            {
              "text": "14",
              "isCorrect": true
            },
            {
              "text": "17",
              "isCorrect": false
            },
            {
              "text": "21",
              "isCorrect": false
            }
          ],
          "explanation": "\\(\\overline{AB}\\) 必為 84 與 98 的公因數。\\(84 = 14 \\times 6\\)，\\(98 = 14 \\times 7\\)。84 與 98 大於 10 的公因數只有 14。故 \\(\\overline{AB} = 14\\)。故選 (B)。"
        },
        {
          "id": "04-p2-8",
          "source": "96 基測 2 第 4 題",
          "questionText": "妙妙買進了 126 個茶杯，平均分裝於若干個盒子內。若每個盒子內的茶杯數均為 \\(x\\)，則 \\(x\\) 不可能為下列哪一個數？",
          "options": [
            {
              "text": "3",
              "isCorrect": false
            },
            {
              "text": "7",
              "isCorrect": false
            },
            {
              "text": "9",
              "isCorrect": false
            },
            {
              "text": "11",
              "isCorrect": true
            }
          ],
          "explanation": "\\(x\\) 必須是 126 的因數。\\(126 = 2 \\times 3^2 \\times 7\\)，11 不是 126 的因數。故選 (D)。"
        },
        {
          "id": "04-p2-9",
          "source": "107 會考第 4 題",
          "questionText": "已知某文具店販售的筆記本每本售價均相等且超過 10 元，小錦和小勳在此文具店分別購買若干本筆記本。若小錦購買筆記本的花費為 36 元，則小勳購買筆記本的花費可能為下列何者？",
          "options": [
            {
              "text": "16 元",
              "isCorrect": false
            },
            {
              "text": "27 元",
              "isCorrect": false
            },
            {
              "text": "30 元",
              "isCorrect": false
            },
            {
              "text": "48 元",
              "isCorrect": true
            }
          ],
          "explanation": "筆記本單價為 36 的因數且大於 10，可能為 12、18、36 元。小勳的花費必須是單價的整數倍。48 是 12 的倍數（\\(12 \\times 4 = 48\\)）。故選 (D)。"
        },
        {
          "id": "04-p2-10",
          "source": "100 基測 2 第 14 題",
          "questionText": "已知有一個正整數介於 210 和 240 之間，若此正整數為 2、3 的公倍數，且除以 5 的餘數為 3，則此正整數除以 7 的餘數為何？",
          "options": [
            {
              "text": "0",
              "isCorrect": false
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
              "isCorrect": true
            }
          ],
          "explanation": "為 2、3 的倍數即為 6 的倍數（偶數）。除以 5 餘 3 且為偶數者，個位數必為 8。在 210~240 間個位數為 8 的 6 的倍數只有 228。\\(228 \\div 7 = 32 \\dots 4\\)。故選 (D)。"
        },
        {
          "id": "04-p2-11",
          "source": "101 基測第 6 題",
          "questionText": "利用短除法求出三數 8、12、18 的最小公倍數為何？",
          "options": [
            {
              "text": "12",
              "isCorrect": false
            },
            {
              "text": "72",
              "isCorrect": true
            },
            {
              "text": "216",
              "isCorrect": false
            },
            {
              "text": "432",
              "isCorrect": false
            }
          ],
          "explanation": "\\(8 = 2^3\\)，\\(12 = 2^2 \\times 3\\)，\\(18 = 2 \\times 3^2\\)。\\[[8, 12, 18] = 2^3 \\times 3^2 = 8 \\times 9 = 72\\]故選 (B)。"
        },
        {
          "id": "04-p2-12",
          "source": "90 基測試辦第1次第7題",
          "questionText": "若 108、72、90 三數的最大公因數為 \\(a\\)，最小公倍數為 \\(b\\)，則下列哪一個選項是正確的？",
          "options": [
            {
              "text": "\\(a = 36，b = 2160\\)",
              "isCorrect": false
            },
            {
              "text": "\\(a = 36，b = 1080\\)",
              "isCorrect": false
            },
            {
              "text": "\\(a = 18，b = 2160\\)",
              "isCorrect": false
            },
            {
              "text": "\\(a = 18，b = 1080\\)",
              "isCorrect": true
            }
          ],
          "explanation": "\\(108 = 2^2 \\times 3^3\\)，\\(72 = 2^3 \\times 3^2\\)，\\(90 = 2 \\times 3^2 \\times 5\\)。\\[a = \\gcd = 2 \\times 3^2 = 18\\]\\[b = \\text{lcm} = 2^3 \\times 3^3 \\times 5 = 1080\\]故選 (D)。"
        },
        {
          "id": "04-p2-13",
          "source": "102 基測第 6 題",
          "questionText": "若有一正整數 \\(N\\) 為 65、104、260 三個數的公倍數，則 \\(N\\) 可能為下列何者？",
          "options": [
            {
              "text": "1300",
              "isCorrect": false
            },
            {
              "text": "1560",
              "isCorrect": true
            },
            {
              "text": "1690",
              "isCorrect": false
            },
            {
              "text": "1800",
              "isCorrect": false
            }
          ],
          "explanation": "\\(65 = 5 \\times 13\\)，\\(104 = 8 \\times 13\\)，\\(260 = 20 \\times 13\\)。\\[[65, 104, 260] = 13 \\times [5, 8, 20] = 13 \\times 40 = 520\\]\\(520 \\times 3 = 1560\\)。故選 (B)。"
        },
        {
          "id": "04-p2-14",
          "source": "109 會考補第 10 題",
          "questionText": "已知 \\(315 = 3^2 \\times 5 \\times 7\\)，\\(588 = 2^2 \\times 3 \\times 7^2\\)。若 \\(a\\) 為 315 和 588 的最小公倍數，則下列敘述何者正確？",
          "options": [
            {
              "text": "\\(a\\) 為 315 的 21 倍",
              "isCorrect": false
            },
            {
              "text": "\\(a\\) 為 588 的 21 倍",
              "isCorrect": false
            },
            {
              "text": "\\(a\\) 為 315 的 28 倍",
              "isCorrect": true
            },
            {
              "text": "\\(a\\) 為 588 的 28 倍",
              "isCorrect": false
            }
          ],
          "explanation": "\\(a = [315, 588] = 2^2 \\times 3^2 \\times 5 \\times 7^2\\)。\\(\\frac{a}{315} = \\frac{2^2 \\times 3^2 \\times 5 \\times 7^2}{3^2 \\times 5 \\times 7} = 2^2 \\times 7 = 28\\)。故選 (C)。"
        },
        {
          "id": "04-p2-15",
          "source": "91 基測 2 第 27 題",
          "questionText": "小琪將 \\(a、b\\) 兩個正整數作質因數分解，完整的作法如右。已知 \\(a > b\\)，\\(e\\) 是質數，且 \\(a、b\\) 的最大公因數是 14，最小公倍數是 98，則下列哪一個關係是正確的？",
          "options": [
            {
              "text": "e > g",
              "isCorrect": true
            },
            {
              "text": "d > e",
              "isCorrect": false
            },
            {
              "text": "e > f",
              "isCorrect": false
            },
            {
              "text": "f > d",
              "isCorrect": false
            }
          ],
          "explanation": "\n由短除法過程可得：<br>\n1. **最大公因數**：<br>\n   \\[\n   (a, b) = 2 \\times e = 14 \\implies e = 7\n   \\]\n   （且 \\(e = 7\\) 符合題意為質數）<br>\n2. **最小公倍數**：<br>\n   \\[\n   [a, b] = 2 \\times e \\times f \\times g = 98\n   \\]\n   \\[\n   14 \\times f \\times g = 98 \\implies f \\times g = 7\n   \\]\n3. **求各數值**：<br>\n   因為 \\(7\\) 為質數，且已知 \\(a > b \\implies f > g\\)，<br>\n   所以 \\(f = 7,\\ g = 1\\)。<br>\n   進一步可求得 \\(d = e \\times g = 7 \\times 1 = 7\\)。<br>\n4. **檢驗各選項關係**：<br>\n   - (A) \\(d > e\\)：\\(7 > 7\\)（錯誤，\\(d = e\\)）。<br>\n   - (B) \\(e > f\\)：\\(7 > 7\\)（錯誤，\\(e = f\\)）。<br>\n   - **(C) \\(e > g\\)**：\\(7 > 1\\)（**正確**）。<br>\n   - (D) \\(f > d\\)：\\(7 > 7\\)（錯誤，\\(f = d\\)）。<br>\n故選 (C)（或「\\(e > g\\)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 160 115\" class=\"w-36 h-28 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Row 1: 2 | a   b -->\n    <text x=\"32\" y=\"26\" font-size=\"16\" font-weight=\"bold\" fill=\"#0f172a\" text-anchor=\"middle\">2</text>\n    <text x=\"72\" y=\"26\" font-size=\"16\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">a</text>\n    <text x=\"110\" y=\"26\" font-size=\"16\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">b</text>\n\n    <!-- Short division bracket 1 -->\n    <line x1=\"48\" y1=\"10\" x2=\"48\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <line x1=\"48\" y1=\"36\" x2=\"130\" y2=\"36\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Row 2: e | c   d -->\n    <text x=\"32\" y=\"60\" font-size=\"16\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">e</text>\n    <text x=\"72\" y=\"60\" font-size=\"16\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">c</text>\n    <text x=\"110\" y=\"60\" font-size=\"16\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">d</text>\n\n    <!-- Short division bracket 2 -->\n    <line x1=\"48\" y1=\"36\" x2=\"48\" y2=\"70\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <line x1=\"48\" y1=\"70\" x2=\"130\" y2=\"70\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n\n    <!-- Row 3:     f   g -->\n    <text x=\"72\" y=\"96\" font-size=\"16\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">f</text>\n    <text x=\"110\" y=\"96\" font-size=\"16\" font-weight=\"bold\" font-style=\"italic\" fill=\"#0f172a\" text-anchor=\"middle\">g</text>\n  </svg>\n</div>\n"
        }
      ]
    }
  ]
};