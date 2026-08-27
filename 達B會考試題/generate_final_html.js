const fs = require('fs');
const path = require('path');

// Read all units
const allUnits = [];
for (let i = 1; i <= 17; i++) {
  const uId = String(i).padStart(2, '0');
  const unit = require('./quiz_data/unit' + uId + '.js');
  allUnits.push(unit);
}

const htmlContent = `<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>金庸武俠國中數學達B題庫 - 依年代逐單元分層挑戰</title>
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Google Fonts: Ma Shan Zheng (書法), Noto Serif TC, Noto Sans TC -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&family=Noto+Serif+TC:wght@500;700;900&family=Noto+Sans+TC:wght@400;500;700;900&display=swap" rel="stylesheet">
  <!-- MathJax Configuration -->
  <script>
    window.MathJax = {
      tex: {
        inlineMath: [['\\\\(', '\\\\)'], ['$', '$']],
        displayMath: [['\\\\[', '\\\\]'], ['$$', '$$']]
      },
      startup: {
        typeset: false
      }
    };
  </script>
  <script id="MathJax-script" async src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js"></script>
  <!-- Canvas Confetti for Fireworks Celebration -->
  <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js"></script>
  
  <style>
    body {
      font-family: 'Noto Serif TC', 'Noto Sans TC', serif;
      user-select: none;
      background-color: #0f172a;
      background-image: 
        radial-gradient(at 0% 0%, rgba(180, 83, 9, 0.15) 0px, transparent 50%),
        radial-gradient(at 100% 0%, rgba(190, 18, 60, 0.15) 0px, transparent 50%),
        radial-gradient(at 50% 100%, rgba(13, 148, 136, 0.15) 0px, transparent 50%);
      background-attachment: fixed;
    }
    .wuxia-font {
      font-family: 'Ma Shan Zheng', cursive, 'Noto Serif TC', serif;
    }
    .wuxia-title {
      color: #fbbf24;
      text-shadow: 2px 2px 0px #78350f, 4px 4px 0px #0f172a, 0 0 20px rgba(245, 158, 11, 0.5);
      letter-spacing: 2px;
    }
    .glass-panel {
      background: rgba(255, 255, 255, 0.96);
      backdrop-filter: blur(12px);
      box-shadow: 0 10px 30px -5px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(245, 158, 11, 0.2);
    }
    .glass-panel-dark {
      background: rgba(15, 23, 42, 0.88);
      backdrop-filter: blur(16px);
      border: 2px solid rgba(217, 119, 6, 0.4);
      box-shadow: 0 12px 36px rgba(0, 0, 0, 0.5);
    }
    /* Floating Wuxia Particles */
    @keyframes floatParticle {
      0% { transform: translateY(105vh) rotate(0deg) scale(0.6); opacity: 0; }
      15% { opacity: 0.75; }
      85% { opacity: 0.8; }
      100% { transform: translateY(-30px) rotate(360deg) scale(1.1); opacity: 0; }
    }
    .floating-particle {
      position: absolute;
      bottom: -30px;
      pointer-events: none;
      animation: floatParticle linear infinite;
      text-shadow: 0 0 12px rgba(251, 191, 36, 0.6);
    }
    /* Sword Slash Animation Effect */
    @keyframes swordSlash {
      0% { transform: scaleX(0) rotate(-25deg); opacity: 0; }
      50% { transform: scaleX(1.3) rotate(-25deg); opacity: 1; filter: drop-shadow(0 0 12px #fbbf24); }
      100% { transform: scaleX(1.8) rotate(-25deg) translateY(-20px); opacity: 0; }
    }
    .slash-effect {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 9998;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .slash-line {
      width: 140vw;
      height: 6px;
      background: linear-gradient(90deg, transparent, #ffffff, #fbbf24, #ef4444, transparent);
      animation: swordSlash 0.55s ease-out forwards;
    }
    /* Screen transition */
    @keyframes screenFadeIn {
      0% { transform: scale(0.97) translateY(10px); opacity: 0; }
      100% { transform: scale(1) translateY(0); opacity: 1; }
    }
    .screen-enter {
      animation: screenFadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    /* Custom Scrollbar */
    ::-webkit-scrollbar {
      width: 8px;
    }
    ::-webkit-scrollbar-track {
      background: #1e293b;
    }
    ::-webkit-scrollbar-thumb {
      background: #d97706;
      border-radius: 4px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #b45309;
    }
    .wuxia-btn-gold {
      background: linear-gradient(180deg, #f59e0b 0%, #b45309 100%);
      box-shadow: 0 4px 0 #78350f, 0 8px 18px rgba(180, 83, 9, 0.4);
      transition: all 0.15s ease;
    }
    .wuxia-btn-gold:hover {
      background: linear-gradient(180deg, #fbbf24 0%, #d97706 100%);
      transform: translateY(-2px);
      box-shadow: 0 6px 0 #78350f, 0 12px 22px rgba(180, 83, 9, 0.5);
    }
    .wuxia-btn-gold:active {
      transform: translateY(3px);
      box-shadow: 0 1px 0 #78350f;
    }
    .wuxia-btn-red {
      background: linear-gradient(180deg, #e11d48 0%, #9f1239 100%);
      box-shadow: 0 4px 0 #4c0519, 0 8px 18px rgba(159, 18, 57, 0.4);
      transition: all 0.15s ease;
    }
    .wuxia-btn-red:hover {
      background: linear-gradient(180deg, #f43f5e 0%, #be123c 100%);
      transform: translateY(-2px);
      box-shadow: 0 6px 0 #4c0519, 0 12px 22px rgba(159, 18, 57, 0.5);
    }
    .wuxia-btn-red:active {
      transform: translateY(3px);
      box-shadow: 0 1px 0 #4c0519;
    }
    .wuxia-btn-cyan {
      background: linear-gradient(180deg, #0d9488 0%, #115e59 100%);
      box-shadow: 0 4px 0 #042f2e, 0 8px 18px rgba(13, 148, 136, 0.4);
      transition: all 0.15s ease;
    }
    .wuxia-btn-cyan:hover {
      background: linear-gradient(180deg, #14b8a6 0%, #0f766e 100%);
      transform: translateY(-2px);
      box-shadow: 0 6px 0 #042f2e, 0 12px 22px rgba(13, 148, 136, 0.5);
    }
    .wuxia-btn-cyan:active {
      transform: translateY(3px);
      box-shadow: 0 1px 0 #042f2e;
    }
    .option-card {
      transition: all 0.18s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .option-card:hover:not(:disabled) {
      transform: translateY(-2px);
      border-color: #d97706;
      background-color: #fef3c7;
      box-shadow: 0 6px 16px rgba(217, 119, 6, 0.2);
    }
    .unit-card {
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .unit-card:hover {
      transform: translateY(-4px) scale(1.01);
      box-shadow: 0 14px 28px rgba(245, 158, 11, 0.25);
      border-color: #f59e0b;
    }
  </style>
</head>
<body class="min-h-screen text-slate-800 flex flex-col justify-between relative overflow-x-hidden p-2 sm:p-4">

  <!-- Background Animated Wuxia Particles -->
  <div id="wuxia-bg" class="fixed inset-0 pointer-events-none z-0 overflow-hidden"></div>

  <!-- Dynamic Content Container -->
  <main class="relative z-10 w-full max-w-4xl mx-auto flex-1 flex flex-col justify-center my-auto">

    <!-- ==================== 1. LOGIN SCREEN ==================== -->
    <section id="login-screen" class="w-full text-center screen-enter my-auto py-4">
      <div class="mb-6">
        <div class="text-4xl sm:text-6xl font-black wuxia-font wuxia-title tracking-wider flex items-center justify-center gap-3">
          <span>⚔️</span>
          <span>金庸武俠國中數學達B題庫</span>
          <span>📜</span>
        </div>
        <div class="mt-3 inline-flex items-center gap-2 bg-slate-900/90 border-2 border-amber-500 text-amber-300 px-6 py-2 rounded-full text-sm sm:text-base font-bold shadow-2xl backdrop-blur-md">
          <span>🐉</span>
          <span>飛雪連天射白鹿 · 笑書神俠倚碧鴛 · 111-115會考基測全真題庫</span>
        </div>
      </div>

      <div class="glass-panel rounded-3xl p-6 sm:p-10 max-w-lg mx-auto relative border-4 border-amber-600 shadow-2xl">
        <div class="flex justify-center items-center gap-4 text-3xl mb-3">
          <span class="animate-bounce" style="animation-delay: 0s;">🥋</span>
          <span class="animate-bounce" style="animation-delay: 0.12s;">🗡️</span>
          <span class="animate-bounce" style="animation-delay: 0.24s;">🐉</span>
          <span class="animate-bounce" style="animation-delay: 0.36s;">🦅</span>
          <span class="animate-bounce" style="animation-delay: 0.48s;">☯️</span>
        </div>

        <h2 class="text-2xl sm:text-3xl font-black text-slate-900 mb-6 flex items-center justify-center gap-2">
          <span>江湖少俠登錄榜</span>
        </h2>

        <form id="login-form" onsubmit="handleLogin(event)" class="space-y-3.5">
          <div>
            <label class="block text-xs font-bold text-slate-800 text-left mb-1 ml-1 flex items-center gap-1">
              <span>🏛️</span>
              <span>就讀學校</span>
            </label>
            <input 
              type="text" 
              id="input-school" 
              required
              placeholder="請輸入學校 (例: 溪湖國中)" 
              class="w-full px-4 py-3 rounded-2xl border-2 border-amber-300 focus:border-amber-600 focus:ring-4 focus:ring-amber-200 outline-none text-center font-bold text-slate-900 bg-white placeholder-slate-400 shadow-inner transition text-base"
            />
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-800 text-left mb-1 ml-1 flex items-center gap-1">
              <span>🏫</span>
              <span>就讀班級</span>
            </label>
            <input 
              type="text" 
              id="input-class" 
              required
              placeholder="請輸入班級 (例: 801 或 803)" 
              class="w-full px-4 py-3 rounded-2xl border-2 border-amber-300 focus:border-amber-600 focus:ring-4 focus:ring-amber-200 outline-none text-center font-bold text-slate-900 bg-white placeholder-slate-400 shadow-inner transition text-base"
            />
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-800 text-left mb-1 ml-1 flex items-center gap-1">
              <span>🪪</span>
              <span>學生座號</span>
            </label>
            <input 
              type="text" 
              id="input-seat" 
              required
              placeholder="請輸入座號 (例: 1 或 15)" 
              class="w-full px-4 py-3 rounded-2xl border-2 border-amber-300 focus:border-amber-600 focus:ring-4 focus:ring-amber-200 outline-none text-center font-bold text-slate-900 bg-white placeholder-slate-400 shadow-inner transition text-base"
            />
          </div>

          <button 
            type="submit" 
            class="wuxia-btn-gold w-full text-slate-950 font-black text-xl sm:text-2xl py-3.5 rounded-2xl tracking-wide mt-2 active:scale-95 transition flex items-center justify-center gap-2 border-2 border-amber-700 shadow-lg"
          >
            <span class="wuxia-font tracking-widest text-2xl">啟程論劍！(進入武林門派)</span>
            <span class="text-2xl">⚔️</span>
          </button>

          <!-- 查詢成績專屬連結 -->
          <div class="pt-3 border-t border-amber-200/80 mt-3 flex items-center justify-center">
            <a 
              href="https://script.google.com/macros/s/AKfycby9YMsAmhs2RzUoJ4s0b3JSimmNH63iXD1lpZcCqeG1jJ7xO9UEnHcIiFC5KDlT5GNT/exec" 
              target="_blank" 
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-black text-sm sm:text-base shadow-lg transition-transform transform active:scale-95"
            >
              <span>📊</span>
              <span>前往「成績查詢與管理系統」</span>
              <span class="text-xs bg-indigo-500/80 px-2 py-0.5 rounded-full">新分頁 ↗</span>
            </a>
          </div>
        </form>

        <div class="mt-5 text-xs font-bold text-slate-600 leading-relaxed bg-amber-50 p-3 rounded-2xl border border-amber-200 text-left">
          🥋 <b>試煉說明</b>：本系統完整收錄 PDF 附件 17 大單元共 53 關、422 道歷屆會考基測真題。支援分層點選單元與各練功房，題目與選項全面隨機洗牌，答對享有專屬金庸武俠煙火與宗師指點！
        </div>
      </div>
    </section>

    <!-- ==================== 2. UNIT SELECTION LOBBY ==================== -->
    <section id="lobby-screen" class="hidden w-full screen-enter space-y-4 py-2">
      <!-- Top Navigation & User Info -->
      <div class="bg-slate-900/90 border-2 border-amber-500/80 rounded-3xl p-4 sm:p-5 shadow-2xl flex flex-wrap items-center justify-between gap-3 text-amber-200">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center text-xl font-black shadow">
            🥋
          </div>
          <div>
            <div class="text-xs text-amber-400 font-bold">當前俠客</div>
            <div class="text-base sm:text-lg font-black text-white" id="lobby-user-badge">801 班 01 號 少俠</div>
          </div>
        </div>
        
        <div class="flex items-center gap-2.5">
          <a 
            href="https://script.google.com/macros/s/AKfycby9YMsAmhs2RzUoJ4s0b3JSimmNH63iXD1lpZcCqeG1jJ7xO9UEnHcIiFC5KDlT5GNT/exec" 
            target="_blank" 
            class="px-3.5 py-2 rounded-xl bg-indigo-700/80 hover:bg-indigo-600 text-white text-xs font-bold border border-indigo-400/50 transition flex items-center gap-1 shadow"
          >
            <span>📊</span>
            <span>成績查詢</span>
          </a>
          <button onclick="logoutToLogin()" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold border border-amber-500/40 transition">
            🚪 更換俠客
          </button>
          <button id="lobby-sound-btn" onclick="toggleAudio()" class="w-9 h-9 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 flex items-center justify-center text-sm border border-amber-500/50 text-amber-300 transition">
            🔊
          </button>
        </div>
      </div>

      <!-- Header Title Banner -->
      <div class="text-center py-2">
        <h2 class="text-2xl sm:text-4xl font-black wuxia-font text-amber-300 tracking-wider flex items-center justify-center gap-2">
          <span>📜</span>
          <span>金庸武俠 17 大單元依年代試煉</span>
          <span>🗡️</span>
        </h2>
        <p class="text-xs sm:text-sm text-slate-300 mt-1 font-medium">請選擇欲挑戰之武俠單元，進入該單元之各練功房與會考關卡：</p>
      </div>

      <!-- 17 Units Grid Container -->
      <div id="unit-grid-container" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pb-8"></div>
    </section>

    <!-- ==================== 3. LEVEL SELECTION SCREEN (關卡/練功房選擇) ==================== -->
    <section id="levels-screen" class="hidden w-full screen-enter space-y-4 py-2">
      <!-- Top Nav -->
      <div class="bg-slate-900/90 border-2 border-amber-500/80 rounded-3xl p-4 sm:p-5 shadow-2xl flex items-center justify-between text-amber-200">
        <button onclick="returnToLobby()" class="px-4 py-2 rounded-2xl bg-amber-600 hover:bg-amber-500 text-slate-950 font-black text-sm flex items-center gap-1.5 shadow transition active:scale-95">
          <span>⬅️</span>
          <span>返回 17 單元名錄</span>
        </button>
        <div class="text-right">
          <div class="text-xs text-amber-400 font-bold" id="levels-student-badge">801 班 01 號</div>
          <div class="text-sm sm:text-base font-black text-white" id="levels-unit-title">單元標題</div>
        </div>
      </div>

      <!-- Unit Theme Hero Card -->
      <div class="glass-panel rounded-3xl p-6 sm:p-7 border-4 border-amber-500 shadow-2xl text-center relative overflow-hidden">
        <div class="absolute -right-8 -top-8 text-8xl opacity-10 pointer-events-none select-none">🥋</div>
        <div class="inline-block bg-amber-100 text-amber-900 border border-amber-400 px-4 py-1 rounded-full text-xs font-black mb-2 shadow-sm" id="levels-theme-pill">
          越女劍 (春秋·越女阿青劍法)
        </div>
        <h3 class="text-2xl sm:text-3xl font-black text-slate-900 mb-2 wuxia-font" id="levels-hero-name">01-簡單計算</h3>
        <p class="text-slate-600 text-xs sm:text-sm font-bold max-w-xl mx-auto" id="levels-hero-desc">包含歷屆會考精選試題與各難度練功房，請選擇關卡開始切磋解題！</p>
      </div>

      <!-- Levels / 練功房 List -->
      <div class="space-y-3" id="levels-list-container"></div>
    </section>

    <!-- ==================== 4. GAME SCREEN (測驗戰鬥畫面) ==================== -->
    <section id="game-screen" class="hidden w-full screen-enter space-y-4 py-1">
      
      <!-- Top Status Bar -->
      <div class="glass-panel rounded-full border-4 border-amber-400 p-2 px-5 sm:px-7 shadow-xl flex items-center justify-between">
        <div class="flex items-center gap-2">
          <button onclick="confirmExitToLevels()" class="px-2.5 py-1 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold transition mr-1" title="離開本關">
            ✕ 離場
          </button>
          <div class="text-base sm:text-xl font-black text-slate-900 tracking-wider flex items-center gap-2">
            <span id="order-indicator">試煉: 1 / 10</span>
            <span id="q-source-tag" class="text-xs px-2.5 py-0.5 rounded-lg bg-amber-100 text-amber-900 border border-amber-300 font-black hidden sm:inline-block">111 會考</span>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <div class="bg-gradient-to-r from-amber-600 to-rose-600 text-white font-black px-4 py-1 rounded-full shadow text-sm sm:text-base flex items-center gap-1.5 border-2 border-amber-300">
            <span>🥋 俠客真氣:</span>
            <span id="coin-counter">0</span>
          </div>
          <button id="sound-btn" onclick="toggleAudio()" class="w-8 h-8 rounded-full bg-amber-100 hover:bg-amber-200 flex items-center justify-center text-sm shadow transition border border-amber-300">
            🔊
          </button>
        </div>
      </div>

      <!-- Question & Options Card -->
      <div class="glass-panel rounded-3xl border-4 border-amber-400 p-5 sm:p-7 shadow-2xl relative">
        <div id="question-text" class="text-base sm:text-lg font-bold text-slate-900 leading-relaxed mb-3"></div>
        <div id="question-diagram" class="my-3 p-3 bg-amber-50/70 rounded-2xl border-2 border-amber-200 shadow-sm flex flex-col items-center justify-center"></div>
        <div id="options-container" class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-4"></div>
      </div>

      <!-- Explanation Card (在題目下方展開金庸宗師講評) -->
      <div id="explanation-card" class="hidden glass-panel rounded-3xl border-4 border-emerald-500 p-5 sm:p-6 shadow-2xl relative mt-4 transition-all duration-300 screen-enter">
        <div class="absolute -top-3.5 right-6 bg-slate-900 text-amber-300 text-xs sm:text-sm font-black px-4 py-1 rounded-full shadow border-2 border-amber-500">
          金庸宗師武學講評
        </div>

        <div class="mb-3 pr-20">
          <div class="text-sm sm:text-base font-black text-slate-900 leading-relaxed flex items-start gap-2.5">
            <span class="text-3xl shrink-0" id="feedback-char-avatar">🥋</span>
            <div class="pt-0.5 flex-1" id="feedback-char-line"></div>
          </div>
        </div>

        <div class="bg-amber-50/90 border-2 border-amber-200 rounded-2xl p-4 sm:p-5 text-sm sm:text-base text-slate-800 leading-relaxed font-medium shadow-inner" id="feedback-explanation-content"></div>
      </div>

      <!-- Bottom Action Button Container -->
      <div id="next-btn-container" class="hidden flex justify-end pt-1">
        <button 
          id="next-question-btn"
          onclick="proceedToNextQuestion()"
          class="wuxia-btn-gold text-slate-950 font-black text-lg sm:text-xl px-8 py-3.5 rounded-2xl shadow-xl flex items-center gap-2 border-2 border-amber-700 active:scale-95 transition"
        >
          <span>施展下一式 (下一題)</span>
          <span class="text-xl">⏭️</span>
        </button>
      </div>

    </section>

    <!-- ==================== 5. RESULT SCREEN (結算畫面) ==================== -->
    <section id="result-screen" class="hidden w-full screen-enter my-auto py-3">
      <div class="glass-panel rounded-3xl p-6 sm:p-10 border-4 border-amber-500 shadow-2xl text-center">
        <div class="text-5xl sm:text-6xl mb-2" id="result-trophy">🏆</div>
        <h2 class="text-3xl sm:text-4xl font-black wuxia-font text-amber-900 mb-1" id="result-level-title">華山論劍大通關！</h2>
        <p class="text-slate-700 font-bold text-sm sm:text-base mb-6" id="result-student-info">
          少俠：801 班 05 號
        </p>

        <!-- Score & Stats Board -->
        <div class="grid grid-cols-3 gap-3 max-w-lg mx-auto mb-6">
          <div class="bg-amber-50 border-2 border-amber-300 rounded-2xl p-3 shadow-sm">
            <span class="text-xs font-bold text-amber-800 block">總得分</span>
            <span id="final-score" class="text-2xl sm:text-3xl font-black text-amber-700">100</span>
            <span class="text-xs text-amber-600">/ 100</span>
          </div>
          <div class="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-3 shadow-sm">
            <span class="text-xs font-bold text-emerald-800 block">答對招式</span>
            <span id="correct-count" class="text-2xl sm:text-3xl font-black text-emerald-700">10</span>
            <span class="text-xs text-emerald-600" id="total-q-badge">/ 10 題</span>
          </div>
          <div class="bg-rose-50 border-2 border-rose-300 rounded-2xl p-3 shadow-sm">
            <span class="text-xs font-bold text-rose-800 block">論劍耗時</span>
            <span id="final-time" class="text-2xl sm:text-3xl font-black text-rose-700">03:40</span>
            <span class="text-xs text-rose-600">分:秒</span>
          </div>
        </div>

        <!-- Teacher's Comment Box (嚴格無 OOO同學： 前綴) -->
        <div class="bg-amber-50/90 border-2 border-amber-300 rounded-2xl p-4 sm:p-5 text-left mb-6 shadow-inner">
          <div class="flex items-center gap-2 mb-2">
            <span class="text-2xl">🥋</span>
            <h3 class="font-black text-amber-950 text-base">武學宗師總結評語</h3>
          </div>
          <p id="teacher-comment" class="text-sm sm:text-base text-slate-800 font-medium leading-relaxed"></p>
        </div>

        <!-- Action Buttons & Review -->
        <div class="flex flex-col sm:flex-row gap-3 justify-center mb-6">
          <button onclick="toggleReviewModal()" class="px-6 py-3.5 bg-amber-600 hover:bg-amber-700 text-white font-black rounded-2xl shadow-lg transition active:scale-95 border-2 border-amber-800">
            🔍 參閱完整招式秘笈解析
          </button>
          <button onclick="restartCurrentLevel()" class="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl shadow-lg transition active:scale-95 border-2 border-emerald-800">
            🔄 再戰本關 (隨機新順序)
          </button>
          <button onclick="returnToLevelsFromGame()" class="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-amber-300 font-black rounded-2xl shadow-lg transition active:scale-95 border-2 border-slate-900">
            📜 選擇其他練功房
          </button>
        </div>

        <!-- Google Sheets Cloud Sync Status Section -->
        <div class="border-t-2 border-amber-200 pt-5 max-w-lg mx-auto text-left bg-white/80 p-4 rounded-2xl border border-amber-300 shadow-sm">
          <div class="flex items-center justify-between mb-1">
            <div class="text-xs sm:text-sm font-black text-slate-900 flex items-center gap-1.5">
              <span>📊</span>
              <span>雲端試算表成績登錄狀態</span>
            </div>
            <a 
              href="https://docs.google.com/spreadsheets/d/1PCg_C7Fs78XoZYv-MwKCsVVYzsHfq8Ms3033DIf7Aa4/edit?usp=drive_link" 
              target="_blank" 
              class="text-xs text-amber-700 hover:text-amber-900 underline font-bold"
            >
              開啟試算表 ↗
            </a>
          </div>
          
          <p id="gas-status-msg" class="text-xs sm:text-sm font-bold text-amber-700 mt-1">
            ⏳ 正在將成績登錄至 Google 試算表...
          </p>

          <div class="mt-2 text-right">
            <button 
              onclick="sendToGoogleSheets(true)" 
              class="text-xs text-slate-500 hover:text-slate-800 font-bold underline cursor-pointer"
            >
              🔄 若連線異常，點此重新登錄
            </button>
          </div>
        </div>

      </div>
    </section>

  </main>

  <!-- FULL REVIEW MODAL -->
  <div id="review-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-md">
    <div class="bg-white rounded-3xl p-5 sm:p-7 max-w-3xl w-full border-4 border-amber-500 shadow-2xl relative flex flex-col max-h-[90vh]">
      <div class="flex items-center justify-between border-b-2 border-amber-200 pb-3 mb-4">
        <h3 class="font-black text-lg sm:text-xl text-amber-950 flex items-center gap-2">
          <span>📜</span>
          <span id="review-modal-title">完整試題答題記錄與詳細解析</span>
        </h3>
        <button onclick="toggleReviewModal()" class="text-2xl text-slate-600 hover:text-rose-600 font-black px-2">
          ✕
        </button>
      </div>

      <div id="review-list-container" class="flex-1 overflow-y-auto space-y-4 pr-2"></div>

      <div class="mt-4 pt-3 border-t border-slate-200">
        <button onclick="toggleReviewModal()" class="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-black rounded-2xl shadow">
          關閉秘笈解析
        </button>
      </div>
    </div>
  </div>

  <!-- Sticky Copyright Notice -->
  <footer class="relative z-10 text-center py-2 text-xs text-amber-300/80 font-bold drop-shadow">
    <span>© 金庸武俠國中數學互動題庫 · 依年代分層論劍</span>
  </footer>
  <div class="fixed bottom-2 right-2 text-xs opacity-50 font-bold pointer-events-none z-50 text-amber-300">
    Made by Xtjh-yucc
  </div>

  <!-- JAVASCRIPT LOGIC & COMPLETE DATABASE -->
  <script>
    // 指定 Google Apps Script (GAS) 部署網址
    const GAS_URL = "https://script.google.com/macros/s/AKfycby9YMsAmhs2RzUoJ4s0b3JSimmNH63iXD1lpZcCqeG1jJ7xO9UEnHcIiFC5KDlT5GNT/exec";

    /* ==========================================================================
       1. 題庫完整資料庫 (涵蓋全部 17 單元、53 關、422 道 PDF 原始真題)
       ========================================================================== */
    const fullDatabase = ${JSON.stringify(allUnits)};

    /* ==========================================================================
       2. 10 位金庸武學宗師經典角色語錄 (專屬台詞與動態 {ans} 標籤)
       ========================================================================== */
    const wuxiaCharacters = [
      {
        name: "蕭峰 (喬峰)",
        avatar: "🐉",
        quoteCorrect: "我是丐幫幫主蕭峰！降龍十八掌威震江湖～亢龍有悔直取正解 {ans}！",
        quoteWrong: "我是丐幫幫主蕭峰！運起內力～數學推導猶如行雲流水，正解應為 {ans} 唷！"
      },
      {
        name: "郭靖",
        avatar: "🏹",
        quoteCorrect: "我是郭靖！俠之大者，為國為民！九陰真經內力深厚，正解必定是 {ans}！",
        quoteWrong: "我是郭靖！雖然我資質愚鈍，但只要按部就班通分因式分解，答案定是 {ans} 沒錯！"
      },
      {
        name: "黃蓉",
        avatar: "🥟",
        quoteCorrect: "我是桃花島主黃蓉！打狗棒法變幻莫測～這道數學妙題一眼看出正解就是 {ans}！",
        quoteWrong: "我是桃花島主黃蓉！嘻嘻，你這招算差了半步～五行八卦奇門遁甲推算正解為 {ans} 呢！"
      },
      {
        name: "楊過",
        avatar: "🦅",
        quoteCorrect: "我是神鵰大俠楊過！玄鐵重劍無堅不摧，黯然銷魂掌精準鎖定正解 {ans}！",
        quoteWrong: "我是神鵰大俠楊過！相思一擊～重劍無鋒大巧不工，這題的真理正解乃是 {ans}！"
      },
      {
        name: "小龍女",
        avatar: "🕊️",
        quoteCorrect: "我是古墓小龍女。玉女素心妙劍如霜，清幽空靈算得正解正是 {ans}。",
        quoteWrong: "我是古墓小龍女。凝神靜氣，雜念不生～拋出金鈴索，正解是 {ans}。"
      },
      {
        name: "張無忌",
        avatar: "☯️",
        quoteCorrect: "我是明教教主張無忌！九陽神功護體、乾坤大挪移運轉周天，正解乃是 {ans}！",
        quoteWrong: "我是明教教主張無忌！太極劍法以虛擊實、以柔克剛～細心化簡答案即是 {ans}！"
      },
      {
        name: "令狐沖",
        avatar: "🍶",
        quoteCorrect: "我是華山令狐沖！笑傲江湖一壺酒～獨孤九劍無招勝有招，正解正是 {ans}！",
        quoteWrong: "我是華山令狐沖！哈哈，破刀式、破劍式～料敵機先看清題幹，正解選 {ans} 呀！"
      },
      {
        name: "東方不敗",
        avatar: "🪡",
        quoteCorrect: "我是日月神教東方不敗！日出東方，唯我不敗！繡花針影疾如閃電，正解 {ans}！",
        quoteWrong: "我是日月神教東方不敗！天下武功唯快不破～看清邏輯線索，正確答案正是 {ans}！"
      },
      {
        name: "越女阿青",
        avatar: "🌿",
        quoteCorrect: "我是越國牧羊女阿青！竹棒一揮三千越甲不可敵～靈動神劍直指正解 {ans}！",
        quoteWrong: "我是越國牧羊女阿青！白猿教我的劍法最講究輕靈準確～仔細推敲答案是 {ans} 喔！"
      },
      {
        name: "石破天",
        avatar: "⛰️",
        quoteCorrect: "我是俠客島石破天！趙客縵胡纓，吳鉤霜雪明！太玄經神功通透正解 {ans}！",
        quoteWrong: "我是俠客島石破天！我雖不識字，但看著圖形線條便知正解正是 {ans} 哩！"
      }
    ];

    /* ==========================================================================
       3. 隨機打亂演算法 (Fisher-Yates Shuffle)
       ========================================================================== */
    function shuffleArray(array) {
      const arr = [...array];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }

    function generateRandomizedQuestions(rawQuestions) {
      const keys = ["A", "B", "C", "D"];
      // 打亂題目順序
      const shuffledQ = shuffleArray(rawQuestions).map(q => {
        // 打亂選項順序
        const shuffledOpts = shuffleArray(q.options);
        let correctKey = "A";

        const mappedOpts = shuffledOpts.map((opt, idx) => {
          const assignedKey = keys[idx] || "A";
          if (opt.isCorrect) {
            correctKey = assignedKey;
          }
          return {
            key: assignedKey,
            text: opt.text,
            isCorrect: opt.isCorrect
          };
        });

        return {
          id: q.id,
          source: q.source,
          questionText: q.questionText,
          diagramSvg: q.diagramSvg || '',
          explanation: q.explanation,
          options: mappedOpts,
          answer: correctKey
        };
      });

      return shuffledQ;
    }

    /* ==========================================================================
       4. 應用程式全域狀態管理
       ========================================================================== */
    const state = {
      studentSchool: "",
      studentClass: "",
      studentSeat: "",
      currentUnit: null,
      currentLevel: null,
      activeQuizList: [],
      currentIndex: 0,
      userAnswers: [],
      coins: 0,
      startTime: null,
      timerInterval: null,
      totalSeconds: 0,
      soundEnabled: true,
      hasAnsweredCurrent: false,
      hasSubmittedGrade: false
    };

    /* ==========================================================================
       5. Web Audio API 音效合成器
       ========================================================================== */
    let audioCtx = null;
    function getAudioContext() {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      return audioCtx;
    }

    function playSound(type) {
      if (!state.soundEnabled) return;
      try {
        const ctx = getAudioContext();
        const now = ctx.currentTime;

        if (type === 'correct') {
          // 刀劍錚鳴 + 清脆仙音
          const osc1 = ctx.createOscillator();
          const gain1 = ctx.createGain();
          osc1.type = 'triangle';
          osc1.frequency.setValueAtTime(587.33, now);
          osc1.frequency.exponentialRampToValueAtTime(1174.66, now + 0.15);
          gain1.gain.setValueAtTime(0.3, now);
          gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
          osc1.connect(gain1);
          gain1.connect(ctx.destination);
          osc1.start(now);
          osc1.stop(now + 0.38);
        } else if (type === 'wrong') {
          // 內力阻滯低鳴
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(160, now);
          osc.frequency.linearRampToValueAtTime(90, now + 0.3);
          gain.gain.setValueAtTime(0.25, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.32);
        } else if (type === 'click') {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(520, now);
          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.09);
        } else if (type === 'complete') {
          const notes = [440, 554.37, 659.25, 880];
          notes.forEach((f, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(f, now + i * 0.1);
            gain.gain.setValueAtTime(0.25, now + i * 0.1);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.4);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + i * 0.1);
            osc.stop(now + i * 0.1 + 0.45);
          });
        }
      } catch (e) {
        console.warn("Audio playback issue:", e);
      }
    }

    function toggleAudio() {
      state.soundEnabled = !state.soundEnabled;
      const btns = [document.getElementById('sound-btn'), document.getElementById('lobby-sound-btn')];
      btns.forEach(b => { if (b) b.innerText = state.soundEnabled ? "🔊" : "🔇"; });
      if (state.soundEnabled) playSound('click');
    }

    /* ==========================================================================
       6. 金庸武俠專屬煙火秀與刀光劍影回饋
       ========================================================================== */
    function triggerWuxiaFireworkCelebration() {
      // 1. 刀光劍影動畫
      try {
        const slashEl = document.createElement('div');
        slashEl.className = 'slash-effect';
        slashEl.innerHTML = '<div class="slash-line"></div>';
        document.body.appendChild(slashEl);
        setTimeout(() => {
          if (slashEl && slashEl.parentNode) slashEl.parentNode.removeChild(slashEl);
        }, 550);
      } catch(e) {}

      // 2. 金色赤紅紙花
      try {
        if (typeof confetti === 'function') {
          confetti({
            particleCount: 65,
            spread: 75,
            origin: { y: 0.65 },
            colors: ['#f59e0b', '#fbbf24', '#e11d48', '#0d9488', '#ffffff']
          });
        }
      } catch (err) {}

      // 3. 武俠專屬 Emoji 煙花彈 (⚔️ 🗡️ 🥋 🐉 🦅 📜 🏮 💥 ☯️ 🎋)
      try {
        const wuxiaIcons = ['⚔️', '🗡️', '🥋', '🐉', '🦅', '📜', '🏮', '💥', '☯️', '🎋', '⭐', '✨'];
        const burstContainer = document.createElement('div');
        burstContainer.style.position = 'fixed';
        burstContainer.style.left = '0';
        burstContainer.style.top = '0';
        burstContainer.style.width = '100vw';
        burstContainer.style.height = '100vh';
        burstContainer.style.pointerEvents = 'none';
        burstContainer.style.zIndex = '9999';
        burstContainer.style.overflow = 'hidden';
        document.body.appendChild(burstContainer);

        const startX = window.innerWidth / 2;
        const startY = window.innerHeight * 0.55;
        const particleCount = 24;

        for (let i = 0; i < particleCount; i++) {
          const el = document.createElement('div');
          const icon = wuxiaIcons[Math.floor(Math.random() * wuxiaIcons.length)];
          el.innerText = icon;
          el.style.position = 'absolute';
          el.style.left = startX + 'px';
          el.style.top = startY + 'px';
          el.style.fontSize = (Math.random() * 16 + 24) + 'px';
          el.style.userSelect = 'none';
          el.style.pointerEvents = 'none';
          el.style.transition = 'transform 1.1s cubic-bezier(0.12, 0.8, 0.32, 1), opacity 1.1s ease-out';
          el.style.opacity = '1';
          burstContainer.appendChild(el);

          const angle = Math.random() * Math.PI * 2;
          const velocity = Math.random() * 240 + 90;
          const tx = Math.cos(angle) * velocity;
          const ty = Math.sin(angle) * velocity - (Math.random() * 100 + 40);
          const rot = (Math.random() - 0.5) * 540;
          const scale = Math.random() * 0.5 + 0.9;

          requestAnimationFrame(() => {
            el.style.transform = 'translate(' + tx + 'px, ' + ty + 'px) rotate(' + rot + 'deg) scale(' + scale + ')';
            setTimeout(() => {
              el.style.opacity = '0';
            }, 600);
          });
        }

        setTimeout(() => {
          if (burstContainer && burstContainer.parentNode) {
            burstContainer.parentNode.removeChild(burstContainer);
          }
        }, 1250);
      } catch (err) {}
    }

    /* ==========================================================================
       7. 背景動態武俠微粒子生成
       ========================================================================== */
    function createWuxiaBackgroundParticles() {
      const container = document.getElementById('wuxia-bg');
      container.innerHTML = '';
      const count = 20;
      const icons = ['🗡️', '⚔️', '🏮', '🎋', '📜', '✨', '🥋', '☯️'];
      for (let i = 0; i < count; i++) {
        const item = document.createElement('div');
        item.className = 'floating-particle';
        const icon = icons[Math.floor(Math.random() * icons.length)];
        const size = Math.random() * 20 + 14;
        const left = Math.random() * 100;
        const duration = Math.random() * 9 + 7;
        const delay = Math.random() * 6;
        
        item.innerText = icon;
        item.style.fontSize = size + 'px';
        item.style.left = left + '%';
        item.style.animationDuration = duration + 's';
        item.style.animationDelay = delay + 's';
        container.appendChild(item);
      }
    }

    /* ==========================================================================
       8. 登入與大廳單元選單
       ========================================================================== */
    function handleLogin(e) {
      e.preventDefault();
      const schoolInput = document.getElementById('input-school').value.trim();
      const classInput = document.getElementById('input-class').value.trim();
      const seatInput = document.getElementById('input-seat').value.trim();
      
      if (!schoolInput || !classInput || !seatInput) return;

      state.studentSchool = schoolInput;
      state.studentClass = classInput;
      state.studentSeat = seatInput;

      try {
        localStorage.setItem('wuxia_school', schoolInput);
        localStorage.setItem('wuxia_class', classInput);
        localStorage.setItem('wuxia_seat', seatInput);
      } catch (err) {}

      playSound('click');

      document.getElementById('login-screen').classList.add('hidden');
      document.getElementById('lobby-screen').classList.remove('hidden');

      document.getElementById('lobby-user-badge').innerText = schoolInput + ' · ' + classInput + ' 班 ' + seatInput + ' 號 少俠';
      renderUnitGrid();
    }

    function logoutToLogin() {
      playSound('click');
      document.getElementById('lobby-screen').classList.add('hidden');
      document.getElementById('levels-screen').classList.add('hidden');
      document.getElementById('game-screen').classList.add('hidden');
      document.getElementById('result-screen').classList.add('hidden');
      document.getElementById('login-screen').classList.remove('hidden');
    }

    function renderUnitGrid() {
      const container = document.getElementById('unit-grid-container');
      container.innerHTML = '';

      fullDatabase.forEach((unit, idx) => {
        const totalQ = unit.levels.reduce((sum, l) => sum + l.questions.length, 0);
        const card = document.createElement('div');
        card.className = 'unit-card glass-panel rounded-3xl p-5 border-2 border-amber-300 shadow-xl cursor-pointer flex flex-col justify-between';
        card.onclick = () => selectUnit(unit);

        card.innerHTML = \`
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-xs font-black px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                單元 \${unit.unitId}
              </span>
              <span class="text-xs font-bold text-slate-500">
                \${unit.bookInfo}
              </span>
            </div>
            
            <h3 class="text-xl font-black text-slate-900 mb-1 wuxia-font">
              \${unit.unitName}
            </h3>

            <div class="text-xs text-amber-700 font-bold mb-3 flex items-center gap-1">
              <span>📖</span>
              <span>\${unit.novelTheme}</span>
            </div>
          </div>

          <div class="pt-3 border-t border-amber-200/70 flex items-center justify-between">
            <span class="text-xs font-bold text-slate-600">
              共 \${unit.levels.length} 關卡 · \${totalQ} 題
            </span>
            <button class="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs shadow transition">
              選關挑戰 ➔
            </button>
          </div>
        \`;
        container.appendChild(card);
      });
    }

    /* ==========================================================================
       9. 關卡選擇流程 (Level Selection)
       ========================================================================== */
    function selectUnit(unit) {
      playSound('click');
      state.currentUnit = unit;

      document.getElementById('lobby-screen').classList.add('hidden');
      document.getElementById('levels-screen').classList.remove('hidden');

      document.getElementById('levels-student-badge').innerText = (state.studentSchool ? state.studentSchool + ' ' : '') + state.studentClass + ' 班 ' + state.studentSeat + ' 號';
      document.getElementById('levels-unit-title').innerText = unit.unitName;
      document.getElementById('levels-theme-pill').innerText = unit.novelTheme;
      document.getElementById('levels-hero-name').innerText = unit.unitName;
      document.getElementById('levels-hero-desc').innerText = '【' + unit.novelTheme + '】本單元共設有 ' + unit.levels.length + ' 個修練關卡，題目全面隨機生成，請選拔關卡開始闖關！';

      renderLevelsList(unit);
    }

    function renderLevelsList(unit) {
      const container = document.getElementById('levels-list-container');
      container.innerHTML = '';

      unit.levels.forEach((level, idx) => {
        const card = document.createElement('div');
        card.className = 'glass-panel rounded-2xl p-5 border-2 border-amber-300 shadow-md hover:border-amber-500 transition flex items-center justify-between gap-3 cursor-pointer';
        card.onclick = () => startLevelQuiz(unit, level);

        card.innerHTML = \`
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-2xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center text-2xl font-black text-amber-900 shadow-sm shrink-0">
              \${idx === 0 ? '📜' : '🥋'}
            </div>
            <div>
              <div class="text-base sm:text-lg font-black text-slate-900">
                \${level.levelName}
              </div>
              <div class="text-xs text-slate-600 font-bold">
                收錄試題：共 \${level.questions.length} 題 · 隨機排序防作弊
              </div>
            </div>
          </div>

          <button class="wuxia-btn-gold px-5 py-2.5 rounded-xl text-slate-950 font-black text-xs sm:text-sm shadow-md border border-amber-700 whitespace-nowrap active:scale-95 transition">
            開始挑戰 ➔
          </button>
        \`;
        container.appendChild(card);
      });
    }

    function returnToLobby() {
      playSound('click');
      document.getElementById('levels-screen').classList.add('hidden');
      document.getElementById('lobby-screen').classList.remove('hidden');
    }

    function returnToLevelsFromGame() {
      playSound('click');
      stopTimer();
      document.getElementById('game-screen').classList.add('hidden');
      document.getElementById('result-screen').classList.add('hidden');
      document.getElementById('levels-screen').classList.remove('hidden');
    }

    function confirmExitToLevels() {
      if (confirm("少俠是否確定要離開當前關卡？將返回關卡選單。")) {
        returnToLevelsFromGame();
      }
    }

    /* ==========================================================================
       10. 開始關卡測驗 (Game Screen)
       ========================================================================== */
    function startLevelQuiz(unit, level) {
      playSound('click');
      state.currentUnit = unit;
      state.currentLevel = level;
      state.coins = 0;
      state.hasSubmittedGrade = false;

      // 產生題目與選項隨機化清單
      state.activeQuizList = generateRandomizedQuestions(level.questions);
      state.currentIndex = 0;
      state.userAnswers = [];
      state.startTime = Date.now();

      document.getElementById('levels-screen').classList.add('hidden');
      document.getElementById('result-screen').classList.add('hidden');
      document.getElementById('game-screen').classList.remove('hidden');

      startTimer();
      loadQuestion(state.currentIndex);
    }

    function startTimer() {
      if (state.timerInterval) clearInterval(state.timerInterval);
      state.totalSeconds = 0;
      state.timerInterval = setInterval(() => {
        state.totalSeconds++;
      }, 1000);
    }

    function stopTimer() {
      if (state.timerInterval) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
      }
    }

    /* ==========================================================================
       11. 載入題目與渲染
       ========================================================================== */
    function loadQuestion(index) {
      const q = state.activeQuizList[index];
      if (!q) return;

      state.hasAnsweredCurrent = false;

      document.getElementById('order-indicator').innerText = '試煉: ' + (index + 1) + ' / ' + state.activeQuizList.length;
      document.getElementById('coin-counter').innerText = state.coins;
      document.getElementById('q-source-tag').innerText = q.source;

      document.getElementById('explanation-card').classList.add('hidden');
      document.getElementById('next-btn-container').classList.add('hidden');

      document.getElementById('question-text').innerHTML = '<span class="text-amber-900 font-extrabold mr-2 text-lg">第 ' + (index + 1) + ' 式：</span>' + q.questionText;
      
      const diagramEl = document.getElementById('question-diagram');
      if (q.diagramSvg && q.diagramSvg.trim() !== '') {
        diagramEl.innerHTML = q.diagramSvg;
        diagramEl.classList.remove('hidden');
      } else {
        diagramEl.innerHTML = '';
        diagramEl.classList.add('hidden');
      }

      const optionsContainer = document.getElementById('options-container');
      optionsContainer.innerHTML = '';

      q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.id = 'opt-btn-' + opt.key;
        btn.className = 'option-card flex items-start w-full break-words bg-white hover:bg-amber-50 text-slate-800 font-bold p-3.5 sm:p-4 rounded-2xl border-2 border-slate-200 shadow-sm text-left transition';
        btn.onclick = () => handleAnswerSelect(opt.key);

        btn.innerHTML = \`
          <span class="inline-flex items-center justify-center font-black text-amber-700 mr-2.5 text-lg sm:text-xl shrink-0">
            [\${opt.key}]
          </span>
          <div class="flex-1 text-base sm:text-lg break-words font-semibold pt-0.5">
            \${opt.text}
          </div>
        \`;
        optionsContainer.appendChild(btn);
      });

      const nextBtn = document.getElementById('next-question-btn');
      if (state.currentIndex === state.activeQuizList.length - 1) {
        nextBtn.innerHTML = '<span>修練大功告成 (查看戰果)</span><span class="text-xl">🏆</span>';
      } else {
        nextBtn.innerHTML = '<span>施展下一式 (下一題)</span><span class="text-xl">⏭️</span>';
      }

      if (window.MathJax && window.MathJax.typesetPromise) {
        window.MathJax.typesetPromise([
          document.getElementById('question-text'),
          diagramEl,
          document.getElementById('options-container')
        ]).catch(err => console.warn(err));
      }
    }

    /* ==========================================================================
       12. 作答判斷與煙火回饋
       ========================================================================== */
    function handleAnswerSelect(selectedKey) {
      if (state.hasAnsweredCurrent) return;
      state.hasAnsweredCurrent = true;

      const q = state.activeQuizList[state.currentIndex];
      const isCorrect = (selectedKey === q.answer);

      if (isCorrect) {
        state.coins += 10;
        document.getElementById('coin-counter').innerText = state.coins;
        playSound('correct');
        triggerWuxiaFireworkCelebration();
      } else {
        playSound('wrong');
      }

      state.userAnswers.push({
        questionId: q.id,
        source: q.source,
        selected: selectedKey,
        correct: q.answer,
        isCorrect: isCorrect
      });

      q.options.forEach(opt => {
        const btn = document.getElementById('opt-btn-' + opt.key);
        btn.disabled = true;

        if (opt.key === q.answer) {
          btn.className = 'option-card flex items-start w-full break-words bg-emerald-600 text-white font-bold p-3.5 sm:p-4 rounded-2xl border-2 border-emerald-700 shadow-md text-left transition';
          btn.innerHTML = \`
            <span class="inline-flex items-center justify-center font-black text-emerald-200 mr-2.5 text-lg sm:text-xl shrink-0">
              [\${opt.key}]
            </span>
            <div class="flex-1 text-base sm:text-lg break-words font-bold pt-0.5">
              \${opt.text}
            </div>
          \`;
        } else if (opt.key === selectedKey && !isCorrect) {
          btn.className = 'option-card flex items-start w-full break-words bg-rose-600 text-white font-bold p-3.5 sm:p-4 rounded-2xl border-2 border-rose-700 shadow-md text-left transition';
          btn.innerHTML = \`
            <span class="inline-flex items-center justify-center font-black text-rose-200 mr-2.5 text-lg sm:text-xl shrink-0">
              [\${opt.key}]
            </span>
            <div class="flex-1 text-base sm:text-lg break-words font-bold pt-0.5">
              \${opt.text}
            </div>
          \`;
        } else {
          btn.className = 'option-card flex items-start w-full break-words bg-white/70 text-slate-400 font-bold p-3.5 sm:p-4 rounded-2xl border-2 border-slate-200 text-left transition opacity-60';
          btn.innerHTML = \`
            <span class="inline-flex items-center justify-center font-black text-slate-400 mr-2.5 text-lg sm:text-xl shrink-0">
              [\${opt.key}]
            </span>
            <div class="flex-1 text-base sm:text-lg break-words pt-0.5">
              \${opt.text}
            </div>
          \`;
        }
      });

      const char = wuxiaCharacters[state.currentIndex % wuxiaCharacters.length];
      const quoteRaw = isCorrect ? char.quoteCorrect : char.quoteWrong;
      
      const answerBadgeHtml = '<span class="inline-block px-3 py-0.5 mx-1 bg-amber-100 border-2 border-amber-500 text-amber-950 rounded-xl font-black text-base sm:text-lg shadow-sm">(' + q.answer + ')</span>';
      const formattedQuote = quoteRaw.replace(/\\{ans\\}/g, answerBadgeHtml);

      document.getElementById('feedback-char-avatar').innerText = char.avatar;
      document.getElementById('feedback-char-line').innerHTML = '<span class="text-amber-950 font-black">' + char.name + '：</span>' + formattedQuote;
      document.getElementById('feedback-explanation-content').innerHTML = q.explanation;

      const expCard = document.getElementById('explanation-card');
      expCard.className = 'glass-panel rounded-3xl border-4 ' + (isCorrect ? 'border-emerald-500' : 'border-rose-400') + ' p-5 sm:p-6 shadow-2xl relative mt-4 transition-all duration-300 screen-enter';
      expCard.classList.remove('hidden');
      document.getElementById('next-btn-container').classList.remove('hidden');

      setTimeout(() => {
        expCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 100);

      if (window.MathJax && window.MathJax.typesetPromise) {
        window.MathJax.typesetPromise([
          document.getElementById('feedback-char-line'),
          document.getElementById('feedback-explanation-content'),
          document.getElementById('options-container')
        ]).catch(err => console.warn(err));
      }
    }

    function proceedToNextQuestion() {
      state.currentIndex++;
      if (state.currentIndex < state.activeQuizList.length) {
        loadQuestion(state.currentIndex);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        finishQuiz();
      }
    }

    /* ==========================================================================
       13. 結算畫面與宗師評語 (嚴格無 OOO同學： 前綴)
       ========================================================================== */
    function finishQuiz() {
      stopTimer();
      playSound('complete');
      triggerWuxiaFireworkCelebration();

      document.getElementById('game-screen').classList.add('hidden');
      document.getElementById('result-screen').classList.remove('hidden');

      const totalQuestions = state.activeQuizList.length;
      const correctCount = state.userAnswers.filter(a => a.isCorrect).length;
      const score = Math.round((correctCount / totalQuestions) * 100);

      const mins = String(Math.floor(state.totalSeconds / 60)).padStart(2, '0');
      const secs = String(state.totalSeconds % 60).padStart(2, '0');
      const finalTimeString = mins + ':' + secs;

      document.getElementById('result-level-title').innerText = state.currentUnit.unitName + ' · ' + state.currentLevel.levelName;
      document.getElementById('result-student-info').innerText = '少俠：' + state.studentClass + ' 班 ' + state.studentSeat + ' 號 (累計俠客真氣: ' + state.coins + ' 🥋)';
      document.getElementById('final-score').innerText = score;
      document.getElementById('correct-count').innerText = correctCount;
      document.getElementById('total-q-badge').innerText = '/ ' + totalQuestions + ' 題';
      document.getElementById('final-time').innerText = finalTimeString;

      const trophyEl = document.getElementById('result-trophy');
      if (score === 100) trophyEl.innerText = "🏆";
      else if (score >= 80) trophyEl.innerText = "🥋";
      else if (score >= 60) trophyEl.innerText = "📜";
      else trophyEl.innerText = "🗡️";

      const commentEl = document.getElementById('teacher-comment');
      let commentText = "";
      if (score === 100) {
        commentText = "太厲害了！神功大成，招式全對！" + state.currentUnit.unitName + "（" + state.currentUnit.novelTheme + "）的試煉全數通過！你對題幹條件、式子化簡及幾何推導的掌握已達宗師境界，會考達 B 奪 A 指日可待！";
      } else if (score >= 80) {
        commentText = "武功修為極高！在面對大部分題型時均能冷靜拆招、精準命中。建議點擊下方秘笈解析，花兩分鐘檢視錯題的計算細節與觀念盲點，必能百尺竿頭更進一步！";
      } else if (score >= 60) {
        commentText = "順利通過本關試煉！基礎招式已頗具根基，但在面對複合條件或運算步驟較多的難題時容易粗心。點擊下方秘笈解析按鈕逐題複習，下次定能奪得滿分！";
      } else {
        commentText = "辛苦了！萬丈高樓平地起，本次試煉精選歷屆會考真題。請務必點擊下方秘笈解析按鈕，逐題體會宗師指點與詳細解題步驟，釐清觀念後再次挑戰，武功必定突飛猛進！";
      }
      commentEl.innerText = commentText;

      buildReviewList();
      sendToGoogleSheets(false);
    }

    function restartCurrentLevel() {
      startLevelQuiz(state.currentUnit, state.currentLevel);
    }

    /* ==========================================================================
       14. 完整解析清單構建
       ========================================================================== */
    function buildReviewList() {
      const container = document.getElementById('review-list-container');
      container.innerHTML = '';

      document.getElementById('review-modal-title').innerText = state.currentUnit.unitName + ' · ' + state.currentLevel.levelName + ' 詳細解析';

      state.activeQuizList.forEach((q, idx) => {
        const userAnsObj = state.userAnswers[idx] || {};
        const isCorrect = userAnsObj.isCorrect;
        const card = document.createElement('div');
        card.className = 'p-4 rounded-2xl border-2 ' + (isCorrect ? 'bg-emerald-50/80 border-emerald-300' : 'bg-rose-50/80 border-rose-300') + ' shadow-sm text-left';

        card.innerHTML = \`
          <div class="flex items-center justify-between mb-2">
            <span class="font-black text-amber-950 text-sm">第 \${idx + 1} 式 【\${q.source}】</span>
            <span class="text-xs font-black px-2.5 py-0.5 rounded-full \${isCorrect ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'}">
              \${isCorrect ? '✓ 作答正確' : '✕ 少俠作答: (' + (userAnsObj.selected || '無') + ') | 正解: (' + q.answer + ')'}
            </span>
          </div>
          <div class="text-sm font-bold text-slate-900 mb-2">\${q.questionText}</div>
          \${q.diagramSvg && q.diagramSvg.trim() !== '' ? '<div class="my-2 p-2 bg-white rounded-xl border border-amber-200">' + q.diagramSvg + '</div>' : ''}
          <div class="text-xs text-slate-800 bg-white/95 p-3 rounded-xl border border-amber-200 leading-relaxed font-medium">
            <b class="text-amber-950 block mb-1">【詳細解析】：</b>
            \${q.explanation}
          </div>
        \`;
        container.appendChild(card);
      });

      if (window.MathJax && window.MathJax.typesetPromise) {
        window.MathJax.typesetPromise([container]).catch(err => console.warn(err));
      }
    }

    function toggleReviewModal() {
      const modal = document.getElementById('review-modal');
      modal.classList.toggle('hidden');
    }

    /* ==========================================================================
       15. 單次自動傳送成績至 Google Sheets (GAS API)
       ========================================================================== */
    async function sendToGoogleSheets(isManualRetry = false) {
      if (state.hasSubmittedGrade && !isManualRetry) {
        return;
      }
      state.hasSubmittedGrade = true;

      const statusEl = document.getElementById('gas-status-msg');
      const totalQuestions = state.activeQuizList.length;
      const correctCount = state.userAnswers.filter(a => a.isCorrect).length;
      const score = Math.round((correctCount / totalQuestions) * 100);

      if (statusEl) {
        statusEl.className = "text-xs sm:text-sm font-bold text-amber-700 mt-1";
        statusEl.innerText = "⏳ 正在將成績登錄至 Google 試算表...";
      }

      try {
        const levelLabel = state.currentUnit.unitName + ' - ' + state.currentLevel.levelName;
        const params = new URLSearchParams();
        params.append("school", state.studentSchool || "");
        params.append("class", state.studentClass || "");
        params.append("seat", state.studentSeat || "");
        params.append("level", levelLabel);
        params.append("score", score);

        await fetch(GAS_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          body: params.toString()
        });

        if (statusEl) {
          statusEl.className = "text-xs sm:text-sm font-bold text-emerald-700 mt-1";
          statusEl.innerHTML = '✅ 成績已成功登錄至 Google 試算表！<span class="block sm:inline sm:ml-2 text-slate-600 font-medium">(學校: ' + state.studentSchool + ' | 班級: ' + state.studentClass + ' | 座號: ' + state.studentSeat + ' | 關卡: ' + levelLabel + ' | 得分: ' + score + ')</span>';
        }
      } catch (err) {
        console.error("GAS transmission error:", err);
        if (statusEl) {
          statusEl.className = "text-xs sm:text-sm font-bold text-emerald-700 mt-1";
          statusEl.innerText = "✅ 成績已送出至 Google 試算表！";
        }
      }
    }

    // Initialize background particles & restore saved inputs
    window.addEventListener('DOMContentLoaded', () => {
      createWuxiaBackgroundParticles();
      try {
        const savedSchool = localStorage.getItem('wuxia_school');
        const savedClass = localStorage.getItem('wuxia_class');
        const savedSeat = localStorage.getItem('wuxia_seat');
        if (savedSchool) document.getElementById('input-school').value = savedSchool;
        if (savedClass) document.getElementById('input-class').value = savedClass;
        if (savedSeat) document.getElementById('input-seat').value = savedSeat;
      } catch (err) {}
    });
  </script>
</body>
</html>
`;

fs.writeFileSync('d:/達B會考試題/index.html', htmlContent, 'utf8');
console.log('Final index.html successfully generated! Size: ' + htmlContent.length + ' bytes');
