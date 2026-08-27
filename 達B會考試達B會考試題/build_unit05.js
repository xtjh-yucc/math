const fs = require('fs');

// ==================== UNIT 05 ====================
const unit05 = {
  unitId: "05",
  unitName: "05-解一元一次方程式",
  bookInfo: "第一冊第 3 章",
  novelTheme: "倚天屠龍記 (元末·九陽神功·太極劍法)",
  levels: [
    {
      levelId: "05-exam",
      levelName: "歷屆會考精選",
      questions: [
        {
          id: "05-exam-1",
          source: "112會考大陸考場 第九題",
          questionText: "某小吃店裡每份肉圓的售價均相同，且為了響應環保，外帶肉圓時自備容器則該份肉圓可折抵若干元。阿雋外帶 3 份肉圓，其中 1 份自備容器，共付 125 元。隔天阿雋和朋友一共 5 人，每人外帶 1 份肉圓且其中 2 份自備容器，共付 207 元。來自備容器外帶 1 份肉圓可折抵多少元？",
          options: [
            { text: "2 元", isCorrect: false },
            { text: "3 元", isCorrect: false },
            { text: "4 元", isCorrect: true },
            { text: "5 元", isCorrect: false }
          ],
          explanation: "設每份肉圓原價 \\(x\\) 元，自備容器折抵 \\(y\\) 元。\\[\\begin{cases} 3x - y = 125 \\\\ 5x - 2y = 207 \\end{cases}\\]第 1 式乘 2 減第 2 式：\\(6x - 2y - (5x - 2y) = 250 - 207 \\implies x = 43\\)。代入第 1 式得 \\(3(43) - y = 125 \\implies 129 - y = 125 \\implies y = 4\\) 元。故選 (C)。"
        }
      ]
    },
    {
      levelId: "05-practice-1",
      levelName: "練功房 1--一元一次式",
      questions: [
        {
          id: "05-p1-1",
          source: "92 基測 I 第 8 題",
          questionText: "下列四個敘述，哪一個是正確的？",
          options: [
            { text: "\\(3x\\) 表示 \\(3 + x\\)", isCorrect: false },
            { text: "\\(x^2\\) 表示 \\(x + x\\)", isCorrect: false },
            { text: "\\(3x^2\\) 表示 \\(3x \\cdot 3x\\)", isCorrect: false },
            { text: "\\(3x + 5\\) 表示 \\(x + x + x + 5\\)", isCorrect: true }
          ],
          explanation: "\\(3x = x + x + x\\)，故 \\(3x + 5 = x + x + x + 5\\)。故選 (D)。"
        },
        {
          id: "05-p1-2",
          source: "92 基測 I 第 11 題",
          questionText: "化簡 \\(2(3x - 1) - 3(x + 2)\\) 之後，可得下列哪一個結果？",
          options: [
            { text: "\\(3x - 8\\)", isCorrect: true },
            { text: "\\(3x + 4\\)", isCorrect: false },
            { text: "\\(3x + 5\\)", isCorrect: false },
            { text: "\\(9x + 4\\)", isCorrect: false }
          ],
          explanation: "\\(6x - 2 - 3x - 6 = 3x - 8\\)。故選 (A)。"
        },
        {
          id: "05-p1-3",
          source: "100 基測 I 第 3 題",
          questionText: "化簡 \\(5(2x - 3) - 4(3 - 2x)\\) 之後，可得下列哪一個結果？",
          options: [
            { text: "\\(2x - 27\\)", isCorrect: false },
            { text: "\\(8x - 15\\)", isCorrect: false },
            { text: "\\(12x - 15\\)", isCorrect: false },
            { text: "\\(18x - 27\\)", isCorrect: true }
          ],
          explanation: "\\(10x - 15 - 12 + 8x = 18x - 27\\)。故選 (D)。"
        },
        {
          id: "05-p1-4",
          source: "100 聯測第 7 題",
          questionText: "化簡 \\(\\frac{1}{4}(-4x + 8) - 3(4 - 5x)\\)，可得下列哪一個結果？",
          options: [
            { text: "\\(-16x - 10\\)", isCorrect: false },
            { text: "\\(-16x - 4\\)", isCorrect: false },
            { text: "\\(56x - 40\\)", isCorrect: false },
            { text: "\\(14x - 10\\)", isCorrect: true }
          ],
          explanation: "\\((-x + 2) - (12 - 15x) = -x + 2 - 12 + 15x = 14x - 10\\)。故選 (D)。"
        },
        {
          id: "05-p1-5",
          source: "99 基測 II 第 7 題",
          questionText: "化簡 \\(\\frac{x - 1}{3} - \\frac{3x + 1}{2} + 1\\)，可得下列哪一個結果？",
          options: [
            { text: "\\(-7x + 7\\)", isCorrect: false },
            { text: "\\(-7x + 11\\)", isCorrect: false },
            { text: "\\(\\frac{-7x + 7}{6}\\)", isCorrect: false },
            { text: "\\(\\frac{-7x + 1}{6}\\)", isCorrect: true }
          ],
          explanation: "通分分母為 6：\\(\\frac{2(x - 1) - 3(3x + 1) + 6}{6} = \\frac{2x - 2 - 9x - 3 + 6}{6} = \\frac{-7x + 1}{6}\\)。故選 (D)。"
        },
        {
          id: "05-p1-6",
          source: "91 基測 I 第 12 題",
          questionText: "百貨公司舉辦促銷活動，將原價 \\(x\\) 元的衣服改為 \\((\\frac{3}{5}x + 1)\\) 元出售。請問下列哪一個敘述可作為此百貨公司的促銷標語？",
          options: [
            { text: "原價打三折再加 1 元", isCorrect: false },
            { text: "原價打三五折再加 1 元", isCorrect: false },
            { text: "原價打四折再加 1 元", isCorrect: false },
            { text: "原價打六折再加 1 元", isCorrect: true }
          ],
          explanation: "\\(\\frac{3}{5} = 0.6 = 60\\%\\)，即為打六折，故為「原價打六折再加 1 元」。故選 (D)。"
        },
        {
          id: "05-p1-7",
          source: "102 會考試辦第 12 題",
          questionText: "已知在 KTV 唱歌消費，除了唱歌的費用外，還需多付 10% 的服務費。若小明在 KTV 唱歌，含服務費共花了 \\(x\\) 元，則他付的服務費可用下列哪一個式子表示？",
          options: [
            { text: "\\(\\frac{1}{10}x\\)", isCorrect: false },
            { text: "\\(\\frac{9}{10}x\\)", isCorrect: false },
            { text: "\\(\\frac{1}{11}x\\)", isCorrect: true },
            { text: "\\(\\frac{9}{11}x\\)", isCorrect: false }
          ],
          explanation: "設唱歌原費用為 \\(y\\) 元，含服務費 \\(x = y \\times (1 + 10\\%) = 1.1y = \\frac{11}{10}y \\implies y = \\frac{10}{11}x\\)。服務費 \\(= 0.1y = \\frac{1}{10} \\times \\frac{10}{11}x = \\frac{1}{11}x\\)。故選 (C)。"
        },
        {
          id: "05-p1-8",
          source: "109 會考第 14 題",
          questionText: "附圖為朵朵披薩屋的公告（1.披薩售價皆調漲10%；2.會員結帳優惠從打八五折調整為打九折）。若一個夏威夷披薩調漲前的售價為 \\(x\\) 元，則會員購買一個夏威夷披薩的花費，公告前後相差多少元？",
          options: [
            { text: "\\(0.05x\\)", isCorrect: false },
            { text: "\\(0.09x\\)", isCorrect: false },
            { text: "\\(0.14x\\)", isCorrect: true },
            { text: "\\(0.15x\\)", isCorrect: false }
          ],
          explanation: "公告前花費：\\(0.85x\\) 元。公告後售價調為 \\(1.1x\\) 元，打九折花費 \\(= 1.1x \\times 0.9 = 0.99x\\) 元。前後相差 \\(= 0.99x - 0.85x = 0.14x\\) 元。故選 (C)。"
        }
      ]
    },
    {
      levelId: "05-practice-2",
      levelName: "練功房 2--一元一次方程式",
      questions: [
        {
          id: "05-p2-1",
          source: "91 基測 II 第 4 題",
          questionText: "請問下列哪一個選項是方程式 \\(36 - x \\div 7 = 6\\) 的解法？",
          options: [
            { text: "\\(x = 6 \\times 7 + 36\\)", isCorrect: false },
            { text: "\\(x = (36 - 6) \\times 7\\)", isCorrect: true },
            { text: "\\(x = (36 + 6) \\times 7\\)", isCorrect: false },
            { text: "\\(x = 6 \\times (36 - 7)\\)", isCorrect: false }
          ],
          explanation: "\\(36 - \\frac{x}{7} = 6 \\implies \\frac{x}{7} = 36 - 6 \\implies x = (36 - 6) \\times 7\\)。故選 (B)。"
        },
        {
          id: "05-p2-2",
          source: "98 基測 II 第 9 題",
          questionText: "解方程式 \\(x - 2 \\div \\frac{5}{6} = \\frac{1}{30}\\)，得 \\(x = ?\\)",
          options: [
            { text: "\\(\\frac{51}{25}\\)", isCorrect: false },
            { text: "\\(\\frac{73}{30}\\)", isCorrect: true },
            { text: "\\(\\frac{73}{36}\\)", isCorrect: false },
            { text: "\\(\\frac{60}{27}\\)", isCorrect: false }
          ],
          explanation: "\\(2 \\div \\frac{5}{6} = 2 \\times \\frac{6}{5} = \\frac{12}{5} = \\frac{72}{30}\\)。\\(x - \\frac{72}{30} = \\frac{1}{30} \\implies x = \\frac{73}{30}\\)。故選 (B)。"
        },
        {
          id: "05-p2-3",
          source: "96 基測 I 第 5 題",
          questionText: "解方程式 \\((3x + 2) + 2[(x - 1) - (2x + 1)] = 6\\)，得 \\(x = ?\\)",
          options: [
            { text: "2", isCorrect: false },
            { text: "4", isCorrect: false },
            { text: "6", isCorrect: false },
            { text: "8", isCorrect: true }
          ],
          explanation: "\\((x - 1) - (2x + 1) = -x - 2\\)。原式化簡：\\(3x + 2 + 2(-x - 2) = 6 \\implies 3x + 2 - 2x - 4 = 6 \\implies x - 2 = 6 \\implies x = 8\\)。故選 (D)。"
        },
        {
          id: "05-p2-4",
          source: "93 基測 II 第 4 題",
          questionText: "某一書店提供多種面額的圖書禮券，小娟用 \\(y\\) 張伍佰元的圖書禮券和 5 張貳佰元的圖書禮券，剛好可買一套 4500 元的書籍，依題意可列出下列哪一個方程式？",
          options: [
            { text: "\\((y + 5) \\times 500 + 200 = 4500\\)", isCorrect: false },
            { text: "\\(y \\times 200 = 4500 - 5 \\times 500\\)", isCorrect: false },
            { text: "\\(y \\times 500 + 5 \\times 200 = 4500\\)", isCorrect: true },
            { text: "\\(y \\times 500 = 4500 - y \\times 200\\)", isCorrect: false }
          ],
          explanation: "\\(y\\) 張 500 元禮券價值 \\(y \\times 500\\)，5 張 200 元禮券價值 \\(5 \\times 200\\)，總金額為 4500 元，方程式為 \\(y \\times 500 + 5 \\times 200 = 4500\\)。故選 (C)。"
        },
        {
          id: "05-p2-5",
          source: "95 基測 II 第 4 題",
          questionText: "安安與家人到游泳池游泳，買 2 張全票與 3 張學生票共付了 155 元。設學生票每張 \\(x\\) 元，全票每張比學生票貴 15 元，則下列哪一個式子可用來表示題目中的數量關係？",
          options: [
            { text: "\\(155 - 3x = 2(x + 15)\\)", isCorrect: true },
            { text: "\\(155 - 3x = 2(x - 15)\\)", isCorrect: false },
            { text: "\\(155 - 3(x - 15) = 2x\\)", isCorrect: false },
            { text: "\\(155 - 3(x + 15) = 2x\\)", isCorrect: false }
          ],
          explanation: "全票每張 \\(x + 15\\) 元。2 張全票費用為 \\(2(x + 15)\\)，總付 155 元扣除 3 張學生票 \\(3x\\) 即為全票總價：\\(155 - 3x = 2(x + 15)\\)。故選 (A)。"
        },
        {
          id: "05-p2-6",
          source: "98 基測 II 第 7 題",
          questionText: "有一丟銅板遊戲，其規則是丟出正面得 3 分，丟出反面得 2 分。小民參加此遊戲，共丟了 26 次，得 68 分，求小民共丟出幾次反面？",
          options: [
            { text: "6", isCorrect: false },
            { text: "10", isCorrect: true },
            { text: "13", isCorrect: false },
            { text: "20", isCorrect: false }
          ],
          explanation: "設反面 \\(x\\) 次，則正面 \\(26 - x\\) 次。\\[3(26 - x) + 2x = 68 \\implies 78 - 3x + 2x = 68 \\implies 78 - x = 68 \\implies x = 10\\]故選 (B)。"
        },
        {
          id: "05-p2-7",
          source: "99 基測 I 第 2 題",
          questionText: "小芬買 15 份禮物，共花了 900 元，已知每份禮物內都有 1 包餅乾及每支售價 20 元的棒棒糖 2 支。若每包餅乾的售價為 \\(x\\) 元，則依題意可列出下列哪一個一元一次方程式？",
          options: [
            { text: "\\(15(2x + 20) = 900\\)", isCorrect: false },
            { text: "\\(15x + 20 \\times 2 = 900\\)", isCorrect: false },
            { text: "\\(15(x + 20 \\times 2) = 900\\)", isCorrect: true },
            { text: "\\(15 \\times x \\times 2 + 20 = 900\\)", isCorrect: false }
          ],
          explanation: "每份禮物包含 1 包餅乾（\\(x\\) 元）與 2 支棒棒糖（\\(20 \\times 2\\) 元），每份價格為 \\(x + 20 \\times 2\\)。15 份總價為 \\(15(x + 20 \\times 2) = 900\\)。故選 (C)。"
        },
        {
          id: "05-p2-8",
          source: "102 基測第 13 題",
          questionText: "附圖表示小勳到商店購買 2 個單價相同的布丁和 10 根單價相同的棒棒糖的經過。店員先收 200 元，隨後發現多算了 2 根棒棒糖的錢，退還 20 元。根據附圖，判斷布丁和棒棒糖的單價相差多少元？",
          options: [
            { text: "20 元", isCorrect: false },
            { text: "30 元", isCorrect: true },
            { text: "40 元", isCorrect: false },
            { text: "50 元", isCorrect: false }
          ],
          explanation: "多算 2 根棒棒糖退 20 元，表示棒棒糖每根 \\(20 \\div 2 = 10\\) 元。店員原先將總價算成 2 個布丁 + 12 根棒棒糖 = 200 元，因此 2 個布丁 = \\(200 - 12 \\times 10 = 80\\) 元，布丁每個 40 元。兩者單價相差 \\(40 - 10 = 30\\) 元。故選 (B)。"
        },
        {
          id: "05-p2-9",
          source: "102 基測第 5 題",
          questionText: "右表為服飾店販賣的服飾與原價對照表（外套250元，襯衫125元，褲子125元）。某日服飾店舉辦大拍賣，外套依原價打六折出售，襯衫和褲子依原價打八折出售，服飾共賣出 200 件，共得 24000 元。若外套賣出 \\(x\\) 件，則依題意可列出哪一個一元一次方程式？",
          options: [
            { text: "\\(0.6 \\times 250x + 0.8 \\times 125(200 + x) = 24000\\)", isCorrect: false },
            { text: "\\(0.6 \\times 250x + 0.8 \\times 125(200 - x) = 24000\\)", isCorrect: true },
            { text: "\\(0.8 \\times 250x + 0.6 \\times 250(200 + x) = 24000\\)", isCorrect: false },
            { text: "\\(0.8 \\times 250x + 0.8 \\times 125(200 + x) = 24000\\)", isCorrect: false }
          ],
          explanation: "外套特價 \\(0.6 \\times 250\\) 元，共賣 \\(x\\) 件；襯衫和褲子原價皆 125 元，打八折後皆為 \\(0.8 \\times 125\\) 元，共賣 \\(200 - x\\) 件。總收入方程式為 \\(0.6 \\times 250x + 0.8 \\times 125(200 - x) = 24000\\)。故選 (B)。"
        },
        {
          id: "05-p2-10",
          source: "107 會考第 10 題",
          questionText: "右圖為大興電器行的促銷活動傳單（原價7800元，限量50台，前20台每台再折800元），已知促銷第一天美食牌微波爐賣出 10 台且其銷售額為 61000 元（含前幾台折價及正常特價）。若活動期間此款微波爐總共賣出 50 台，則其總銷售額為多少元？",
          options: [
            { text: "305000", isCorrect: false },
            { text: "321000", isCorrect: false },
            { text: "329000", isCorrect: true },
            { text: "342000", isCorrect: false }
          ],
          explanation: "設特價為 \\(x\\) 元，前 20 台每台 \\(x - 800\\) 元。第一天 10 台皆在前 20 台內：\\(10(x - 800) = 61000 \\implies x - 800 = 6100 \\implies x = 6900\\) 元。賣出 50 台總額包含前 20 台每台 6100 元，後 30 台每台 6900 元：\\(20 \\times 6100 + 30 \\times 6900 = 122000 + 207000 = 329000\\) 元。故選 (C)。"
        },
        {
          id: "05-p2-11",
          source: "98 基測 I 第 9 題",
          questionText: "動物園的門票售價：成人票每張 50 元，兒童票每張 30 元。某日動物園售出門票 700 張，共得 29000 元。設兒童票售出 \\(x\\) 張，依題意可列出下列哪一個一元一次方程式？",
          options: [
            { text: "\\(30x + 50(700 - x) = 29000\\)", isCorrect: true },
            { text: "\\(50x + 30(700 - x) = 29000\\)", isCorrect: false },
            { text: "\\(30x + 50(700 + x) = 29000\\)", isCorrect: false },
            { text: "\\(50x + 30(700 + x) = 29000\\)", isCorrect: false }
          ],
          explanation: "兒童票售出 \\(x\\) 張，成人票售出 \\(700 - x\\) 張。總收入為 \\(30x + 50(700 - x) = 29000\\)。故選 (A)。"
        }
      ]
    }
  ]
};

fs.writeFileSync('d:/達B會考試題/quiz_data/unit05.js', 'module.exports = ' + JSON.stringify(unit05, null, 2) + ';');
console.log('Unit 05 built successfully');
