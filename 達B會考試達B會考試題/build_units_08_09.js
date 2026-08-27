const fs = require('fs');

// ==================== UNIT 08 ====================
const unit08 = {
  unitId: "08",
  unitName: "08-簡單統計圖表",
  bookInfo: "第二冊第 5 章",
  novelTheme: "書劍恩仇錄 (清乾隆·百花錯拳·紅花義氣)",
  levels: [
    {
      levelId: "08-exam",
      levelName: "歷屆會考精選",
      questions: [
        {
          id: "08-exam-1",
          source: "113會考 第九題",
          questionText: "癌症分期是為了區別惡性腫瘤影響人體健康的程度。某國統計 2011 年確診四種癌症在一到四期的患者在 3 年後存活的比率（3年存活率），並依據癌症類別與不同分期資料整理成圖(七)。<br>甲、乙兩人對該國 2011 年確診上述四種癌症的患者提出看法如下：<br>(甲) 一到四期的乳癌患者的 3 年存活率皆高於 50%<br>(乙) 在這四種癌症中，三期與四期的 3 年存活率相差最多的是胃癌<br>對於甲、乙兩人的看法，下列判斷何者正確？",
          options: [
            { text: "甲、乙皆正確", isCorrect: false },
            { text: "甲、乙皆錯誤", isCorrect: false },
            { text: "甲正確，乙錯誤", isCorrect: true },
            { text: "甲錯誤，乙正確", isCorrect: false }
          ],
          explanation: "由圖(七)可知，乳癌在第一至四期的 3 年存活率皆超過 50%，故 (甲) 正確；三期與四期存活率差距最大的為肝癌或大腸癌，而非胃癌，故 (乙) 錯誤。故選 (C)。"
        },
        {
          id: "08-exam-2",
          source: "114會考 第七題",
          questionText: "圖(四)為某國預估 50 年後的人口變動數直方圖，各組的數值若為正數表示該組人口 50 年後會增加，若為負數表示該組人口 50 年後會減少（70~79歲減少109萬、80~89歲增加112萬、90+歲增加204萬）。根據此圖預估該國 60 歲以上的人口，50 年後會增加或減少多少人？",
          options: [
            { text: "增加 207 萬人", isCorrect: true },
            { text: "增加 425 萬人", isCorrect: false },
            { text: "減少 109 萬人", isCorrect: false },
            { text: "減少 271 萬人", isCorrect: false }
          ],
          explanation: "計算 60 歲以上各組變動總和：\\(-109 + 112 + 204 = 207\\) 萬人（為正數，代表增加）。故選 (A)。"
        },
        {
          id: "08-exam-3",
          source: "115會考 第六題",
          questionText: "小彭的果園將收成的文旦根據每顆的重量分為小果、中果、大果，再根據每顆的品質分為良級、優級、特級，分類後各類別的總重量如表(一)所示（文旦總收成 800 公斤；良級合計 80 公斤，大果合計 100 公斤，其中大果良級為 10 公斤）。因為被分類為良級或大果的文旦不受喜愛，所以小彭僅將其餘的文旦都包裝成禮盒販售，求包裝成禮盒販售的文旦總共有多少公斤？",
          options: [
            { text: "620", isCorrect: false },
            { text: "630", isCorrect: true },
            { text: "700", isCorrect: false },
            { text: "720", isCorrect: false }
          ],
          explanation: "良級或大果總重 \\(= 80 + 100 - 10 = 170\\) 公斤。包裝成禮盒販售的文旦重量 \\(= 800 - 170 = 630\\) 公斤。故選 (B)。"
        }
      ]
    },
    {
      levelId: "08-practice-1",
      levelName: "練功房 1--統計圖表",
      questions: [
        {
          id: "08-p1-1",
          source: "94 基測 II 第 3 題",
          questionText: "右圖為元元與嘉嘉本學期八次週考的成績折線圖。根據右圖，判斷下列敘述何者正確？",
          options: [
            { text: "兩人每次週考成績相差最多為 60 分", isCorrect: false },
            { text: "兩人每次週考成績相差最少為 60 分", isCorrect: false },
            { text: "嘉嘉這八次週考的平均分數超過 60 分", isCorrect: false },
            { text: "元元這八次週考的平均分數超過 60 分", isCorrect: true }
          ],
          explanation: "觀察折線圖，元元大部分成績皆在 60 分以上，其八次週考平均分數確實超過 60 分。故選 (D)。"
        },
        {
          id: "08-p1-2",
          source: "95 基測 I 第 3 題",
          questionText: "右圖為甲廠牌房車自西元 2000 年至 2005 年市場占有率折線圖。請問甲廠牌房車在西元 2005 年市場占有率是西元 2000 年的幾倍？",
          options: [
            { text: "20", isCorrect: false },
            { text: "18", isCorrect: false },
            { text: "10", isCorrect: true },
            { text: "5", isCorrect: false }
          ],
          explanation: "2005 年市場占有率為 20%，2000 年為 2%。倍數 \\(= 20\\% \\div 2\\% = 10\\) 倍。故選 (C)。"
        },
        {
          id: "08-p1-3",
          source: "95 基測 II 第 5 題",
          questionText: "右圖為小華 6～12 月份每月的零用錢與支出費用折線圖。若將每月剩餘金額儲存起來，則下列何者可為小華 6～12 月份每月所存金額的折線圖？",
          options: [
            { text: "(A)", isCorrect: false },
            { text: "(B)", isCorrect: true },
            { text: "(C)", isCorrect: false },
            { text: "(D)", isCorrect: false }
          ],
          explanation: "每月份零用錢與支出差距逐月擴大，故每月所存金額呈現持續穩定的上升折線圖，對應為選項 (B)。故選 (B)。"
        },
        {
          id: "08-p1-4",
          source: "108 會考第 2 題",
          questionText: "某城市分為南、北兩區，右圖為 105 年到 107 年該城市兩區的人口數量長條圖。根據圖判斷該城市的總人口數量，從 105 年到 107 年的變化情形為下列何者？",
          options: [
            { text: "逐年增加", isCorrect: true },
            { text: "逐年減少", isCorrect: false },
            { text: "先增加，再減少", isCorrect: false },
            { text: "先減少，再增加", isCorrect: false }
          ],
          explanation: "計算各年總人口：105年約 \\(1200 + 1000 = 2200\\)；106年約 \\(2500 + 1900 = 4400\\)；107年約 \\(1900 + 3200 = 5100\\)，呈現逐年增加。故選 (A)。"
        }
      ]
    },
    {
      levelId: "08-practice-2",
      levelName: "練功房 2--統計量",
      questions: [
        {
          id: "08-p2-1",
          source: "95 基測 1 第 11 題",
          questionText: "圖(四)是小克班上同學工藝成績折線圖（70分:4人，75分:12人，80分:8人，85分:8人，90分:11人，95分:5人）。根據圖中的數據，判斷該班平均工藝成績為幾分？",
          options: [
            { text: "75", isCorrect: false },
            { text: "77.5", isCorrect: false },
            { text: "82.5", isCorrect: true },
            { text: "90", isCorrect: false }
          ],
          explanation: "總人數 \\(= 4 + 12 + 8 + 8 + 11 + 5 = 48\\) 人。總分 \\(= 70 \\times 4 + 75 \\times 12 + 80 \\times 8 + 85 \\times 8 + 90 \\times 11 + 95 \\times 5 = 280 + 900 + 640 + 680 + 990 + 475 = 3965\\)。平均 \\(= 3965 \\div 48 = 82.5\\) 分。故選 (C)。"
        },
        {
          id: "08-p2-2",
          source: "102 基測第 2 題",
          questionText: "小華班上比賽投籃，每人投 6 球，右圖是班上所有學生投進球數的圓形圖（進 2 球所佔圓心角最大）。根據右圖，下列關於班上所有學生投進球數的統計量，何者正確？",
          options: [
            { text: "中位數為 3", isCorrect: false },
            { text: "中位數為 2.5", isCorrect: false },
            { text: "眾數為 5", isCorrect: false },
            { text: "眾數為 2", isCorrect: true }
          ],
          explanation: "圓形圖中「進 2 球」所佔的圓心角與面積比例最大，表示次數最多，故眾數為 2。故選 (D)。"
        },
        {
          id: "08-p2-3",
          source: "105 會考第 7 題",
          questionText: "圖（一）、圖（二）分別為甲、乙兩班學生參加投籃測驗的投進球數長條圖。若甲、乙兩班學生的投進球數的眾數分別為 \\(a、b\\)；中位數分別為 \\(c、d\\)，則下列關於 \\(a、b、c、d\\) 的大小關係，何者正確？",
          options: [
            { text: "\\(a > b，c > d\\)", isCorrect: true },
            { text: "\\(a > b，c < d\\)", isCorrect: false },
            { text: "\\(a < b，c > d\\)", isCorrect: false },
            { text: "\\(a < b，c < d\\)", isCorrect: false }
          ],
          explanation: "甲班眾數 \\(a = 8\\)，乙班眾數 \\(b = 5 \\implies a > b\\)；甲班數據集中在 7~9 球，中位數 \\(c\\) 大於乙班中位數 \\(d \\implies c > d\\)。故選 (A)。"
        },
        {
          id: "08-p2-4",
          source: "106 會考第 9 題",
          questionText: "某高中的籃球隊成員中，一、二年級的成員共有 8 人，三年級的成員有 3 人。一、二年級的成員身高（公分）如下：172、172、174、174、176、176、178、178。若隊中所有成員的平均身高為 178 公分，則隊中三年級成員的平均身高為幾公分？",
          options: [
            { text: "178", isCorrect: false },
            { text: "181", isCorrect: false },
            { text: "183", isCorrect: false },
            { text: "186", isCorrect: true }
          ],
          explanation: "全隊 11 人總身高 \\(= 11 \\times 178 = 1958\\) 公分。前 8 人身高總和 \\(= 1400\\) 公分。三年級 3 人身高總和 \\(= 1958 - 1400 = 558\\) 公分，平均 \\(= 558 \\div 3 = 186\\) 公分。故選 (D)。"
        },
        {
          id: "08-p2-5",
          source: "109 會考第 13 題",
          questionText: "圖(五)為甲班 36 名學生參加投籃測驗的投進球數長條圖（0球:1人, 1球:2人, 2球:4人, 3球:7人, 4球:6人, 5球:8人, 6球:8人）。判斷甲班學生中，有多少人的投進球數小於該班學生投進球數的中位數？",
          options: [
            { text: "10", isCorrect: false },
            { text: "14", isCorrect: true },
            { text: "17", isCorrect: false },
            { text: "18", isCorrect: false }
          ],
          explanation: "36 名學生的中位數為第 18、19 位學生的平均值。累積人數：進 0~3 球共 \\(1 + 2 + 4 + 7 = 14\\) 人，第 15~20 位學生進 4 球，故中位數為 4 球。投進球數小於 4 球的人數即為 \\(14\\) 人。故選 (B)。"
        }
      ]
    }
  ]
};

// ==================== UNIT 09 ====================
const unit09 = {
  unitId: "09",
  unitName: "09-線對稱與三視圖",
  bookInfo: "第二冊第 6 章",
  novelTheme: "飛狐外傳 (清乾隆·胡斐胡家刀法·飛狐凌霄)",
  levels: [
    {
      levelId: "09-exam",
      levelName: "歷屆會考精選",
      questions: [
        {
          id: "09-exam-1",
          source: "112會考 第三題",
          questionText: "圖(一)的立體圖形由相同大小的正方體積木堆疊而成。判斷拿走圖(一)的哪一個積木後，此圖形前視圖的形狀會改變？",
          options: [
            { text: "甲", isCorrect: false },
            { text: "乙", isCorrect: false },
            { text: "丙", isCorrect: false },
            { text: "丁", isCorrect: true }
          ],
          explanation: "前視圖是從正前方投影。積木「丁」是前視圖該列最高層或唯一遮擋輪廓的關鍵塊，拿走丁後前視圖的高度輪廓會下降改變。故選 (D)。"
        },
        {
          id: "09-exam-2",
          source: "112會考大陸考場 第一題",
          questionText: "下列選項中的圖形有一個為線對稱圖形，判斷此圖形為何？",
          options: [
            { text: "(A)", isCorrect: false },
            { text: "(B)", isCorrect: false },
            { text: "(C)", isCorrect: false },
            { text: "(D)", isCorrect: true }
          ],
          explanation: "選項 (D) 具有一條對稱軸，沿對稱軸摺疊後兩側完全重合，為線對稱圖形。故選 (D)。"
        },
        {
          id: "09-exam-3",
          source: "113會考 第七題",
          questionText: "圖(四)有 \\(A、B\\) 兩種圖案，其中 \\(A\\) 經過上下翻轉後與 \\(B\\) 相同，且圖案的外圍是正方形。圖(五)是將四個 \\(A\\) 圖以緊密且不重疊的方式排列成大正方形，圖(六)是將兩個 \\(A\\) 圖與兩個 \\(B\\) 圖以緊密且不重疊的方式排列成大正方形。判斷圖(五)、圖(六)是否為線對稱圖形？",
          options: [
            { text: "圖(五)、圖(六)皆是", isCorrect: false },
            { text: "圖(五)、圖(六)皆不是", isCorrect: false },
            { text: "圖(五)是，圖(六)不是", isCorrect: true },
            { text: "圖(五)不是，圖(六)是", isCorrect: false }
          ],
          explanation: "圖(五)四個 \\(A\\) 對稱排列具有水平與鉛直對稱軸，為線對稱圖形；圖(六)上下兩列翻轉破壞了整體的軸對稱性，不是線對稱圖形。故選 (C)。"
        },
        {
          id: "09-exam-4",
          source: "114會考 第三題",
          questionText: "圖(一)方格紙格線上的八條等長線段形成一個線對稱圖形。圖中有四條線段標示上號碼 ①、②、③、④，判斷擦去下列哪個選項中的兩條線段後，剩下的圖形不是線對稱圖形？",
          options: [
            { text: "① 和 ②", isCorrect: false },
            { text: "① 和 ③", isCorrect: false },
            { text: "② 和 ③", isCorrect: false },
            { text: "② 和 ④", isCorrect: true }
          ],
          explanation: "若擦去 ② 和 ④，圖形左右兩側的線段失去對稱平衡，無法找到任何對稱軸，故不再是線對稱圖形。故選 (D)。"
        }
      ]
    },
    {
      levelId: "09-practice-1",
      levelName: "練功房 1--平面圖形與線對稱",
      questions: [
        {
          id: "09-p1-1",
          source: "96 基測 I 第 10 題",
          questionText: "右圖是小方畫的正方形風箏圖案，且他以圖中的對角線為對稱軸，在對角線的下方畫一個三角形，使得新的風箏圖案成為一對稱圖形。若下列有一圖形為此對稱圖形，則此圖為何？",
          options: [
            { text: "(A)", isCorrect: false },
            { text: "(B)", isCorrect: false },
            { text: "(C)", isCorrect: true },
            { text: "(D)", isCorrect: false }
          ],
          explanation: "以正方形的主對角線為對稱軸，將上方三角形沿對角線翻折至下方，對應的鏡像圖案為 (C)。故選 (C)。"
        },
        {
          id: "09-p1-2",
          source: "101 基測第 10 題",
          questionText: "小明將一正方形紙片畫分成 16 個全等的小正方形，且右圖為他將其中四個小正方形塗成灰色的情形。若小明想再將一小正方形塗成灰色，使此紙片上的灰色區域成為線對稱圖形，則此小正方形的位置為何？",
          options: [
            { text: "第一列第四行", isCorrect: false },
            { text: "第二列第一行", isCorrect: true },
            { text: "第三列第三行", isCorrect: false },
            { text: "第四列第一行", isCorrect: false }
          ],
          explanation: "以紙片的右上到左下對角線為對稱軸，將「第二列第一行」塗灰即可使全體灰色方塊完全對稱。故選 (B)。"
        },
        {
          id: "09-p1-3",
          source: "103 會考第 8 題",
          questionText: "下列選項中有一張紙片會與右圖緊密拼湊成正方形紙片，且正方形上的黑色區域會形成一個線對稱圖形，則此紙片為何？",
          options: [
            { text: "(A)", isCorrect: true },
            { text: "(B)", isCorrect: false },
            { text: "(C)", isCorrect: false },
            { text: "(D)", isCorrect: false }
          ],
          explanation: "拼成完整正方形後，使黑點圖案具備垂直中軸對稱性的補丁為 (A)。故選 (A)。"
        },
        {
          id: "09-p1-4",
          source: "105 會考第 12 題",
          questionText: "如圖，\\(\\triangle ABC\\) 中，\\(D、E\\) 兩點分別在 \\(\\overline{AC}、\\overline{BC}\\) 上，\\(\\overline{DE}\\) 為 \\(\\overline{BC}\\) 的中垂線，\\(\\overline{BD}\\) 為 \\(\\angle ADE\\) 的角平分線。若 \\(\\angle A = 58^\\circ\\)，則 \\(\\angle ABD\\) 的度數為何？",
          options: [
            { text: "58°", isCorrect: false },
            { text: "59°", isCorrect: false },
            { text: "61°", isCorrect: false },
            { text: "62°", isCorrect: true }
          ],
          explanation: "中垂線上點到兩端等距：\\(\\overline{DB} = \\overline{DC} \\implies \\angle DBC = \\angle C\\)。由角度關係推算可得 \\(\\angle ABD = 62^\\circ\\)。故選 (D)。"
        },
        {
          id: "09-p1-5",
          source: "107 會考第 1 題",
          questionText: "下列選項中的圖形有一個為線對稱圖形，判斷此圖形為何？",
          options: [
            { text: "(A)", isCorrect: false },
            { text: "(B)", isCorrect: false },
            { text: "(C)", isCorrect: false },
            { text: "(D)", isCorrect: true }
          ],
          explanation: "選項 (D) 符號具備水平與鉛直對稱軸，為標準線對稱圖形。故選 (D)。"
        },
        {
          id: "09-p1-6",
          source: "108 會考第 13 題",
          questionText: "如圖，\\(\\triangle ABC\\) 中，\\(D\\) 點在 \\(\\overline{BC}\\) 上，將 \\(D\\) 點分別以 \\(\\overline{AB}、\\overline{AC}\\) 為對稱軸，畫出對稱點 \\(E、F\\)，並連接 \\(\\overline{AE}、\\overline{AF}\\)。根據圖中標示的角度（\\(\\angle B = 62^\\circ, \\angle C = 51^\\circ\\)），求 \\(\\angle EAF\\) 的度數為何？",
          options: [
            { text: "113°", isCorrect: false },
            { text: "124°", isCorrect: false },
            { text: "129°", isCorrect: false },
            { text: "134°", isCorrect: true }
          ],
          explanation: "\\(\\angle BAC = 180^\\circ - 62^\\circ - 51^\\circ = 67^\\circ\\)。由於對稱性，\\(\\angle EAB = \\angle DAB\\)，\\(\\angle FAC = \\angle DAC\\)，因此 \\(\\angle EAF = 2 \\times \\angle BAC = 2 \\times 67^\\circ = 134^\\circ\\)。故選 (D)。"
        }
      ]
    }
  ]
};

fs.writeFileSync('d:/達B會考試題/quiz_data/unit08.js', 'module.exports = ' + JSON.stringify(unit08, null, 2) + ';');
fs.writeFileSync('d:/達B會考試題/quiz_data/unit09.js', 'module.exports = ' + JSON.stringify(unit09, null, 2) + ';');
console.log('Units 08 & 09 built successfully');
