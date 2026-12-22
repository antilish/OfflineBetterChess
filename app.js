(() => {
  "use strict";

  const FILES = "abcdefgh";
  const PIECE_SETS = {
    classic: {
      wK: "♔", wQ: "♕", wR: "♖", wB: "♗", wN: "♘", wP: "♙",
      bK: "♚", bQ: "♛", bR: "♜", bB: "♝", bN: "♞", bP: "♟",
    },
    solid: {
      wK: "♚", wQ: "♛", wR: "♜", wB: "♝", wN: "♞", wP: "♟",
      bK: "♚", bQ: "♛", bR: "♜", bB: "♝", bN: "♞", bP: "♟",
    },
    outline: {
      wK: "♔", wQ: "♕", wR: "♖", wB: "♗", wN: "♘", wP: "♙",
      bK: "♔", bQ: "♕", bR: "♖", bB: "♗", bN: "♘", bP: "♙",
    },
    modern: {
      wK: "K", wQ: "Q", wR: "R", wB: "B", wN: "N", wP: "P",
      bK: "K", bQ: "Q", bR: "R", bB: "B", bN: "N", bP: "P",
    },
    minimal: {
      wK: "♚", wQ: "♛", wR: "♜", wB: "♝", wN: "♞", wP: "♟",
      bK: "♚", bQ: "♛", bR: "♜", bB: "♝", bN: "♞", bP: "♟",
    },
    tile: {
      wK: "♔", wQ: "♕", wR: "♖", wB: "♗", wN: "♘", wP: "♙",
      bK: "♚", bQ: "♛", bR: "♜", bB: "♝", bN: "♞", bP: "♟",
    },
    letter: {
      wK: "K", wQ: "Q", wR: "R", wB: "B", wN: "N", wP: "P",
      bK: "K", bQ: "Q", bR: "R", bB: "B", bN: "N", bP: "P",
    },
    relief: {
      wK: "♚", wQ: "♛", wR: "♜", wB: "♝", wN: "♞", wP: "♟",
      bK: "♚", bQ: "♛", bR: "♜", bB: "♝", bN: "♞", bP: "♟",
    },
    neo: {
      wK: "♚", wQ: "♛", wR: "♜", wB: "♝", wN: "♞", wP: "♟",
      bK: "♚", bQ: "♛", bR: "♜", bB: "♝", bN: "♞", bP: "♟",
    },
  };

  // Şampiyon takımı: düz dolgulu SVG taşlar (100x100 kutu)
  const PIECE_SVG = {
    P: '<circle cx="50" cy="30" r="12.5"/><path d="M42 42h16l2.5 7h-21z"/><path d="M44.5 49h11c0 9.5 7.5 18 11.5 27.5h-34C37 67 44.5 58.5 44.5 49z"/><rect x="27" y="76" width="46" height="14" rx="5"/>',
    R: '<path d="M28 14h10v10h7V14h10v10h7V14h10v22H28z"/><rect x="33" y="36" width="34" height="9" rx="2.5"/><path d="M34 45h32l7 32H27z"/><rect x="23" y="77" width="54" height="13" rx="4.5"/>',
    N: '<path d="M33 78C33 68 31 61 26 56 22 52 17 51 17 47 17 44 20 41 24 40 29 39 33 36 35 31L39 14l7 13c11 2 17 9 19 19 2 12 3 22 3 32z"/><circle class="det" cx="38" cy="34" r="2.3"/><circle class="det" cx="22" cy="44" r="1.5"/><rect x="26" y="78" width="48" height="12" rx="4.5"/>',
    B: '<circle cx="50" cy="12" r="5"/><path d="M50 19c11 3.5 16.5 17 15 29.5-1.6 11.5-9.5 17.5-15 17.5s-13.4-6-15-17.5C33.5 36 39 22.5 50 19z"/><path class="det-line" d="M58 24 40 44"/><rect x="35" y="64" width="30" height="8" rx="3"/><path d="M38 72h24l6 12H32z"/><rect x="26" y="82" width="48" height="8" rx="3"/>',
    Q: '<path d="M22 30 29 41 36 24 43 41 50 20 57 41 64 24 71 41 78 30c0 16-4 24-7 30H29c-3-6-7-14-7-30z"/><circle cx="22" cy="26" r="4.6"/><circle cx="36" cy="19" r="4.6"/><circle cx="50" cy="15" r="4.6"/><circle cx="64" cy="19" r="4.6"/><circle cx="78" cy="26" r="4.6"/><rect x="30" y="60" width="40" height="8" rx="3"/><path d="M35 68h30l8 13H27z"/><rect x="24" y="81" width="52" height="10" rx="4"/>',
    K: '<rect x="46" y="4" width="8" height="26" rx="2"/><rect x="37" y="11" width="26" height="8" rx="2"/><path d="M28 48c0-14 10-19 22-19s22 5 22 19z"/><rect x="25" y="48" width="50" height="9" rx="3.5"/><path d="M32 57h36l8 22H24z"/><rect x="21" y="79" width="58" height="12" rx="5"/>',
  };

  // Hamle işaretleri (satranç notasyonu)
  const BADGE = { brilliant: "!!", great: "!", good: "✓", inaccuracy: "?!", mistake: "?", blunder: "??" };
  const VALUES = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };
  const PROMO_ORDER = ["Q", "R", "B", "N"];
  const PREFS_KEY = "satranc-prefs-v1";
  const SAVE_KEY = "satranc-save-v1";

  const PST = {
    P: [0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
    N: [-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
    B: [-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
    R: [0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
    Q: [-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
    K: [-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20],
  };

  // Bitiş oyunu için merkezci şah tablosu
  const KING_END = [
    -30, -20, -20, -20, -20, -20, -20, -30,
    -20, 0, 0, 0, 0, 0, 0, -20,
    -20, 0, 20, 25, 25, 20, 0, -20,
    -20, 0, 25, 35, 35, 25, 0, -20,
    -20, 0, 25, 35, 35, 25, 0, -20,
    -20, 0, 20, 25, 25, 20, 0, -20,
    -20, 0, 0, 0, 0, 0, 0, -20,
    -30, -20, -20, -20, -20, -20, -20, -30,
  ];

  const DIFFICULTY = {
    easy: { depth: 2, minDepth: 2, thinkMs: [450, 900], maxThinkMs: 1500, window: 140, quiescence: true, label: "Kolay" },
    medium: { depth: 5, minDepth: 2, thinkMs: [700, 1200], maxThinkMs: 1800, iterative: true, quiescence: true, label: "Orta" },
    hard: { depth: 6, minDepth: 3, thinkMs: [1500, 2500], maxThinkMs: 3500, iterative: true, quiescence: true, label: "Zor" },
    hardcore: { depth: 7, minDepth: 4, thinkMs: [4000, 7000], maxThinkMs: 9000, iterative: true, quiescence: true, label: "Hardcore" },
  };

  const TIME_CONTROLS = {
    unlimited: { base: null, inc: 0, label: "Sınırsız" },
    "3+0": { base: 3 * 60 * 1000, inc: 0, label: "3+0" },
    "5+0": { base: 5 * 60 * 1000, inc: 0, label: "5+0" },
    "10+0": { base: 10 * 60 * 1000, inc: 0, label: "10+0" },
    "3+2": { base: 3 * 60 * 1000, inc: 2 * 1000, label: "3+2" },
    "15+10": { base: 15 * 60 * 1000, inc: 10 * 1000, label: "15+10" },
    "20+0": { base: 20 * 60 * 1000, inc: 0, label: "20+0" },
  };

  const I18N = {
    tr: {
      pageTitle: "OfflineBetterChess — Bilgisayara Karşı",
      introSub: "Bilgisayara karşı oyna",
      credit: "Ali Deniz tarafından yapıldı",
      start: "Başla",
      resume: "Devam et",
      tagline: "Bilgisayara karşı · çevrimdışı",
      newGame: "Yeni Oyun",
      newGameBtn: "Yeni Oyun",
      undo: "Geri Al",
      resign: "Pes et",
      offerDraw: "Beraberlik teklif et",
      hint: "İpucu",
      cancel: "Vazgeç",
      tabGame: "Oyun",
      tabSettings: "Ayarlar",
      tabBarLabel: "Sayfalar",
      confirmNewTitle: "Yeni oyun başlatılsın mı?",
      confirmNewText: "Devam eden maç kaybolacak.",
      drawDeclined: "Beraberlik teklifi reddedildi.",
      color: "Renk",
      white: "Beyaz",
      black: "Siyah",
      difficulty: "Zorluk",
      diffEasy: "Kolay",
      diffMedium: "Orta",
      diffHard: "Zor",
      diffHardcore: "Hardcore",
      time: "Süre",
      tcUnlimited: "Sınırsız",
      startMatch: "Maçı Başlat",
      matchStarted: "Maç başladı",
      clock: "Saat",
      statusTitle: "Durum",
      statusWhiteToMove: "Beyazın sırası",
      statusBlackToMove: "Siyahın sırası",
      botThinking: "Bot düşünüyor…",
      capturedWhite: "Beyaz aldı",
      capturedBlack: "Siyah aldı",
      appearance: "Görünüm",
      language: "Dil",
      uiTheme: "Uygulama teması",
      boardTheme: "Tahta teması",
      pieceStyle: "Taş takımı",
      boardSize: "Tahta boyutu",
      bgPhoto: "Arka plan fotoğrafı",
      choosePhoto: "Fotoğraf seç",
      remove: "Kaldır",
      noPhoto: "Fotoğraf yok",
      coordinates: "Koordinatlar",
      sound: "Ses",
      flipBoard: "Tahtayı çevir",
      moveListTitle: "Hamle Listesi",
      boardLabel: "Satranç tahtası",
      promotion: "Terfi",
      choosePiece: "Taşınızı seçin:",
      analysisTitle: "Analiz",
      evalDash: "Değerlendirme: —",
      bestMoveDash: "En iyi hamle: —",
      lastMoveDash: "Son hamle: —",
      moveNotes: "Hamle Notları",
      endReportTitle: "Oyun Sonu Raporu",
      gameContinues: "Oyun devam ediyor.",
      footer: "İnternetsiz çalışır · tıkla-oyna veya sürükle-bırak",
      chooseLanguage: "Dil seçin",
      yourName: "Adınız",
      namePlaceholder: "Adınız",
      nameHint: "Lütfen adınızı yazın.",
      welcome: "Hoş geldiniz, {name}",
      ui_gece: "Gece",
      ui_gunduz: "Gündüz",
      ui_okyanus: "Okyanus",
      ui_orman: "Orman",
      ui_gul: "Gül",
      ui_kum: "Kum",
      ui_lavanta: "Lavanta",
      ui_buz: "Buz",
      ui_komur: "Kömür",
      board_amber: "Turuncu",
      board_wood: "Ahşap",
      board_forest: "Orman",
      board_slate: "Arduvaz",
      board_mint: "Nane",
      board_ocean: "Okyanus",
      board_rose: "Gül",
      board_sand: "Kum",
      board_midnight: "Gece Mavisi",
      board_marble: "Mermer",
      board_walnut: "Ceviz",
      pieces_classic: "Klasik",
      pieces_solid: "Dolgun",
      pieces_outline: "Kontur",
      pieces_modern: "Rozet",
      pieces_minimal: "Minimal",
      pieces_tile: "Kutu",
      pieces_letter: "Harf",
      pieces_relief: "Kabartma",
      pieces_neo: "Şampiyon",
      q_brilliant_l: "En iyi",
      q_brilliant_t: "Motorun önerdiği hamle.",
      q_good_l: "İyi",
      q_good_t: "Neredeyse en iyi seviye.",
      q_ok_l: "Normal",
      q_ok_t: "Kabul edilebilir hamle.",
      q_bad_l: "Zayıf",
      q_bad_t: "Daha iyi seçenekler vardı.",
      q_mistake_l: "Hata",
      q_mistake_t: "Ciddi değerlendirme kaybı.",
      q_great_l: "Çok iyi",
      q_great_t: "En iyi hamleye çok yakın.",
      q_inaccuracy_l: "Eksik",
      q_inaccuracy_t: "Küçük bir kayıp.",
      q_blunder_l: "Büyük hata",
      q_blunder_t: "Ağır kayıp.",
      whoYou: "Siz",
      whoBot: "Bot",
      suggestion: "Öneri: {m}",
      evalPrefix: "Değerlendirme: ",
      evalWhite: "Beyaz avantajlı (+{p})",
      evalBlack: "Siyah avantajlı ({p})",
      evalBalanced: "Dengeli ({p})",
      bestMoveSide: "En iyi hamle ({side}): ",
      sideWLower: "beyaz",
      sideBLower: "siyah",
      lastMovePrefix: "Son hamle: ",
      statusCheckSuffix: " — şah!",
      statusReady: "Hazır — Maçı Başlat'a bas",
      statusWinMat: "{winner} kazandı — şah mat!",
      statusStalemate: "Pat — berabere",
      statusDraw50: "Berabere — 50 hamle kuralı",
      statusWonTimeout: "{winner} kazandı — {loser} süresi bitti",
      statusOver: "Oyun bitti",
      statusResigned: "{winner} kazandı — {loser} pes etti",
      statusDrawRepetition: "Berabere — üç kez tekrar",
      statusDrawMaterial: "Berabere — yetersiz materyal",
      statusDrawTimeMaterial: "Berabere — süre bitti, mat materyali yok",
      statusDrawAgreed: "Berabere — anlaşma",
      photoCustom: "Özel fotoğraf",
      photoNone: "Fotoğraf yok",
      imgReadErr: "Görsel okunamadı",
      imgChooseErr: "Görsel dosyası seçin",
      loading: "Yükleniyor…",
      imgLoadErr: "Fotoğraf yüklenemedi",
      reportWinMat: "{winner} kazandı (şah mat). {loser} mat oldu.",
      reportDrawStalemate: "Oyun berabere (pat).",
      reportDraw50: "Oyun berabere (50 hamle kuralı).",
      reportWinTime: "{winner} kazandı (süre). {loser} süreyi kaybetti.",
      reportResigned: "{winner} kazandı (pes). {loser} pes etti.",
      reportDrawRepetition: "Oyun berabere (üç kez tekrar).",
      reportDrawMaterial: "Oyun berabere (yetersiz materyal).",
      reportDrawTimeMaterial: "Oyun berabere (süre bitti, rakibin mat etme materyali yok).",
      reportDrawAgreed: "Oyun berabere (anlaşma).",
      reportOver: "Oyun bitti.",
      reportNoMistakes: "Belirgin bir hata kaydedilmedi; oyun dengeli geçti.",
      reportMistakesHead: "Zayıf/hatalı hamleler:\n",
      reportLine: "{i}) {who}: {move} ({label}). Öneri: {best}",
      reportSummary: "\nÖzet: Siz {p} zayıf hamle, bot {b} zayıf hamle yaptı.",
    },
    en: {
      pageTitle: "OfflineBetterChess — Play vs Computer",
      introSub: "Play against the computer",
      credit: "Made by Ali Deniz",
      start: "Start",
      resume: "Resume",
      tagline: "vs computer · offline",
      newGame: "New Game",
      newGameBtn: "New Game",
      undo: "Undo",
      resign: "Resign",
      offerDraw: "Offer draw",
      hint: "Hint",
      cancel: "Cancel",
      tabGame: "Game",
      tabSettings: "Settings",
      tabBarLabel: "Pages",
      confirmNewTitle: "Start a new game?",
      confirmNewText: "The game in progress will be lost.",
      drawDeclined: "Draw offer declined.",
      color: "Color",
      white: "White",
      black: "Black",
      difficulty: "Difficulty",
      diffEasy: "Easy",
      diffMedium: "Medium",
      diffHard: "Hard",
      diffHardcore: "Hardcore",
      time: "Time",
      tcUnlimited: "Unlimited",
      startMatch: "Start Match",
      matchStarted: "Match started",
      clock: "Clock",
      statusTitle: "Status",
      statusWhiteToMove: "White to move",
      statusBlackToMove: "Black to move",
      botThinking: "The bot is thinking…",
      capturedWhite: "White captured",
      capturedBlack: "Black captured",
      appearance: "Appearance",
      language: "Language",
      uiTheme: "App theme",
      boardTheme: "Board theme",
      pieceStyle: "Piece set",
      boardSize: "Board size",
      bgPhoto: "Background photo",
      choosePhoto: "Choose photo",
      remove: "Remove",
      noPhoto: "No photo",
      coordinates: "Coordinates",
      sound: "Sound",
      flipBoard: "Flip board",
      moveListTitle: "Move List",
      boardLabel: "Chess board",
      promotion: "Promotion",
      choosePiece: "Choose your piece:",
      analysisTitle: "Analysis",
      evalDash: "Evaluation: —",
      bestMoveDash: "Best move: —",
      lastMoveDash: "Last move: —",
      moveNotes: "Move Notes",
      endReportTitle: "End-of-Game Report",
      gameContinues: "Game in progress.",
      footer: "Works offline · tap-to-move or drag-and-drop",
      chooseLanguage: "Choose language",
      yourName: "Your name",
      namePlaceholder: "Your name",
      nameHint: "Please enter your name.",
      welcome: "Welcome, {name}",
      ui_gece: "Night",
      ui_gunduz: "Day",
      ui_okyanus: "Ocean",
      ui_orman: "Forest",
      ui_gul: "Rose",
      ui_kum: "Sand",
      ui_lavanta: "Lavender",
      ui_buz: "Ice",
      ui_komur: "Coal",
      board_amber: "Orange",
      board_wood: "Wood",
      board_forest: "Forest",
      board_slate: "Slate",
      board_mint: "Mint",
      board_ocean: "Ocean",
      board_rose: "Rose",
      board_sand: "Sand",
      board_midnight: "Midnight",
      board_marble: "Marble",
      board_walnut: "Walnut",
      pieces_classic: "Classic",
      pieces_solid: "Solid",
      pieces_outline: "Outline",
      pieces_modern: "Badge",
      pieces_minimal: "Minimal",
      pieces_tile: "Tile",
      pieces_letter: "Letter",
      pieces_relief: "Relief",
      pieces_neo: "Champion",
      q_brilliant_l: "Best",
      q_brilliant_t: "The engine's suggested move.",
      q_good_l: "Good",
      q_good_t: "Almost the best move.",
      q_ok_l: "OK",
      q_ok_t: "An acceptable move.",
      q_bad_l: "Weak",
      q_bad_t: "Better options were available.",
      q_mistake_l: "Mistake",
      q_mistake_t: "A serious loss of evaluation.",
      q_great_l: "Great",
      q_great_t: "Very close to the best move.",
      q_inaccuracy_l: "Inaccuracy",
      q_inaccuracy_t: "A small loss.",
      q_blunder_l: "Blunder",
      q_blunder_t: "A heavy loss.",
      whoYou: "You",
      whoBot: "Bot",
      suggestion: "Suggestion: {m}",
      evalPrefix: "Evaluation: ",
      evalWhite: "White is better (+{p})",
      evalBlack: "Black is better ({p})",
      evalBalanced: "Balanced ({p})",
      bestMoveSide: "Best move ({side}): ",
      sideWLower: "white",
      sideBLower: "black",
      lastMovePrefix: "Last move: ",
      statusCheckSuffix: " — check!",
      statusReady: "Ready — press Start Match",
      statusWinMat: "{winner} won — checkmate!",
      statusStalemate: "Stalemate — draw",
      statusDraw50: "Draw — 50-move rule",
      statusWonTimeout: "{winner} won — {loser} ran out of time",
      statusOver: "Game over",
      statusResigned: "{winner} won — {loser} resigned",
      statusDrawRepetition: "Draw — threefold repetition",
      statusDrawMaterial: "Draw — insufficient material",
      statusDrawTimeMaterial: "Draw — time out, no mating material",
      statusDrawAgreed: "Draw — by agreement",
      photoCustom: "Custom photo",
      photoNone: "No photo",
      imgReadErr: "Could not read the image",
      imgChooseErr: "Choose an image file",
      loading: "Loading…",
      imgLoadErr: "Could not load the photo",
      reportWinMat: "{winner} won (checkmate). {loser} was checkmated.",
      reportDrawStalemate: "The game is a draw (stalemate).",
      reportDraw50: "The game is a draw (50-move rule).",
      reportWinTime: "{winner} won on time. {loser} ran out of time.",
      reportResigned: "{winner} won (resignation). {loser} resigned.",
      reportDrawRepetition: "The game is a draw (threefold repetition).",
      reportDrawMaterial: "The game is a draw (insufficient material).",
      reportDrawTimeMaterial: "The game is a draw (time out; the opponent has no mating material).",
      reportDrawAgreed: "The game is a draw (by agreement).",
      reportOver: "Game over.",
      reportNoMistakes: "No clear mistakes were recorded; the game was balanced.",
      reportMistakesHead: "Weak/mistaken moves:\n",
      reportLine: "{i}) {who}: {move} ({label}). Suggestion: {best}",
      reportSummary: "\nSummary: You made {p} weak moves, the bot made {b} weak moves.",
    },
  };

  function t(key, vars) {
    const dict = I18N[lang] || I18N.tr;
    let s = dict[key];
    if (s === undefined) s = I18N.tr[key];
    if (s === undefined) s = key;
    if (vars) {
      for (const k in vars) s = s.split("{" + k + "}").join(String(vars[k]));
    }
    return s;
  }

  function qLabel(key) {
    return t("q_" + key + "_l");
  }

  function qText(key) {
    return t("q_" + key + "_t");
  }

  function sideName(color) {
    return color === "w" ? t("white") : t("black");
  }

  let board = [];
  let turn = "w";
  let castling = { wK: true, wQ: true, bK: true, bQ: true };
  let ep = null;
  let halfmove = 0;
  let fullmove = 1;
  let undoStack = [];
  let moveRecords = [];
  let matchStarted = false;
  let selected = null;
  let legalForSelected = [];
  let lastMove = null;
  let gameOver = false;
  let endReason = "";
  let playerColor = "w";
  let difficulty = "medium";
  let botThinking = false;
  let pendingPromotion = null;
  let dragFrom = null;
  let botTimer = null;
  let botCancel = false;
  let confirmAction = null;
  let noticeTimer = null;
  let positionHistory = [];

  let timeControlKey = "5+0";
  let clockEnabled = true;
  let whiteMs = 0;
  let blackMs = 0;
  let clockInc = 0;
  let clockRunning = false;
  let clockSide = null;
  let clockLastTick = 0;
  let clockRaf = null;

  let pieceStyle = "classic";
  let boardTheme = "ocean";
  let boardSizePct = 100;
  const UI_THEMES = ["gece", "gunduz", "okyanus", "orman", "gul", "kum", "lavanta", "buz", "komur"];
  const BOARD_THEMES = ["amber", "wood", "forest", "slate", "mint", "ocean", "rose", "sand", "midnight", "marble", "walnut"];
  let uiTheme = "okyanus";
  let lang = "tr";
  let playerName = "";
  let bgImage = "";
  let showCoords = true;
  let soundEnabled = true;
  let boardFlippedManual = false;
  let audioCtx = null;

  const $ = (id) => document.getElementById(id);
  const boardEl = $("board");
  const statusText = $("statusText");
  const thinkingText = $("thinkingText");
  const moveListEl = $("moveList");
  const evalText = $("evalText");
  const bestMoveText = $("bestMoveText");
  const moveQuality = $("moveQuality");
  const analysisLog = $("analysisLog");
  const endReport = $("endReport");
  const capturedByWhite = $("capturedByWhite");
  const capturedByBlack = $("capturedByBlack");
  const promotionModal = $("promotionModal");
  const promoChoices = $("promoChoices");
  const timeWhiteEl = $("timeWhite");
  const timeBlackEl = $("timeBlack");
  const clockWhiteEl = $("clockWhite");
  const clockBlackEl = $("clockBlack");
  const noticeText = $("noticeText");
  const confirmModal = $("confirmModal");
  const btnHint = $("btnHint");

  function pieceChar(color, type) {
    const set = PIECE_SETS[pieceStyle] || PIECE_SETS.classic;
    return set[color + type] || "?";
  }

  function pieceNode(color, type) {
    if (pieceStyle === "neo" && PIECE_SVG[type]) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 100 100");
      svg.setAttribute("aria-hidden", "true");
      svg.innerHTML = PIECE_SVG[type];
      return svg;
    }
    return document.createTextNode(pieceChar(color, type));
  }

  function cloneBoard(b) {
    return b.map((row) => row.map((p) => (p ? { t: p.t, c: p.c } : null)));
  }

  function inBounds(r, c) {
    return r >= 0 && r < 8 && c >= 0 && c < 8;
  }

  function opp(color) {
    return color === "w" ? "b" : "w";
  }

  function sqName(r, c) {
    return FILES[c] + (8 - r);
  }

  function startPosition() {
    const b = Array.from({ length: 8 }, () => Array(8).fill(null));
    const back = ["R", "N", "B", "Q", "K", "B", "N", "R"];
    for (let c = 0; c < 8; c++) {
      b[0][c] = { t: back[c], c: "b" };
      b[1][c] = { t: "P", c: "b" };
      b[6][c] = { t: "P", c: "w" };
      b[7][c] = { t: back[c], c: "w" };
    }
    return b;
  }

  function findKing(color, b = board) {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = b[r][c];
        if (p && p.t === "K" && p.c === color) return { r, c };
      }
    }
    return null;
  }

  function isAttacked(r, c, byColor, b = board) {
    const pr = byColor === "w" ? 1 : -1;
    for (const dc of [-1, 1]) {
      const rr = r + pr;
      const cc = c + dc;
      if (inBounds(rr, cc)) {
        const p = b[rr][cc];
        if (p && p.c === byColor && p.t === "P") return true;
      }
    }
    for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
      const rr = r + dr;
      const cc = c + dc;
      if (inBounds(rr, cc)) {
        const p = b[rr][cc];
        if (p && p.c === byColor && p.t === "N") return true;
      }
    }
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const rr = r + dr;
        const cc = c + dc;
        if (inBounds(rr, cc)) {
          const p = b[rr][cc];
          if (p && p.c === byColor && p.t === "K") return true;
        }
      }
    }
    const rays = [
      { dirs: [[-1,0],[1,0],[0,-1],[0,1]], types: ["R", "Q"] },
      { dirs: [[-1,-1],[-1,1],[1,-1],[1,1]], types: ["B", "Q"] },
    ];
    for (const { dirs, types } of rays) {
      for (const [dr, dc] of dirs) {
        let rr = r + dr;
        let cc = c + dc;
        while (inBounds(rr, cc)) {
          const p = b[rr][cc];
          if (p) {
            if (p.c === byColor && types.includes(p.t)) return true;
            break;
          }
          rr += dr;
          cc += dc;
        }
      }
    }
    return false;
  }

  function inCheck(color, b = board) {
    const k = findKing(color, b);
    if (!k) return true;
    return isAttacked(k.r, k.c, opp(color), b);
  }

  function pushSlide(moves, r, c, color, b, dirs) {
    for (const [dr, dc] of dirs) {
      let rr = r + dr;
      let cc = c + dc;
      while (inBounds(rr, cc)) {
        const t = b[rr][cc];
        if (!t) moves.push({ from: { r, c }, to: { r: rr, c: cc } });
        else {
          if (t.c !== color) moves.push({ from: { r, c }, to: { r: rr, c: cc }, capture: true });
          break;
        }
        rr += dr;
        cc += dc;
      }
    }
  }

  function pseudoMoves(r, c, b, cast, epSq) {
    const p = b[r][c];
    if (!p) return [];
    const color = p.c;
    const moves = [];
    const add = (tr, tc) => {
      if (!inBounds(tr, tc)) return;
      const t = b[tr][tc];
      if (t && t.c === color) return;
      moves.push({ from: { r, c }, to: { r: tr, c: tc }, capture: !!t });
    };

    if (p.t === "P") {
      const dir = color === "w" ? -1 : 1;
      const start = color === "w" ? 6 : 1;
      const promoRow = color === "w" ? 0 : 7;
      if (inBounds(r + dir, c) && !b[r + dir][c]) {
        if (r + dir === promoRow) {
          for (const promo of PROMO_ORDER) {
            moves.push({ from: { r, c }, to: { r: r + dir, c }, promo });
          }
        } else {
          moves.push({ from: { r, c }, to: { r: r + dir, c } });
          if (r === start && !b[r + 2 * dir][c]) {
            moves.push({ from: { r, c }, to: { r: r + 2 * dir, c }, doublePawn: true });
          }
        }
      }
      for (const dc of [-1, 1]) {
        const tr = r + dir;
        const tc = c + dc;
        if (!inBounds(tr, tc)) continue;
        const t = b[tr][tc];
        if (t && t.c !== color) {
          if (tr === promoRow) {
            for (const promo of PROMO_ORDER) {
              moves.push({ from: { r, c }, to: { r: tr, c: tc }, capture: true, promo });
            }
          } else {
            moves.push({ from: { r, c }, to: { r: tr, c: tc }, capture: true });
          }
        }
        if (epSq && epSq.r === tr && epSq.c === tc) {
          moves.push({ from: { r, c }, to: { r: tr, c: tc }, capture: true, enPassant: true });
        }
      }
    } else if (p.t === "N") {
      for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
        add(r + dr, c + dc);
      }
    } else if (p.t === "B") {
      pushSlide(moves, r, c, color, b, [[-1,-1],[-1,1],[1,-1],[1,1]]);
    } else if (p.t === "R") {
      pushSlide(moves, r, c, color, b, [[-1,0],[1,0],[0,-1],[0,1]]);
    } else if (p.t === "Q") {
      pushSlide(moves, r, c, color, b, [[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]]);
    } else if (p.t === "K") {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr || dc) add(r + dr, c + dc);
        }
      }
      if (!inCheck(color, b)) {
        const row = color === "w" ? 7 : 0;
        if (r === row && c === 4) {
          const ks = color === "w" ? cast.wK : cast.bK;
          const qs = color === "w" ? cast.wQ : cast.bQ;
          if (
            ks && !b[row][5] && !b[row][6] &&
            b[row][7]?.t === "R" && b[row][7]?.c === color &&
            !isAttacked(row, 5, opp(color), b) && !isAttacked(row, 6, opp(color), b)
          ) {
            moves.push({ from: { r, c }, to: { r: row, c: 6 }, castle: "K" });
          }
          if (
            qs && !b[row][1] && !b[row][2] && !b[row][3] &&
            b[row][0]?.t === "R" && b[row][0]?.c === color &&
            !isAttacked(row, 3, opp(color), b) && !isAttacked(row, 2, opp(color), b)
          ) {
            moves.push({ from: { r, c }, to: { r: row, c: 2 }, castle: "Q" });
          }
        }
      }
    }
    return moves;
  }

  function applyMoveOn(b, cast, epSq, move, color) {
    const nb = cloneBoard(b);
    const nc = { wK: cast.wK, wQ: cast.wQ, bK: cast.bK, bQ: cast.bQ };
    let nep = null;
    const piece = nb[move.from.r][move.from.c];
    let captured = null;

    if (move.enPassant) {
      const capR = color === "w" ? move.to.r + 1 : move.to.r - 1;
      captured = nb[capR][move.to.c];
      nb[capR][move.to.c] = null;
    } else if (nb[move.to.r][move.to.c]) {
      captured = nb[move.to.r][move.to.c];
    }

    nb[move.to.r][move.to.c] = piece;
    nb[move.from.r][move.from.c] = null;
    if (move.promo) piece.t = move.promo;

    if (move.castle === "K") {
      nb[move.from.r][5] = nb[move.from.r][7];
      nb[move.from.r][7] = null;
    } else if (move.castle === "Q") {
      nb[move.from.r][3] = nb[move.from.r][0];
      nb[move.from.r][0] = null;
    }

    if (piece.t === "K") {
      if (color === "w") { nc.wK = false; nc.wQ = false; }
      else { nc.bK = false; nc.bQ = false; }
    }
    if (piece.t === "R") {
      if (color === "w") {
        if (move.from.r === 7 && move.from.c === 0) nc.wQ = false;
        if (move.from.r === 7 && move.from.c === 7) nc.wK = false;
      } else {
        if (move.from.r === 0 && move.from.c === 0) nc.bQ = false;
        if (move.from.r === 0 && move.from.c === 7) nc.bK = false;
      }
    }
    if (captured && captured.t === "R") {
      if (captured.c === "w") {
        if (move.to.r === 7 && move.to.c === 0) nc.wQ = false;
        if (move.to.r === 7 && move.to.c === 7) nc.wK = false;
      } else {
        if (move.to.r === 0 && move.to.c === 0) nc.bQ = false;
        if (move.to.r === 0 && move.to.c === 7) nc.bK = false;
      }
    }

    if (move.doublePawn) nep = { r: (move.from.r + move.to.r) / 2, c: move.from.c };
    return { board: nb, castling: nc, ep: nep, captured };
  }

  function isLegalMove(move, color, b = board, cast = castling, epSq = ep) {
    const res = applyMoveOn(b, cast, epSq, move, color);
    return !inCheck(color, res.board);
  }

  function allLegalMoves(color, b = board, cast = castling, epSq = ep) {
    const out = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = b[r][c];
        if (!p || p.c !== color) continue;
        for (const m of pseudoMoves(r, c, b, cast, epSq)) {
          if (isLegalMove(m, color, b, cast, epSq)) out.push(m);
        }
      }
    }
    return out;
  }

  // Tekrar (üç kez aynı konum) için konum anahtarı.
  function repetitionKey() {
    let s = "";
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        s += p ? (p.c === "w" ? p.t : p.t.toLowerCase()) : ".";
      }
    }
    s += " " + turn;
    s += " " + (castling.wK ? "K" : "") + (castling.wQ ? "Q" : "") + (castling.bK ? "k" : "") + (castling.bQ ? "q" : "");
    if (ep) {
      // En passant yalnızca yasal bir en passant hamlesi varsa anahtara girer.
      const pr = ep.r + (turn === "w" ? 1 : -1);
      let possible = false;
      if (inBounds(pr, ep.c)) {
        for (const dc of [-1, 1]) {
          const pc = ep.c + dc;
          if (!inBounds(pr, pc)) continue;
          const p = board[pr][pc];
          if (p && p.t === "P" && p.c === turn) {
            const cand = { from: { r: pr, c: pc }, to: { r: ep.r, c: ep.c }, capture: true, enPassant: true };
            if (isLegalMove(cand, turn)) possible = true;
          }
        }
      }
      if (possible) s += " " + sqName(ep.r, ep.c);
    }
    return s;
  }

  function isThreefoldRepetition() {
    if (!positionHistory.length) return false;
    const key = positionHistory[positionHistory.length - 1];
    let n = 0;
    for (const k of positionHistory) if (k === key) n++;
    return n >= 3;
  }

  // İki tarafın da mat edemeyeceği (ölü) konumlar: K-K, K+B/K+N-K, aynı renk kareli fillerle K+B-K+B.
  function isInsufficientMaterial(b = board) {
    const minors = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = b[r][c];
        if (!p || p.t === "K") continue;
        if (p.t === "P" || p.t === "R" || p.t === "Q") return false;
        minors.push({ t: p.t, sq: (r + c) % 2 });
      }
    }
    if (minors.length <= 1) return true;
    if (minors.every((x) => x.t === "B")) {
      const first = minors[0].sq;
      if (minors.every((x) => x.sq === first)) return true;
    }
    return false;
  }

  // Verilen taraf herhangi bir hamle dizisiyle mat edebilir mi? (Süre bitişi kuralı için.)
  function canSideMate(color, b = board) {
    let majors = 0;
    let minors = 0;
    let oppPieces = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = b[r][c];
        if (!p) continue;
        if (p.c === color) {
          if (p.t === "P" || p.t === "R" || p.t === "Q") majors++;
          else if (p.t === "N" || p.t === "B") minors++;
        } else if (p.t !== "K") {
          oppPieces++;
        }
      }
    }
    if (majors > 0) return true;
    if (minors >= 2) return true;
    if (minors === 1) return oppPieces > 0;
    return false;
  }

  function moveKey(m) {
    return m.from.r + "," + m.from.c + "-" + m.to.r + "," + m.to.c + "-" + (m.promo || "") + "-" + (m.castle || "") + (m.enPassant ? "ep" : "");
  }

  function sameMove(a, b) {
    return a && b && moveKey(a) === moveKey(b);
  }

  function algebraic(move, bBefore, color, castBefore, epBefore) {
    if (move.castle === "K") return "O-O";
    if (move.castle === "Q") return "O-O-O";
    const piece = bBefore[move.from.r][move.from.c];
    let s = piece.t === "P" ? "" : piece.t;
    if (piece.t === "P" && (move.capture || move.enPassant)) s += FILES[move.from.c];
    if (piece.t !== "P" && piece.t !== "K") {
      const others = [];
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          if (r === move.from.r && c === move.from.c) continue;
          const p = bBefore[r][c];
          if (!p || p.c !== color || p.t !== piece.t) continue;
          const cand = { from: { r, c }, to: { r: move.to.r, c: move.to.c }, promo: move.promo };
          const legalCand = pseudoMoves(r, c, bBefore, castBefore, epBefore).some((pm) =>
            pm.to.r === move.to.r && pm.to.c === move.to.c && (pm.promo || "") === (move.promo || "")
          );
          if (legalCand && isLegalMove(cand, color, bBefore, castBefore, epBefore)) others.push({ r, c });
        }
      }
      if (others.length) {
        const sameFile = others.some((o) => o.c === move.from.c);
        const sameRank = others.some((o) => o.r === move.from.r);
        if (!sameFile) s += FILES[move.from.c];
        else if (!sameRank) s += String(8 - move.from.r);
        else s += sqName(move.from.r, move.from.c);
      }
    }
    if (move.capture || move.enPassant) s += "x";
    s += sqName(move.to.r, move.to.c);
    if (move.promo) s += "=" + move.promo;
    return s;
  }

  // Bir tarafın taş değeri toplamı (santipiyon)
  function materialBalance(b, color) {
    let s = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = b[r][c];
        if (!p) continue;
        s += p.c === color ? VALUES[p.t] : -VALUES[p.t];
      }
    }
    return s;
  }

  function pawnFileScore(counts, c) {
    if (!counts[c]) return 0;
    let s = 0;
    if (counts[c] > 1) s -= 14 * (counts[c] - 1);
    const left = c > 0 ? counts[c - 1] : 0;
    const right = c < 7 ? counts[c + 1] : 0;
    if (!left && !right) s -= 10;
    return s;
  }

  function kingShield(b, king, color) {
    if (!king) return 0;
    const back = color === "w" ? 7 : 0;
    if (Math.abs(king.r - back) > 1) return -12;
    const dir = color === "w" ? -1 : 1;
    let s = 0;
    for (let dc = -1; dc <= 1; dc++) {
      const c = king.c + dc;
      if (c < 0 || c > 7) continue;
      const r1 = king.r + dir;
      const p = r1 >= 0 && r1 < 8 ? b[r1][c] : null;
      if (p && p.t === "P" && p.c === color) s += 8;
      else s -= 6;
    }
    return s;
  }

  function evaluate(b) {
    const pawnFiles = { w: [0, 0, 0, 0, 0, 0, 0, 0], b: [0, 0, 0, 0, 0, 0, 0, 0] };
    const rookFiles = { w: [0, 0, 0, 0, 0, 0, 0, 0], b: [0, 0, 0, 0, 0, 0, 0, 0] };
    const bishops = { w: 0, b: 0 };
    const kings = { w: null, b: null };
    let heavy = 0;

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = b[r][c];
        if (!p) continue;
        if (p.t === "P") pawnFiles[p.c][c] += 1;
        else if (p.t === "R") rookFiles[p.c][c] += 1;
        else if (p.t === "B") bishops[p.c] += 1;
        else if (p.t === "K") kings[p.c] = { r, c };
        if (p.t !== "P" && p.t !== "K") heavy += VALUES[p.t];
      }
    }
    const endgame = heavy <= 2 * VALUES.R;

    let score = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = b[r][c];
        if (!p) continue;
        const idx = p.c === "w" ? r * 8 + c : (7 - r) * 8 + c;
        const table = p.t === "K" ? (endgame ? KING_END : PST.K) : PST[p.t];
        const val = VALUES[p.t] + (table ? table[idx] : 0);
        score += p.c === "w" ? val : -val;
      }
    }

    if (bishops.w >= 2) score += 28;
    if (bishops.b >= 2) score -= 28;

    for (let c = 0; c < 8; c++) {
      score += pawnFileScore(pawnFiles.w, c) - pawnFileScore(pawnFiles.b, c);
      const wOpen = pawnFiles.w[c] === 0;
      const bOpen = pawnFiles.b[c] === 0;
      if (rookFiles.w[c]) score += rookFiles.w[c] * (wOpen ? (bOpen ? 16 : 9) : 0);
      if (rookFiles.b[c]) score -= rookFiles.b[c] * (bOpen ? (wOpen ? 16 : 9) : 0);
    }

    // Geçer piyon
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = b[r][c];
        if (!p || p.t !== "P") continue;
        const dir = p.c === "w" ? -1 : 1;
        let passed = true;
        for (let rr = r + dir; rr >= 0 && rr < 8 && passed; rr += dir) {
          for (let cc = c - 1; cc <= c + 1; cc++) {
            if (cc < 0 || cc > 7) continue;
            const q = b[rr][cc];
            if (q && q.t === "P" && q.c !== p.c) {
              passed = false;
              break;
            }
          }
        }
        if (!passed) continue;
        const adv = p.c === "w" ? 6 - r : r - 1;
        const bonus = [0, 8, 16, 30, 50, 80][Math.max(0, Math.min(5, adv))];
        score += p.c === "w" ? bonus : -bonus;
      }
    }

    if (!endgame) score += kingShield(b, kings.w, "w") - kingShield(b, kings.b, "b");
    return score;
  }

  function scoreMoveForOrder(m, b) {
    const victim = b[m.to.r][m.to.c];
    const attacker = b[m.from.r][m.from.c];
    let s = 0;
    if (victim) s += 10 * VALUES[victim.t] - (attacker ? VALUES[attacker.t] : 0);
    else if (m.enPassant) s += 900;
    if (m.promo) s += 800 + VALUES[m.promo];
    if (m.castle) s += 40;
    return s;
  }

  function orderMoves(moves, b) {
    return moves.slice().sort((a, bb) => scoreMoveForOrder(bb, b) - scoreMoveForOrder(a, b));
  }

  function quiescence(b, cast, epSq, alpha, beta, maximizing, colorToMove, qDepth, deadline, abortFlag) {
    if (abortFlag && abortFlag.aborted) return { score: evaluate(b), move: null, aborted: true };
    if (deadline && Date.now() >= deadline) return { score: evaluate(b), move: null, aborted: true };

    const standPat = evaluate(b);
    if (qDepth <= 0) return { score: standPat, move: null };

    if (maximizing) {
      if (standPat >= beta) return { score: beta, move: null };
      if (standPat > alpha) alpha = standPat;
    } else {
      if (standPat <= alpha) return { score: alpha, move: null };
      if (standPat < beta) beta = standPat;
    }

    let moves = allLegalMoves(colorToMove, b, cast, epSq).filter(
      (m) => m.capture || m.enPassant || m.promo || inCheck(colorToMove, b)
    );
    if (!moves.length) return { score: standPat, move: null };
    moves = orderMoves(moves, b);

    let bestMove = null;
    if (maximizing) {
      let best = standPat;
      for (const m of moves) {
        const res = applyMoveOn(b, cast, epSq, m, colorToMove);
        const { score, aborted } = quiescence(
          res.board, res.castling, res.ep, alpha, beta, false, opp(colorToMove), qDepth - 1, deadline, abortFlag
        );
        if (aborted) return { score: best, move: bestMove, aborted: true };
        if (score > best) { best = score; bestMove = m; }
        alpha = Math.max(alpha, best);
        if (beta <= alpha) break;
      }
      return { score: best, move: bestMove };
    }

    let best = standPat;
    for (const m of moves) {
      const res = applyMoveOn(b, cast, epSq, m, colorToMove);
      const { score, aborted } = quiescence(
        res.board, res.castling, res.ep, alpha, beta, true, opp(colorToMove), qDepth - 1, deadline, abortFlag
      );
      if (aborted) return { score: best, move: bestMove, aborted: true };
      if (score < best) { best = score; bestMove = m; }
      beta = Math.min(beta, best);
      if (beta <= alpha) break;
    }
    return { score: best, move: bestMove };
  }

  function minimax(b, cast, epSq, depth, alpha, beta, maximizing, colorToMove, opts) {
    const deadline = opts && opts.deadline;
    const abortFlag = opts && opts.abortFlag;
    const useQ = opts && opts.quiescence;

    if (abortFlag && abortFlag.aborted) return { score: evaluate(b), move: null, aborted: true };
    if (deadline && Date.now() >= deadline) return { score: evaluate(b), move: null, aborted: true };

    if (depth === 0) {
      if (useQ) {
        return quiescence(b, cast, epSq, alpha, beta, maximizing, colorToMove, 4, deadline, abortFlag);
      }
      return { score: evaluate(b), move: null };
    }

    const moves = orderMoves(allLegalMoves(colorToMove, b, cast, epSq), b);
    if (!moves.length) {
      if (inCheck(colorToMove, b)) {
        return { score: maximizing ? -190000 - depth : 190000 + depth, move: null };
      }
      return { score: 0, move: null };
    }

    let bestMove = moves[0];
    if (maximizing) {
      let best = -Infinity;
      for (const m of moves) {
        const res = applyMoveOn(b, cast, epSq, m, colorToMove);
        const result = minimax(res.board, res.castling, res.ep, depth - 1, alpha, beta, false, opp(colorToMove), opts);
        if (result.aborted) return { score: best === -Infinity ? evaluate(b) : best, move: bestMove, aborted: true };
        if (result.score > best) { best = result.score; bestMove = m; }
        alpha = Math.max(alpha, best);
        if (beta <= alpha) break;
      }
      return { score: best, move: bestMove };
    }

    let best = Infinity;
    for (const m of moves) {
      const res = applyMoveOn(b, cast, epSq, m, colorToMove);
      const result = minimax(res.board, res.castling, res.ep, depth - 1, alpha, beta, true, opp(colorToMove), opts);
      if (result.aborted) return { score: best === Infinity ? evaluate(b) : best, move: bestMove, aborted: true };
      if (result.score < best) { best = result.score; bestMove = m; }
      beta = Math.min(beta, best);
      if (beta <= alpha) break;
    }
    return { score: best, move: bestMove };
  }

  function searchBest(color, depth, opts) {
    return minimax(board, castling, ep, depth, -Infinity, Infinity, color === "w", color, opts || {});
  }

  function yieldToUI() {
    return new Promise((resolve) => setTimeout(resolve, 0));
  }

  async function searchIterative(color, cfg) {
    const abortFlag = { aborted: false };
    const maxMs = cfg.maxThinkMs || 8000;
    const targetMs = cfg.thinkMs[0] + Math.random() * (cfg.thinkMs[1] - cfg.thinkMs[0]);
    const budget = Math.min(maxMs, Math.max(400, targetMs));
    const deadline = Date.now() + budget;
    const maxDepth = cfg.depth || 5;
    const minDepth = Math.min(cfg.minDepth || 3, maxDepth);

    let bestMove = null;

    for (let depth = 1; depth <= maxDepth; depth++) {
      if (botCancel) break;
      if (depth > minDepth && Date.now() >= deadline) break;

      await yieldToUI();
      if (botCancel) break;

      const result = minimax(board, castling, ep, depth, -Infinity, Infinity, color === "w", color, {
        deadline,
        abortFlag,
        quiescence: true,
      });
      if (result.move && !result.aborted) bestMove = result.move;
      else if (result.move && !bestMove) bestMove = result.move;

      if (Date.now() >= deadline && depth >= minDepth) break;
    }

    const elapsed = budget - Math.max(0, deadline - Date.now());
    if (elapsed < 600) await new Promise((r) => setTimeout(r, 600 - elapsed));
    return bestMove;
  }

  // Kök hamlelerin hepsini puanlar (oynayan tarafın bakışıyla), iyiden kötüye sıralar.
  function scoreRootMoves(color, depth, opts) {
    const moves = orderMoves(allLegalMoves(color), board);
    const out = [];
    const d = Math.max(1, depth);
    for (const m of moves) {
      const res = applyMoveOn(board, castling, ep, m, color);
      const child = minimax(res.board, res.castling, res.ep, d - 1, -Infinity, Infinity, color === "b", opp(color), opts || { quiescence: true });
      out.push({ move: m, score: color === "w" ? child.score : -child.score });
    }
    out.sort((a, b) => b.score - a.score);
    return out;
  }

  function chooseBotMoveSync() {
    const cfg = DIFFICULTY[difficulty];
    const color = turn;
    const root = scoreRootMoves(color, cfg.depth || 2, { quiescence: true });
    if (!root.length) return null;
    const best = root[0].score;
    const window = cfg.window || 0;
    if (window <= 0) return root[0].move;
    const pool = root.filter((x) => best - x.score <= window);
    return pool[Math.floor(Math.random() * pool.length)].move;
  }

  // Hamle notu: chess.com benzeri ölçütler (santipiyon kaybına göre).
  function analyseQuality(played, color) {
    const root = scoreRootMoves(color, 2, { quiescence: true });
    if (!root.length) return { key: "good", bestMove: null };

    const best = root[0];
    const mine = root.find((x) => sameMove(x.move, played));
    const playedScore = mine ? mine.score : best.score;
    const loss = Math.max(0, best.score - playedScore);

    const before = materialBalance(board, color);
    const after = materialBalance(applyMoveOn(board, castling, ep, played, color).board, color);
    const sacrifice = before - after >= 100;
    const isBest = sameMove(played, best.move);

    if (isBest) {
      const okBrilliant = sacrifice && fullmove >= 8 && best.score > -150 && best.score < 500;
      if (okBrilliant) return { key: "brilliant", bestMove: best.move };
      const second = root[1] ? root[1].score : best.score - 999;
      if (best.score - second >= 150) return { key: "great", bestMove: best.move };
      return { key: "good", bestMove: best.move };
    }

    if (loss <= 35) return { key: "good", bestMove: best.move };
    if (loss <= 90) return { key: "inaccuracy", bestMove: best.move };
    if (loss <= 250) return { key: "mistake", bestMove: best.move };
    return { key: "blunder", bestMove: best.move };
  }

  function formatEval(score) {
    const pawns = (score / 100).toFixed(2);
    if (score > 40) return t("evalWhite", { p: pawns });
    if (score < -40) return t("evalBlack", { p: pawns });
    return t("evalBalanced", { p: (score >= 0 ? "+" : "") + pawns });
  }

  /* ---------- Clock ---------- */
  function formatClock(ms) {
    if (!clockEnabled) return "—";
    const t = Math.max(0, Math.ceil(ms / 1000));
    const m = Math.floor(t / 60);
    const s = t % 60;
    return m + ":" + String(s).padStart(2, "0");
  }

  function syncClockDisplay() {
    timeWhiteEl.textContent = formatClock(whiteMs);
    timeBlackEl.textContent = formatClock(blackMs);
    clockWhiteEl.classList.toggle("active", clockEnabled && clockRunning && clockSide === "w" && !gameOver);
    clockBlackEl.classList.toggle("active", clockEnabled && clockRunning && clockSide === "b" && !gameOver);
    clockWhiteEl.classList.toggle("low", clockEnabled && whiteMs > 0 && whiteMs <= 20000);
    clockBlackEl.classList.toggle("low", clockEnabled && blackMs > 0 && blackMs <= 20000);
  }

  function stopClockTick() {
    if (clockRaf) {
      cancelAnimationFrame(clockRaf);
      clockRaf = null;
    }
  }

  function applyClockDelta() {
    if (!clockEnabled || !clockRunning || !clockSide || gameOver) return;
    const now = performance.now();
    const delta = now - clockLastTick;
    clockLastTick = now;
    if (clockSide === "w") whiteMs -= delta;
    else blackMs -= delta;

    if (whiteMs <= 0 || blackMs <= 0) {
      whiteMs = Math.max(0, whiteMs);
      blackMs = Math.max(0, blackMs);
      clockRunning = false;
      stopClockTick();
      onTimeout(whiteMs <= 0 ? "w" : "b");
      return;
    }
    syncClockDisplay();
  }

  function clockLoop() {
    applyClockDelta();
    if (clockRunning && !gameOver) {
      clockRaf = requestAnimationFrame(clockLoop);
    }
  }

  function startClockFor(side) {
    if (!clockEnabled || gameOver) {
      clockRunning = false;
      syncClockDisplay();
      return;
    }
    stopClockTick();
    clockSide = side;
    clockRunning = true;
    clockLastTick = performance.now();
    syncClockDisplay();
    clockRaf = requestAnimationFrame(clockLoop);
  }

  function pauseClock() {
    if (clockRunning) applyClockDelta();
    clockRunning = false;
    stopClockTick();
    syncClockDisplay();
  }

  function addIncrement(side) {
    if (!clockEnabled || !clockInc) return;
    if (side === "w") whiteMs += clockInc;
    else blackMs += clockInc;
  }

  function onTimeout(loser) {
    if (gameOver) return;
    gameOver = true;
    botCancel = true;
    botThinking = false;
    thinkingText.hidden = true;
    if (botTimer) {
      clearTimeout(botTimer);
      botTimer = null;
    }
    pauseClock();
    const winnerColor = loser === "w" ? "b" : "w";
    const winner = sideName(winnerColor);
    const loserName = sideName(loser);
    hideHint();
    hideNotice();
    // Süresi biten tarafın rakibi mat edecek materyale sahip değilse oyun beraberedir.
    if (isInsufficientMaterial() || !canSideMate(winnerColor)) {
      endReason = "sure_beraberlik";
      statusText.textContent = t("statusDrawTimeMaterial");
    } else {
      endReason = "sure";
      statusText.textContent = t("statusWonTimeout", { winner, loser: loserName });
    }
    buildEndReport();
    render();
    saveGame();
  }

  function initClocksFromControl() {
    const tc = TIME_CONTROLS[timeControlKey] || TIME_CONTROLS.unlimited;
    clockInc = tc.inc || 0;
    if (tc.base == null) {
      clockEnabled = false;
      whiteMs = 0;
      blackMs = 0;
      clockRunning = false;
      clockSide = null;
      stopClockTick();
    } else {
      clockEnabled = true;
      whiteMs = tc.base;
      blackMs = tc.base;
      clockRunning = false;
      clockSide = null;
      stopClockTick();
    }
    syncClockDisplay();
  }

  /* ---------- Sound ---------- */
  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function playTick(kind) {
    if (!soundEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    if (kind === "capture") {
      osc.frequency.value = 220;
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.start(now);
      osc.stop(now + 0.13);
    } else if (kind === "check") {
      osc.type = "square";
      osc.frequency.value = 660;
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.2);
    } else {
      osc.frequency.value = 440;
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.start(now);
      osc.stop(now + 0.07);
    }
  }

  /* ---------- Prefs ---------- */
  function loadPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (!raw) return;
      const p = JSON.parse(raw);
      if (p.pieceStyle && PIECE_SETS[p.pieceStyle]) pieceStyle = p.pieceStyle;
      if (p.boardTheme && BOARD_THEMES.includes(p.boardTheme)) boardTheme = p.boardTheme;
      if (typeof p.boardSizePct === "number" && isFinite(p.boardSizePct)) boardSizePct = clampBoardSize(p.boardSizePct);
      if (p.uiTheme && UI_THEMES.includes(p.uiTheme)) uiTheme = p.uiTheme;
      if (typeof p.showCoords === "boolean") showCoords = p.showCoords;
      if (typeof p.soundEnabled === "boolean") soundEnabled = p.soundEnabled;
      if (typeof p.boardFlippedManual === "boolean") boardFlippedManual = p.boardFlippedManual;
      if (p.difficulty && DIFFICULTY[p.difficulty]) difficulty = p.difficulty;
      if (p.timeControlKey && TIME_CONTROLS[p.timeControlKey]) timeControlKey = p.timeControlKey;
      if (p.playerColor === "w" || p.playerColor === "b") playerColor = p.playerColor;
      if (typeof p.bgImage === "string" && p.bgImage.startsWith("data:image/")) bgImage = p.bgImage;
      if (p.lang === "tr" || p.lang === "en") lang = p.lang;
      if (typeof p.playerName === "string") playerName = p.playerName.trim().slice(0, 24);
    } catch (_) { /* ignore */ }
  }

  function savePrefs() {
    const data = {
      pieceStyle,
      boardTheme,
      boardSizePct,
      uiTheme,
      showCoords,
      soundEnabled,
      boardFlippedManual,
      difficulty,
      timeControlKey,
      playerColor,
      bgImage,
      lang,
      playerName,
    };
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(data));
    } catch (_) {
      try {
        localStorage.setItem(PREFS_KEY, JSON.stringify({ ...data, bgImage: "" }));
      } catch (_) { /* ignore */ }
    }
  }

  /* ---------- Kayıtlı oyun (yarım kalan maç) ---------- */
  function deepCopy(obj) {
    return obj == null ? obj : JSON.parse(JSON.stringify(obj));
  }

  // O anki süreleri, çalışan saatin farkını düşerek döndürür (durumu değiştirmez).
  function currentClockRemaining() {
    let w = whiteMs;
    let b = blackMs;
    if (clockEnabled && clockRunning && clockSide && !gameOver) {
      const delta = performance.now() - clockLastTick;
      if (clockSide === "w") w -= delta;
      else b -= delta;
    }
    return { whiteMs: Math.max(0, Math.round(w)), blackMs: Math.max(0, Math.round(b)) };
  }

  function clearSavedGame() {
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch (_) { /* ignore */ }
  }

  function saveGame() {
    if (!matchStarted || gameOver) {
      clearSavedGame();
      return;
    }
    const clk = currentClockRemaining();
    const data = {
      v: 1,
      savedAt: Date.now(),
      board: cloneBoard(board),
      turn,
      castling: { ...castling },
      ep: ep ? { ...ep } : null,
      halfmove,
      fullmove,
      lastMove: deepCopy(lastMove),
      moveRecords: deepCopy(moveRecords),
      positionHistory: positionHistory.slice(),
      undoStack: deepCopy(undoStack),
      playerColor,
      difficulty,
      timeControlKey,
      clockEnabled,
      clockInc,
      clockSide: clockSide || turn,
      whiteMs: clk.whiteMs,
      blackMs: clk.blackMs,
    };
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch (_) {
      // Depolama doluysa geri alma geçmişini kısaltıp yeniden dene.
      try {
        data.undoStack = data.undoStack.slice(-10);
        localStorage.setItem(SAVE_KEY, JSON.stringify(data));
      } catch (_) { /* ignore */ }
    }
  }

  function loadSavedGame() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      if (!s || s.v !== 1 || !Array.isArray(s.board) || s.board.length !== 8) return null;
      for (const row of s.board) {
        if (!Array.isArray(row) || row.length !== 8) return null;
        for (const p of row) {
          if (p && (typeof p.t !== "string" || (p.c !== "w" && p.c !== "b"))) return null;
        }
      }
      if (s.turn !== "w" && s.turn !== "b") return null;
      return s;
    } catch (_) {
      return null;
    }
  }

  function refreshResumeButton() {
    const btn = $("btnResume");
    if (!btn) return;
    btn.hidden = !loadSavedGame();
  }

  function restoreSavedGame() {
    const s = loadSavedGame();
    if (!s) {
      refreshResumeButton();
      return false;
    }
    botCancel = true;
    if (botTimer) {
      clearTimeout(botTimer);
      botTimer = null;
    }
    pauseClock();

    board = cloneBoard(s.board);
    turn = s.turn;
    castling = {
      wK: !!(s.castling && s.castling.wK),
      wQ: !!(s.castling && s.castling.wQ),
      bK: !!(s.castling && s.castling.bK),
      bQ: !!(s.castling && s.castling.bQ),
    };
    ep = s.ep && Number.isInteger(s.ep.r) && Number.isInteger(s.ep.c) ? { r: s.ep.r, c: s.ep.c } : null;
    halfmove = Number.isFinite(s.halfmove) ? s.halfmove : 0;
    fullmove = Number.isFinite(s.fullmove) ? s.fullmove : 1;
    lastMove = s.lastMove && s.lastMove.from && s.lastMove.to ? deepCopy(s.lastMove) : null;
    moveRecords = Array.isArray(s.moveRecords) ? deepCopy(s.moveRecords) : [];
    undoStack = Array.isArray(s.undoStack) ? deepCopy(s.undoStack) : [];
    positionHistory = Array.isArray(s.positionHistory) ? s.positionHistory.slice() : [repetitionKey()];
    if (s.playerColor === "w" || s.playerColor === "b") playerColor = s.playerColor;
    if (s.difficulty && DIFFICULTY[s.difficulty]) difficulty = s.difficulty;
    if (s.timeControlKey && TIME_CONTROLS[s.timeControlKey]) timeControlKey = s.timeControlKey;
    clockEnabled = !!s.clockEnabled;
    clockInc = Number.isFinite(s.clockInc) ? s.clockInc : 0;
    whiteMs = Number.isFinite(s.whiteMs) ? s.whiteMs : 0;
    blackMs = Number.isFinite(s.blackMs) ? s.blackMs : 0;
    clockSide = s.clockSide === "b" ? "b" : "w";
    clockRunning = false;
    stopClockTick();

    matchStarted = true;
    gameOver = false;
    endReason = "";
    botThinking = false;
    botCancel = false;
    selected = null;
    legalForSelected = [];
    pendingPromotion = null;
    promotionModal.hidden = true;
    thinkingText.hidden = true;

    $("playerColor").value = playerColor;
    $("difficulty").value = difficulty;
    $("timeControl").value = timeControlKey;
    savePrefs();

    hideHint();
    hideNotice();
    setPage("game");
    rebuildPanelsFromRecords();
    syncStartButton();
    render();
    startClockFor(turn);
    maybeBotTurn();
    saveGame();
    return true;
  }

  function applyBackground() {
    const has = !!bgImage;
    document.body.classList.toggle("has-bg", has);
    if (has) {
      document.body.style.backgroundImage = 'linear-gradient(var(--scrim), var(--scrim)), url("' + bgImage + '")';
    } else {
      document.body.style.backgroundImage = "";
    }
    const removeBtn = $("btnBgRemove");
    if (removeBtn) removeBtn.disabled = !has;
    const nameEl = $("bgPhotoName");
    if (nameEl) nameEl.textContent = has ? t("photoCustom") : t("photoNone");
  }

  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          const max = 1600;
          const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
          const w = Math.max(1, Math.round(img.naturalWidth * scale));
          const h = Math.max(1, Math.round(img.naturalHeight * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          URL.revokeObjectURL(url);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        } catch (err) {
          URL.revokeObjectURL(url);
          reject(err);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error(t("imgReadErr")));
      };
      img.src = url;
    });
  }

  function clampBoardSize(v) {
    return Math.min(160, Math.max(50, Math.round(v / 5) * 5));
  }

  function fitBoardPieces() {
    const w = boardEl.clientWidth;
    if (!w) return;
    boardEl.style.setProperty("--sq-font", ((w / 8) * 0.78) + "px");
  }

  function applyBoardSize() {
    document.body.style.setProperty("--board-pct", String(boardSizePct));
    const range = $("boardSize");
    if (range) range.value = String(boardSizePct);
    const label = $("boardSizeVal");
    if (label) label.textContent = boardSizePct + "%";
    fitBoardPieces();
  }

  function applyPrefsToUI() {
    $("pieceStyle").value = pieceStyle;
    $("boardTheme").value = boardTheme;
    applyBoardSize();
    $("uiTheme").value = uiTheme;
    $("showCoords").checked = showCoords;
    $("soundEnabled").checked = soundEnabled;
    $("difficulty").value = difficulty;
    $("timeControl").value = timeControlKey;
    $("playerColor").value = playerColor;
    document.body.dataset.theme = boardTheme;
    document.body.dataset.uiTheme = uiTheme;
    document.body.dataset.pieces = pieceStyle;
    document.body.classList.toggle("hide-coords", !showCoords);
    applyBackground();
  }

  function saveUndo() {
    undoStack.push({
      board: cloneBoard(board),
      turn,
      castling: { ...castling },
      ep: ep ? { ...ep } : null,
      halfmove,
      fullmove,
      lastMove: lastMove ? JSON.parse(JSON.stringify(lastMove)) : null,
      moveRecords: moveRecords.map((r) => ({ ...r, move: { ...r.move, from: { ...r.move.from }, to: { ...r.move.to } } })),
      positionHistory: positionHistory.slice(),
      gameOver,
      endReason,
      whiteMs,
      blackMs,
      clockSide,
      clockEnabled,
      clockInc,
    });
  }

  function runMoveAnimation(anim) {
    if (!anim) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const moving = [];
    for (const seg of anim.segments) {
      const fromSq = boardEl.querySelector('.sq[data-r="' + seg.from.r + '"][data-c="' + seg.from.c + '"]');
      const toSq = boardEl.querySelector('.sq[data-r="' + seg.to.r + '"][data-c="' + seg.to.c + '"]');
      const piece = toSq ? toSq.querySelector(".piece") : null;
      if (!fromSq || !toSq || !piece) continue;
      const a = fromSq.getBoundingClientRect();
      const b = toSq.getBoundingClientRect();
      const dx = (a.left + a.width / 2) - (b.left + b.width / 2);
      const dy = (a.top + a.height / 2) - (b.top + b.height / 2);
      piece.classList.add("moving");
      piece.style.transition = "none";
      piece.style.transform = "translate(" + dx + "px, " + dy + "px)";
      moving.push(piece);
    }
    if (anim.ghost) {
      const gsq = boardEl.querySelector('.sq[data-r="' + anim.ghost.r + '"][data-c="' + anim.ghost.c + '"]');
      if (gsq) {
        const wrap = document.createElement("span");
        wrap.className = "capture-fade";
        const gp = document.createElement("span");
        gp.className = "piece " + anim.ghost.c;
        gp.appendChild(pieceNode(anim.ghost.c, anim.ghost.t));
        wrap.appendChild(gp);
        gsq.appendChild(wrap);
        window.setTimeout(() => wrap.remove(), 260);
      }
    }
    if (!moving.length) return;
    void boardEl.offsetWidth;
    for (const piece of moving) {
      piece.style.transition = "transform 0.18s ease-out";
      piece.style.transform = "translate(0, 0)";
    }
    window.setTimeout(() => {
      for (const piece of moving) {
        if (!piece.isConnected) continue;
        piece.style.transition = "";
        piece.style.transform = "";
        piece.classList.remove("moving");
      }
    }, 220);
  }

  function makeMove(move, byBot) {
    if (gameOver || botThinking) return false;
    const color = turn;
    const legal = allLegalMoves(color).some((m) => sameMove(m, move));
    if (!legal) return false;

    pauseClock();

    const beforeBoard = cloneBoard(board);
    const beforeCast = { ...castling };
    const beforeEp = ep ? { ...ep } : null;
    const beforeEval = evaluate(board);
    const judgement = analyseQuality(move, color);
    let afterBest = beforeEval;
    if (judgement.bestMove) {
      afterBest = evaluate(applyMoveOn(beforeBoard, beforeCast, beforeEp, judgement.bestMove, color).board);
    }

    saveUndo();

    const notationBase = algebraic(move, board, color, castling, ep);
    const res = applyMoveOn(board, castling, ep, move, color);
    board = res.board;
    castling = res.castling;
    ep = res.ep;

    const afterPlayed = evaluate(board);
    let notation = notationBase;
    const next = opp(color);
    const nextMoves = allLegalMoves(next);
    if (inCheck(next)) notation += nextMoves.length ? "+" : "#";

    const quality = { key: judgement.key };
    const record = {
      notation,
      color,
      quality,
      beforeEval,
      afterEval: afterPlayed,
      bestNotation: judgement.bestMove ? algebraic(judgement.bestMove, beforeBoard, color, beforeCast, beforeEp) : "—",
      captured: res.captured,
      move: {
        from: { ...move.from },
        to: { ...move.to },
        promo: move.promo,
        castle: move.castle,
        enPassant: move.enPassant,
      },
      byBot: !!byBot,
    };

    const movedPiece = beforeBoard[move.from.r][move.from.c];
    halfmove = (move.capture || move.enPassant || movedPiece.t === "P") ? 0 : halfmove + 1;
    if (color === "b") fullmove += 1;
    turn = next;
    lastMove = { from: { ...move.from }, to: { ...move.to } };
    moveRecords.push(record);
    positionHistory.push(repetitionKey());

    selected = null;
    legalForSelected = [];
    pendingPromotion = null;
    promotionModal.hidden = true;

    addIncrement(color);

    if (res.captured || move.enPassant) playTick("capture");
    else if (inCheck(next)) playTick("check");
    else playTick("move");

    const segments = [{ from: { ...move.from }, to: { ...move.to } }];
    if (move.castle === "K") {
      segments.push({ from: { r: move.from.r, c: 7 }, to: { r: move.from.r, c: 5 } });
    } else if (move.castle === "Q") {
      segments.push({ from: { r: move.from.r, c: 0 }, to: { r: move.from.r, c: 3 } });
    }
    let ghost = null;
    if (move.enPassant) {
      const cr = color === "w" ? move.to.r + 1 : move.to.r - 1;
      const cp = beforeBoard[cr][move.to.c];
      if (cp) ghost = { r: cr, c: move.to.c, c: cp.c, t: cp.t };
    } else {
      const cp = beforeBoard[move.to.r][move.to.c];
      if (cp) ghost = { r: move.to.r, c: move.to.c, c: cp.c, t: cp.t };
    }

    updateAnalysis(record);
    checkGameEnd();
    render();

    if (!gameOver) {
      startClockFor(turn);
      maybeBotTurn();
    } else {
      pauseClock();
    }
    runMoveAnimation({ segments, ghost });
    saveGame();
    return true;
  }

  function checkGameEnd() {
    const moves = allLegalMoves(turn);
    if (!moves.length) {
      gameOver = true;
      endReason = inCheck(turn) ? "mat" : "pat";
      pauseClock();
      buildEndReport();
      return;
    }
    if (isInsufficientMaterial()) {
      gameOver = true;
      endReason = "yetersiz";
      pauseClock();
      buildEndReport();
      return;
    }
    if (isThreefoldRepetition()) {
      gameOver = true;
      endReason = "uc_tekrar";
      pauseClock();
      buildEndReport();
      return;
    }
    if (halfmove >= 100) {
      gameOver = true;
      endReason = "elli_hamle";
      pauseClock();
      buildEndReport();
    }
  }

  function buildEndReport() {
    const weakKeys = ["inaccuracy", "mistake", "blunder"];
    const mistakes = moveRecords.filter((r) => weakKeys.includes(r.quality.key));
    const playerMistakes = mistakes.filter((r) => !r.byBot);
    const botMistakes = mistakes.filter((r) => r.byBot);
    let result = "";
    if (endReason === "mat") {
      result = t("reportWinMat", { winner: sideName(opp(turn)), loser: sideName(turn) });
    } else if (endReason === "pat") {
      result = t("reportDrawStalemate");
    } else if (endReason === "elli_hamle") {
      result = t("reportDraw50");
    } else if (endReason === "sure") {
      result = t("reportWinTime", {
        winner: sideName(whiteMs <= 0 ? "b" : "w"),
        loser: sideName(whiteMs <= 0 ? "w" : "b"),
      });
    } else if (endReason === "sure_beraberlik") {
      result = t("reportDrawTimeMaterial");
    } else if (endReason === "uc_tekrar") {
      result = t("reportDrawRepetition");
    } else if (endReason === "yetersiz") {
      result = t("reportDrawMaterial");
    } else if (endReason === "anlasma") {
      result = t("reportDrawAgreed");
    } else if (endReason === "pes") {
      result = t("reportResigned", { winner: sideName(opp(playerColor)), loser: sideName(playerColor) });
    } else {
      result = t("reportOver");
    }

    let detail = result + "\n\n";
    if (!mistakes.length) {
      detail += t("reportNoMistakes");
    } else {
      detail += t("reportMistakesHead");
      mistakes.slice(0, 8).forEach((r, i) => {
        detail += t("reportLine", {
          i: i + 1,
          who: r.byBot ? t("whoBot") : t("whoYou"),
          move: r.notation,
          label: qLabel(r.quality.key),
          best: r.bestNotation,
        }) + "\n";
      });
      detail += t("reportSummary", { p: playerMistakes.length, b: botMistakes.length });
    }
    endReport.textContent = detail;
  }

  function updateAnalysis(record) {
    evalText.textContent = t("evalPrefix") + formatEval(evaluate(board));
    hideHint();

    moveQuality.className = "quality " + record.quality.key;
    moveQuality.textContent =
      t("lastMovePrefix") + record.notation + " — " + qLabel(record.quality.key) + ". " + qText(record.quality.key) +
      (record.bestNotation !== record.notation ? " (" + t("suggestion", { m: record.bestNotation }) + ")" : "");

    const li = document.createElement("li");
    const who = record.byBot ? t("whoBot") : t("whoYou");
    li.textContent = who + " " + record.notation + " → " + qLabel(record.quality.key);
    analysisLog.prepend(li);
  }

  function refreshStaticAnalysis() {
    evalText.textContent = t("evalPrefix") + formatEval(evaluate(board));
    hideHint();
  }

  /* ---------- İpucu, bildirim, eylem butonları ---------- */
  function hideHint() {
    bestMoveText.hidden = true;
    bestMoveText.textContent = t("bestMoveDash");
  }

  function showHint() {
    if (!matchStarted || gameOver || botThinking || turn !== playerColor) return;
    const hintDepth = Math.min(2, Math.max(1, DIFFICULTY[difficulty].depth));
    const hint = searchBest(turn, hintDepth);
    if (hint.move) {
      bestMoveText.textContent =
        t("bestMoveSide", { side: turn === "w" ? t("sideWLower") : t("sideBLower") }) +
        algebraic(hint.move, board, turn, castling, ep);
    } else {
      bestMoveText.textContent = t("bestMoveDash");
    }
    bestMoveText.hidden = false;
  }

  function syncActionButtons() {
    const active = matchStarted && !gameOver;
    const resignBtn = $("btnResign");
    const drawBtn = $("btnOfferDraw");
    if (resignBtn) resignBtn.disabled = !active;
    if (drawBtn) drawBtn.disabled = !active || botThinking || turn !== playerColor;
    if (btnHint) btnHint.disabled = !active || botThinking || turn !== playerColor;
  }

  function hideNotice() {
    if (noticeTimer) {
      clearTimeout(noticeTimer);
      noticeTimer = null;
    }
    if (noticeText) {
      noticeText.hidden = true;
      noticeText.textContent = "";
    }
  }

  function showNotice(msg) {
    if (!noticeText) return;
    if (noticeTimer) clearTimeout(noticeTimer);
    noticeText.textContent = msg;
    noticeText.hidden = false;
    noticeTimer = setTimeout(() => {
      noticeTimer = null;
      noticeText.hidden = true;
    }, 3500);
  }

  /* ---------- Sayfa değiştirme (alt çubuk) ---------- */
  function setPage(page) {
    const showSettings = page === "settings";
    const gamePage = $("pageGame");
    const settingsPage = $("pageSettings");
    if (!gamePage || !settingsPage) return;
    gamePage.hidden = showSettings;
    settingsPage.hidden = !showSettings;
    $("tabGame").classList.toggle("active", !showSettings);
    $("tabSettings").classList.toggle("active", showSettings);
    $("tabGame").setAttribute("aria-selected", showSettings ? "false" : "true");
    $("tabSettings").setAttribute("aria-selected", showSettings ? "true" : "false");
    if (!showSettings) fitBoardPieces();
  }

  /* ---------- Sayfa içi onay penceresi ---------- */
  function openConfirm(titleKey, textKey, okKey, onOk) {
    $("confirmTitle").textContent = t(titleKey);
    $("confirmText").textContent = t(textKey);
    $("confirmOk").textContent = t(okKey);
    $("confirmCancel").textContent = t("cancel");
    confirmAction = onOk;
    confirmModal.hidden = false;
    $("confirmCancel").focus();
  }

  function closeConfirm() {
    confirmModal.hidden = true;
    confirmAction = null;
  }

  function requestNewGame() {
    if (matchStarted && !gameOver) {
      openConfirm("confirmNewTitle", "confirmNewText", "newGameBtn", newGame);
    } else {
      newGame();
    }
  }

  /* ---------- Pes et / beraberlik teklifi ---------- */
  function endGameByPlayerResign() {
    if (!matchStarted || gameOver) return;
    botCancel = true;
    if (botTimer) {
      clearTimeout(botTimer);
      botTimer = null;
    }
    botThinking = false;
    thinkingText.hidden = true;
    pauseClock();
    gameOver = true;
    endReason = "pes";
    hideHint();
    hideNotice();
    buildEndReport();
    render();
    saveGame();
  }

  function offerDraw() {
    if (!matchStarted || gameOver || botThinking || turn !== playerColor) return;
    // Bot değerlendirmesi: bot gerideyse ya da oyun uzun ve dengeliyse kabul eder.
    const evalForBot = playerColor === "w" ? -evaluate(board) : evaluate(board);
    const accept = isInsufficientMaterial() || evalForBot <= -60 || (fullmove >= 30 && evalForBot <= 10);
    if (!accept) {
      showNotice(t("drawDeclined"));
      return;
    }
    botCancel = true;
    if (botTimer) {
      clearTimeout(botTimer);
      botTimer = null;
    }
    botThinking = false;
    thinkingText.hidden = true;
    pauseClock();
    gameOver = true;
    endReason = "anlasma";
    hideHint();
    hideNotice();
    buildEndReport();
    render();
    saveGame();
  }

  function undo() {
    if (!matchStarted || botThinking || !undoStack.length) return;
    botCancel = true;
    if (botTimer) {
      clearTimeout(botTimer);
      botTimer = null;
    }
    pauseClock();

    let restored = undoStack.pop();
    if (restored && restored.turn !== playerColor && undoStack.length) {
      restored = undoStack.pop();
    }
    if (!restored) return;

    board = cloneBoard(restored.board);
    turn = restored.turn;
    castling = { ...restored.castling };
    ep = restored.ep ? { ...restored.ep } : null;
    halfmove = restored.halfmove;
    fullmove = restored.fullmove;
    lastMove = restored.lastMove;
    moveRecords = restored.moveRecords;
    positionHistory = Array.isArray(restored.positionHistory) ? restored.positionHistory.slice() : [repetitionKey()];
    gameOver = restored.gameOver;
    endReason = restored.endReason;
    whiteMs = restored.whiteMs;
    blackMs = restored.blackMs;
    clockEnabled = restored.clockEnabled;
    clockInc = restored.clockInc;
    selected = null;
    legalForSelected = [];
    pendingPromotion = null;
    promotionModal.hidden = true;
    botThinking = false;
    thinkingText.hidden = true;
    botCancel = false;
    hideHint();
    hideNotice();

    rebuildPanelsFromRecords();
    render();
    syncClockDisplay();
    if (!gameOver) {
      startClockFor(turn);
      maybeBotTurn();
    }
    saveGame();
  }

  function rebuildPanelsFromRecords() {
    moveListEl.innerHTML = "";
    analysisLog.innerHTML = "";
    moveRecords.forEach((r, idx) => {
      const li = document.createElement("li");
      li.className = r.quality.key;
      const num = Math.floor(idx / 2) + 1;
      li.textContent = (r.color === "w" ? num + ". " : "") + r.notation + " (" + qLabel(r.quality.key) + ")";
      moveListEl.appendChild(li);

      const al = document.createElement("li");
      al.textContent = (r.byBot ? t("whoBot") : t("whoYou")) + " " + r.notation + " → " + qLabel(r.quality.key);
      analysisLog.prepend(al);
    });
    if (moveRecords.length) {
      const last = moveRecords[moveRecords.length - 1];
      moveQuality.className = "quality " + last.quality.key;
      moveQuality.textContent = t("lastMovePrefix") + last.notation + " — " + qLabel(last.quality.key) + ". " + qText(last.quality.key);
    } else {
      moveQuality.className = "quality";
      moveQuality.textContent = t("lastMoveDash");
    }
    if (gameOver) buildEndReport();
    else endReport.textContent = t("gameContinues");
    refreshStaticAnalysis();
  }

  function newGame() {
    botCancel = true;
    if (botTimer) {
      clearTimeout(botTimer);
      botTimer = null;
    }
    pauseClock();

    playerColor = $("playerColor").value;
    difficulty = $("difficulty").value;
    timeControlKey = $("timeControl").value;
    savePrefs();

    board = startPosition();
    turn = "w";
    castling = { wK: true, wQ: true, bK: true, bQ: true };
    ep = null;
    halfmove = 0;
    fullmove = 1;
    undoStack = [];
    moveRecords = [];
    selected = null;
    legalForSelected = [];
    lastMove = null;
    gameOver = false;
    endReason = "";
    botThinking = false;
    botCancel = false;
    pendingPromotion = null;
    promotionModal.hidden = true;
    thinkingText.hidden = true;
    moveListEl.innerHTML = "";
    analysisLog.innerHTML = "";
    moveQuality.className = "quality";
    moveQuality.textContent = t("lastMoveDash");
    endReport.textContent = t("gameContinues");

    matchStarted = false;
    initClocksFromControl();
    positionHistory = [repetitionKey()];
    hideHint();
    hideNotice();
    closeConfirm();
    render();
    refreshStaticAnalysis();
    syncStartButton();
    clearSavedGame();
    refreshResumeButton();
  }

  function syncStartButton() {
    const btn = $("btnStartMatch");
    if (!btn) return;
    btn.disabled = matchStarted;
    btn.textContent = matchStarted ? t("matchStarted") : t("startMatch");
  }

  function startMatch() {
    if (matchStarted) return;
    matchStarted = true;
    selected = null;
    legalForSelected = [];
    syncStartButton();
    render();
    startClockFor("w");
    maybeBotTurn();
    saveGame();
  }

  function boardOrientationWhiteBottom() {
    const baseWhite = playerColor === "w";
    return boardFlippedManual ? !baseWhite : baseWhite;
  }

  function logicalFromDisplay(dr, dc) {
    if (boardOrientationWhiteBottom()) return { r: dr, c: dc };
    return { r: 7 - dr, c: 7 - dc };
  }

  function render() {
    boardEl.innerHTML = "";
    const whiteBottom = boardOrientationWhiteBottom();
    const flipped = !whiteBottom;
    const lastRec = moveRecords.length ? moveRecords[moveRecords.length - 1] : null;
    const badgeKey = lastRec && lastMove && BADGE[lastRec.quality.key] ? lastRec.quality.key : null;
    for (let dr = 0; dr < 8; dr++) {
      for (let dc = 0; dc < 8; dc++) {
        const { r, c } = logicalFromDisplay(dr, dc);
        const sq = document.createElement("div");
        const isLight = (r + c) % 2 === 0;
        sq.className = "sq " + (isLight ? "light" : "dark");
        sq.dataset.r = String(r);
        sq.dataset.c = String(c);

        if (selected && selected.r === r && selected.c === c) sq.classList.add("selected");
        if (lastMove && ((lastMove.from.r === r && lastMove.from.c === c) || (lastMove.to.r === r && lastMove.to.c === c))) {
          sq.classList.add("last");
        }
        const k = findKing(turn);
        if (gameOver && endReason === "mat" && k && k.r === r && k.c === c) sq.classList.add("check");
        else if (!gameOver && inCheck(turn) && k && k.r === r && k.c === c) sq.classList.add("check");

        if ((!flipped && dr === 7) || (flipped && dr === 0)) {
          const file = document.createElement("span");
          file.className = "coord file";
          file.textContent = FILES[c];
          sq.appendChild(file);
        }
        if ((!flipped && dc === 0) || (flipped && dc === 7)) {
          const rank = document.createElement("span");
          rank.className = "coord rank";
          rank.textContent = String(8 - r);
          sq.appendChild(rank);
        }

        const legal = legalForSelected.find((m) => m.to.r === r && m.to.c === c);
        if (legal) {
          if (board[r][c] || legal.enPassant) {
            const ring = document.createElement("span");
            ring.className = "capture-ring";
            sq.appendChild(ring);
          } else {
            const dot = document.createElement("span");
            dot.className = "dot";
            sq.appendChild(dot);
          }
        }

        const p = board[r][c];
        if (p) {
          const span = document.createElement("span");
          span.className = "piece " + p.c;
          span.appendChild(pieceNode(p.c, p.t));
          span.draggable = matchStarted && !botThinking && !gameOver && p.c === playerColor && turn === playerColor;
          span.addEventListener("dragstart", (e) => onDragStart(e, r, c));
          span.addEventListener("dragend", onDragEnd);
          sq.appendChild(span);
        }

        if (badgeKey && lastMove.to.r === r && lastMove.to.c === c) {
          const bd = document.createElement("span");
          bd.className = "badge " + badgeKey;
          bd.textContent = BADGE[badgeKey];
          sq.appendChild(bd);
        }

        sq.addEventListener("click", () => onSquareClick(r, c));
        sq.addEventListener("dragover", (e) => e.preventDefault());
        sq.addEventListener("drop", (e) => onDrop(e, r, c));
        boardEl.appendChild(sq);
      }
    }

    if (botThinking) {
      statusText.textContent = t("botThinking");
      thinkingText.hidden = false;
    } else if (gameOver) {
      thinkingText.hidden = true;
      if (endReason === "mat") {
        statusText.textContent = t("statusWinMat", { winner: sideName(opp(turn)) });
      } else if (endReason === "pat") {
        statusText.textContent = t("statusStalemate");
      } else if (endReason === "elli_hamle") {
        statusText.textContent = t("statusDraw50");
      } else if (endReason === "sure") {
        statusText.textContent = t("statusWonTimeout", {
          winner: sideName(whiteMs <= 0 ? "b" : "w"),
          loser: sideName(whiteMs <= 0 ? "w" : "b"),
        });
      } else if (endReason === "sure_beraberlik") {
        statusText.textContent = t("statusDrawTimeMaterial");
      } else if (endReason === "uc_tekrar") {
        statusText.textContent = t("statusDrawRepetition");
      } else if (endReason === "yetersiz") {
        statusText.textContent = t("statusDrawMaterial");
      } else if (endReason === "anlasma") {
        statusText.textContent = t("statusDrawAgreed");
      } else if (endReason === "pes") {
        statusText.textContent = t("statusResigned", { winner: sideName(opp(playerColor)), loser: sideName(playerColor) });
      } else {
        statusText.textContent = t("statusOver");
      }
      if (endReason && endReport.textContent === t("gameContinues")) buildEndReport();
    } else {
      thinkingText.hidden = true;
      if (!matchStarted) {
        statusText.textContent = t("statusReady");
      } else {
        statusText.textContent =
          (turn === "w" ? t("statusWhiteToMove") : t("statusBlackToMove")) +
          (inCheck(turn) ? t("statusCheckSuffix") : "");
      }
    }

    moveListEl.innerHTML = "";
    for (let i = 0; i < moveRecords.length; i += 2) {
      const w = moveRecords[i];
      const b = moveRecords[i + 1];
      const li = document.createElement("li");
      li.className = w.quality.key;
      li.textContent =
        (i / 2 + 1) + ". " + w.notation +
        (b ? "  " + b.notation : "");
      moveListEl.appendChild(li);
    }

    const byW = [];
    const byB = [];
    moveRecords.forEach((rec) => {
      if (!rec.captured) return;
      const item = { c: rec.captured.c, t: rec.captured.t };
      if (rec.color === "w") byW.push(item);
      else byB.push(item);
    });
    fillCaptured(capturedByWhite, byW);
    fillCaptured(capturedByBlack, byB);
    syncClockDisplay();
    syncActionButtons();
  }

  function fillCaptured(el, list) {
    el.innerHTML = "";
    if (!list.length) {
      el.textContent = "—";
      return;
    }
    for (const it of list) {
      const s = document.createElement("span");
      s.className = "piece " + it.c;
      s.appendChild(pieceNode(it.c, it.t));
      el.appendChild(s);
    }
  }

  function onDragStart(e, r, c) {
    if (!matchStarted || botThinking || gameOver || turn !== playerColor) {
      e.preventDefault();
      return;
    }
    const p = board[r][c];
    if (!p || p.c !== playerColor) {
      e.preventDefault();
      return;
    }
    dragFrom = { r, c };
    selected = { r, c };
    legalForSelected = allLegalMoves(turn).filter((m) => m.from.r === r && m.from.c === c);
    e.dataTransfer.setData("text/plain", r + "," + c);
    e.dataTransfer.effectAllowed = "move";
    if (e.target.classList) e.target.classList.add("dragging");
    render();
  }

  function onDragEnd(e) {
    if (e.target.classList) e.target.classList.remove("dragging");
    dragFrom = null;
  }

  function onDrop(e, r, c) {
    e.preventDefault();
    if (!dragFrom) return;
    tryPlayerMove(dragFrom.r, dragFrom.c, r, c);
    dragFrom = null;
  }

  function onSquareClick(r, c) {
    if (!matchStarted) return;
    if (botThinking || gameOver || pendingPromotion) return;
    if (turn !== playerColor) return;

    if (selected) {
      const match = legalForSelected.find((m) => m.to.r === r && m.to.c === c);
      if (match) {
        tryPlayerMove(selected.r, selected.c, r, c);
        return;
      }
      const p = board[r][c];
      if (p && p.c === playerColor) {
        selected = { r, c };
        legalForSelected = allLegalMoves(turn).filter((m) => m.from.r === r && m.from.c === c);
        render();
        return;
      }
      selected = null;
      legalForSelected = [];
      render();
      return;
    }

    const p = board[r][c];
    if (p && p.c === playerColor) {
      selected = { r, c };
      legalForSelected = allLegalMoves(turn).filter((m) => m.from.r === r && m.from.c === c);
      render();
    }
  }

  function tryPlayerMove(fr, fc, tr, tc) {
    if (!matchStarted) return;
    const candidates = allLegalMoves(turn).filter(
      (m) => m.from.r === fr && m.from.c === fc && m.to.r === tr && m.to.c === tc
    );
    if (!candidates.length) {
      selected = null;
      legalForSelected = [];
      render();
      return;
    }
    const needsPromo = candidates.some((m) => m.promo);
    if (needsPromo) {
      pendingPromotion = { fr, fc, tr, tc, candidates };
      showPromotion(turn);
      return;
    }
    makeMove(candidates[0], false);
  }

  function showPromotion(color) {
    promoChoices.innerHTML = "";
    for (const t of PROMO_ORDER) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.title = t;
      const glyph = document.createElement("span");
      glyph.className = "piece " + color;
      glyph.appendChild(pieceNode(color, t));
      btn.appendChild(glyph);
      btn.addEventListener("click", () => {
        const move = pendingPromotion.candidates.find((m) => m.promo === t);
        pendingPromotion = null;
        promotionModal.hidden = true;
        if (move) makeMove(move, false);
      });
      promoChoices.appendChild(btn);
    }
    promotionModal.hidden = false;
  }

  function maybeBotTurn() {
    if (!matchStarted || gameOver || botThinking) return;
    if (turn === playerColor) return;
    botThinking = true;
    botCancel = false;
    thinkingText.hidden = false;
    statusText.textContent = t("botThinking");
    render();

    const cfg = DIFFICULTY[difficulty];

    if (cfg.iterative) {
      // Hardcore: async iterative deepening; UI stays responsive via yields
      (async () => {
        let move = null;
        try {
          move = await searchIterative(turn, cfg);
        } catch (_) {
          move = chooseBotMoveSync();
        }
        if (botCancel || gameOver) {
          botThinking = false;
          thinkingText.hidden = true;
          render();
          return;
        }
        botThinking = false;
        thinkingText.hidden = true;
        if (move) makeMove(move, true);
        else {
          checkGameEnd();
          render();
        }
      })();
      return;
    }

    const delay = cfg.thinkMs[0] + Math.random() * (cfg.thinkMs[1] - cfg.thinkMs[0]);
    botTimer = setTimeout(() => {
      botTimer = null;
      if (botCancel || gameOver) {
        botThinking = false;
        thinkingText.hidden = true;
        render();
        return;
      }
      botThinking = false;
      thinkingText.hidden = true;
      const move = chooseBotMoveSync();
      if (move) makeMove(move, true);
      else {
        checkGameEnd();
        render();
      }
    }, delay);
  }

  /* ---------- Dil ve karşılama ---------- */
  function applyLanguage() {
    document.documentElement.lang = lang;
    document.title = t("pageTitle");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });
    const sel = $("langSelect");
    if (sel) sel.value = lang;
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const on = btn.dataset.lang === lang;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    updateGreeting();
    applyBackground();
    syncStartButton();
  }

  function updateGreeting() {
    const has = !!playerName;
    const text = has ? t("welcome", { name: playerName }) : "";
    const iw = $("introWelcome");
    if (iw) {
      iw.textContent = text;
      iw.hidden = !has;
    }
    const hg = $("headerGreeting");
    if (hg) {
      hg.textContent = text;
      hg.hidden = !has;
    }
    const setup = $("introSetup");
    if (setup) setup.hidden = has;
  }

  function setLanguage(next) {
    if (next !== "tr" && next !== "en") return;
    if (next === lang) {
      applyLanguage();
      return;
    }
    lang = next;
    savePrefs();
    applyLanguage();
    if (moveRecords.length) {
      rebuildPanelsFromRecords();
    } else {
      moveQuality.className = "quality";
      moveQuality.textContent = t("lastMoveDash");
      endReport.textContent = t("gameContinues");
      refreshStaticAnalysis();
    }
    render();
  }

  // Wire UI
  $("btnStart").addEventListener("click", () => {
    const intro = $("intro");
    if (!intro || intro.hidden) return;
    const setup = $("introSetup");
    if (setup && !setup.hidden) {
      const input = $("playerNameInput");
      const name = input.value.trim().replace(/\s+/g, " ").slice(0, 24);
      if (!name) {
        const hint = $("introNameHint");
        hint.textContent = t("nameHint");
        hint.hidden = false;
        input.focus();
        return;
      }
      playerName = name;
      savePrefs();
      applyLanguage();
    }
    intro.hidden = true;
    document.body.classList.remove("intro-open");
    newGame();
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });
  $("langSelect").addEventListener("change", () => setLanguage($("langSelect").value));
  $("playerNameInput").addEventListener("input", () => {
    $("introNameHint").hidden = true;
  });
  $("playerNameInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      $("btnStart").click();
    }
  });
  $("btnStartMatch").addEventListener("click", startMatch);
  $("btnNew").addEventListener("click", requestNewGame);
  $("btnUndo").addEventListener("click", undo);
  $("btnResign").addEventListener("click", endGameByPlayerResign);
  $("btnOfferDraw").addEventListener("click", offerDraw);
  btnHint.addEventListener("click", showHint);
  $("tabGame").addEventListener("click", () => setPage("game"));
  $("tabSettings").addEventListener("click", () => setPage("settings"));
  $("confirmCancel").addEventListener("click", closeConfirm);
  $("confirmOk").addEventListener("click", () => {
    const fn = confirmAction;
    closeConfirm();
    if (fn) fn();
  });
  confirmModal.addEventListener("click", (e) => {
    if (e.target === confirmModal) closeConfirm();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !confirmModal.hidden) closeConfirm();
  });
  $("btnResume").addEventListener("click", () => {
    const intro = $("intro");
    if (intro) intro.hidden = true;
    document.body.classList.remove("intro-open");
    if (!restoreSavedGame()) newGame();
  });
  $("playerColor").addEventListener("change", () => {
    playerColor = $("playerColor").value;
    savePrefs();
    if (!moveRecords.length) newGame();
    else render();
  });
  $("difficulty").addEventListener("change", () => {
    difficulty = $("difficulty").value;
    savePrefs();
  });
  $("timeControl").addEventListener("change", () => {
    timeControlKey = $("timeControl").value;
    savePrefs();
    if (!moveRecords.length) newGame();
  });
  $("pieceStyle").addEventListener("change", () => {
    pieceStyle = $("pieceStyle").value;
    document.body.dataset.pieces = pieceStyle;
    savePrefs();
    render();
  });
  $("boardTheme").addEventListener("change", () => {
    boardTheme = $("boardTheme").value;
    document.body.dataset.theme = boardTheme;
    savePrefs();
  });
  $("boardSize").addEventListener("input", () => {
    boardSizePct = clampBoardSize(Number($("boardSize").value) || 100);
    applyBoardSize();
    savePrefs();
  });
  if (window.ResizeObserver) {
    new ResizeObserver(fitBoardPieces).observe(boardEl);
  } else {
    window.addEventListener("resize", fitBoardPieces);
  }
  $("uiTheme").addEventListener("change", () => {
    if (!UI_THEMES.includes($("uiTheme").value)) return;
    uiTheme = $("uiTheme").value;
    document.body.dataset.uiTheme = uiTheme;
    savePrefs();
  });
  $("showCoords").addEventListener("change", () => {
    showCoords = $("showCoords").checked;
    document.body.classList.toggle("hide-coords", !showCoords);
    savePrefs();
  });
  $("soundEnabled").addEventListener("change", () => {
    soundEnabled = $("soundEnabled").checked;
    if (soundEnabled) ensureAudio();
    savePrefs();
  });
  $("btnFlip").addEventListener("click", () => {
    boardFlippedManual = !boardFlippedManual;
    savePrefs();
    render();
  });
  $("bgPhotoInput").addEventListener("change", async () => {
    const input = $("bgPhotoInput");
    const file = input.files && input.files[0];
    if (!file) return;
    if (file.type && !file.type.startsWith("image/")) {
      $("bgPhotoName").textContent = t("imgChooseErr");
      input.value = "";
      return;
    }
    $("bgPhotoName").textContent = t("loading");
    try {
      bgImage = await compressImage(file);
      applyBackground();
      savePrefs();
    } catch (_) {
      $("bgPhotoName").textContent = t("imgLoadErr");
    }
    input.value = "";
  });
  $("btnBgRemove").addEventListener("click", () => {
    bgImage = "";
    applyBackground();
    savePrefs();
  });

  window.addEventListener("pagehide", saveGame);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) saveGame();
  });

  loadPrefs();
  applyPrefsToUI();
  applyLanguage();
  refreshResumeButton();
})();
