module.exports = {
  "unitId": "05",
  "unitName": "05-解一元一次方程式",
  "bookInfo": "第一冊第 3 章",
  "novelTheme": "倚天屠龍記 (元末·九陽神功·太極劍法)",
  "levels": [
    {
      "levelId": "05-exam",
      "levelName": "歷屆會考精選",
      "questions": [
        {
          "id": "05-exam-1",
          "source": "112會考大陸考場 第九題",
          "questionText": "某小吃店裡每份肉圓的售價均相同，且為了響應環保，外帶肉圓時自備容器則該份肉圓可折抵若干元。阿雋外帶 3 份肉圓，其中 1 份自備容器，共付 125 元。隔天阿雋和朋友一共 5 人，每人外帶 1 份肉圓且其中 2 份自備容器，共付 207 元。來自備容器外帶 1 份肉圓可折抵多少元？",
          "options": [
            {
              "text": "2 元",
              "isCorrect": false
            },
            {
              "text": "3 元",
              "isCorrect": false
            },
            {
              "text": "4 元",
              "isCorrect": true
            },
            {
              "text": "5 元",
              "isCorrect": false
            }
          ],
          "explanation": "設每份肉圓原價 \\(x\\) 元，自備容器折抵 \\(y\\) 元。\\[\\begin{cases} 3x - y = 125 \\\\ 5x - 2y = 207 \\end{cases}\\]第 1 式乘 2 減第 2 式：\\(6x - 2y - (5x - 2y) = 250 - 207 \\implies x = 43\\)。代入第 1 式得 \\(3(43) - y = 125 \\implies 129 - y = 125 \\implies y = 4\\) 元。故選 (C)。"
        }
      ]
    },
    {
      "levelId": "05-practice-1",
      "levelName": "練功房 1--一元一次式",
      "questions": [
        {
          "id": "05-p1-1",
          "source": "92 基測 I 第 8 題",
          "questionText": "下列四個敘述，哪一個是正確的？",
          "options": [
            {
              "text": "\\(3x\\) 表示 \\(3 + x\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x^2\\) 表示 \\(x + x\\)",
              "isCorrect": false
            },
            {
              "text": "\\(3x^2\\) 表示 \\(3x \\cdot 3x\\)",
              "isCorrect": false
            },
            {
              "text": "\\(3x + 5\\) 表示 \\(x + x + x + 5\\)",
              "isCorrect": true
            }
          ],
          "explanation": "\\(3x = x + x + x\\)，故 \\(3x + 5 = x + x + x + 5\\)。故選 (D)。"
        },
        {
          "id": "05-p1-2",
          "source": "92 基測 I 第 11 題",
          "questionText": "化簡 \\(2(3x - 1) - 3(x + 2)\\) 之後，可得下列哪一個結果？",
          "options": [
            {
              "text": "\\(3x - 8\\)",
              "isCorrect": true
            },
            {
              "text": "\\(3x + 4\\)",
              "isCorrect": false
            },
            {
              "text": "\\(3x + 5\\)",
              "isCorrect": false
            },
            {
              "text": "\\(9x + 4\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(6x - 2 - 3x - 6 = 3x - 8\\)。故選 (A)。"
        },
        {
          "id": "05-p1-3",
          "source": "100 基測 I 第 3 題",
          "questionText": "化簡 \\(5(2x - 3) - 4(3 - 2x)\\) 之後，可得下列哪一個結果？",
          "options": [
            {
              "text": "\\(2x - 27\\)",
              "isCorrect": false
            },
            {
              "text": "\\(8x - 15\\)",
              "isCorrect": false
            },
            {
              "text": "\\(12x - 15\\)",
              "isCorrect": false
            },
            {
              "text": "\\(18x - 27\\)",
              "isCorrect": true
            }
          ],
          "explanation": "\\(10x - 15 - 12 + 8x = 18x - 27\\)。故選 (D)。"
        },
        {
          "id": "05-p1-4",
          "source": "100 聯測第 7 題",
          "questionText": "化簡 \\(\\frac{1}{4}(-4x + 8) - 3(4 - 5x)\\)，可得下列哪一個結果？",
          "options": [
            {
              "text": "\\(-16x - 10\\)",
              "isCorrect": false
            },
            {
              "text": "\\(-16x - 4\\)",
              "isCorrect": false
            },
            {
              "text": "\\(56x - 40\\)",
              "isCorrect": false
            },
            {
              "text": "\\(14x - 10\\)",
              "isCorrect": true
            }
          ],
          "explanation": "\\((-x + 2) - (12 - 15x) = -x + 2 - 12 + 15x = 14x - 10\\)。故選 (D)。"
        },
        {
          "id": "05-p1-5",
          "source": "99 基測 II 第 7 題",
          "questionText": "化簡 \\(\\frac{x - 1}{3} - \\frac{3x + 1}{2} + 1\\)，可得下列哪一個結果？",
          "options": [
            {
              "text": "\\(-7x + 7\\)",
              "isCorrect": false
            },
            {
              "text": "\\(-7x + 11\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{-7x + 7}{6}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{-7x + 1}{6}\\)",
              "isCorrect": true
            }
          ],
          "explanation": "通分分母為 6：\\(\\frac{2(x - 1) - 3(3x + 1) + 6}{6} = \\frac{2x - 2 - 9x - 3 + 6}{6} = \\frac{-7x + 1}{6}\\)。故選 (D)。"
        },
        {
          "id": "05-p1-6",
          "source": "91 基測 I 第 12 題",
          "questionText": "百貨公司舉辦促銷活動，將原價 \\(x\\) 元的衣服改為 \\((\\frac{3}{5}x + 1)\\) 元出售。請問下列哪一個敘述可作為此百貨公司的促銷標語？",
          "options": [
            {
              "text": "原價打三折再加 1 元",
              "isCorrect": false
            },
            {
              "text": "原價打三五折再加 1 元",
              "isCorrect": false
            },
            {
              "text": "原價打四折再加 1 元",
              "isCorrect": false
            },
            {
              "text": "原價打六折再加 1 元",
              "isCorrect": true
            }
          ],
          "explanation": "\\(\\frac{3}{5} = 0.6 = 60\\%\\)，即為打六折，故為「原價打六折再加 1 元」。故選 (D)。"
        },
        {
          "id": "05-p1-7",
          "source": "102 會考試辦第 12 題",
          "questionText": "已知在 KTV 唱歌消費，除了唱歌的費用外，還需多付 10% 的服務費。若小明在 KTV 唱歌，含服務費共花了 \\(x\\) 元，則他付的服務費可用下列哪一個式子表示？",
          "options": [
            {
              "text": "\\(\\frac{1}{10}x\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{9}{10}x\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{1}{11}x\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\frac{9}{11}x\\)",
              "isCorrect": false
            }
          ],
          "explanation": "設唱歌原費用為 \\(y\\) 元，含服務費 \\(x = y \\times (1 + 10\\%) = 1.1y = \\frac{11}{10}y \\implies y = \\frac{10}{11}x\\)。服務費 \\(= 0.1y = \\frac{1}{10} \\times \\frac{10}{11}x = \\frac{1}{11}x\\)。故選 (C)。"
        },
        {
          "id": "05-p1-8",
          "source": "109 會考第 14 題",
          "questionText": "附圖為朵朵披薩屋的公告（1.披薩售價皆調漲10%；2.會員結帳優惠從打八五折調整為打九折）。若一個夏威夷披薩調漲前的售價為 \\(x\\) 元，則會員購買一個夏威夷披薩的花費，公告前後相差多少元？",
          "options": [
            {
              "text": "\\(0.05x\\)",
              "isCorrect": false
            },
            {
              "text": "\\(0.09x\\)",
              "isCorrect": false
            },
            {
              "text": "\\(0.14x\\)",
              "isCorrect": true
            },
            {
              "text": "\\(0.15x\\)",
              "isCorrect": false
            }
          ],
          "explanation": "公告前花費：\\(0.85x\\) 元。公告後售價調為 \\(1.1x\\) 元，打九折花費 \\(= 1.1x \\times 0.9 = 0.99x\\) 元。前後相差 \\(= 0.99x - 0.85x = 0.14x\\) 元。故選 (C)。",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"inline-block bg-rose-50 border-2 border-rose-300 rounded-2xl p-4 max-w-sm text-left shadow-sm\">\n    <div class=\"text-rose-900 font-black text-xs sm:text-sm mb-1 text-center\">🍕 朵朵披薩屋 外送公告 🍕</div>\n    <div class=\"text-xs text-slate-700 leading-relaxed font-bold\">\n      • 訂購一個大披薩送 2 罐飲料<br>\n      • 每次外送外加外送費 50 元<br>\n      • 滿額優惠活動：當次消費總金額可折抵 80 元\n    </div>\n  </div>\n</div>\n"
        }
      ]
    },
    {
      "levelId": "05-practice-2",
      "levelName": "練功房 2--一元一次方程式",
      "questions": [
        {
          "id": "05-p2-1",
          "source": "91 基測 II 第 4 題",
          "questionText": "請問下列哪一個選項是方程式 \\(36 - x \\div 7 = 6\\) 的解法？",
          "options": [
            {
              "text": "\\(x = 6 \\times 7 + 36\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x = (36 - 6) \\times 7\\)",
              "isCorrect": true
            },
            {
              "text": "\\(x = (36 + 6) \\times 7\\)",
              "isCorrect": false
            },
            {
              "text": "\\(x = 6 \\times (36 - 7)\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(36 - \\frac{x}{7} = 6 \\implies \\frac{x}{7} = 36 - 6 \\implies x = (36 - 6) \\times 7\\)。故選 (B)。"
        },
        {
          "id": "05-p2-2",
          "source": "98 基測 II 第 9 題",
          "questionText": "解方程式 \\(x - 2 \\div \\frac{5}{6} = \\frac{1}{30}\\)，得 \\(x = ?\\)",
          "options": [
            {
              "text": "\\(\\frac{51}{25}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{73}{30}\\)",
              "isCorrect": true
            },
            {
              "text": "\\(\\frac{73}{36}\\)",
              "isCorrect": false
            },
            {
              "text": "\\(\\frac{60}{27}\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(2 \\div \\frac{5}{6} = 2 \\times \\frac{6}{5} = \\frac{12}{5} = \\frac{72}{30}\\)。\\(x - \\frac{72}{30} = \\frac{1}{30} \\implies x = \\frac{73}{30}\\)。故選 (B)。"
        },
        {
          "id": "05-p2-3",
          "source": "96 基測 I 第 5 題",
          "questionText": "解方程式 \\((3x + 2) + 2[(x - 1) - (2x + 1)] = 6\\)，得 \\(x = ?\\)",
          "options": [
            {
              "text": "2",
              "isCorrect": false
            },
            {
              "text": "4",
              "isCorrect": false
            },
            {
              "text": "6",
              "isCorrect": false
            },
            {
              "text": "8",
              "isCorrect": true
            }
          ],
          "explanation": "\\((x - 1) - (2x + 1) = -x - 2\\)。原式化簡：\\(3x + 2 + 2(-x - 2) = 6 \\implies 3x + 2 - 2x - 4 = 6 \\implies x - 2 = 6 \\implies x = 8\\)。故選 (D)。"
        },
        {
          "id": "05-p2-4",
          "source": "93 基測 II 第 4 題",
          "questionText": "某一書店提供多種面額的圖書禮券，小娟用 \\(y\\) 張伍佰元的圖書禮券和 5 張貳佰元的圖書禮券，剛好可買一套 4500 元的書籍，依題意可列出下列哪一個方程式？",
          "options": [
            {
              "text": "\\((y + 5) \\times 500 + 200 = 4500\\)",
              "isCorrect": false
            },
            {
              "text": "\\(y \\times 200 = 4500 - 5 \\times 500\\)",
              "isCorrect": false
            },
            {
              "text": "\\(y \\times 500 + 5 \\times 200 = 4500\\)",
              "isCorrect": true
            },
            {
              "text": "\\(y \\times 500 = 4500 - y \\times 200\\)",
              "isCorrect": false
            }
          ],
          "explanation": "\\(y\\) 張 500 元禮券價值 \\(y \\times 500\\)，5 張 200 元禮券價值 \\(5 \\times 200\\)，總金額為 4500 元，方程式為 \\(y \\times 500 + 5 \\times 200 = 4500\\)。故選 (C)。"
        },
        {
          "id": "05-p2-5",
          "source": "95 基測 II 第 4 題",
          "questionText": "安安與家人到游泳池游泳，買 2 張全票與 3 張學生票共付了 155 元。設學生票每張 \\(x\\) 元，全票每張比學生票貴 15 元，則下列哪一個式子可用來表示題目中的數量關係？",
          "options": [
            {
              "text": "\\(155 - 3x = 2(x + 15)\\)",
              "isCorrect": true
            },
            {
              "text": "\\(155 - 3x = 2(x - 15)\\)",
              "isCorrect": false
            },
            {
              "text": "\\(155 - 3(x - 15) = 2x\\)",
              "isCorrect": false
            },
            {
              "text": "\\(155 - 3(x + 15) = 2x\\)",
              "isCorrect": false
            }
          ],
          "explanation": "全票每張 \\(x + 15\\) 元。2 張全票費用為 \\(2(x + 15)\\)，總付 155 元扣除 3 張學生票 \\(3x\\) 即為全票總價：\\(155 - 3x = 2(x + 15)\\)。故選 (A)。"
        },
        {
          "id": "05-p2-6",
          "source": "98 基測 II 第 7 題",
          "questionText": "有一丟銅板遊戲，其規則是丟出正面得 3 分，丟出反面得 2 分。小民參加此遊戲，共丟了 26 次，得 68 分，求小民共丟出幾次反面？",
          "options": [
            {
              "text": "6",
              "isCorrect": false
            },
            {
              "text": "10",
              "isCorrect": true
            },
            {
              "text": "13",
              "isCorrect": false
            },
            {
              "text": "20",
              "isCorrect": false
            }
          ],
          "explanation": "設反面 \\(x\\) 次，則正面 \\(26 - x\\) 次。\\[3(26 - x) + 2x = 68 \\implies 78 - 3x + 2x = 68 \\implies 78 - x = 68 \\implies x = 10\\]故選 (B)。"
        },
        {
          "id": "05-p2-7",
          "source": "99 基測 I 第 2 題",
          "questionText": "小芬買 15 份禮物，共花了 900 元，已知每份禮物內都有 1 包餅乾及每支售價 20 元的棒棒糖 2 支。若每包餅乾的售價為 \\(x\\) 元，則依題意可列出下列哪一個一元一次方程式？",
          "options": [
            {
              "text": "\\(15(2x + 20) = 900\\)",
              "isCorrect": false
            },
            {
              "text": "\\(15x + 20 \\times 2 = 900\\)",
              "isCorrect": false
            },
            {
              "text": "\\(15(x + 20 \\times 2) = 900\\)",
              "isCorrect": true
            },
            {
              "text": "\\(15 \\times x \\times 2 + 20 = 900\\)",
              "isCorrect": false
            }
          ],
          "explanation": "每份禮物包含 1 包餅乾（\\(x\\) 元）與 2 支棒棒糖（\\(20 \\times 2\\) 元），每份價格為 \\(x + 20 \\times 2\\)。15 份總價為 \\(15(x + 20 \\times 2) = 900\\)。故選 (C)。"
        },
        {
          "id": "05-p2-8",
          "source": "102 基測第 13 題",
          "questionText": "附圖表示小勳到商店購買 2 個單價相同的布丁和 10 根單價相同的棒棒糖的經過。根據附圖，判斷布丁和棒棒糖的單價相差多少元？",
          "options": [
            {
              "text": "30 元",
              "isCorrect": true
            },
            {
              "text": "20 元",
              "isCorrect": false
            },
            {
              "text": "40 元",
              "isCorrect": false
            },
            {
              "text": "50 元",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **求棒棒糖單價**：<br>\n   店員多算了 2 根棒棒糖的錢，退還 20 元：<br>\n   \\[\n   2 \\times \\text{棒棒糖單價} = 20 \\implies \\text{棒棒糖單價} = 20 \\div 2 = \\mathbf{10}\\text{ 元}\n   \\]\n2. **求布丁單價**：<br>\n   店員原先收 200 元，退還 20 元後，小勳實際應付金額為：<br>\n   \\[\n   200 - 20 = 180\\text{ 元}\n   \\]\n   這 180 元包含「2 個布丁 ＋ 10 根棒棒糖」：<br>\n   \\[\n   2 \\times \\text{布丁單價} + 10 \\times 10 = 180\n   \\]\n   \\[\n   2 \\times \\text{布丁單價} = 180 - 100 = 80 \\implies \\text{布丁單價} = \\mathbf{40}\\text{ 元}\n   \\]\n3. **計算單價差額**：<br>\n   \\[\n   40 - 10 = \\mathbf{30}\\text{ 元}\n   \\]\n故選 (B)（或「30 元」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"grid grid-cols-1 md:grid-cols-3 gap-2.5 max-w-2xl mx-auto\">\n    <!-- Panel 1 -->\n    <div class=\"border-2 border-slate-700 rounded-lg p-2.5 bg-slate-50 flex flex-col justify-between shadow-sm\">\n      <div class=\"bg-white border-2 border-slate-700 rounded-xl p-2 text-xs font-bold text-slate-800 relative mb-3 shadow-sm\">\n        「我要 2 個布丁<br>和 10 根棒棒糖。」\n        <div class=\"absolute -bottom-2 left-6 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-slate-700\"></div>\n      </div>\n      <div class=\"py-2\">\n        <svg viewBox=\"0 0 100 60\" class=\"w-28 h-16 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n          <!-- Counter -->\n          <rect x=\"50\" y=\"25\" width=\"45\" height=\"30\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n          <!-- Clerk (right) -->\n          <circle cx=\"75\" cy=\"15\" r=\"7\" fill=\"#fed7aa\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n          <path d=\"M 68,12 Q 75,6 82,12\" fill=\"#1e293b\"/>\n          <path d=\"M 67,23 L 83,23 L 80,35 L 70,35 Z\" fill=\"#3b82f6\" stroke=\"#334155\" stroke-width=\"1\"/>\n          <!-- Xiao-Xun (left) -->\n          <circle cx=\"25\" cy=\"20\" r=\"7\" fill=\"#fed7aa\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n          <path d=\"M 18,17 Q 25,10 32,17\" fill=\"#1e293b\"/>\n          <path d=\"M 18,28 L 32,28 L 30,50 L 20,50 Z\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1\"/>\n        </svg>\n      </div>\n      <div class=\"text-xs font-bold text-slate-500\">【購買需求】</div>\n    </div>\n\n    <!-- Panel 2 -->\n    <div class=\"border-2 border-slate-700 rounded-lg p-2.5 bg-slate-50 flex flex-col justify-between shadow-sm\">\n      <div class=\"bg-white border-2 border-slate-700 rounded-xl p-2 text-xs font-bold text-slate-800 relative mb-3 shadow-sm\">\n        「謝謝！這是您要的 2 個布丁和 10 根棒棒糖，<span class=\"text-amber-800 font-extrabold\">總共 200 元！</span>」\n        <div class=\"absolute -bottom-2 right-6 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-slate-700\"></div>\n      </div>\n      <div class=\"py-2\">\n        <svg viewBox=\"0 0 100 60\" class=\"w-28 h-16 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n          <!-- Counter -->\n          <rect x=\"25\" y=\"25\" width=\"50\" height=\"30\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n          <!-- 2 Puddings on counter -->\n          <polygon points=\"35,25 43,25 41,20 37,20\" fill=\"#f59e0b\" stroke=\"#334155\" stroke-width=\"0.8\"/>\n          <polygon points=\"45,25 53,25 51,20 47,20\" fill=\"#f59e0b\" stroke=\"#334155\" stroke-width=\"0.8\"/>\n          <!-- Lollipops on counter -->\n          <circle cx=\"58\" cy=\"20\" r=\"2.5\" fill=\"#ef4444\" stroke=\"#334155\" stroke-width=\"0.7\"/>\n          <circle cx=\"64\" cy=\"20\" r=\"2.5\" fill=\"#10b981\" stroke=\"#334155\" stroke-width=\"0.7\"/>\n          <!-- Clerk (right) -->\n          <circle cx=\"85\" cy=\"15\" r=\"6\" fill=\"#fed7aa\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n          <path d=\"M 78,22 L 92,22 L 90,35 L 80,35 Z\" fill=\"#3b82f6\" stroke=\"#334155\" stroke-width=\"1\"/>\n          <!-- Xiao-Xun (left) -->\n          <circle cx=\"15\" cy=\"20\" r=\"6\" fill=\"#fed7aa\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n          <path d=\"M 10,27 L 20,27 L 18,50 L 12,50 Z\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1\"/>\n        </svg>\n      </div>\n      <div class=\"text-xs font-bold text-amber-800\">【結帳 200 元】</div>\n    </div>\n\n    <!-- Panel 3 -->\n    <div class=\"border-2 border-slate-700 rounded-lg p-2.5 bg-slate-50 flex flex-col justify-between shadow-sm\">\n      <div class=\"bg-white border-2 border-slate-700 rounded-xl p-2 text-xs font-bold text-slate-800 relative mb-3 shadow-sm\">\n        「小朋友，我錢算錯了，<span class=\"text-rose-600 font-extrabold\">我多算 2 根棒棒糖的錢，我退還你 20 元。</span>」\n        <div class=\"absolute -bottom-2 right-6 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-slate-700\"></div>\n      </div>\n      <div class=\"py-2\">\n        <svg viewBox=\"0 0 100 60\" class=\"w-28 h-16 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n          <!-- Xiao-Xun with bag -->\n          <circle cx=\"28\" cy=\"20\" r=\"6.5\" fill=\"#fed7aa\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n          <path d=\"M 22,27 L 34,27 L 32,50 L 24,50 Z\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1\"/>\n          <rect x=\"33\" y=\"32\" width=\"7\" height=\"9\" rx=\"1.5\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1\"/>\n          <!-- Clerk running to return $20 -->\n          <circle cx=\"70\" cy=\"17\" r=\"6.5\" fill=\"#fed7aa\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n          <path d=\"M 64,24 L 78,22 L 82,42 L 72,44 Z\" fill=\"#3b82f6\" stroke=\"#334155\" stroke-width=\"1\"/>\n          <line x1=\"64\" y1=\"28\" x2=\"48\" y2=\"28\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n          <circle cx=\"45\" cy=\"28\" r=\"3\" fill=\"#fbbf24\" stroke=\"#d97706\" stroke-width=\"0.8\"/>\n        </svg>\n      </div>\n      <div class=\"text-xs font-bold text-rose-600\">【多算2根退20元】</div>\n    </div>\n  </div>\n</div>\n"
        },
        {
          "id": "05-p2-9",
          "source": "102 基測第 5 題",
          "questionText": "右表為服飾店販賣的服飾與原價對照表。某日服飾店舉辦大拍賣，外套依原價打六折出售，襯衫和褲子依原價打八折出售，服飾共賣出 200 件，共得 24000 元。若外套賣出 \\(x\\) 件，則依題意可列出哪一個一元一次方程式？",
          "options": [
            {
              "text": "0.6 × 250x + 0.8 × 125(200 - x) = 24000",
              "isCorrect": true
            },
            {
              "text": "0.6 × 250x + 0.8 × 125(200 + x) = 24000",
              "isCorrect": false
            },
            {
              "text": "0.8 × 250x + 0.6 × 250(200 + x) = 24000",
              "isCorrect": false
            },
            {
              "text": "0.8 × 250x + 0.8 × 125(200 + x) = 24000",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **分析各項服飾的折後售價與賣出件數**：<br>\n   - **外套**：原價 250 元，打六折售價為 \\(0.6 \\times 250\\) 元；賣出 \\(x\\) 件，收入為 \\(0.6 \\times 250x\\) 元。<br>\n   - **襯衫與褲子**：原價皆為 125 元，打八折售價皆為 \\(0.8 \\times 125\\) 元。<br>\n     因為總共賣出 200 件服飾，扣除外套 \\(x\\) 件後，襯衫與褲子合計賣出 \\((200 - x)\\) 件，<br>\n     襯衫與褲子的總收入為 \\(0.8 \\times 125(200 - x)\\) 元。<br>\n2. **列出一元一次方程式**：<br>\n   總收入共得 24000 元：<br>\n   \\[\n   \\mathbf{0.6 \\times 250x + 0.8 \\times 125(200 - x) = 24000}\n   \\]\n故選 (B)（或「\\(0.6 \\times 250x + 0.8 \\times 125(200 - x) = 24000\\)」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <div class=\"inline-block border-2 border-slate-700 rounded-lg overflow-hidden shadow-sm\">\n    <table class=\"border-collapse text-center\">\n      <thead>\n        <tr class=\"bg-slate-100 border-b-2 border-slate-700\">\n          <th class=\"py-2 px-6 font-bold text-slate-800 border-r-2 border-slate-700 text-sm\">服飾</th>\n          <th class=\"py-2 px-6 font-bold text-slate-800 text-sm\">原價（元）</th>\n        </tr>\n      </thead>\n      <tbody class=\"divide-y divide-slate-300 text-sm font-semibold text-slate-700 bg-white\">\n        <tr>\n          <td class=\"py-2 px-6 border-r-2 border-slate-700\">外套</td>\n          <td class=\"py-2 px-6 font-bold text-amber-900\">250</td>\n        </tr>\n        <tr>\n          <td class=\"py-2 px-6 border-r-2 border-slate-700\">襯衫</td>\n          <td class=\"py-2 px-6 font-bold text-amber-900\">125</td>\n        </tr>\n        <tr>\n          <td class=\"py-2 px-6 border-r-2 border-slate-700\">褲子</td>\n          <td class=\"py-2 px-6 font-bold text-amber-900\">125</td>\n        </tr>\n      </tbody>\n    </table>\n  </div>\n</div>\n"
        },
        {
          "id": "05-p2-10",
          "source": "107 會考第 10 題",
          "questionText": "右圖為大興電器行的促銷活動傳單，已知促銷第一天美食牌微波爐賣出 10 台且其銷售額為 61000 元。若活動期間此款微波爐總共賣出 50 台，則其總銷售額為多少元？",
          "options": [
            {
              "text": "329000",
              "isCorrect": true
            },
            {
              "text": "305000",
              "isCorrect": false
            },
            {
              "text": "321000",
              "isCorrect": false
            },
            {
              "text": "342000",
              "isCorrect": false
            }
          ],
          "explanation": "\n1. **求特價金額**：<br>\n   設微波爐促銷特價為 \\(x\\) 元。<br>\n   因為「前 20 台每台再折 800 元」，所以前 20 台每台售價為 \\((x - 800)\\) 元。<br>\n   第一天賣出 10 台（皆屬於前 20 台優惠範圍）：<br>\n   \\[\n   10(x - 800) = 61000 \\implies x - 800 = 6100 \\implies x = 6900\\text{ 元（促銷特價）}\n   \\]\n   前 20 台每台實際售價為 \\(6900 - 800 = 6100\\) 元。<br>\n2. **計算 50 台全數售出之總銷售額**：<br>\n   - 前 20 台（折價售出）：\\(20 \\times 6100 = 122000\\) 元。<br>\n   - 後 30 台（以特價 6900 元售出）：\\(30 \\times 6900 = 207000\\) 元。<br>\n   - 總銷售額為：<br>\n   \\[\n   122000 + 207000 = \\mathbf{329000}\\text{ 元}\n   \\]\n故選 (C)（或「329000」）。\n",
          "diagramSvg": "\n<div class=\"p-2 text-center\">\n  <svg viewBox=\"0 0 220 200\" class=\"w-56 h-52 mx-auto\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Outer flyer card frame -->\n    <rect x=\"5\" y=\"5\" width=\"210\" height=\"190\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.8\" rx=\"4\"/>\n\n    <!-- Flyer Title -->\n    <text x=\"110\" y=\"24\" font-size=\"14\" font-weight=\"extrabold\" fill=\"#0f172a\" text-anchor=\"middle\">美食牌微波爐</text>\n\n    <!-- ==================== Microwave Vector ==================== -->\n    <g transform=\"translate(20, 32)\">\n      <!-- Top 3D face -->\n      <polygon points=\"15,15 50,2 170,2 140,15\" fill=\"#94a3b8\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n      <!-- Right 3D face -->\n      <polygon points=\"140,15 170,2 170,72 140,85\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"1.2\"/>\n      <!-- Front main body -->\n      <rect x=\"15\" y=\"15\" width=\"125\" height=\"70\" rx=\"3\" fill=\"#e2e8f0\" stroke=\"#334155\" stroke-width=\"1.4\"/>\n      <!-- Glass door -->\n      <rect x=\"22\" y=\"22\" width=\"78\" height=\"56\" rx=\"2\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.2\"/>\n      <ellipse cx=\"61\" cy=\"55\" rx=\"28\" ry=\"10\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/>\n      <!-- Control Panel -->\n      <rect x=\"105\" y=\"22\" width=\"28\" height=\"56\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"1\"/>\n      <!-- Digital display -->\n      <rect x=\"108\" y=\"26\" width=\"22\" height=\"10\" rx=\"1\" fill=\"#0f172a\"/>\n      <text x=\"119\" y=\"34\" font-size=\"7\" font-weight=\"bold\" fill=\"#22c55e\" text-anchor=\"middle\">00:00</text>\n      <!-- Keypad buttons -->\n      <circle cx=\"112\" cy=\"42\" r=\"1.5\" fill=\"#64748b\"/>\n      <circle cx=\"119\" cy=\"42\" r=\"1.5\" fill=\"#64748b\"/>\n      <circle cx=\"126\" cy=\"42\" r=\"1.5\" fill=\"#64748b\"/>\n      <circle cx=\"112\" cy=\"48\" r=\"1.5\" fill=\"#64748b\"/>\n      <circle cx=\"119\" cy=\"48\" r=\"1.5\" fill=\"#64748b\"/>\n      <circle cx=\"126\" cy=\"48\" r=\"1.5\" fill=\"#64748b\"/>\n      <circle cx=\"112\" cy=\"54\" r=\"1.5\" fill=\"#64748b\"/>\n      <circle cx=\"119\" cy=\"54\" r=\"1.5\" fill=\"#64748b\"/>\n      <circle cx=\"126\" cy=\"54\" r=\"1.5\" fill=\"#64748b\"/>\n      <rect x=\"111\" y=\"62\" width=\"16\" height=\"8\" rx=\"1\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"0.8\"/>\n    </g>\n\n    <!-- ==================== Bottom Banner ==================== -->\n    <rect x=\"5\" y=\"130\" width=\"210\" height=\"65\" fill=\"#1e293b\" rx=\"0\"/>\n    <line x1=\"5\" y1=\"130\" x2=\"215\" y2=\"130\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n\n    <!-- Banner Text -->\n    <g fill=\"#ffffff\">\n      <!-- Original Price (strikethrough) -->\n      <text x=\"14\" y=\"148\" font-size=\"11\" font-weight=\"bold\">原價</text>\n      <text x=\"40\" y=\"148\" font-size=\"12\" font-weight=\"extrabold\" fill=\"#cbd5e1\">7800</text>\n      <line x1=\"38\" y1=\"144\" x2=\"72\" y2=\"144\" stroke=\"#ef4444\" stroke-width=\"1.8\"/>\n      <text x=\"74\" y=\"148\" font-size=\"11\" font-weight=\"bold\">元</text>\n\n      <!-- Limited quantity -->\n      <text x=\"14\" y=\"166\" font-size=\"11\" font-weight=\"bold\">限量 <tspan font-size=\"13\" font-weight=\"extrabold\" fill=\"#facc15\">50</tspan> 台！</text>\n\n      <!-- First 20 discount -->\n      <text x=\"14\" y=\"184\" font-size=\"11\" font-weight=\"bold\">前 <tspan font-size=\"12\" font-weight=\"extrabold\" fill=\"#facc15\">20</tspan> 台 每台 再折 <tspan font-size=\"12\" font-weight=\"extrabold\" fill=\"#f87171\">800</tspan> 元</text>\n    </g>\n\n    <!-- Starburst badge (特價中) -->\n    <g transform=\"translate(178, 155)\">\n      <!-- 12-pointed star -->\n      <path d=\"M 0,-18 L 4,-10 L 13,-13 L 10,-4 L 18,0 L 10,4 L 13,13 L 4,10 L 0,18 L -4,10 L -13,13 L -10,4 L -18,0 L -10,-4 L -13,-13 L -4,-10 Z\" fill=\"#ef4444\" stroke=\"#ffffff\" stroke-width=\"1\"/>\n      <text x=\"0\" y=\"4\" font-size=\"9\" font-weight=\"extrabold\" fill=\"#ffffff\" text-anchor=\"middle\">特價中</text>\n    </g>\n  </svg>\n</div>\n"
        },
        {
          "id": "05-p2-11",
          "source": "98 基測 I 第 9 題",
          "questionText": "動物園的門票售價：成人票每張 50 元，兒童票每張 30 元。某日動物園售出門票 700 張，共得 29000 元。設兒童票售出 \\(x\\) 張，依題意可列出下列哪一個一元一次方程式？",
          "options": [
            {
              "text": "\\(30x + 50(700 - x) = 29000\\)",
              "isCorrect": true
            },
            {
              "text": "\\(50x + 30(700 - x) = 29000\\)",
              "isCorrect": false
            },
            {
              "text": "\\(30x + 50(700 + x) = 29000\\)",
              "isCorrect": false
            },
            {
              "text": "\\(50x + 30(700 + x) = 29000\\)",
              "isCorrect": false
            }
          ],
          "explanation": "兒童票售出 \\(x\\) 張，成人票售出 \\(700 - x\\) 張。總收入為 \\(30x + 50(700 - x) = 29000\\)。故選 (A)。"
        }
      ]
    }
  ]
};