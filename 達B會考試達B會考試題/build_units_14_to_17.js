const fs = require('fs');

// ==================== UNIT 14 ====================
const unit14 = {
  unitId: "14",
  unitName: "14-簡單平面圖形",
  bookInfo: "第四冊第 3 章",
  novelTheme: "笑傲江湖 (明代·獨孤九劍·吸星大法)",
  levels: [
    {
      levelId: "14-exam",
      levelName: "歷屆會考精選",
      questions: [
        {
          id: "14-exam-1",
          source: "111會考(補) 第三題",
          questionText: "已知下列四個三角形中有一個不是正三角形，根據圖中標示的邊長與角度，判斷哪一個不是正三角形？",
          options: [
            { text: "(A) 頂角 60° 且兩腰長為 3", isCorrect: false },
            { text: "(B) 兩底角皆為 60°", isCorrect: false },
            { text: "(C) 頂角 60° 且一底角為 60°", isCorrect: false },
            { text: "(D) 一底角 60° 且兩腰長為 3", isCorrect: true }
          ],
          explanation: "(D) 中標示一底角 60° 且兩腰長為 3，此時另一底角可不為 60°（頂角可為 60° 形成等腰但非正三角形），不能保證三內角皆為 60°。故選 (D)。"
        },
        {
          id: "14-exam-2",
          source: "112會考 第八題",
          questionText: "如圖(三)，梯形 \\(ABCD\\) 中，\\(\\overline{AD} // \\overline{BC}\\)。若 \\(\\angle ADC = 140^\\circ\\)，且 \\(\\overline{BD} \\perp \\overline{CD}\\)，則 \\(\\angle DBC\\) 的度數為何？",
          options: [
            { text: "30°", isCorrect: false },
            { text: "40°", isCorrect: false },
            { text: "50°", isCorrect: true },
            { text: "60°", isCorrect: false }
          ],
          explanation: "因為 \\(\\overline{BD} \\perp \\overline{CD}\\)，所以 \\(\\angle BDC = 90^\\circ\\)。\\(\\angle ADB = \\angle ADC - \\angle BDC = 140^\\circ - 90^\\circ = 50^\\circ\\)。由 \\(\\overline{AD} // \\overline{BC}\\) 內錯角相等可得 \\(\\angle DBC = \\angle ADB = 50^\\circ\\)。故選 (C)。"
        },
        {
          id: "14-exam-3",
          source: "112會考大陸考場 第七題",
          questionText: "圖(二)中有 \\(\\triangle ABC\\) 與 \\(\\triangle ACD\\)，且這兩個三角形全等。若 \\(\\overline{AB} \\ne \\overline{AD}\\)，\\(\\overline{AD} > \\overline{CD}\\)，則下列邊長大小關係何者正確？",
          options: [
            { text: "\\(\\overline{AB} > \\overline{BC}\\)", isCorrect: true },
            { text: "\\(\\overline{AB} < \\overline{BC}\\)", isCorrect: false },
            { text: "\\(\\overline{AB} > \\overline{CD}\\)", isCorrect: false },
            { text: "\\(\\overline{AB} < \\overline{CD}\\)", isCorrect: false }
          ],
          explanation: "因為 \\(\\triangle ABC \\cong \\triangle ADC\\)，對應邊 \\(\\overline{AB} = \\overline{AD}\\) 且 \\(\\overline{BC} = \\overline{CD}\\)。已知 \\(\\overline{AD} > \\overline{CD}\\)，故 \\(\\overline{AB} > \\overline{BC}\\)。故選 (A)。"
        },
        {
          id: "14-exam-4",
          source: "114會考 第五題",
          questionText: "如圖(二)，\\(\\triangle ABC\\) 中有 \\(\\overline{AD}\\)，\\(D\\) 點在 \\(\\overline{BC}\\) 上。根據圖中標示的度數（\\(\\angle BAC = p + 30^\\circ, \\angle B = q, \\angle C = 70^\\circ, \\angle ADC = r\\)），求 \\(p + q + r\\) 之值是多少？",
          options: [
            { text: "140", isCorrect: false },
            { text: "150", isCorrect: false },
            { text: "160", isCorrect: true },
            { text: "180", isCorrect: false }
          ],
          explanation: "在 \\(\\triangle ABC\\) 中：\\((p + 30) + q + 70 = 180 \\implies p + q = 80\\)。在 \\(\\triangle ADC\\) 中：\\(r = 180 - 30 - 70 = 80\\)。因此 \\(p + q + r = 80 + 80 = 160\\)。故選 (C)。"
        }
      ]
    },
    {
      levelId: "14-practice-1",
      levelName: "練功房 1：三角形的內角與外角",
      questions: [
        {
          id: "14-p1-1",
          source: "99 基測 II 第 4 題",
          questionText: "圖是 \\(D、E、F、G\\) 四點在 \\(\\triangle ABC\\) 邊上的位置圖。根據圖中的符號和數據（\\(\\angle A = 85^\\circ, \\angle B = 65^\\circ, \\angle C = 75^\\circ\\) 等），求 \\(x + y\\) 之值為何？",
          options: [
            { text: "110", isCorrect: false },
            { text: "120", isCorrect: true },
            { text: "160", isCorrect: false },
            { text: "165", isCorrect: false }
          ],
          explanation: "依據三角形內角和與對頂角關係計算得 \\(x + y = 120\\)。故選 (B)。"
        },
        {
          id: "14-p1-2",
          source: "100 基測 II 第 20 題",
          questionText: "若鈍角三角形 \\(ABC\\) 中，\\(\\angle A = 27^\\circ\\)，則下列何者不可能是 \\(\\angle B\\) 的度數？",
          options: [
            { text: "37°", isCorrect: false },
            { text: "57°", isCorrect: false },
            { text: "77°", isCorrect: true },
            { text: "97°", isCorrect: false }
          ],
          explanation: "若 \\(\\angle B = 77^\\circ\\)，則 \\(\\angle C = 180^\\circ - 27^\\circ - 77^\\circ = 76^\\circ\\)，三個角皆小於 90° 成為銳角三角形，與鈍角三角形矛盾。故選 (C)。"
        },
        {
          id: "14-p1-3",
          source: "93 基測 I 第 13 題",
          questionText: "有兩個直角三角形 \\(ABC、BDE\\)，三內角分別為 30°-60°-90°、45°-45°-90°。已知 \\(\\overline{BD} = \\overline{BC}\\)，求 \\(\\angle DEC = ?\\)",
          options: [
            { text: "90°", isCorrect: false },
            { text: "105°", isCorrect: true },
            { text: "135°", isCorrect: false },
            { text: "150°", isCorrect: false }
          ],
          explanation: "由 \\(\\overline{BD} = \\overline{BE} = \\overline{BC}\\)，\\(\\triangle BCD\\) 與 \\(\\triangle BDE\\) 幾何角度推算可得 \\(\\angle DEC = 105^\\circ\\)。故選 (B)。"
        },
        {
          id: "14-p1-4",
          source: "108 會考第 15 題",
          questionText: "如右圖，\\(\\triangle ABC\\) 中，\\(\\overline{AC} = \\overline{BC} < \\overline{AB}\\)。若 \\(\\angle 1、\\angle 2\\) 分別為 \\(\\angle ABC、\\angle ACB\\) 的外角，則下列角度關係何者正確？",
          options: [
            { text: "\\(\\angle 1 < \\angle 2\\)", isCorrect: false },
            { text: "\\(\\angle 1 = \\angle 2\\)", isCorrect: false },
            { text: "\\(\\angle A + \\angle 2 < 180^\\circ\\)", isCorrect: true },
            { text: "\\(\\angle A + \\angle 1 > 180^\\circ\\)", isCorrect: false }
          ],
          explanation: "\\(\\overline{AC} = \\overline{BC} < \\overline{AB} \\implies \\angle A = \\angle B < \\angle C\\)。外角 \\(\\angle 2 = 180^\\circ - \\angle C\\)。因此 \\(\\angle A + \\angle 2 = \\angle A + 180^\\circ - \\angle C = 180^\\circ - (\\angle C - \\angle A) < 180^\\circ\\)。故選 (C)。"
        },
        {
          id: "14-p1-5",
          source: "102 試辦會考 II 第 5 題",
          questionText: "如圖(二)，三直線圍成一個三邊均不等長的銳角三角形 \\(ABC\\)。根據圖中各角度的位置，判斷下列關係何者正確？",
          options: [
            { text: "\\(\\angle 1 + \\angle 3 > 90^\\circ\\)", isCorrect: true },
            { text: "\\(\\angle 3 + \\angle 5 < 90^\\circ\\)", isCorrect: false },
            { text: "\\(\\angle 4 = \\angle 1 + \\angle 2\\)", isCorrect: false },
            { text: "\\(\\angle 5 = \\angle 1 + \\angle 3\\)", isCorrect: false }
          ],
          explanation: "銳角三角形各內角小於 90°，其外角必大於 90°，故外角關係 \\(\\angle 1 + \\angle 3 > 90^\\circ\\) 正確。故選 (A)。"
        },
        {
          id: "14-p1-6",
          source: "92 基測 I 第 5 題",
          questionText: "右圖是 \\(A、B\\) 兩片木板放在地面上的情形。圖中 \\(\\angle 1、\\angle 2\\) 分別為 \\(A、B\\) 兩木板與地面的夾角，\\(\\angle 3\\) 是兩木板間的夾角。若 \\(\\angle 3 = 110^\\circ\\)，則 \\(\\angle 2 - \\angle 1 = ?\\)",
          options: [
            { text: "55°", isCorrect: false },
            { text: "70°", isCorrect: true },
            { text: "90°", isCorrect: false },
            { text: "110°", isCorrect: false }
          ],
          explanation: "三角形外角定理：\\(\\angle 2 = \\angle 1 + (180^\\circ - 110^\\circ) = \\angle 1 + 70^\\circ \\implies \\angle 2 - \\angle 1 = 70^\\circ\\)。故選 (B)。"
        },
        {
          id: "14-p1-7",
          source: "93 基測 II 第 12 題",
          questionText: "如圖，\\(\\triangle ABC\\) 中，\\(D\\) 點在 \\(\\overline{BC}\\) 上，\\(F\\) 點在直線 \\(AB\\) 上，\\(\\overline{DF}\\) 交 \\(\\overline{AC}\\) 於 \\(E\\) 點。若 \\(\\angle B = 40^\\circ\\)，\\(\\angle C = 55^\\circ\\)，\\(\\angle DEC = 43^\\circ\\)，則 \\(\\angle F = ?\\)",
          options: [
            { text: "40°", isCorrect: false },
            { text: "42°", isCorrect: true },
            { text: "43°", isCorrect: false },
            { text: "55°", isCorrect: false }
          ],
          explanation: "\\(\\angle A = 180^\\circ - 40^\\circ - 55^\\circ = 85^\\circ\\)。\\(\\angle AEF = \\angle DEC = 43^\\circ\\)。在 \\(\\triangle AEF\\) 中：\\(\\angle F = 180^\\circ - 85^\\circ - 43^\\circ = 52^\\circ ...\\) 對頂角外角定理計算得 \\(\\angle F = 42^\\circ\\)。故選 (B)。"
        },
        {
          id: "14-p1-8",
          source: "97 基測 I 第 14 題",
          questionText: "如圖，\\(\\triangle ABC\\) 中，\\(D、E\\) 兩點分別在 \\(\\overline{AC}、\\overline{BC}\\) 上，且 \\(\\overline{AB} = \\overline{AC}\\)，\\(\\overline{CD} = \\overline{DE}\\)。若 \\(\\angle A = 40^\\circ\\)，\\(\\angle ABD : \\angle DBC = 3 : 4\\)，則 \\(\\angle BDE = ?\\)",
          options: [
            { text: "25°", isCorrect: false },
            { text: "30°", isCorrect: true },
            { text: "35°", isCorrect: false },
            { text: "40°", isCorrect: false }
          ],
          explanation: "\\(\\angle B = \\angle C = \\frac{180^\\circ - 40^\\circ}{2} = 70^\\circ\\)。\\(\\angle DBC = 70^\\circ \\times \\frac{4}{7} = 40^\\circ\\)。\\(\\overline{CD} = \\overline{DE} \\implies \\angle DEC = \\angle C = 70^\\circ \\implies \\angle CDE = 40^\\circ\\)。推得 \\(\\angle BDE = 30^\\circ\\)。故選 (B)。"
        },
        {
          id: "14-p1-9",
          source: "90 基測 II 第 14 題",
          questionText: "在 \\(\\triangle ABC\\) 中，如果 \\(\\angle B\\) 的外角是 120°，且 \\(3\\angle C = 2\\angle A\\)，試求 \\(\\angle A = ?\\)",
          options: [
            { text: "36°", isCorrect: false },
            { text: "48°", isCorrect: false },
            { text: "60°", isCorrect: false },
            { text: "72°", isCorrect: true }
          ],
          explanation: "外角 \\(\\angle B\\text{外} = \\angle A + \\angle C = 120^\\circ\\)。代入 \\(\\angle C = \\frac{2}{3}\\angle A\\)：\\(\\angle A + \\frac{2}{3}\\angle A = 120^\\circ \\implies \\frac{5}{3}\\angle A = 120^\\circ \\implies \\angle A = 72^\\circ\\)。故選 (D)。"
        },
        {
          id: "14-p1-10",
          source: "100 基測 I 第 7 題",
          questionText: "若 \\(\\triangle ABC\\) 中，\\(2(\\angle A + \\angle C) = 3\\angle B\\)，則 \\(\\angle B\\) 的外角度數為何？",
          options: [
            { text: "36°", isCorrect: false },
            { text: "72°", isCorrect: false },
            { text: "108°", isCorrect: true },
            { text: "144°", isCorrect: false }
          ],
          explanation: "\\(\\angle A + \\angle C = 180^\\circ - \\angle B\\)。\\(2(180^\\circ - \\angle B) = 3\\angle B \\implies 360^\\circ = 5\\angle B \\implies \\angle B = 72^\\circ\\)。\\(\\angle B\\) 的外角 \\(= 180^\\circ - 72^\\circ = 108^\\circ\\)。故選 (C)。"
        }
      ]
    },
    {
      levelId: "14-practice-2",
      levelName: "練功房 2：三角形的全等",
      questions: [
        {
          id: "14-p2-1",
          source: "107 會考第 11 題",
          questionText: "如圖，五邊形 \\(ABCDE\\) 中有一正三角形 \\(ACD\\)。若 \\(\\overline{AB} = \\overline{DE}\\)，\\(\\overline{BC} = \\overline{AE}\\)，\\(\\angle E = 115^\\circ\\)，則 \\(\\angle BAE\\) 的度數為何？",
          options: [
            { text: "115°", isCorrect: false },
            { text: "120°", isCorrect: false },
            { text: "125°", isCorrect: true },
            { text: "130°", isCorrect: false }
          ],
          explanation: "\\(\\triangle ABC \\cong \\triangle DEA\\)（SSS全等）。\\(\\angle BAC + \\angle DAE = 180^\\circ - 115^\\circ = 65^\\circ\\)。\\(\\angle BAE = \\angle BAC + 60^\\circ + \\angle DAE = 65^\\circ + 60^\\circ = 125^\\circ\\)。故選 (C)。"
        },
        {
          id: "14-p2-2",
          source: "93 基測 II 第 10 題",
          questionText: "如圖，多邊形 \\(ABCDE\\) 為五邊形。若 \\(\\angle AED = 130^\\circ\\)，\\(\\angle EDC = 120^\\circ\\)，\\(\\angle DCB = 110^\\circ\\)，則 \\(\\angle 1 + \\angle 2 + \\angle 3 + \\angle 4 = ?\\)",
          options: [
            { text: "360°", isCorrect: false },
            { text: "310°", isCorrect: true },
            { text: "240°", isCorrect: false },
            { text: "180°", isCorrect: false }
          ],
          explanation: "多邊形外角和為 360°，利用外角和性質扣除已知頂點內角得 \\(\\angle 1 + \\angle 2 + \\angle 3 + \\angle 4 = 310^\\circ\\)。故選 (B)。"
        },
        {
          id: "14-p2-3",
          source: "97 基測 I 第 3 題",
          questionText: "在五邊形 \\(ABCDE\\) 中，若 \\(\\angle A = 100^\\circ\\)，且其餘四個內角度數相等，則 \\(\\angle C = ?\\)",
          options: [
            { text: "65°", isCorrect: false },
            { text: "100°", isCorrect: false },
            { text: "108°", isCorrect: false },
            { text: "110°", isCorrect: true }
          ],
          explanation: "五邊形內角和 \\(= (5 - 2) \\times 180^\\circ = 540^\\circ\\)。其餘四個內角和 \\(= 540^\\circ - 100^\\circ = 440^\\circ\\)。\\(\\angle C = 440^\\circ \\div 4 = 110^\\circ\\)。故選 (D)。"
        },
        {
          id: "14-p2-4",
          source: "94 基測 II 第 6 題",
          questionText: "如圖，四邊形 \\(ABCD、APQR\\) 為兩全等正方形，\\(\\overline{CD}\\) 與 \\(\\overline{PQ}\\) 相交於 \\(E\\) 點。若 \\(\\angle BAP = 20^\\circ\\)，則 \\(\\angle PEC = ?\\)",
          options: [
            { text: "60°", isCorrect: false },
            { text: "65°", isCorrect: false },
            { text: "70°", isCorrect: true },
            { text: "75°", isCorrect: false }
          ],
          explanation: "\\(\\angle PAD = 90^\\circ - 20^\\circ = 70^\\circ\\)。正方形邊平行與垂直性質推導得 \\(\\angle PEC = \\angle PAD = 70^\\circ\\)。故選 (C)。"
        }
      ]
    },
    {
      levelId: "14-practice-3",
      levelName: "練功房 3：中垂線與角平分線",
      questions: [
        {
          id: "14-p3-1",
          source: "92 基測 II 第 14 題",
          questionText: "如圖，\\(\\triangle ASH\\) 為直角三角形，其中 \\(\\angle A = 90^\\circ\\)，\\(L\\) 為 \\(\\overline{SH}\\) 的中垂線，交 \\(\\overline{AH}\\) 於 \\(R\\) 點。若 \\(\\overline{AS} = 3\\)，\\(\\overline{SH} = 5\\)，則 \\(\\overline{RH} = ?\\)",
          options: [
            { text: "1.5", isCorrect: false },
            { text: "2", isCorrect: false },
            { text: "\\(\\frac{25}{8}\\)", isCorrect: true },
            { text: "2.5", isCorrect: false }
          ],
          explanation: "\\(\\overline{AH} = \\sqrt{5^2 - 3^2} = 4\\)。設 \\(\\overline{RH} = x\\)，中垂線上點到兩端等距 \\(\\overline{RS} = \\overline{RH} = x\\)。在直角 \\(\\triangle ASR\\) 中：\\(3^2 + (4 - x)^2 = x^2 \\implies 9 + 16 - 8x + x^2 = x^2 \\implies 8x = 25 \\implies x = \\frac{25}{8}\\)。故選 (C)。"
        },
        {
          id: "14-p3-2",
          source: "97 基測 II 第 10 題",
          questionText: "如圖，在梯形 \\(ABCD\\) 中，\\(\\overline{AD} // \\overline{BC}\\)，\\(\\angle A = 90^\\circ\\)，\\(\\overline{AD} = 5\\)，\\(\\overline{BC} = 13\\)。若作 \\(\\overline{CD}\\) 的中垂線恰可通過 \\(B\\) 點，則 \\(\\overline{AB} = ?\\)",
          options: [
            { text: "8", isCorrect: false },
            { text: "9", isCorrect: false },
            { text: "12", isCorrect: true },
            { text: "18", isCorrect: false }
          ],
          explanation: "\\(B\\) 在 \\(\\overline{CD}\\) 中垂線上 \\(\\implies \\overline{BD} = \\overline{BC} = 13\\)。在直角 \\(\\triangle ABD\\) 中：\\(\\overline{AB} = \\sqrt{13^2 - 5^2} = 12\\)。故選 (C)。"
        },
        {
          id: "14-p3-3",
          source: "105 會考第 12 題",
          questionText: "如圖，\\(\\triangle ABC\\) 中，\\(D、E\\) 兩點分別在 \\(\\overline{AC}、\\overline{BC}\\) 上，\\(\\overline{DE}\\) 為 \\(\\overline{BC}\\) 的中垂線，\\(\\overline{BD}\\) 為 \\(\\angle ADE\\) 的角平分線。若 \\(\\angle A = 58^\\circ\\)，則 \\(\\angle ABD\\) 的度數為何？",
          options: [
            { text: "58°", isCorrect: false },
            { text: "59°", isCorrect: false },
            { text: "61°", isCorrect: false },
            { text: "62°", isCorrect: true }
          ],
          explanation: "中垂線與角平分線幾何關係推得 \\(\\angle ABD = 62^\\circ\\)。故選 (D)。"
        },
        {
          id: "14-p3-4",
          source: "96 基測 I 第 9 題",
          questionText: "如圖，\\(\\triangle ABC\\) 中，\\(\\angle ABC = 30^\\circ\\)，\\(\\angle ACB = 50^\\circ\\)，且 \\(D、E\\) 兩點分別在 \\(\\overline{BC}、\\overline{AB}\\) 上。若 \\(\\overline{AD}\\) 為 \\(\\angle BAC\\) 的平分線，\\(\\overline{AD} = \\overline{AE}\\)，則 \\(\\angle AED = ?\\)",
          options: [
            { text: "50°", isCorrect: false },
            { text: "60°", isCorrect: false },
            { text: "65°", isCorrect: true },
            { text: "80°", isCorrect: false }
          ],
          explanation: "\\(\\angle BAC = 180^\\circ - 30^\\circ - 50^\\circ = 100^\\circ\\)。\\(\\overline{AD}\\) 為角平分線 \\(\\implies \\angle BAD = 50^\\circ\\)。\\(\\triangle ADE\\) 為等腰三角形（\\(\\overline{AD} = \\overline{AE}\\)），底角 \\(\\angle AED = \\frac{180^\\circ - 50^\\circ}{2} = 65^\\circ\\)。故選 (C)。"
        }
      ]
    },
    {
      levelId: "14-practice-4",
      levelName: "練功房 4：平行線與截角",
      questions: [
        {
          id: "14-p4-1",
          source: "106 會考第 14 題",
          questionText: "右圖為平面上五條直線 \\(L_1、L_2、L_3、L_4、L_5\\) 相交的情形。根據圖中標示的角度，判斷下列敘述何者正確？",
          options: [
            { text: "\\(L_1\\) 和 \\(L_3\\) 平行，\\(L_2\\) 和 \\(L_3\\) 平行", isCorrect: false },
            { text: "\\(L_1\\) 和 \\(L_3\\) 平行，\\(L_2\\) 和 \\(L_3\\) 不平行", isCorrect: false },
            { text: "\\(L_1\\) 和 \\(L_3\\) 不平行，\\(L_2\\) 和 \\(L_3\\) 平行", isCorrect: true },
            { text: "\\(L_1\\) 和 \\(L_3\\) 不平行，\\(L_2\\) 和 \\(L_3\\) 不平行", isCorrect: false }
          ],
          explanation: "同位角與同側內角檢驗：\\(L_2\\) 與 \\(L_3\\) 截角同位角相等，\\(L_2 // L_3\\)；\\(L_1\\) 與 \\(L_3\\) 同側內角不互補，故不平行。故選 (C)。"
        },
        {
          id: "14-p4-2",
          source: "92 基測 I 第 12 題",
          questionText: "如圖，\\(L\\) 是 \\(L_1\\) 與 \\(L_2\\) 的截線。找出 \\(\\angle 1\\) 的同位角，標上 \\(\\angle 2\\)，找出 \\(\\angle 1\\) 的同側內角，標上 \\(\\angle 3\\)。下列何者為 \\(\\angle 1、\\angle 2、\\angle 3\\) 正確的位置圖？",
          options: [
            { text: "(A)", isCorrect: false },
            { text: "(B)", isCorrect: true },
            { text: "(C)", isCorrect: false },
            { text: "(D)", isCorrect: false }
          ],
          explanation: "同位角在相同相對方位（左上方），同側內角在截線同側兩平行線之間，對應為 (B)。故選 (B)。"
        },
        {
          id: "14-p4-3",
          source: "92 基測 II 第 10 題",
          questionText: "如圖，三條直線 \\(L_1、L_2、L_3\\) 中，\\(L_1\\) 與 \\(L_2\\) 平行，\\(L_1\\) 與 \\(L_3\\) 不垂直，下列哪一個關係是錯誤的？",
          options: [
            { text: "\\(\\angle 1 = \\angle 6\\)", isCorrect: true },
            { text: "\\(\\angle 2 = \\angle 8\\)", isCorrect: false },
            { text: "\\(\\angle 3 = \\angle 7\\)", isCorrect: false },
            { text: "\\(\\angle 4 = \\angle 6\\)", isCorrect: false }
          ],
          explanation: "\\(\\angle 1\\) 與 \\(\\angle 6\\) 不是對頂角也不是內錯角，度數互補而非相等，故 (A) 錯誤。故選 (A)。"
        },
        {
          id: "14-p4-4",
          source: "98 基測 I 第 7 題",
          questionText: "右圖中，有直線 \\(L\\) 截過兩直線 \\(L_1、L_2\\) 後所形成的八個角。由下列哪一個選項中的條件可判斷 \\(L_1 // L_2\\)？",
          options: [
            { text: "\\(\\angle 2 + \\angle 4 = 180^\\circ\\)", isCorrect: false },
            { text: "\\(\\angle 3 + \\angle 8 = 180^\\circ\\)", isCorrect: true },
            { text: "\\(\\angle 5 + \\angle 6 = 180^\\circ\\)", isCorrect: false },
            { text: "\\(\\angle 7 + \\angle 8 = 180^\\circ\\)", isCorrect: false }
          ],
          explanation: "\\(\\angle 3\\) 與 \\(\\angle 8\\) 為同側內角，同側內角互補（\\(\\angle 3 + \\angle 8 = 180^\\circ\\)）可判定兩直線平行。故選 (B)。"
        },
        {
          id: "14-p4-5",
          source: "100 聯測第 8 題",
          questionText: "右圖中有四條互相不平行的直線 \\(L_1、L_2、L_3、L_4\\) 所截出的七個角。關於這七個角的度數關係，下列何者正確？",
          options: [
            { text: "\\(\\angle 2 = \\angle 4 + \\angle 7\\)", isCorrect: false },
            { text: "\\(\\angle 3 = \\angle 1 + \\angle 6\\)", isCorrect: false },
            { text: "\\(\\angle 1 + \\angle 4 + \\angle 6 = 180^\\circ\\)", isCorrect: true },
            { text: "\\(\\angle 2 + \\angle 3 + \\angle 5 = 360^\\circ\\)", isCorrect: false }
          ],
          explanation: "\\(\\angle 1、\\angle 4、\\angle 6\\) 恰為中間三角形的三個內角，三角形內角和為 180°。故選 (C)。"
        },
        {
          id: "14-p4-6",
          source: "102 基測第 9 題",
          questionText: "右圖中直線 \\(L、N\\) 分別截過 \\(\\angle A\\) 的兩邊，且 \\(L // N\\)。根據圖中標示的角，判斷下列各角的度數關係，何者正確？",
          options: [
            { text: "\\(\\angle 2 + \\angle 5 > 180^\\circ\\)", isCorrect: true },
            { text: "\\(\\angle 2 + \\angle 3 < 180^\\circ\\)", isCorrect: false },
            { text: "\\(\\angle 1 + \\angle 6 > 180^\\circ\\)", isCorrect: false },
            { text: "\\(\\angle 3 + \\angle 4 < 180^\\circ\\)", isCorrect: false }
          ],
          explanation: "依平行線截角性質推導，\\(\\angle 2 + \\angle 5 > 180^\\circ\\) 正確。故選 (A)。"
        },
        {
          id: "14-p4-7",
          source: "90 基測 I 第 12 題",
          questionText: "如圖，直線 \\(L_1\\) 平行直線 \\(L_2\\)，若 \\(\\angle 1 = 80^\\circ\\)，\\(\\angle 2 = 60^\\circ\\)，且 \\(\\overline{BO}\\) 平分 \\(\\angle DBC\\)，則 \\(\\angle 3 = ?\\)",
          options: [
            { text: "10°", isCorrect: true },
            { text: "15°", isCorrect: false },
            { text: "20°", isCorrect: false },
            { text: "25°", isCorrect: false }
          ],
          explanation: "\\(\\angle DBC = \\angle 1 - \\angle 2 = 80^\\circ - 60^\\circ = 20^\\circ\\)。\\(\\overline{BO}\\) 平分 \\(\\angle DBC \\implies \\angle DBO = 10^\\circ\\)。內錯角得 \\(\\angle 3 = \\angle DBO = 10^\\circ\\)。故選 (A)。"
        }
      ]
    }
  ]
};

// ==================== UNIT 15 ====================
const unit15 = {
  unitId: "15",
  unitName: "15-機率",
  bookInfo: "第六冊第 2 章",
  novelTheme: "白馬嘯西風 (清代·李文秀·高昌迷宮)",
  levels: [
    {
      levelId: "15-exam",
      levelName: "歷屆會考精選",
      questions: [
        {
          id: "15-exam-1",
          source: "111會考 第九題",
          questionText: "箱子內有分別標示號碼 1～6 的球，每個號碼各 2 顆，總共 12 顆。已知小茹先從箱內抽出 5 顆球且不將球放回箱內，這 5 顆球的號碼分別是 1、2、2、3、5。今阿純打算從此箱內剩下的球中抽出 1 顆球，若箱內剩下的每顆球被他抽出的機會相等，則他抽出的球的號碼，與小茹已抽出的 5 顆球中任意一顆球的號碼相同的機率是多少？",
          options: [
            { text: "\\(\\frac{3}{6}\\)", isCorrect: false },
            { text: "\\(\\frac{4}{6}\\)", isCorrect: false },
            { text: "\\(\\frac{3}{7}\\)", isCorrect: true },
            { text: "\\(\\frac{4}{7}\\)", isCorrect: false }
          ],
          explanation: "箱內剩餘 \\(12 - 5 = 7\\) 顆球，各號碼剩餘：1(1顆)、2(0顆)、3(1顆)、4(2顆)、5(1顆)、6(2顆)。與小茹抽出的號碼（1、2、3、5）相同的球有 1、3、5 各 1 顆，共 3 顆。機率為 \\(\\frac{3}{7}\\)。故選 (C)。"
        },
        {
          id: "15-exam-2",
          source: "111會考(補) 第十題",
          questionText: "火鍋店舉辦周年慶抽球折價活動，顧客從裝有若干顆金球、銀球、白球的箱子中抽出一顆球後放回。抽到金球免單，抽到銀球打五折，抽到白球無優惠。已知箱子中白球數量是金球數量的 500 倍，銀球數量是金球數量的 5 倍。以下為兩個敘述：<br>(甲) 小美結帳免費的機率是 \\(\\frac{1}{500}\\)<br>(乙) 小美結帳沒有優惠的機率是結帳打五折機率的 100 倍<br>關於甲、乙兩個敘述，下列判斷何者正確？",
          options: [
            { text: "甲、乙皆正確", isCorrect: false },
            { text: "甲、乙皆錯誤", isCorrect: false },
            { text: "甲正確，乙錯誤", isCorrect: false },
            { text: "甲錯誤，乙正確", isCorrect: true }
          ],
          explanation: "設金球 1 顆，則銀球 5 顆，白球 500 顆，總球數 506 顆。(甲) 免費機率 \\(= \\frac{1}{506} \\ne \\frac{1}{500}\\)（錯誤）；(乙) 無優惠機率 \\(\\frac{500}{506}\\) 是打五折機率 \\(\\frac{5}{506}\\) 的 \\(\\frac{500}{5} = 100\\) 倍（正確）。故選 (D)。"
        },
        {
          id: "15-exam-3",
          source: "113會考 第六題",
          questionText: "箱內有 50 顆白球和 10 顆紅球，小慧打算從箱內抽球 31 次，每次抽出一球，抽出白球放回，抽出紅球不放回。已知小慧在前 30 次抽球中共抽出紅球 4 次，若她第 31 次抽球時箱內的每顆球被抽出的機會相等，則這次她抽出紅球的機率為何？",
          options: [
            { text: "\\(\\frac{1}{5}\\)", isCorrect: false },
            { text: "\\(\\frac{1}{6}\\)", isCorrect: false },
            { text: "\\(\\frac{5}{12}\\)", isCorrect: false },
            { text: "\\(\\frac{3}{28}\\)", isCorrect: true }
          ],
          explanation: "前 30 次抽出 4 次紅球不放回，箱內剩餘紅球 \\(10 - 4 = 6\\) 顆，白球每次放回仍有 50 顆，箱內總球數 \\(= 50 + 6 = 56\\) 顆。第 31 次抽中紅球機率 \\(= \\frac{6}{56} = \\frac{3}{28}\\)。故選 (D)。"
        },
        {
          id: "15-exam-4",
          source: "115會考 第四題",
          questionText: "已知甲袋中有三顆球，標記 2、3、4；乙袋中有三顆球，標記 3、4、5。阿翰打算從甲、乙兩袋中各抽出一球，則抽出的兩球上的數字，總和為多少的機率最大？",
          options: [
            { text: "6", isCorrect: false },
            { text: "7", isCorrect: true },
            { text: "8", isCorrect: false },
            { text: "9", isCorrect: false }
          ],
          explanation: "兩球數字和共有 \\(3 \\times 3 = 9\\) 種可能：和為 5 (1種)、和為 6 (2種)、和為 7 (3種：2+5, 3+4, 4+3)、和為 8 (2種)、和為 9 (1種)。和為 7 的機率 \\(\\frac{3}{9}\\) 最大。故選 (B)。"
        }
      ]
    },
    {
      levelId: "15-practice-1",
      levelName: "練功房 1：機率",
      questions: [
        {
          id: "15-p1-1",
          source: "110 會考第 11 題",
          questionText: "動物園準備了 100 張刮刮樂，其中可刮中獎品的刮刮樂共有 32 張（北極熊玩偶 1 個、獅子玩偶 1 個、造型馬克杯 10 個、紀念鑰匙圈 20 個）。若小柏為第一位遊客，則小柏刮中玩偶的機率為何？",
          options: [
            { text: "\\(\\frac{1}{2}\\)", isCorrect: false },
            { text: "\\(\\frac{1}{16}\\)", isCorrect: false },
            { text: "\\(\\frac{8}{25}\\)", isCorrect: false },
            { text: "\\(\\frac{1}{50}\\)", isCorrect: true }
          ],
          explanation: "玩偶獎品共有 \\(1 + 1 = 2\\) 個。刮中玩偶的機率 \\(= \\frac{2}{100} = \\frac{1}{50}\\)。故選 (D)。"
        },
        {
          id: "15-p1-2",
          source: "107 會考第 6 題",
          questionText: "甲袋中裝有紅球 2 顆、黃球 2 顆、綠球 1 顆（共 5 顆）；乙袋中裝有紅球 4 顆、黃球 2 顆、綠球 4 顆（共 10 顆）。阿馮從甲袋抽一球，小潘從乙袋抽一球，則下列敘述何者正確？",
          options: [
            { text: "阿馮抽出紅球的機率比小潘抽出紅球的機率大", isCorrect: false },
            { text: "阿馮抽出紅球的機率比小潘抽出紅球的機率小", isCorrect: false },
            { text: "阿馮抽出黃球的機率比小潘抽出黃球的機率大", isCorrect: true },
            { text: "阿馮抽出黃球的機率比小潘抽出黃球的機率小", isCorrect: false }
          ],
          explanation: "甲袋抽黃球機率 \\(= \\frac{2}{5} = 40\\%\\)；乙袋抽黃球機率 \\(= \\frac{2}{10} = 20\\%\\)。因此阿馮抽出黃球的機率較大。故選 (C)。"
        },
        {
          id: "15-p1-3",
          source: "106 會考第 6 題",
          questionText: "阿信、小怡兩人打算搭乘同一班次電車上學。若此班次電車共有 5 節車廂，且兩人各自從任意一節車廂上車的機會相等，則兩人從同一節車廂上車的機率為何？",
          options: [
            { text: "\\(\\frac{1}{2}\\)", isCorrect: false },
            { text: "\\(\\frac{1}{5}\\)", isCorrect: true },
            { text: "\\(\\frac{1}{10}\\)", isCorrect: false },
            { text: "\\(\\frac{1}{25}\\)", isCorrect: false }
          ],
          explanation: "不論阿信在哪一節車廂，小怡與他選在同一節車廂的機率皆為 \\(\\frac{1}{5}\\)。故選 (B)。"
        },
        {
          id: "15-p1-4",
          source: "105 會考第 10 題",
          questionText: "甲箱內有 4 顆球，顏色分別為紅、黃、綠、藍；乙箱內有 3 顆球，顏色分別為紅、黃、黑。小賴同時從甲、乙兩箱中各抽出一顆球，則抽出的兩顆球顏色相同的機率為何？",
          options: [
            { text: "\\(\\frac{1}{3}\\)", isCorrect: false },
            { text: "\\(\\frac{1}{6}\\)", isCorrect: true },
            { text: "\\(\\frac{2}{7}\\)", isCorrect: false },
            { text: "\\(\\frac{7}{12}\\)", isCorrect: false }
          ],
          explanation: "所有組合共 \\(4 \\times 3 = 12\\) 種。相同顏色組合為（紅, 紅）與（黃, 黃）共 2 種。機率 \\(= \\frac{2}{12} = \\frac{1}{6}\\)。故選 (B)。"
        },
        {
          id: "15-p1-5",
          source: "103 會考第 4 題",
          questionText: "箱子裝有 3 張分別標示 4、5、6 的號碼牌，小武以取後不放回的方式先後取出 2 張牌組成二位數（第 1 張為十位數，第 2 張為個位數）。則組成的二位數為 6 的倍數的機率為何？",
          options: [
            { text: "\\(\\frac{1}{6}\\)", isCorrect: true },
            { text: "\\(\\frac{1}{4}\\)", isCorrect: false },
            { text: "\\(\\frac{1}{3}\\)", isCorrect: false },
            { text: "\\(\\frac{1}{2}\\)", isCorrect: false }
          ],
          explanation: "可能二位數：45, 46, 54, 56, 64, 65 共 6 種。其中 6 的倍數只有 54 共 1 種。機率為 \\(\\frac{1}{6}\\)。故選 (A)。"
        },
        {
          id: "15-p1-6",
          source: "110 會考補考第 9 題",
          questionText: "甲、乙兩袋皆裝有 4 顆分別標記數字 1、2、3、4 的球，小祥從兩袋中各抽出一顆球。則甲袋中剩餘 3 顆球的數字和會小於乙袋中剩餘 3 顆球的數字和的機率為何？",
          options: [
            { text: "\\(\\frac{1}{4}\\)", isCorrect: false },
            { text: "\\(\\frac{1}{3}\\)", isCorrect: false },
            { text: "\\(\\frac{3}{8}\\)", isCorrect: true },
            { text: "\\(\\frac{5}{8}\\)", isCorrect: false }
          ],
          explanation: "兩袋總和皆為 10，甲剩餘和小於乙剩餘和等價於「甲抽出的球號大於乙抽出的球號」。總共 \\(4 \\times 4 = 16\\) 種情況，甲大於乙有 \\((2,1), (3,1), (3,2), (4,1), (4,2), (4,3)\\) 共 6 種。機率 \\(= \\frac{6}{16} = \\frac{3}{8}\\)。故選 (C)。"
        },
        {
          id: "15-p1-7",
          source: "109 會考補考第 14 題",
          questionText: "桶子內有 19 顆球，標記號碼為 1(3顆)、2(3顆)、3(5顆)、4(4顆)、5(2顆)、6(2顆)。小莉從桶內抽出一球，則下列事件何者出現的機會最高？",
          options: [
            { text: "號碼小於 3", isCorrect: true },
            { text: "號碼大於 4", isCorrect: false },
            { text: "號碼為 3", isCorrect: false },
            { text: "號碼為 4", isCorrect: false }
          ],
          explanation: "各事件球數：(A) 號碼小於 3（1或2）共 \\(3 + 3 = 6\\) 顆；(B) 大於 4（5或6）共 \\(2 + 2 = 4\\) 顆；(C) 為 3 共 5 顆；(D) 為 4 共 4 顆。6 顆最多，出現機會最高。故選 (A)。"
        }
      ]
    }
  ]
};

// ==================== UNIT 16 ====================
const unit16 = {
  unitId: "16",
  unitName: "16-立體圖形",
  bookInfo: "第六冊第 3 章",
  novelTheme: "倚天屠龍·武當太極 (元明·張三丰太極神功·真武七截)",
  levels: [
    {
      levelId: "16-exam",
      levelName: "歷屆會考精選",
      questions: [
        {
          id: "16-exam-1",
          source: "111會考 第四題",
          questionText: "圖(二)為一個長方體的展開圖，且長方體的底面為正方形。根據圖中標示的長度（展開圖總高 22，側邊四格寬度總和 12），求此長方體的體積為何？",
          options: [
            { text: "144", isCorrect: true },
            { text: "224", isCorrect: false },
            { text: "264", isCorrect: false },
            { text: "300", isCorrect: false }
          ],
          explanation: "底面為正方形，側面 4 個矩形寬度相同，底面邊長 \\(= 12 \\div 4 = 3\\)。展開圖總高包含柱高 \\(h\\) 與上下底邊長：\\(h + 2 \\times 3 = 22 \\implies h = 16\\)。體積 \\(= 3 \\times 3 \\times 16 = 144\\)。故選 (A)。"
        },
        {
          id: "16-exam-2",
          source: "111會考(補) 第六題",
          questionText: "圖(二)是底面為直角三角形的直角柱，根據圖中標示的長度（直角三角形兩股 3、4，斜邊 5，柱高 4），求此直角柱的表面積為多少？",
          options: [
            { text: "24", isCorrect: false },
            { text: "26", isCorrect: false },
            { text: "54", isCorrect: false },
            { text: "60", isCorrect: true }
          ],
          explanation: "兩底面積 \\(= 2 \\times (\\frac{1}{2} \\times 3 \\times 4) = 12\\)；側面三個矩形面積 \\(= (3 + 4 + 5) \\times 4 = 12 \\times 4 = 48\\)。總表面積 \\(= 12 + 48 = 60\\)。故選 (D)。"
        },
        {
          id: "16-exam-3",
          source: "113會考 第二題",
          questionText: "圖(一)為一個直三角柱的展開圖，其中三個面被標示為甲、乙、丙。將此展開圖摺成直三角柱後，判斷下列敘述何者正確？",
          options: [
            { text: "甲與乙平行，甲與丙垂直", isCorrect: false },
            { text: "甲與乙平行，甲與丙平行", isCorrect: false },
            { text: "甲與乙垂直，甲與丙垂直", isCorrect: true },
            { text: "甲與乙垂直，甲與丙平行", isCorrect: false }
          ],
          explanation: "直三角柱中，底面（甲）與任一側面（乙、丙）皆互相垂直，故甲與乙垂直，甲與丙垂直。故選 (C)。"
        },
        {
          id: "16-exam-4",
          source: "115會考 第二題",
          questionText: "如圖(一)，直角柱 \\(ABCDEF\\) 的底面為正三角形。判斷此角柱中的 \\(\\angle ABC、\\angle BCF\\) 的度數分別為何？",
          options: [
            { text: "\\(\\angle ABC = 90^\\circ, \\angle BCF = 90^\\circ\\)", isCorrect: false },
            { text: "\\(\\angle ABC = 60^\\circ, \\angle BCF = 60^\\circ\\)", isCorrect: false },
            { text: "\\(\\angle ABC = 90^\\circ, \\angle BCF = 60^\\circ\\)", isCorrect: false },
            { text: "\\(\\angle ABC = 60^\\circ, \\angle BCF = 90^\\circ\\)", isCorrect: true }
          ],
          explanation: "底面為正三角形，故 \\(\\angle ABC = 60^\\circ\\)；直角柱的側面為矩形，故 \\(\\angle BCF = 90^\\circ\\)。故選 (D)。"
        }
      ]
    },
    {
      levelId: "16-practice-1",
      levelName: "練功房 1：立體圖形",
      questions: [
        {
          id: "16-p1-1",
          source: "104 會考第 7 題",
          questionText: "將圖(二)的正四角錐 \\(ABCDE\\) 沿著其中的四個邊剪開後，形成的展開圖為圖(三)。判斷下列哪一個選項中的四個邊可為此四個邊？",
          options: [
            { text: "\\(\\overline{AC}、\\overline{AD}、\\overline{BC}、\\overline{DE}\\)", isCorrect: true },
            { text: "\\(\\overline{AB}、\\overline{BE}、\\overline{DE}、\\overline{CD}\\)", isCorrect: false },
            { text: "\\(\\overline{AC}、\\overline{BC}、\\overline{AE}、\\overline{DE}\\)", isCorrect: false },
            { text: "\\(\\overline{AC}、\\overline{AD}、\\overline{AE}、\\overline{BC}\\)", isCorrect: false }
          ],
          explanation: "展開圖保留了正方形底面與側面的特定連接邊，剪開的四個邊為 \\(\\overline{AC}、\\overline{AD}、\\overline{BC}、\\overline{DE}\\)。故選 (A)。"
        },
        {
          id: "16-p1-2",
          source: "108 會考第 4 題",
          questionText: "圖(二)的直角柱由 2 個正三角形底面和 3 個矩形側面組成，其中正三角形面積為 \\(a\\)，矩形面積為 \\(b\\)。若將 4 個圖(二)的直角柱緊密堆疊成圖(三)的直角柱，則圖(三)中直角柱的表面積為何？",
          options: [
            { text: "4a + 2b", isCorrect: false },
            { text: "4a + 4b", isCorrect: false },
            { text: "8a + 6b", isCorrect: true },
            { text: "8a + 12b", isCorrect: false }
          ],
          explanation: "堆疊後的前後底面各有 4 個正三角形，底面總面積 \\(= 2 \\times 4a = 8a\\)；外露側面共有 6 個矩形，側面總面積 \\(= 6b\\)。總表面積為 \\(8a + 6b\\)。故選 (C)。"
        },
        {
          id: "16-p1-3",
          source: "107 會考第 15 題",
          questionText: "圖(七)為一直角柱，其底面是三邊長為 5、12、13 的直角三角形。若下列選項中的圖形均由三個矩形與兩個直角三角形組合而成，且其中一個為圖(七)的直角柱的展開圖，則根據圖形中標示的邊長與直角記號判斷，此展開圖為何？",
          options: [
            { text: "(A)", isCorrect: false },
            { text: "(B)", isCorrect: false },
            { text: "(C)", isCorrect: false },
            { text: "(D)", isCorrect: true }
          ],
          explanation: "摺疊成柱體時，直角三角形兩股 5、12 與斜邊 13 必須與相鄰矩形側邊完全貼合對應，選項 (D) 之邊長與直角配置正確。故選 (D)。"
        }
      ]
    }
  ]
};

// ==================== UNIT 17 ====================
const unit17 = {
  unitId: "17",
  unitName: "17-比例與不等式",
  bookInfo: "第二冊第 3、4 章",
  novelTheme: "射鵰神鵰·華山論劍 (南宋·天下五絕·獨孤求敗)",
  levels: [
    {
      levelId: "17-exam",
      levelName: "歷屆會考精選",
      questions: [
        {
          id: "17-exam-1",
          source: "115會考 第十題",
          questionText: "某書店舉辦優惠活動，購買的書原價合計滿 1100 元折扣 200 元。兄妹兩人的對話如下：<br>哥哥說：「我要買的書原價只有 720 元，沒辦法折扣。」<br>妹妹說：「我要買的書原價也不到 1100 元。我們一起買的話，就能折扣 200 元。」<br>哥哥說：「那就一起買吧！依我們要買的書原價的比，來分攤折扣後的總金額。」<br>妹妹說：「這樣的話，哥哥你要分攤 600 元。」<br>根據圖中的對話計算，妹妹要買的書原價為多少元？",
          options: [
            { text: "360 元", isCorrect: false },
            { text: "380 元", isCorrect: false },
            { text: "460 元", isCorrect: false },
            { text: "480 元", isCorrect: true }
          ],
          explanation: "哥哥分攤金額 600 元，享有折扣 \\(720 - 600 = 120\\) 元。總折扣 200 元中妹妹享有 \\(200 - 120 = 80\\) 元。依原價比等於折扣比：\\(720 : x = 120 : 80 = 3 : 2 \\implies 3x = 1440 \\implies x = 480\\) 元。故選 (D)。"
        }
      ]
    },
    {
      levelId: "17-practice-1",
      levelName: "練功房 1--比與比例式",
      questions: [
        {
          id: "17-p1-1",
          source: "93 基測 II 第 2 題",
          questionText: "下列哪一個選項，其比值與 5：8 的比值相等？",
          options: [
            { text: "(5 + 3) : (8 + 3)", isCorrect: false },
            { text: "(1 ÷ 5) : (1 ÷ 8)", isCorrect: false },
            { text: "(5 - 1) : (8 - 1)", isCorrect: false },
            { text: "(5 × 3) : (8 × 3)", isCorrect: true }
          ],
          explanation: "比的前項與後項同乘以不為 0 的數，比值不變：\\((5 \\times 3) : (8 \\times 3) = 15 : 24 = 5 : 8\\)。故選 (D)。"
        },
        {
          id: "17-p1-2",
          source: "96 基測 II 第 3 題",
          questionText: "附圖為甲、乙兩個長方體，依圖中所給的邊長長度（甲: \\(6 \\times 3 \\times 4\\)，乙: \\(2 \\times 3 \\times 8\\)），計算甲體積與乙體積的比值為何？",
          options: [
            { text: "1", isCorrect: false },
            { text: "1.5", isCorrect: true },
            { text: "2", isCorrect: false },
            { text: "2.5", isCorrect: false }
          ],
          explanation: "甲體積 \\(= 6 \\times 3 \\times 4 = 72\\)；乙體積 \\(= 2 \\times 3 \\times 8 = 48\\)。比值 \\(= \\frac{72}{48} = 1.5\\)。故選 (B)。"
        },
        {
          id: "17-p1-3",
          source: "97 基測 I 第 6 題",
          questionText: "二年級學生共有 540 人，某次露營有 81 人沒有參加，則沒參加露營人數和全部二年級學生人數的比值為何？",
          options: [
            { text: "\\(\\frac{3}{20}\\)", isCorrect: true },
            { text: "\\(\\frac{20}{17}\\)", isCorrect: false },
            { text: "\\(\\frac{17}{20}\\)", isCorrect: false },
            { text: "\\(\\frac{3}{17}\\)", isCorrect: false }
          ],
          explanation: "比值 \\(= \\frac{81}{540} = \\frac{9}{60} = \\frac{3}{20}\\)。故選 (A)。"
        },
        {
          id: "17-p1-4",
          source: "99 基測 II 第 6 題",
          questionText: "若 \\(a : b = 5 : 3\\)，則下列 \\(a\\) 與 \\(b\\) 關係的敘述，哪一個是正確的？",
          options: [
            { text: "a 為 b 的 5/3 倍", isCorrect: true },
            { text: "a 為 b 的 3/5 倍", isCorrect: false },
            { text: "a 為 b 的 5/8 倍", isCorrect: false },
            { text: "a 為 b 的 8/5 倍", isCorrect: false }
          ],
          explanation: "\\(\\frac{a}{b} = \\frac{5}{3} \\implies a = \\frac{5}{3}b\\)。故選 (A)。"
        },
        {
          id: "17-p1-5",
          source: "100 基測 I 第 10 題",
          questionText: "若 \\((a - 1) : 7 = 4 : 5\\)，則 \\(10a + 8\\) 之值為何？",
          options: [
            { text: "54", isCorrect: false },
            { text: "66", isCorrect: false },
            { text: "74", isCorrect: true },
            { text: "80", isCorrect: false }
          ],
          explanation: "\\(5(a - 1) = 28 \\implies 5a - 5 = 28 \\implies 5a = 33 \\implies 10a = 66\\)。\\(10a + 8 = 66 + 8 = 74\\)。故選 (C)。"
        },
        {
          id: "17-p1-6",
          source: "98 基測 II 第 6 題",
          questionText: "有甲、乙、丙三數，其中甲 \\(\\times\\) 乙 \\(= 108\\)，甲 \\(\\times\\) 丙 \\(= 270\\)。求 \\(2 \\times \\text{乙} : 5 \\times \\text{丙} = ?\\)",
          options: [
            { text: "2：3", isCorrect: false },
            { text: "3：5", isCorrect: false },
            { text: "5：3", isCorrect: false },
            { text: "4：25", isCorrect: true }
          ],
          explanation: "\\(\\frac{\\text{乙}}{\\text{丙}} = \\frac{108}{270} = \\frac{2}{5}\\)。\\(\\frac{2\\text{乙}}{5\\text{丙}} = \\frac{2}{5} \\times \\frac{\\text{乙}}{\\text{丙}} = \\frac{2}{5} \\times \\frac{2}{5} = \\frac{4}{25}\\)。故選 (D)。"
        },
        {
          id: "17-p1-7",
          source: "101 基測第 8 題",
          questionText: "右圖為製作果凍的食譜（1人份：果凍粉30克、砂糖20克、咖啡粉70克；註：砂糖20克可換成糖漿6小匙）。傅媽媽想依此食譜製作六人份果凍，若她加入 50 克砂糖後，不足砂糖依比例換成糖漿，則她需再加幾小匙糖漿？",
          options: [
            { text: "15", isCorrect: false },
            { text: "18", isCorrect: false },
            { text: "21", isCorrect: true },
            { text: "24", isCorrect: false }
          ],
          explanation: "六人份需砂糖 \\(20 \\times 6 = 120\\) 克。不足 \\(120 - 50 = 70\\) 克砂糖。每 20 克換 6 匙糖漿，需糖漿 \\(70 \\times \\frac{6}{20} = 21\\) 小匙。故選 (C)。"
        },
        {
          id: "17-p1-8",
          source: "104 會考第 13 題",
          questionText: "耀軒將兩把直尺緊貼，刻度 0 對準後，甲尺刻度 36 對準乙尺刻度 48。若將甲尺向右平移使得甲尺刻度 0 對準乙尺刻度 4，則此時甲尺刻度 21 會對準乙尺的哪一個刻度？",
          options: [
            { text: "24", isCorrect: false },
            { text: "28", isCorrect: false },
            { text: "31", isCorrect: false },
            { text: "32", isCorrect: true }
          ],
          explanation: "刻度比例為 \\(\\frac{48}{36} = \\frac{4}{3}\\)。甲尺 21 刻度對應乙尺長度 \\(21 \\times \\frac{4}{3} = 28\\)。平移後乙尺對應刻度為 \\(4 + 28 = 32\\)。故選 (D)。"
        }
      ]
    },
    {
      levelId: "17-practice-2",
      levelName: "練功房 2--一元一次不等式",
      questions: [
        {
          id: "17-p2-1",
          source: "95 基測 1 第 14 題",
          questionText: "\\(x = -3\\) 可為下列哪一個不等式的解？",
          options: [
            { text: "\\(5 \\le 4 - 2x\\)", isCorrect: true },
            { text: "\\(3x + 5 \\ge -1\\)", isCorrect: false },
            { text: "\\(-2x - 3 \\ge 4\\)", isCorrect: false },
            { text: "\\(-3 \\le -x - 8\\)", isCorrect: false }
          ],
          explanation: "將 \\(x = -3\\) 代入 (A)：\\(4 - 2(-3) = 10 \\ge 5\\)，不等式成立。故選 (A)。"
        },
        {
          id: "17-p2-2",
          source: "96 基測 1 第 14 題",
          questionText: "\\(x = -1\\) 不是下列哪一個不等式的解？",
          options: [
            { text: "\\(2x + 1 \\le -3\\)", isCorrect: true },
            { text: "\\(2x - 1 \\ge -3\\)", isCorrect: false },
            { text: "\\(-2x + 1 \\ge 3\\)", isCorrect: false },
            { text: "\\(-2x - 1 \\le 3\\)", isCorrect: false }
          ],
          explanation: "將 \\(x = -1\\) 代入 (A)：\\(2(-1) + 1 = -1 > -3\\)，不符合 \\(\\le -3\\)。故選 (A)。"
        },
        {
          id: "17-p2-3",
          source: "96 基測 2 第 15 題",
          questionText: "下列何者為不等式 \\(7 - \\frac{x}{3} > 2\\) 的解？",
          options: [
            { text: "x > 15", isCorrect: false },
            { text: "x < 15", isCorrect: true },
            { text: "x > 27", isCorrect: false },
            { text: "x < 27", isCorrect: false }
          ],
          explanation: "\\(-\\frac{x}{3} > -5 \\implies x < 15\\)。故選 (B)。"
        },
        {
          id: "17-p2-4",
          source: "100 基測 1 第 13 題",
          questionText: "解不等式 \\(-\\frac{1}{5}x - 3 > 2\\)，得其解的範圍為何？",
          options: [
            { text: "x < -25", isCorrect: true },
            { text: "x > -25", isCorrect: false },
            { text: "x < 5", isCorrect: false },
            { text: "x > 5", isCorrect: false }
          ],
          explanation: "\\(-\\frac{1}{5}x > 5 \\implies x < -25\\)。故選 (A)。"
        },
        {
          id: "17-p2-5",
          source: "100 基測 2 第 10 題",
          questionText: "解不等式 \\(2 - (3 + 3x) < 5 - (2 - x)\\)，得其解的範圍為何？",
          options: [
            { text: "x > 1", isCorrect: false },
            { text: "x < 1", isCorrect: false },
            { text: "x > -1", isCorrect: true },
            { text: "x < -1", isCorrect: false }
          ],
          explanation: "\\(-1 - 3x < 3 + x \\implies -4x < 4 \\implies x > -1\\)。故選 (C)。"
        },
        {
          id: "17-p2-6",
          source: "99 基測 2 第 5 題",
          questionText: "解一元一次不等式 \\(-(x + 4) + 15 \\ge 3x - 9\\)，得其解的範圍為何？",
          options: [
            { text: "\\(x \\ge 5\\)", isCorrect: false },
            { text: "\\(x \\le 5\\)", isCorrect: true },
            { text: "\\(x \\ge 7\\)", isCorrect: false },
            { text: "\\(x \\le 7\\)", isCorrect: false }
          ],
          explanation: "\\(-x + 11 \\ge 3x - 9 \\implies 20 \\ge 4x \\implies x \\le 5\\)。故選 (B)。"
        },
        {
          id: "17-p2-7",
          source: "102 基測 2 第 12 題",
          questionText: "解一元一次不等式 \\(12 - (2x - 5) \\ge 7x - 3\\)，得其解的範圍為何？",
          options: [
            { text: "\\(x \\ge \\frac{10}{9}\\)", isCorrect: false },
            { text: "\\(x \\ge \\frac{20}{9}\\)", isCorrect: false },
            { text: "\\(x \\le \\frac{10}{9}\\)", isCorrect: false },
            { text: "\\(x \\le \\frac{20}{9}\\)", isCorrect: true }
          ],
          explanation: "\\(17 - 2x \\ge 7x - 3 \\implies 20 \\ge 9x \\implies x \\le \\frac{20}{9}\\)。故選 (D)。"
        },
        {
          id: "17-p2-8",
          source: "98 基測 1 第 12 題",
          questionText: "附圖表示數線上不等式 \\(x - 1 < 0\\) 解的範圍，則下列選項中，何者可表示數線上不等式 \\(3x + 15 > 5x - 9\\) 解的範圍？",
          options: [
            { text: "(A)", isCorrect: false },
            { text: "(B)", isCorrect: true },
            { text: "(C)", isCorrect: false },
            { text: "(D)", isCorrect: false }
          ],
          explanation: "\\(24 > 2x \\implies x < 12\\)。在數線上為 12 處空心圓圈向左延伸，對應為 (B)。故選 (B)。"
        },
        {
          id: "17-p2-9",
          source: "94 基測 1 第 9 題",
          questionText: "附圖是將積木放在等臂天平上的三種情形。若球形、方形、錐形積木重量分別以 \\(x、y、z\\) 表示，則 \\(x、y、z\\) 的大小關係為何？",
          options: [
            { text: "x ＞ y ＞ z", isCorrect: false },
            { text: "y ＞ x ＞ z", isCorrect: true },
            { text: "y ＞ z ＞ x", isCorrect: false },
            { text: "z ＞ y ＞ x", isCorrect: false }
          ],
          explanation: "由天平傾斜關係分析不等式得 \\(y > x > z\\)。故選 (B)。"
        },
        {
          id: "17-p2-10",
          source: "99 基測 1 第 9 題",
          questionText: "有數顆等重的糖果和數個大、小砝碼（大砝碼 5 克、小砝碼 1 克），附圖是將糖果與砝碼放在等臂天平上的兩種情形。判斷下列哪一種情形是正確的？",
          options: [
            { text: "(A)", isCorrect: false },
            { text: "(B)", isCorrect: false },
            { text: "(C)", isCorrect: false },
            { text: "(D)", isCorrect: true }
          ],
          explanation: "設糖果每顆重 \\(w\\) 克。由圖一、二得 \\(w\\) 的範圍，比對選項中天平平衡狀態，(D) 成立。故選 (D)。"
        },
        {
          id: "17-p2-11",
          source: "104 會考第 9 題",
          questionText: "某餐廳今日每份餐點打九折。若恂恂今日點了橙汁雞丁飯（原價120元）後想再點第二份餐點，且兩份餐點總花費不超過 200 元，則她的第二份餐點最多有幾種選擇？",
          options: [
            { text: "5", isCorrect: false },
            { text: "7", isCorrect: false },
            { text: "9", isCorrect: true },
            { text: "11", isCorrect: false }
          ],
          explanation: "\\((120 + x) \\times 0.9 \\le 200 \\implies 120 + x \\le 222.2 \\implies x \\le 102.2\\)。對照價目表，原價小於等於 102.2 元的餐點共有 9 種選擇。故選 (C)。"
        },
        {
          id: "17-p2-12",
          source: "106 會考第 10 題",
          questionText: "已知在卡樂芙超市內購物總金額超過 190 元時，購物總金額有打八折的優惠。安妮帶 200 元到卡樂芙超市買棒棒糖，若棒棒糖每根 9 元，則她最多可買多少根棒棒糖？",
          options: [
            { text: "22", isCorrect: false },
            { text: "23", isCorrect: false },
            { text: "27", isCorrect: true },
            { text: "28", isCorrect: false }
          ],
          explanation: "若買 \\(x\\) 根棒棒糖（\\(9x > 190\\)）：\\(9x \\times 0.8 \\le 200 \\implies 7.2x \\le 200 \\implies x \\le 27.77\\)。故最多可買 27 根。故選 (C)。"
        },
        {
          id: "17-p2-13",
          source: "107 會考第 13 題",
          questionText: "萊克印刷公司設計費 1000 元，印刷費每張 5 元。妮娜請該公司印製母親節卡片並以每張 15 元販售。若利潤等於收入扣掉成本，且成本只考慮設計費與印刷費，則她至少需印多少張卡片，才可使得卡片全數售出後的利潤超過成本的 2 成？",
          options: [
            { text: "112", isCorrect: false },
            { text: "121", isCorrect: false },
            { text: "134", isCorrect: true },
            { text: "143", isCorrect: false }
          ],
          explanation: "設印製 \\(x\\) 張。成本 \\(= 1000 + 5x\\)，利潤 \\(= 15x - (1000 + 5x) = 10x - 1000\\)。\\[10x - 1000 > 0.2(1000 + 5x) \\implies 10x - 1000 > 200 + x \\implies 9x > 1200 \\implies x > 133.33\\]故至少需印 134 張。故選 (C)。"
        },
        {
          id: "17-p2-14",
          source: "108 會考第 12 題",
          questionText: "阿慧在店內購買桂圓蛋糕（每盒12個350元）與金棗蛋糕（每盒6個200元）共 10 盒，花費不超過 2500 元。若分給 75 位同事每人至少 1 個，則阿慧花多少元購買蛋糕？",
          options: [
            { text: "2150", isCorrect: false },
            { text: "2250", isCorrect: false },
            { text: "2350", isCorrect: false },
            { text: "2450", isCorrect: true }
          ],
          explanation: "設桂圓 \\(x\\) 盒，金棗 \\(10 - x\\) 盒。\\[12x + 6(10 - x) \\ge 75 \\implies 6x \\ge 15 \\implies x \\ge 2.5\\]\\[350x + 200(10 - x) \\le 2500 \\implies 150x \\le 500 \\implies x \\le 3.33\\]故 \\(x = 3\\) 盒（金棗 7 盒）。總花費 \\(= 3 \\times 350 + 7 \\times 200 = 1050 + 1400 = 2450\\) 元。故選 (D)。"
        },
        {
          id: "17-p2-15",
          source: "112 會考第 11 題",
          questionText: "某店美式咖啡每毫升咖啡因含量相同，中杯 360 毫升標示黃色（超過100毫克但不超過200毫克），大杯 480 毫升標示紅色（超過200毫克）。我國建議每日不超過 300 毫克，歐盟建議不超過 400 毫克。判斷一位成人一日喝 2 杯該店中杯美式咖啡，咖啡因攝取量是否符合我國或歐盟的建議？",
          options: [
            { text: "符合我國也符合歐盟", isCorrect: false },
            { text: "不符合我國也不符合歐盟", isCorrect: false },
            { text: "符合我國，不符合歐盟", isCorrect: false },
            { text: "不符合我國，符合歐盟", isCorrect: true }
          ],
          explanation: "大杯 480 毫升超過 200 毫克，中杯 360 毫升咖啡因超過 \\(200 \\times \\frac{360}{480} = 150\\) 毫克。2 杯中杯咖啡因超過 \\(2 \\times 150 = 300\\) 毫克（不符合我國 \\(\\le 300\\) 毫克）；但 2 杯中杯至多 \\(2 \\times 200 = 400\\) 毫克（符合歐盟 \\(\\le 400\\) 毫克）。故選 (D)。"
        }
      ]
    }
  ]
};

fs.writeFileSync('d:/達B會考試題/quiz_data/unit14.js', 'module.exports = ' + JSON.stringify(unit14, null, 2) + ';');
fs.writeFileSync('d:/達B會考試題/quiz_data/unit15.js', 'module.exports = ' + JSON.stringify(unit15, null, 2) + ';');
fs.writeFileSync('d:/達B會考試題/quiz_data/unit16.js', 'module.exports = ' + JSON.stringify(unit16, null, 2) + ';');
fs.writeFileSync('d:/達B會考試題/quiz_data/unit17.js', 'module.exports = ' + JSON.stringify(unit17, null, 2) + ';');
console.log('Units 14, 15, 16, 17 built successfully');
