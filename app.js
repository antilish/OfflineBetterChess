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
    "1+0": { base: 1 * 60 * 1000, inc: 0, label: "1+0" },
    "2+1": { base: 2 * 60 * 1000, inc: 1000, label: "2+1" },
    "3+0": { base: 3 * 60 * 1000, inc: 0, label: "3+0" },
    "3+2": { base: 3 * 60 * 1000, inc: 2 * 1000, label: "3+2" },
    "5+0": { base: 5 * 60 * 1000, inc: 0, label: "5+0" },
    "5+3": { base: 5 * 60 * 1000, inc: 3 * 1000, label: "5+3" },
    "10+0": { base: 10 * 60 * 1000, inc: 0, label: "10+0" },
    "15+10": { base: 15 * 60 * 1000, inc: 10 * 1000, label: "15+10" },
    "20+0": { base: 20 * 60 * 1000, inc: 0, label: "20+0" },
  };

  // Chess.com tarzı hızlı mod kartları: Bullet, Blitz, Rapid, Klasik, Sınırsız.
  const QUICK_GROUPS = [
    { key: "bullet", titleKey: "modeBullet", controls: ["1+0", "2+1"],
      icon: '<path fill="currentColor" d="M12 2c3 4 6 7 6 11a6 6 0 0 1-12 0c0-2 1-4 2-5 0 2 1 3 2 3-1-3 0-6 2-9z"/>' },
    { key: "blitz", titleKey: "modeBlitz", controls: ["3+0", "3+2", "5+0", "5+3"],
      icon: '<path fill="currentColor" d="M13 2 4 14h6l-1 8 9-12h-6z"/>' },
    { key: "rapid", titleKey: "modeRapid", controls: ["10+0", "15+10"],
      icon: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' },
    { key: "classical", titleKey: "modeClassical", controls: ["20+0"],
      icon: '<path fill="currentColor" d="M6 2h12v4l-4 6 4 6v4H6v-4l4-6-4-6z"/>' },
    { key: "unlimited", titleKey: "modeUnlimited", controls: ["unlimited"],
      icon: '<path fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" d="M12 12c-1.6 2-2.9 4-5.2 4a4 4 0 0 1 0-8c2.3 0 3.6 2 5.2 4zm0 0c1.6 2 2.9 4 5.2 4a4 4 0 0 0 0-8c-2.3 0-3.6 2-5.2 4z"/>' },
  ];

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
      quickPlay: "Hızlı Oyun",
      modeBullet: "Bullet",
      modeBlitz: "Blitz",
      modeRapid: "Hızlı",
      modeClassical: "Klasik",
      modeUnlimited: "Sınırsız",
      undo: "Geri Al",
      resign: "Pes et",
      offerDraw: "Beraberlik teklif et",
      hint: "İpucu",
      prevMove: "Önceki",
      nextMove: "Sonraki",
      reviewStatus: "İnceleme: {i}/{n}. hamle",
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
      ui_chesscom: "Yeşil (Chess.com)",
      ui_gece: "Gece",
      ui_gunduz: "Gündüz",
      ui_okyanus: "Okyanus",
      ui_orman: "Orman",
      ui_gul: "Gül",
      ui_kum: "Kum",
      ui_lavanta: "Lavanta",
      ui_buz: "Buz",
      ui_komur: "Kömür",
      board_chesscom: "Yeşil (Chess.com)",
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
      coachSection: "Eğitmen",
      coachMode: "Eğitmen Modu",
      coachModeHint: "Açıkken eğitmen tahtanın yanında tavsiye verir.",
      matchSection: "Maç Görünümü",
      matchFullscreen: "Maçta tam ekran",
      matchFullscreenHint: "Açıkken maç sırasında yalnız tahta, Deniz ve maç çubuğu görünür.",
      undoSuggest: "Geri alma önerisi",
      undoSuggestHint: "Açıkken açıkta kalacak taş için sorar ve geri alma önerir. Kapalıyken sormaz.",
      screenFull: "Tam ekran",
      screenNormal: "Küçük ekran",
      playAnyway: "Yine de oyna",
      coachWarnTitle: "Eğitmen uyarısı",
      coachWarnText: "{piece} ({sq}) korumasız kalacak.",
      coachMistakeWhy: "Daha iyisi {best} idi.",
      hintPiece: "İpucu: {sq} karesindeki {piece} taşını oynat.",
      hintSquare: "İpucu: hedef kare {sq} ({move}).",
      piece_P: "piyon",
      piece_N: "at",
      piece_B: "fil",
      piece_R: "kale",
      piece_Q: "vezir",
      piece_K: "şah",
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
      quickPlay: "Quick Play",
      modeBullet: "Bullet",
      modeBlitz: "Blitz",
      modeRapid: "Rapid",
      modeClassical: "Classical",
      modeUnlimited: "Unlimited",
      undo: "Undo",
      resign: "Resign",
      offerDraw: "Offer draw",
      hint: "Hint",
      prevMove: "Previous",
      nextMove: "Next",
      reviewStatus: "Review: move {i} of {n}",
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
      ui_chesscom: "Green (Chess.com)",
      ui_gece: "Night",
      ui_gunduz: "Day",
      ui_okyanus: "Ocean",
      ui_orman: "Forest",
      ui_gul: "Rose",
      ui_kum: "Sand",
      ui_lavanta: "Lavender",
      ui_buz: "Ice",
      ui_komur: "Coal",
      board_chesscom: "Green (Chess.com)",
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
      coachSection: "Coach",
      coachMode: "Coach Mode",
      coachModeHint: "When on, the coach gives advice beside the board.",
      matchSection: "Game View",
      matchFullscreen: "Fullscreen during game",
      matchFullscreenHint: "When on, only the board, Deniz and the game bar show during a match.",
      undoSuggest: "Undo suggestion",
      undoSuggestHint: "When on, asks about an undefended piece and offers undo. When off, it does not ask.",
      screenFull: "Fullscreen",
      screenNormal: "Windowed",
      playAnyway: "Play anyway",
      coachWarnTitle: "Coach warning",
      coachWarnText: "Your {piece} on {sq} will be left undefended.",
      coachMistakeWhy: "Better was {best}.",
      hintPiece: "Hint: move the {piece} on {sq}.",
      hintSquare: "Hint: target square is {sq} ({move}).",
      piece_P: "pawn",
      piece_N: "knight",
      piece_B: "bishop",
      piece_R: "rook",
      piece_Q: "queen",
      piece_K: "king",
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

  // Eğitmenler: yeni eğitmen eklemek için listeye yeni bir kayıt ekleyin.
  const COACHES = [
    {
      id: "deniz",
      name: { tr: "Deniz", en: "Deniz" },
      title: { tr: "Oyunun Yapımcısı", en: "Creator of the Game" },
      avatar: "deniz.png",
      lines: {
        tr: {
          greeting: "Selam, ben Deniz! Bu oyunu ben yaptım. Hadi oynayalım.",
          good: [
            "İşte bu! Güzel gördün.",
            "Temiz hamle, böyle devam.",
            "Bunu beğendim.",
            "Doğru yöndesin.",
            "Güzel, baskıyı sürdür.",
            "Taşların uyumlu görünüyor.",
            "İyi düşündün, devam et.",
          ],
          bot: [
            "Bot hamlesini yaptı. Sıra sende.",
            "Bakalım buna nasıl cevap vereceksin.",
            "Bot savunmaya çekildi galiba.",
            "Sıra sende, düşün bakalım.",
            "Bot temkinli oynuyor.",
            "Bu hamle bana da ilginç geldi.",
            "Bot bir plan peşinde. Sen kendi planına bak.",
            "Sıra sende, en iyi hamleni bul.",
          ],
          warn: "Bir dakika, o taş açıkta kalıyor.",
          mistake: [
            "Olur öyle. Geri alıp tekrar bakalım mı?",
            "Bu taşı kaybettik. Geri alıp tekrar bakalım mı?",
            "Bunu geri almak isteyebilirsin. Geri alalım mı?",
          ],
          mistakeSoft: [
            "Olur öyle, oyun uzun.",
            "Bu hamle bana iyi görünmedi ama devam.",
            "Biraz zayıf kaldı, toparlarsın.",
            "Dikkat et, rakip baskı kuruyor.",
            "Sen daha iyisini yapabilirsin.",
            "Bu sefer olmadı. Sonraki hamleye bak.",
          ],
          mistakePat: [
            "Pat! Hamle zorunlu değildi. Geri alıp tekrar bakalım mı?",
            "Berabere kaldı, oysa kazanabilirdin. Geri alalım mı?",
          ],
          win: "Helal! Kendi oyunumda beni gururlandırdın.",
          lose: "Canın sağ olsun, rövanş?",
          draw: "Berabere bitti. İyi oyundu, rövanş?",
          openingCenter: "Açılışta merkeze oyna: piyonlarınla ortayı tut.",
          openingDevelop: "Taşlarını geliştir: atları ve filleri oyuna sok.",
          openingCastle: "Şahını güvene al: erken roka yap.",
          trash: [
            "Bot yine salladı, hadi bakalım!",
            "Bu kadar mı? Benim oyunumda böyle hamle olmaz.",
            "Bot düşünüyor ama pek bulamıyor galiba.",
            "Kendi oyunumu övmek gibi olmasın ama bu bot bugün formda değil.",
            "Sen bu botu rahat yenersin, ben bile şaşırdım.",
          ],
          trashPlayer: [
            "Uygulamayı böyle oyna diye yapmadım.",
            "Oyunum bedava diye oynamak zorunda değilsin.",
            "Bu hamleyi görsem oyunu hiç yapmazdım.",
            "Kendi oyunumda beni yenmeye çalışıyorsun, hadi canım.",
            "Bu hamleyle ancak bana kahve ısmarlarsın.",
            "Taş mı oynuyorsun, dama mı? Karıştırdın galiba.",
            "Geri al geri al… Oyunum bedava diye oynamak zorunda değilsin.",
          ],
        },
        en: {
          greeting: "Hi! I'm Deniz! I made this game. Let's play.",
          good: [
            "That's it! Well spotted.",
            "Clean move, keep going.",
            "I like that one.",
            "You're on the right track.",
            "Nice, keep the pressure on.",
            "Your pieces look well placed.",
            "Good thinking, carry on.",
          ],
          bot: [
            "The bot made its move. Your turn.",
            "Let's see how you answer that.",
            "The bot pulled back, I think.",
            "Your turn, have a think.",
            "The bot is playing it safe.",
            "That move surprised me too.",
            "The bot has a plan. Stick to yours.",
            "Your turn, find your best move.",
          ],
          warn: "One moment, that piece will be left undefended.",
          mistake: [
            "It happens. Shall we take it back and look again?",
            "We lost that piece. Shall we take it back and look again?",
            "You may want this one back. Undo it?",
          ],
          mistakeSoft: [
            "It happens, the game is long.",
            "I did not like that move, but play on.",
            "A bit weak, but you can recover.",
            "Careful, the opponent is building pressure.",
            "You can do better than that.",
            "Not this time. Look at the next move.",
          ],
          mistakePat: [
            "Stalemate! It was not forced. Shall we take it back and look again?",
            "A draw, but you could have won. Undo it?",
          ],
          win: "Nice! You made me proud in my own game.",
          lose: "No worries, rematch?",
          draw: "A draw. Good game, rematch?",
          openingCenter: "In the opening, play for the centre: hold the middle with your pawns.",
          openingDevelop: "Develop your pieces: bring knights and bishops into play.",
          openingCastle: "Keep your king safe: castle early.",
          trash: [
            "The bot slipped again. Let's go!",
            "Is that all? Not in my game.",
            "The bot is thinking hard, but not finding much.",
            "I don't mean to brag about my own game, but this bot is off today.",
            "You can beat this bot easily. Even I'm surprised.",
          ],
          trashPlayer: [
            "I didn't make the app so you could play like that.",
            "My game is free, but you don't have to play it.",
            "If I had seen that move, I would not have made this game.",
            "Trying to beat me at my own game? Come on.",
            "With moves like that, you can at best buy me a coffee.",
            "Are you playing chess or checkers? You seem confused.",
            "Undo, undo… My game is free, but you don't have to play it.",
          ],
        },
      },
    },
  ];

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

  // APK'da göreli dosya yüklenemezse kullanılan gömülü avatar kopyaları.
  const COACH_AVATAR_DATA = {
    "deniz.png": "data:image/jpeg;base64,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PPPPPPPPPPOhnPPPPPPPPPPPPPPPPPPPPPPPPPPPHPPPPPPPPPPJ0pG0DDgYBWMJJfVLPbYRXXPrP/PPPPPPPPPPPPDghvPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPn5vIZbXCEUKDAMPPHbTfcffbNuApdPPPPPPPPPPPKlvPPOMvPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPAcIKWZGfdXcUfbAAAEFfTcLCUbCGrqfPPPPPPPPPPPPPPPPPPPPPPPPPPvPPPPPPPPPPPPPPPPPPPPPPPPGFlVQCXJcADFXABDAAAEcceYNFOJTV9PPPPPPPPPPPPPPPPPPPPPPPPPAvvPPPPPPPPPPPPPPPPPPPPPAsPZ0QkOKDXfSXXZXSAAAAQABfOCALXXNPPPPPPPPPPPPPPPPPPPPMvONPPPPPPPPPPPPPPPPPPPPPPPPLEmY37ShYJBTcfcIBMbQAAOQhPbELXfYKVKHPPPPPPPPPPPPPPPPPPPPLnPPPPPPPPPPPPPPPPPPPPPPPPGRCg/LAUIHPAPOYAAANSDJIAUfPPAECWUA5PPPPPPPPPPHPLvPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPLziPPPLYkfKDFEQIAFGfPcALbPPKwhRPMPW/PPPPPPPPPPPPPPPPPPPPPPPPPvPPPPPPPPPPPPPPPPPPPPOFY4OPSQIfIYcYAAJdNPIAgqYMwggggeX2z3/ADzzzzyLzzzzzzzzzzzzzzzzLzzzzzzzzzzzzzzzzzzzzzyDyzHCAICBkIIIIIAAAAIIADW0IIIIITjWzuvzzzzzzzzLzLzzzzzzzzzKY4Lzzzzzzzzzzzzzzzzzzzzzxf8AhBFcgAghAABCBAAAEAABAwxFJ5hAAAV4tSU8888888KCCS888888qWG6+O888888888888888888888qy/AAFQlwRBAVp5CcJd995apNN9wEIpAAJs9Uc8888888mKCCS88888888u888888888888888888888888MO9AQQsAd5X4RDL6755F0d359xyVABNFc4Li8888888888sKC888688euuSC88888888888888888888888FEsRcYdx1fzAzjMadAAqU61LFQBdt9U0seAG8888qW88888O8888888888C88888888888888888888884Vd9E8d5v0Jhq8e/0Bl1/7u0SnfU199NtcsG88888uc8888888888888888C8888888888888888888888/Mx9dJVv3zxFFgMvaMA8sS19BhjS5989hIC+88888888888888888888888O88888888888888888888888cV99d9izceNNW6nv4M8Tx7CdyWUQd89MAU888888888888884CS8qS4088y888888888888888888888888hV994ryQPeuGO0DP8AV3+AGEguRPuvPcQHvPPPPPPPPPPIvPPCglqgglvLAvPPPPPPPPPPPPPPPPPPPPPPPBkdfQi9sgcpjusWNvhjQQ4ortQMe1vQdfPPPPPPPPPPKglvPPAnvDigvPPPPPPPPPPPPPPPPPPPPPPPPPPGuf8AC2qH8qcoZlDdGKgSIkoYtL85FGcvbzzzzzwIJTzwIJ7zzobzzywJzw7zzzzzzzzzzzzzzzzzzzzzzzyxcmexuoOptX3/AJub8vlfaBpX63JtwyJ2888888OO88888088i88888880y8888888888888888888888886/FWAPZ3DPcELji0888jH8gvTTyvopl18888888888c88S88e8888888CC8888888888888888888888888EMhBwVlTUww/wCSvPPIverDoE/hv8js1fPPPPPPPPPPPPCvPPPPPPPPKggvPPPPPPPPPPPPPPPPPPPPPPPK4cLRDKFJahonf0FA2EAWArpnbjCLrqJvPPPPPPPPPPPPLvPPPPPPPNLDjvPPPPPPPPPPPPIgvPPPPPPPPLAzQZvPMIAAAAFBKDLeMIAEAMMMJA/wXPPPPPPPNPPONPPOtPKgvPPCtvMvPPPPPPPPPPPPLgtPPPPPPPPPCfj1kMAAAAAAAOOzL8TAAAAAAAFNiD/PPPPPPOhigggvLDnPLAvPPPCsgvPPPMvPPPPPPPPDvPPPPPPPPPPk0ogAFCAAAMLAKPYAAAAIAAAAAPqVPPPPPPPPDiggglPPPPPHvNPPPPAvPPPPPPPPPPPPPPPPPPPPPPPPPPQCaTHOAAABABDCADADCAAAAAF2/vPPPPPPPPPPPAglvPPPPPPPPPPPAvPPPPPPPPPPPPPPPPPPPPPPPPPPLGIHOAAABProUQIIdjpCAABDOvPPPPPPPPPPPPPIgvPPPPPPPPPPPPMvPPPPPPPPPPPPPPPPPPPPPPPPPPPPFPIAAAAFAAAONIAEOAABPP3/ADzzzzzzzzzzzzwoLzwJLzzzzzzzzw7zzzzzzzzzzzzzzzzzzxLzzzzzzzzjMkQAAAAAACATTgAAAwxwDXzzzzzzzzzzzzzzzw5bxbzzzzzzzzzwLzzzzzzzzzzzzzzzzzzzzzzzzzzzywypAAAAAAAAACAAABADTyl/hbzzzzzzzzzzjzzzjLpbzzzzzzzzzwLzzzzzzzzzzzzzzzxbzzzzzzzzzzzzyrgUADxCAAAAAAAAABDrTwILzzzzzzzzzwIJLIIIJbzzLLzzzzwILzzzzzzzzzzzzzzzzzzzzzzzzzzzzzwJKQAAAAAAATzwwxjTFPzwIbzzzzzzzzyIoI44IIbzTywpbzzzzw7zzzzzzzzzzzzzzzzzzzzzzzzzzzzyoIBku8gDzzzzzzygR/zTrTzzzzzzzzzywLzzzywJbzzzzzzzrzzzzzzzzzzzzzzzzzzzzxzzzzzzzzzjPisU47zNRvjjShzRAOC5BjsB/vDzzzzzzzyzjTzyIJbzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz7oAkgOIuxALWtCRTARsExSXOI5uNL/TzzzzzzywLIIIJbzzzzzzzzzzwLzzzzzzbzzLzzzzzzzzzzzzzz+MEO/zz3fCzw4uFufNUuBDjTTgQgYHIXzwrbzzzwIIIIIILzzzzzzzzzzzzzzzyoIIILTzzzzzzzzzzzzzEEEO/T2lMjTwnxxx7IARikBQARywNEEH3ypbzzLyoIoIIILzzzzjzzzzDLzzzzyoIIIIbjzzzzzzzzzzzUUn8kHHWkehTzynmjAABUEAASnzxOE0EETiJbzw7zxy4IIILTzzyzbzyxwLzzzzzzyw45LLzzzzwLzzzj9Pf/wD/AAQQD2aAAIAEAcGIANCAFJtdW9/xz/zyQkvPPPPMggggglvPPAlvPPAvPPPPPPPPPPPPPPPPLvPOGK1vv/8A33+sFCgAgAAAABywACBSix/+/wD/AP8A/wD99pG8888yCe88OM8888CW88yC888888y8888888888888bX++8+9899tBB2MAAAAAQ04AAAc5X/8A/wDz/wD/AP8A/wCaU868sCC888888888uW886C888888888888888888887W+++++8899/PBRDAAAAAAAAAEqBW//wD/AD//AP8A6P76vPPPAvPPPPPPPPPPKtPDgvPPPPPPPLAvPCsvPPPPPlPvPvvvvPPPPf8A20wsAAAAAAAXoE77zzzz7zz+hTsYI7zzzzzzzzzzzzzypbzwLzzzzzrzzzzzzw7zzzz7mLD7zz77z7zzz/6IS6AAAAAA9Uhb777zz77zz/PV4YPrTzzzzzzzzzyJbzzzzzzzzzzwbzzzzzzzzzz5NhwotbP77zzzzzz3Klb3+sgARAmILPb/AO+8++8+/n09fM4B688888888iCWiS888C888888C88888888ogCyyOtX/71z98+++98d/8A/pgEHmwAEpsffvvPvu/0BoPvglzLWvPPPPHKggkjikoggvPPPPPAlvPPPPNgvfgglqkrff8ApF/zP/69BsFX7x62EQgACNHL777wIMIYT6r77777Grfzzzy4oJbyoI5YLzzzzzwJzzzzj3y/7oIIIILa6WoYJI1vSEwgFDCZ+9/+8EFI3HH5CIoKBHbrb777765W/bzzzzwJLzzzwIDzzzzzwLzzzzmt/wC++KCCKW+qCyxneuO+K80tJBe+8++/NARVm+iCG0hCCCCC++++++eKO3886iCG884y8O88886iG888Ec/88++qCCCSyCCCCCzV0xt4z0s344w52JR/wR7zoATCCCCCCGCS++++++Ih088KCS+8sCWC8888Gc8888a+882++uKCCCCCCCCCCCCCA8ICCCCCCCCCCCRBoCCCCCCCCCC2CS++++++8IY88qCCS88888888888888sU+88e+qCqCCCW+qCCCCrOKA8QDDDCCCCCCCCVBUCCCCCCCCCOCCCS++++88uwf8APDjvPPPPMvPPPPPPPO5Pvvvvvvvqgjjnnqgggg1/ogPAAwwwwwggggglCCAgggggghvqgjjgtvvvvvvroPPPPPPPPPDvPPPPPPPKsOstvstvvvjvvvvvjnvvvvryPBCwww/zn/7zrgILAjjgjjjvvvnvtrvtuvvutquP/PPPPPPPPvPPPPPPPAggjjDDDDDDjDDDighihjghjggAghihjDDDDjiogjjjjjjggjjDDjDDDDDgghjDskvPPPPPPPPPPPPPPPPDjvPPPPPPPPPPPPPPPPPPPPPLDjgnPPPPPPPPPFvPPPPPKBvPPPPPPPPPPPPPPPDilvPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPOnPPPPPPPvPPPPPPPPPHPPPPPHKFvPPPPPPPPPPPPPPPPPPPPPPPPPDvPPPPPPPPPPPPPPPPPPPPPPPPPPPOvPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPIgvPPPPPPPPPPPEsvPPPPPPPPPPPPPPPPPPPPPPPPPPPLOPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPBjPMvPPPPPPPPPDjvPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPBvPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPOPPOPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPLPPPPPPPPPPPPPPPPPPPPPPPLnPPPPPPPPPPOPPPLFvPPPPPPPPPPMP/EAAL/2gAMAwEAAgADAAAAEPPPPPPPPPPPPPPHPPPPPPDDPPPPPPPKgnPCg/ihvPPPPPPLPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPP/ADzzzzzzzzzzzzzzzzzzzzzzzzzzzy7zjLK47zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzDzzzzzzzzzzzzzzzzzzzzzzzzzzzwLzzzzzzwIJbDzzzzzzzzzzzzzzzzzjzzzzzzzzzzzzrzzzzzzzzyILzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzy57zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzxzzzzzLzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzw7zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz7zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzxzzzzzzzzzzzzzzzxypbzzzzzzzzzzzzzzzzzzzzzzzzzzzPzzzzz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13mJbzw7zxy4MMMPTzzyzbzyxwPzzzzzzyw45LLzzzzwLzzziKwsMMv320ptX313+/8APr2dJ19r89ZnLL7zDBODT88888yCDCCDW888DW888D88888888888888888u884UnuKDPdtDXkZV9099/wD/ACBD31ysZeMNM8M8Md2EMfzzzzIN7zw4zzzzwNbzzIPzzzzzzLzzzzzzzzzzzzxYsJbz7Xz33H30zv333328gX332NbsMPPT/MMPMKV3zrywMLzzzzzzzzy5bzzoPzzzzzzzzzzzzzzzzzzzzq777r77zwkEPP1zT3H3333333vz268MfzsMMNRNMPzzzwLzzzzzzzzzzyrTw4PzzzzzzzywLzwrLzzzzz6Brz7777zzzykMFELcHX31HX2q/wBye8888+88PUoHkCO88888888888888qW88D8888868888888O8888+1AE+88++8+88s/6e4ZlB9999/R0q2++88++88zPIZXkz08888888888jW88888888888G8888888888/FdPq9OW2+8888889GVqNQ9JR1hme+PH/wDvvPvvPgzQpHDCxu/PPPPPPPIg1okvPPA/PPPPPAvPPPPPPOfTAMsjqLCJxT8fOssqsAg8wipEf5/PLmRb/vvPusyckWfvwxrD3/PPPPHKgw0jikogw/PPPPPA1vPPPPMLH/ww1600QwFTiSRg3objPafiAsXeNPPHi7OstrJkTlfX6/8A/wD/AP3IdvPPPLig1vKgzlgvPPPPPAnPPPOKXDf+wwwww97tnee7QaCFsHvbDGo05z0/fbK7SUT3931sNu9//wD/AP8ArgrNvPPPPA0/PPPAwPPPPPPAvPPPMcvv/wD8sMMtf+vPKZyFHHF4AVLT2KJTLKPD/usMF3/sqDMMMMP/AP8A/wD/APfMA/8APOowxvPOMvDvPPPOoxvPPBofvPP/AOsMMNPMMMMMN408sAx/rMM8hAucVsgmsOV+BMMMMMMMcNP/AP8A/wD/APPg088KDS+8sDWD8888Gc8885Q1882//vLDDDDDDDDDDDDDcExnLDjDTzjTzHPFBDDDDDDDDDD3DT//AP8A/wD/APOHPPKgw0vPPPPPPPPPPPPPJZf/ADx/+sOsMMNf+sMMMOo8sBDF7+4MMMMMMMN8/wBDDDDDDDDDPDDDT/8A/wD/AM8v1V88OO88888y888888884Z//AP8A7/8A/wD6wzz336wwwwlv4yAHfvvAggwwwww9toQwwwwwwx/6wzzw9/8A/wD/APvvFvPPPPPPPPDvPPPPPPPJKTnu8v8AvPLMP/PPPc9vPPPe4hWljBADw9764udr4UE88M88/wD/AO08+786ht+xig3VfPPPPPPPPvPPPPPPPM88zzTTTTTTzTTTy89+5z09/wDMHMMcsc000089tMI/+8/8/PM800800000/POc38PLzzzzzzzzzzzzzzzzw47zzzzzzzzzzzzzzzzzzzzzyw44Jzzzzzzzzzxbzzzzzygbzzzzzzzzzzzzzzzw4pbzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzpzzzzzzz7zzzzzzzzzxzzzzzxyhbzzzzzzzzzzzzzzzzzzzzzzzzzw7zzzzzzzzzzzzzzzzzzzzzzzzzzzzrzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzyILzzzzzzzzzzzxLPzzzzzzzzzzzzzzzzzzzzzzzzzzzyzjzzzzzjTzzzzzzzzzzzzzzzzzzzzzzzzzzzzwYzzLzzzzzzzzzw4/wA88888888888888888888888888888888888888888888888888888888888888888888G88888888888888888888888888888888888888884884888888888888888888888888888888888888888888888888880888888888888888888888888888s88888888888888888888888uc88888888884888sW8888888884ww/8QAMxEAAgECAgcHBAMBAAMAAAAAAQIAAxEEEBIgITAxQVATFDJAUVJxIkJhgTNgkZBiobH/2gAIAQIBAT8A/wCOR/opYCaU2w6UuYG/o5NoWOYYwtfMHIjJTy/oittyY3lpozRloBLS0tBkRBNITTmnAwPXbiaQhYZXMA8irdaJAhYnK00ZYS29tmRmD1gm0JvkB5U6gbqz5AeYtLZKeqvxg82ROB6mDfJ4PJDdEdSc5acJvB5wwNCxPUHzt5ga1oB1BhcQao83eAdRYiDcW39ta0tkCRAb9PY5AdAIgNj08wbsMDcA8MmYLxPlh008MhuqtQU0LGYOpdnB4nbljiQElCqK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",
  };

  function activeCoach() {
    return COACHES[0];
  }

  const coachLineLast = {};

  function coachLine(key, vars) {
    const c = activeCoach();
    const cur = c.lines[lang] || c.lines.tr;
    let s = cur[key];
    if (s === undefined) s = c.lines.tr[key];
    if (s === undefined) return t(key, vars);
    if (Array.isArray(s)) {
      if (!s.length) s = "";
      else {
        const lk = lang + ":" + key;
        let idx = Math.floor(Math.random() * s.length);
        if (s.length > 1 && idx === coachLineLast[lk]) idx = (idx + 1) % s.length;
        coachLineLast[lk] = idx;
        s = s[idx];
      }
    }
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
  let reviewIndex = null;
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

  let coachEnabled = true;
  let undoOfferOn = true;
  let matchFullscreen = true;
  let coachLast = null;
  let coachEndShown = false;
  let coachForceMove = false;
  let coachOpenTipIndex = 0;
  let confirmCancelAction = null;
  let hintStage = 0;
  let hintMove = null;
  let hintFrom = null;
  let hintTo = null;
  const COACH_OPENING_KEYS = ["openingCenter", "openingDevelop", "openingCastle"];

  let timeControlKey = "5+0";
  let clockEnabled = true;
  let whiteMs = 0;
  let blackMs = 0;
  let clockInc = 0;
  let clockRunning = false;
  let clockSide = null;
  let clockLastTick = 0;
  let clockRaf = null;
  let clockShownSec = "";

  let pieceStyle = "classic";
  let boardTheme = "chesscom";
  let boardSizePct = 100;
  const UI_THEMES = ["chesscom", "gece", "gunduz", "okyanus", "orman", "gul", "kum", "lavanta", "buz", "komur"];
  const BOARD_THEMES = ["chesscom", "amber", "wood", "forest", "slate", "mint", "ocean", "rose", "sand", "midnight", "marble", "walnut"];
  let uiTheme = "chesscom";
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
  const coachPanel = $("coachPanel");
  const coachAvatarImg = $("coachAvatarImg");
  const coachFallback = $("coachFallback");
  const coachNameEl = $("coachName");
  const coachBubble = $("coachBubble");
  const coachActions = $("coachActions");
  const coachUndoBtn = $("coachUndoBtn");
  const pieceAnimLayer = $("pieceAnimLayer");
  const matchStatusEl = $("matchStatus");
  const matchClockEl = $("matchClock");
  const btnPrev = $("btnPrev");
  const btnNext = $("btnNext");
  const btnUndoBar = $("btnUndoBar");
  const btnHintBar = $("btnHintBar");
  const btnNewBar = $("btnNewBar");
  const btnResignBar = $("btnResignBar");
  const btnMenuBar = $("btnMenuBar");
  const btnScreenBar = $("btnScreenBar");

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
  function scoreRootMoves(color, depth, opts, b = board, cast = castling, epSq = ep) {
    const moves = orderMoves(allLegalMoves(color, b, cast, epSq), b);
    const out = [];
    const d = Math.max(1, depth);
    for (const m of moves) {
      const res = applyMoveOn(b, cast, epSq, m, color);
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
  function analyseQuality(played, color, b = board, cast = castling, epSq = ep) {
    const root = scoreRootMoves(color, 1, { quiescence: true }, b, cast, epSq);
    if (!root.length) return { key: "good", bestMove: null };

    const best = root[0];
    const mine = root.find((x) => sameMove(x.move, played));
    const playedScore = mine ? mine.score : best.score;
    const loss = Math.max(0, best.score - playedScore);

    const before = materialBalance(b, color);
    const after = materialBalance(applyMoveOn(b, cast, epSq, played, color).board, color);
    const sacrifice = before - after >= 100;
    const isBest = sameMove(played, best.move);

    const secondScore = root[1] ? root[1].score : best.score - 999;
    const gap = best.score - secondScore;

    if (isBest) {
      const okBrilliant = sacrifice && fullmove >= 8 && best.score > -150 && best.score < 500;
      if (okBrilliant) return { key: "brilliant", bestMove: best.move, gap, loss };
      if (gap >= 150) return { key: "great", bestMove: best.move, gap, loss };
      return { key: "good", bestMove: best.move, gap, loss };
    }

    if (loss <= 35) return { key: "good", bestMove: best.move, gap, loss };
    if (loss <= 90) return { key: "inaccuracy", bestMove: best.move, gap, loss };
    if (loss <= 250) return { key: "mistake", bestMove: best.move, gap, loss };
    return { key: "blunder", bestMove: best.move, gap, loss };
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
    if (matchClockEl) {
      matchClockEl.hidden = !clockEnabled;
      if (clockEnabled) {
        matchClockEl.textContent = t("white") + " " + formatClock(whiteMs) + " · " + t("black") + " " + formatClock(blackMs);
      }
    }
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
      clockShownSec = "";
      onTimeout(whiteMs <= 0 ? "w" : "b");
      return;
    }
    const shown = Math.ceil(whiteMs / 1000) + ":" + Math.ceil(blackMs / 1000);
    if (shown !== clockShownSec) {
      clockShownSec = shown;
      syncClockDisplay();
    }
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
      // Eski varsayılan (okyanus/mavi) kullanıcısını bir kez Chess.com yeşiline taşı.
      if ((p.uiVersion || 1) < 2) {
        if (uiTheme === "okyanus") uiTheme = "chesscom";
        if (boardTheme === "ocean") boardTheme = "chesscom";
      }
      if (typeof p.showCoords === "boolean") showCoords = p.showCoords;
      if (typeof p.soundEnabled === "boolean") soundEnabled = p.soundEnabled;
      if (typeof p.boardFlippedManual === "boolean") boardFlippedManual = p.boardFlippedManual;
      if (p.difficulty && DIFFICULTY[p.difficulty]) difficulty = p.difficulty;
      if (p.timeControlKey && TIME_CONTROLS[p.timeControlKey]) timeControlKey = p.timeControlKey;
      if (p.playerColor === "w" || p.playerColor === "b") playerColor = p.playerColor;
      if (typeof p.bgImage === "string" && p.bgImage.startsWith("data:image/")) bgImage = p.bgImage;
      if (p.lang === "tr" || p.lang === "en") lang = p.lang;
      if (typeof p.playerName === "string") playerName = p.playerName.trim().slice(0, 24);
      if (typeof p.coachMode === "boolean") coachEnabled = p.coachMode;
      if (typeof p.undoOffer === "boolean") undoOfferOn = p.undoOffer;
      if (typeof p.matchFullscreen === "boolean") matchFullscreen = p.matchFullscreen;
    } catch (_) { /* ignore */ }
  }

  function savePrefs() {
    const data = {
      uiVersion: 2,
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
      coachMode: coachEnabled,
      undoOffer: undoOfferOn,
      matchFullscreen,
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
    reviewIndex = null;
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
    coachSilence();
    coachEndShown = false;
    coachForceMove = false;
    updateCoachVisibility();
    setPage("game");
    rebuildPanelsFromRecords();
    syncStartButton();
    render();
    startClockFor(turn);
    maybeBotTurn();
    if (coachEnabled) coachGreet();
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
    const coachModeEl = $("coachMode");
    if (coachModeEl) coachModeEl.checked = coachEnabled;
    const undoOfferEl = $("undoSuggest");
    if (undoOfferEl) undoOfferEl.checked = undoOfferOn;
    const matchFsEl = $("matchFullscreen");
    if (matchFsEl) matchFsEl.checked = matchFullscreen;
    updateCoachVisibility();
    $("difficulty").value = difficulty;
    $("timeControl").value = timeControlKey;
    syncQuickModes();
    $("playerColor").value = playerColor;
    document.body.dataset.theme = boardTheme;
    document.body.dataset.uiTheme = uiTheme;
    document.body.dataset.pieces = pieceStyle;
    document.body.classList.toggle("hide-coords", !showCoords);
    applyBackground();
  }

  /* ---------- Hızlı mod kartları ---------- */
  function renderQuickModes() {
    const wrap = $("quickModes");
    if (!wrap) return;
    wrap.innerHTML = "";
    for (const g of QUICK_GROUPS) {
      const group = document.createElement("div");
      group.className = "mode-group";
      const head = document.createElement("div");
      head.className = "mode-head";
      const icon = document.createElement("span");
      icon.className = "mode-icon";
      icon.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + g.icon + "</svg>";
      const title = document.createElement("span");
      title.textContent = t(g.titleKey);
      head.appendChild(icon);
      head.appendChild(title);
      const grid = document.createElement("div");
      grid.className = "mode-grid";
      for (const key of g.controls) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mode-card" + (key === "unlimited" ? " wide" : "");
        btn.dataset.tc = key;
        btn.textContent = key === "unlimited" ? t("modeUnlimited") : key;
        btn.addEventListener("click", () => selectTimeControl(key));
        grid.appendChild(btn);
      }
      group.appendChild(head);
      group.appendChild(grid);
      wrap.appendChild(group);
    }
    syncQuickModes();
  }

  function syncQuickModes() {
    const wrap = $("quickModes");
    if (!wrap) return;
    wrap.querySelectorAll(".mode-card").forEach((btn) => {
      const on = btn.dataset.tc === timeControlKey;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function selectTimeControl(key) {
    if (!TIME_CONTROLS[key]) return;
    timeControlKey = key;
    const sel = $("timeControl");
    if (sel) sel.value = key;
    savePrefs();
    syncQuickModes();
    if (!moveRecords.length) newGame();
    else syncClockDisplay();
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
      moveRecords: moveRecords.slice(),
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

  function animGlyphHTML(color, type) {
    if (pieceStyle === "neo" && PIECE_SVG[type]) {
      return '<svg viewBox="0 0 100 100" aria-hidden="true">' + PIECE_SVG[type] + "</svg>";
    }
    const d = document.createElement("span");
    d.appendChild(pieceNode(color, type));
    return d.innerHTML;
  }

  // Taşları ayrı bir katmanda kaydırır: tahta yeniden çizilse bile animasyon bozulmaz.
  function runMoveAnimation(anim) {
    if (!anim) return;
    const layer = pieceAnimLayer;
    const wrap = layer ? layer.parentElement : null;
    if (!layer || !wrap) return;
    const br = boardEl.getBoundingClientRect();
    const wr = wrap.getBoundingClientRect();
    if (!br.width || !br.height || !wr.width) return;
    layer.style.left = (br.left - wr.left) + "px";
    layer.style.top = (br.top - wr.top) + "px";
    layer.style.width = br.width + "px";
    layer.style.height = br.height + "px";
    layer.innerHTML = "";

    const sqRect = (pos) => {
      const el = boardEl.querySelector('.sq[data-r="' + pos.r + '"][data-c="' + pos.c + '"]');
      return el ? el.getBoundingClientRect() : null;
    };
    const makeClone = (color, type, rect) => {
      const el = document.createElement("span");
      el.className = "piece anim-piece " + color;
      el.innerHTML = animGlyphHTML(color, type);
      el.style.left = (rect.left - br.left) + "px";
      el.style.top = (rect.top - br.top) + "px";
      el.style.width = rect.width + "px";
      el.style.height = rect.height + "px";
      el.style.fontSize = Math.round(rect.width * 0.78) + "px";
      return el;
    };
    const supportsAnimate = typeof Element.prototype.animate === "function";
    const cleanup = [];

    for (const seg of anim.segments) {
      const fromRect = sqRect(seg.from);
      const toRect = sqRect(seg.to);
      if (!fromRect || !toRect) continue;
      const dstPiece = boardEl.querySelector('.sq[data-r="' + seg.to.r + '"][data-c="' + seg.to.c + '"] .piece');
      if (dstPiece) {
        dstPiece.style.visibility = "hidden";
        window.setTimeout(() => { dstPiece.style.visibility = ""; }, 200);
      }
      const el = makeClone(seg.color, seg.type, toRect);
      layer.appendChild(el);
      cleanup.push(el);
      if (supportsAnimate) {
        const dx = fromRect.left - toRect.left;
        const dy = fromRect.top - toRect.top;
        el.animate(
          [{ transform: "translate(" + dx + "px, " + dy + "px)" }, { transform: "translate(0, 0)" }],
          { duration: 190, easing: "cubic-bezier(0.22, 0.8, 0.3, 1)", fill: "both" }
        );
      }
    }

    if (anim.ghost) {
      const gRect = sqRect(anim.ghost);
      if (gRect) {
        const g = makeClone(anim.ghost.c, anim.ghost.t, gRect);
        layer.appendChild(g);
        cleanup.push(g);
        if (supportsAnimate) {
          g.animate(
            [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(0.7)" }],
            { duration: 200, easing: "ease-out", fill: "both" }
          );
        }
      }
    }

    if (!cleanup.length) return;
    window.setTimeout(() => {
      for (const el of cleanup) el.remove();
    }, 240);
  }

  function makeMove(move, byBot) {
    if (gameOver || botThinking) return false;
    const color = turn;
    const legal = allLegalMoves(color).some((m) => sameMove(m, move));
    if (!legal) return false;

    if (!byBot && coachEnabled && !coachForceMove && undoOfferOn) {
      const warn = hangingWarningFor(move, color);
      if (warn) {
        selected = null;
        legalForSelected = [];
        coachShow("warn");
        openCoachConfirm(
          t("coachWarnTitle"),
          warn.text,
          () => {
            coachSilence();
            coachForceMove = true;
            try {
              makeMove(move, false);
            } finally {
              coachForceMove = false;
            }
          },
          () => {
            coachSilence();
            render();
          }
        );
        render();
        return false;
      }
    }

    pauseClock();
    reviewIndex = null;

    const beforeBoard = cloneBoard(board);
    const beforeCast = { ...castling };
    const beforeEp = ep ? { ...ep } : null;
    const beforeEval = evaluate(board);
    saveUndo();

    const notationBase = algebraic(move, board, color, castling, ep);
    const res = applyMoveOn(board, castling, ep, move, color);
    const postBoard = res.board;
    const postCast = { ...res.castling };
    const postEp = res.ep ? { ...res.ep } : null;
    board = res.board;
    castling = res.castling;
    ep = res.ep;

    const afterPlayed = evaluate(board);
    let notation = notationBase;
    const next = opp(color);
    const nextMoves = allLegalMoves(next);
    if (inCheck(next)) notation += nextMoves.length ? "+" : "#";

    const quality = { key: "" };
    const record = {
      notation,
      color,
      quality,
      beforeEval,
      afterEval: afterPlayed,
      bestNotation: "—",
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

    const movedType = move.promo || (movedPiece ? movedPiece.t : "P");
    const segments = [{ from: { ...move.from }, to: { ...move.to }, color, type: movedType }];
    if (move.castle === "K") {
      segments.push({ from: { r: move.from.r, c: 7 }, to: { r: move.from.r, c: 5 }, color, type: "R" });
    } else if (move.castle === "Q") {
      segments.push({ from: { r: move.from.r, c: 0 }, to: { r: move.from.r, c: 3 }, color, type: "R" });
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

    // Ağır değerlendirme ve eğitmen yorumu, taş hareketi ekrana çizildikten sonra yapılır.
    window.setTimeout(() => {
      if (!moveRecords.includes(record) || record.quality.key) return;
      const judgement = analyseQuality(move, color, beforeBoard, beforeCast, beforeEp);
      record.quality = { key: judgement.key };
      record.bestNotation = judgement.bestMove
        ? algebraic(judgement.bestMove, beforeBoard, color, beforeCast, beforeEp)
        : "—";
      updateAnalysis(record);
      if (gameOver) buildEndReport();
      if (reviewIndex === null && moveRecords[moveRecords.length - 1] === record) {
        renderMoveList();
        addMoveBadge(record);
      }
      if (!gameOver && moveRecords[moveRecords.length - 1] === record) {
        coachAfterMove(record, judgement, { board: postBoard, castling: postCast, ep: postEp });
      }
    }, 30);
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

  /* ---------- Eğitmen modu ---------- */
  function coachFullTitle() {
    const c = activeCoach();
    const name = c.name[lang] || c.name.tr;
    const title = c.title[lang] || c.title.tr;
    return name + " · " + title;
  }

  function renderCoachHeader() {
    if (!coachPanel) return;
    const c = activeCoach();
    if (coachNameEl) coachNameEl.textContent = coachFullTitle();
    if (coachAvatarImg && coachAvatarImg.getAttribute("data-src") !== c.avatar) {
      coachAvatarImg.setAttribute("data-src", c.avatar);
      coachAvatarImg.hidden = true;
      if (coachFallback) {
        coachFallback.textContent = (c.name[lang] || c.name.tr || "?").charAt(0).toUpperCase();
        coachFallback.hidden = false;
      }
      coachAvatarImg.onload = () => {
        coachAvatarImg.hidden = false;
        if (coachFallback) coachFallback.hidden = true;
      };
      coachAvatarImg.onerror = () => {
        // APK'da sayfa sahte bir https adresinden yüklenir; göreli dosya bulunamazsa gömülü kopyayı kullan.
        const data = COACH_AVATAR_DATA[c.avatar];
        if (data && coachAvatarImg.getAttribute("data-fallback") !== "1") {
          coachAvatarImg.setAttribute("data-fallback", "1");
          coachAvatarImg.src = data;
          return;
        }
        coachAvatarImg.hidden = true;
        if (coachFallback) coachFallback.hidden = false;
      };
      coachAvatarImg.src = c.avatar;
    }
  }

  function coachTrashList(target) {
    const c = activeCoach();
    const cur = c.lines[lang] || c.lines.tr;
    const base = c.lines.tr;
    const arr = target === "player"
      ? (cur.trashPlayer || base.trashPlayer)
      : (cur.trash || base.trash);
    return arr || [];
  }

  function pickTrash(target) {
    const list = coachTrashList(target);
    if (!list.length) return null;
    return { target, index: Math.floor(Math.random() * list.length) };
  }

  function trashText(sel) {
    if (!sel) return "";
    const list = coachTrashList(sel.target);
    if (!list.length) return "";
    return list[sel.index % list.length] || "";
  }

  function paintCoach(flash) {
    if (!coachBubble || !coachLast) return;
    let s = "";
    if (coachLast.key === "__trash") {
      s = trashText(coachLast.trash);
    } else {
      if (coachLast.trash) s += trashText(coachLast.trash) + " ";
      if (coachLast.prefixKey) s += coachLine(coachLast.prefixKey, coachLast.prefixVars) + " ";
      s += coachLine(coachLast.key, coachLast.vars);
    }
    coachBubble.textContent = s;
    coachBubble.hidden = false;
    if (coachActions) coachActions.hidden = !coachLast.undo;
    if (flash !== false) {
      coachBubble.classList.remove("flash");
      void coachBubble.offsetWidth;
      coachBubble.classList.add("flash");
    }
  }

  function coachShow(key, opts) {
    if (!coachEnabled) return;
    const o = opts || {};
    coachLast = {
      key,
      vars: o.vars || null,
      prefixKey: o.prefixKey || null,
      prefixVars: o.prefixVars || null,
      undo: !!o.undo,
      trash: o.trash || null,
    };
    paintCoach(true);
  }

  function coachSilence() {
    coachLast = null;
    if (coachBubble) {
      coachBubble.hidden = true;
      coachBubble.textContent = "";
    }
    if (coachActions) coachActions.hidden = true;
  }

  function updateCoachVisibility() {
    if (!coachPanel) return;
    coachPanel.hidden = !coachEnabled;
    if (coachEnabled) renderCoachHeader();
  }

  function coachGreet() {
    if (!coachEnabled) return;
    coachShow("greeting");
  }

  function coachTrash(target) {
    if (!coachEnabled) return;
    const sel = pickTrash(target === "player" ? "player" : "bot");
    if (!sel) return;
    coachLast = {
      key: "__trash",
      vars: null,
      prefixKey: null,
      prefixVars: null,
      undo: false,
      trash: sel,
    };
    paintCoach(true);
  }

  // Bir karedeki taşın aynı renk başka bir taş tarafından korunup korunmadığı.
  function isDefended(b, r, c, color) {
    const pr = r + (color === "w" ? 1 : -1);
    for (const dc of [-1, 1]) {
      if (!inBounds(pr, c + dc)) continue;
      const p = b[pr][c + dc];
      if (p && p.c === color && p.t === "P") return true;
    }
    for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
      const rr = r + dr, cc = c + dc;
      if (!inBounds(rr, cc)) continue;
      const p = b[rr][cc];
      if (p && p.c === color && p.t === "N") return true;
    }
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const rr = r + dr, cc = c + dc;
        if (!inBounds(rr, cc)) continue;
        const p = b[rr][cc];
        if (p && p.c === color && p.t === "K") return true;
      }
    }
    for (const [dr, dc] of [[-1,-1],[-1,1],[1,-1],[1,1]]) {
      let rr = r + dr, cc = c + dc;
      while (inBounds(rr, cc)) {
        const p = b[rr][cc];
        if (p) {
          if (p.c === color && (p.t === "B" || p.t === "Q")) return true;
          break;
        }
        rr += dr;
        cc += dc;
      }
    }
    for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
      let rr = r + dr, cc = c + dc;
      while (inBounds(rr, cc)) {
        const p = b[rr][cc];
        if (p) {
          if (p.c === color && (p.t === "R" || p.t === "Q")) return true;
          break;
        }
        rr += dr;
        cc += dc;
      }
    }
    return false;
  }

  function hangingSquares(b, color) {
    const out = {};
    const enemy = opp(color);
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = b[r][c];
        if (!p || p.c !== color || p.t === "K") continue;
        if (isAttacked(r, c, enemy, b) && !isDefended(b, r, c, color)) {
          out[r + "," + c] = { r, c, t: p.t };
        }
      }
    }
    return out;
  }

  function hangingWarningFor(move, color) {
    const before = hangingSquares(board, color);
    const res = applyMoveOn(board, castling, ep, move, color);
    const enemy = opp(color);
    if (inCheck(enemy, res.board) && !allLegalMoves(enemy, res.board, res.castling, res.ep).length) return null; // mat oluyorsa uyarma
    const after = hangingSquares(res.board, color);
    let worst = null;
    for (const k in after) {
      if (before[k]) continue;
      const h = after[k];
      // Piyon için uyarı verilmez; yalnız at, fil, kale ve vezir için uyarılır.
      if (VALUES[h.t] < VALUES.N) continue;
      if (!worst || VALUES[h.t] > VALUES[worst.t]) worst = h;
    }
    if (!worst) return null;
    return {
      r: worst.r,
      c: worst.c,
      t: worst.t,
      text: t("coachWarnText", { piece: t("piece_" + worst.t), sq: sqName(worst.r, worst.c) }),
    };
  }

  // Oyuncunun hamlesinden sonra rakip tek hamlede ne kadar materyal kazanabilir?
  // En iyi geri alma hesaba katılır. 150+ puan: at, fil, kale veya vezir kaybı.
  function immediateMaterialGain(b, cast, epSq, moverColor) {
    const enemy = opp(moverColor);
    const moves = allLegalMoves(enemy, b, cast, epSq);
    let worst = 0;
    for (const m of moves) {
      const victim = b[m.to.r][m.to.c];
      let gain = 0;
      if (victim && victim.t !== "K") gain += VALUES[victim.t];
      if (m.enPassant) gain += VALUES.P;
      if (m.promo) gain += VALUES[m.promo] - VALUES.P;
      if (gain < 300) continue;
      const res = applyMoveOn(b, cast, epSq, m, enemy);
      const replies = allLegalMoves(moverColor, res.board, res.castling, res.ep);
      let bestReply = 0;
      for (const r of replies) {
        if (r.to.r !== m.to.r || r.to.c !== m.to.c) continue;
        const back = res.board[r.to.r][r.to.c];
        if (back && back.t !== "K") bestReply = Math.max(bestReply, VALUES[back.t]);
      }
      const net = gain - bestReply;
      if (net > worst) worst = net;
    }
    return worst;
  }

  function coachAfterMove(record, judgement, pos) {
    if (!coachEnabled) return;
    const cb = pos ? pos.board : board;
    const cc = pos ? pos.castling : castling;
    const ce = pos ? pos.ep : ep;
    if (record.byBot) {
      const botKey = record.quality.key;
      if (botKey === "mistake" || botKey === "blunder") {
        coachTrash("bot");
        return;
      }
      const forPlayer = playerColor === "w" ? evaluate(cb) : -evaluate(cb);
      if (forPlayer >= 150 && Math.random() < 0.3) { coachTrash("bot"); return; }
      if (forPlayer <= -250 && Math.random() < 0.3) { coachTrash("player"); return; }
      coachShow("bot");
      return;
    }
    const key = record.quality.key;
    // Geri alma önerisi yalnızca at/fil/kale/vezir kaybında (ve patta) ve ayar açıksa.
    const canUndo = undoOfferOn && undoStack.length > 0;
    const lostPiece = canUndo && immediateMaterialGain(cb, cc, ce, record.color) >= 150;
    if (lostPiece) {
      coachShow("mistake", {
        prefixKey: "coachMistakeWhy",
        prefixVars: { best: record.bestNotation },
        undo: true,
        trash: Math.random() < 0.6 ? pickTrash("player") : null,
      });
      return;
    }
    if (key === "mistake" || key === "blunder") {
      if (Math.random() < 0.5) coachTrash("player");
      else coachShow("mistakeSoft");
      return;
    }
    if (key === "inaccuracy") {
      if (Math.random() < 0.4) coachTrash("player");
      else coachShow("mistakeSoft");
      return;
    }
    // Her hamlede Deniz farklı bir iyi hamle repliği verir.
    coachShow("good");
  }

  function playerGameResult() {
    if (endReason === "mat") return opp(turn) === playerColor ? "win" : "lose";
    if (endReason === "sure") {
      const winner = whiteMs <= 0 ? "b" : "w";
      return winner === playerColor ? "win" : "lose";
    }
    if (endReason === "pes") return "lose";
    return "draw";
  }

  function coachOnGameEnd() {
    if (!coachEnabled) return;
    // Oyuncunun hamlesi pat yaptıysa geri alma öner (ayar açıksa).
    if (endReason === "pat" && undoOfferOn && undoStack.length) {
      const last = moveRecords[moveRecords.length - 1];
      if (last && !last.byBot) {
        coachShow("mistakePat", {
          undo: true,
          trash: Math.random() < 0.6 ? pickTrash("player") : null,
        });
        return;
      }
    }
    coachShow(playerGameResult());
  }

  /* ---------- İpucu, bildirim, eylem butonları ---------- */
  function hideHint() {
    bestMoveText.hidden = true;
    bestMoveText.textContent = t("bestMoveDash");
    hintStage = 0;
    hintMove = null;
    hintFrom = null;
    hintTo = null;
  }

  // İki aşamalı ipucu: önce taş, sonra hedef kare.
  function showHint() {
    if (!matchStarted || gameOver || reviewIndex !== null || botThinking || turn !== playerColor) return;
    if (hintStage === 0 || !hintMove) {
      const hintDepth = Math.min(2, Math.max(1, DIFFICULTY[difficulty].depth));
      const hint = searchBest(turn, hintDepth);
      if (!hint.move) {
        hideHint();
        return;
      }
      hintMove = {
        ...hint.move,
        from: { ...hint.move.from },
        to: { ...hint.move.to },
      };
      hintStage = 1;
      hintFrom = { ...hintMove.from };
      hintTo = null;
      const piece = board[hintMove.from.r][hintMove.from.c];
      const pieceName = piece ? t("piece_" + piece.t) : "";
      const sq = sqName(hintMove.from.r, hintMove.from.c);
      bestMoveText.textContent = t("hintPiece", { piece: pieceName, sq });
      bestMoveText.hidden = false;
      coachShow("hintPiece", { vars: { piece: pieceName, sq } });
    } else if (hintStage === 1) {
      hintStage = 2;
      hintTo = { ...hintMove.to };
      const side = turn === "w" ? t("sideWLower") : t("sideBLower");
      const notation = algebraic(hintMove, board, turn, castling, ep);
      bestMoveText.textContent = t("bestMoveSide", { side }) + notation;
      bestMoveText.hidden = false;
      coachShow("hintSquare", { vars: { sq: sqName(hintMove.to.r, hintMove.to.c), move: notation } });
    } else {
      hideHint();
      coachSilence();
    }
    render();
  }

  function syncActionButtons() {
    const active = matchStarted && !gameOver;
    const reviewing = reviewIndex !== null;
    const resignBtn = $("btnResign");
    const drawBtn = $("btnOfferDraw");
    if (resignBtn) resignBtn.disabled = !active;
    if (btnResignBar) btnResignBar.disabled = !active;
    if (drawBtn) drawBtn.disabled = !active || botThinking || turn !== playerColor;
    if (btnHint) btnHint.disabled = !active || reviewing || botThinking || turn !== playerColor;
    if (btnHintBar) btnHintBar.disabled = !active || reviewing || botThinking || turn !== playerColor;
    if (btnPrev) btnPrev.disabled = !active || !moveRecords.length || reviewIndex === 0;
    if (btnNext) btnNext.disabled = !active || !reviewing;
    if (btnUndoBar) btnUndoBar.disabled = !active || !undoStack.length;
    if (btnNewBar) btnNewBar.disabled = !matchStarted;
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
    syncMatchView();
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
    confirmCancelAction = null;
    confirmModal.hidden = false;
    $("confirmCancel").focus();
  }

  function closeConfirm() {
    confirmModal.hidden = true;
    confirmAction = null;
    confirmCancelAction = null;
  }

  function cancelConfirm() {
    const fn = confirmCancelAction;
    closeConfirm();
    if (fn) fn();
  }

  function openCoachConfirm(title, text, onOk, onCancel) {
    $("confirmTitle").textContent = title;
    $("confirmText").textContent = text;
    $("confirmOk").textContent = t("playAnyway");
    $("confirmCancel").textContent = t("cancel");
    confirmAction = onOk;
    confirmCancelAction = onCancel || null;
    confirmModal.hidden = false;
    $("confirmCancel").focus();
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
    if (!matchStarted || !undoStack.length) return;
    reviewIndex = null;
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
    moveRecords = restored.moveRecords.slice();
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
    coachSilence();
    coachEndShown = false;
    coachForceMove = false;

    rebuildPanelsFromRecords();
    render();
    syncClockDisplay();
    if (!gameOver) {
      startClockFor(turn);
      maybeBotTurn();
    }
    if (coachEnabled && Math.random() < 0.5) coachTrash("player");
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
    reviewIndex = null;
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
    coachSilence();
    coachEndShown = false;
    coachForceMove = false;
    updateCoachVisibility();
    render();
    refreshStaticAnalysis();
    syncStartButton();
    clearSavedGame();
    refreshResumeButton();
    if (coachEnabled) coachGreet();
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
    reviewIndex = null;
    selected = null;
    legalForSelected = [];
    syncStartButton();
    render();
    startClockFor("w");
    maybeBotTurn();
    if (coachEnabled) {
      coachShow(COACH_OPENING_KEYS[coachOpenTipIndex % COACH_OPENING_KEYS.length]);
      coachOpenTipIndex += 1;
    }
    saveGame();
  }

  function syncMatchView() {
    const settingsOpen = $("pageSettings") && !$("pageSettings").hidden;
    const inMatch = !!matchStarted;
    document.body.classList.toggle("in-match", inMatch);
    document.body.classList.toggle("match-on", inMatch && matchFullscreen && !settingsOpen);
    if (btnScreenBar) {
      btnScreenBar.textContent = matchFullscreen ? t("screenNormal") : t("screenFull");
      btnScreenBar.setAttribute("aria-pressed", matchFullscreen ? "true" : "false");
    }
    const fsEl = $("matchFullscreen");
    if (fsEl) fsEl.checked = matchFullscreen;
  }

  // Geçmiş hamleye bakma: reviewIndex null ise canlı oyun, değilse o hamleden sonraki konum.
  function reviewSnapshot() {
    if (reviewIndex === null || !moveRecords.length) return null;
    const k = Math.max(0, Math.min(reviewIndex, moveRecords.length - 1));
    if (k === 0) {
      return { board: startPosition(), turn: "w", lastMove: null };
    }
    const u = undoStack[k];
    if (!u) return null;
    return { board: u.board, turn: u.turn, lastMove: u.lastMove || null };
  }

  function setReview(idx) {
    if (!matchStarted || !moveRecords.length) return;
    if (idx === null || idx >= moveRecords.length) reviewIndex = null;
    else reviewIndex = Math.max(0, idx);
    selected = null;
    legalForSelected = [];
    hideHint();
    render();
  }

  function reviewPrev() {
    if (!matchStarted || !moveRecords.length) return;
    if (reviewIndex === null) setReview(moveRecords.length - 1);
    else if (reviewIndex > 0) setReview(reviewIndex - 1);
  }

  function reviewNext() {
    if (reviewIndex === null) return;
    if (reviewIndex >= moveRecords.length - 1) setReview(null);
    else setReview(reviewIndex + 1);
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
    syncMatchView();
    const rv = reviewSnapshot();
    const rb = rv ? rv.board : board;
    const rt = rv ? rv.turn : turn;
    const rlm = rv ? rv.lastMove : lastMove;
    const whiteBottom = boardOrientationWhiteBottom();
    const flipped = !whiteBottom;
    const lastRec = !rv && moveRecords.length ? moveRecords[moveRecords.length - 1] : null;
    const badgeKey = lastRec && rlm && BADGE[lastRec.quality.key] ? lastRec.quality.key : null;
    let checkSq = null;
    if (!rv) {
      if (!gameOver) {
        if (inCheck(rt, rb)) checkSq = findKing(rt, rb);
      } else if (endReason === "mat") {
        checkSq = findKing(rt, rb);
      }
    }
    for (let dr = 0; dr < 8; dr++) {
      for (let dc = 0; dc < 8; dc++) {
        const { r, c } = logicalFromDisplay(dr, dc);
        const sq = document.createElement("div");
        const isLight = (r + c) % 2 === 0;
        sq.className = "sq " + (isLight ? "light" : "dark");
        sq.dataset.r = String(r);
        sq.dataset.c = String(c);

        if (!rv && selected && selected.r === r && selected.c === c) sq.classList.add("selected");
        if (rlm && ((rlm.from.r === r && rlm.from.c === c) || (rlm.to.r === r && rlm.to.c === c))) {
          sq.classList.add("last");
        }
        if (checkSq && checkSq.r === r && checkSq.c === c) sq.classList.add("check");
        if (hintFrom && hintFrom.r === r && hintFrom.c === c) sq.classList.add("hint-from");
        if (hintTo && hintTo.r === r && hintTo.c === c) sq.classList.add("hint-to");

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

        const legal = rv ? null : legalForSelected.find((m) => m.to.r === r && m.to.c === c);
        if (legal) {
          if (rb[r][c] || legal.enPassant) {
            const ring = document.createElement("span");
            ring.className = "capture-ring";
            sq.appendChild(ring);
          } else {
            const dot = document.createElement("span");
            dot.className = "dot";
            sq.appendChild(dot);
          }
        }

        const p = rb[r][c];
        if (p) {
          const span = document.createElement("span");
          span.className = "piece " + p.c;
          span.appendChild(pieceNode(p.c, p.t));
          span.draggable = !rv && matchStarted && !botThinking && !gameOver && p.c === playerColor && turn === playerColor;
          span.addEventListener("dragstart", (e) => onDragStart(e, r, c));
          span.addEventListener("dragend", onDragEnd);
          sq.appendChild(span);
        }

        if (badgeKey && rlm.to.r === r && rlm.to.c === c) {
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

    if (rv) {
      thinkingText.hidden = true;
      statusText.textContent = t("reviewStatus", { i: reviewIndex, n: moveRecords.length });
    } else if (botThinking) {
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

    renderMoveList();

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
    if (gameOver && matchStarted && !coachEndShown) {
      coachEndShown = true;
      coachOnGameEnd();
    } else if (!gameOver) {
      coachEndShown = false;
    }
    syncActionButtons();
    if (matchStatusEl) matchStatusEl.textContent = statusText.textContent;
  }

  function renderMoveList() {
    moveListEl.innerHTML = "";
    for (let i = 0; i < moveRecords.length; i += 2) {
      const w = moveRecords[i];
      const b = moveRecords[i + 1];
      const li = document.createElement("li");
      li.className = w.quality.key || "";
      li.textContent =
        (i / 2 + 1) + ". " + w.notation +
        (b ? "  " + b.notation : "");
      moveListEl.appendChild(li);
    }
  }

  function addMoveBadge(record) {
    const key = record && record.quality && record.quality.key;
    if (!key || !BADGE[key]) return;
    const to = record.move.to;
    const sq = boardEl.querySelector('.sq[data-r="' + to.r + '"][data-c="' + to.c + '"]');
    if (!sq || sq.querySelector(".badge")) return;
    const bd = document.createElement("span");
    bd.className = "badge " + key;
    bd.textContent = BADGE[key];
    sq.appendChild(bd);
  }

  // Seçim ve yasal hamle işaretlerini tahtayı yeniden kurmadan günceller.
  function refreshSelectionMarks() {
    if (reviewSnapshot()) return;
    const cells = boardEl.querySelectorAll(".sq");
    for (const sq of cells) {
      const r = Number(sq.dataset.r);
      const c = Number(sq.dataset.c);
      sq.classList.toggle("selected", !!(selected && selected.r === r && selected.c === c));
      const old = sq.querySelectorAll(".dot, .capture-ring");
      for (const el of old) el.remove();
      const legal = legalForSelected.find((m) => m.to.r === r && m.to.c === c);
      if (legal) {
        const mark = document.createElement("span");
        mark.className = (board[r][c] || legal.enPassant) ? "capture-ring" : "dot";
        sq.insertBefore(mark, sq.firstChild);
      }
    }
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
    if (reviewIndex !== null || !matchStarted || botThinking || gameOver || turn !== playerColor) {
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
    refreshSelectionMarks();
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
    if (!matchStarted || reviewIndex !== null) return;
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
        refreshSelectionMarks();
        return;
      }
      selected = null;
      legalForSelected = [];
      refreshSelectionMarks();
      return;
    }

    const p = board[r][c];
    if (p && p.c === playerColor) {
      selected = { r, c };
      legalForSelected = allLegalMoves(turn).filter((m) => m.from.r === r && m.from.c === c);
      refreshSelectionMarks();
    }
  }

  function tryPlayerMove(fr, fc, tr, tc) {
    if (!matchStarted || reviewIndex !== null) return;
    const candidates = allLegalMoves(turn).filter(
      (m) => m.from.r === fr && m.from.c === fc && m.to.r === tr && m.to.c === tc
    );
    if (!candidates.length) {
      selected = null;
      legalForSelected = [];
      refreshSelectionMarks();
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
    renderQuickModes();
    applyBackground();
    syncStartButton();
    syncMatchView();
    renderCoachHeader();
    if (coachEnabled && coachLast) paintCoach(false);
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
  if (btnPrev) btnPrev.addEventListener("click", reviewPrev);
  if (btnNext) btnNext.addEventListener("click", reviewNext);
  if (btnUndoBar) btnUndoBar.addEventListener("click", undo);
  if (btnHintBar) btnHintBar.addEventListener("click", showHint);
  if (btnNewBar) btnNewBar.addEventListener("click", requestNewGame);
  if (btnResignBar) btnResignBar.addEventListener("click", endGameByPlayerResign);
  if (btnMenuBar) btnMenuBar.addEventListener("click", () => setPage("settings"));
  if (btnScreenBar) btnScreenBar.addEventListener("click", () => {
    matchFullscreen = !matchFullscreen;
    savePrefs();
    syncMatchView();
    fitBoardPieces();
  });
  const undoOfferEl = $("undoSuggest");
  if (undoOfferEl) {
    undoOfferEl.addEventListener("change", () => {
      undoOfferOn = undoOfferEl.checked;
      savePrefs();
      if (!undoOfferOn && coachLast) {
        coachLast.undo = false;
        if (coachActions) coachActions.hidden = true;
      }
    });
  }
  const matchFsEl = $("matchFullscreen");
  if (matchFsEl) {
    matchFsEl.addEventListener("change", () => {
      matchFullscreen = matchFsEl.checked;
      savePrefs();
      syncMatchView();
      fitBoardPieces();
    });
  }
  $("tabGame").addEventListener("click", () => setPage("game"));
  $("tabSettings").addEventListener("click", () => setPage("settings"));
  $("confirmCancel").addEventListener("click", cancelConfirm);
  $("confirmOk").addEventListener("click", () => {
    const fn = confirmAction;
    closeConfirm();
    if (fn) fn();
  });
  confirmModal.addEventListener("click", (e) => {
    if (e.target === confirmModal) cancelConfirm();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !confirmModal.hidden) cancelConfirm();
  });
  const coachModeEl = $("coachMode");
  if (coachModeEl) {
    coachModeEl.addEventListener("change", () => {
      coachEnabled = coachModeEl.checked;
      savePrefs();
      updateCoachVisibility();
      if (coachEnabled) {
        if (matchStarted && !gameOver) {
          coachShow(COACH_OPENING_KEYS[coachOpenTipIndex % COACH_OPENING_KEYS.length]);
          coachOpenTipIndex += 1;
        } else {
          coachGreet();
        }
      } else {
        coachSilence();
      }
    });
  }
  if (coachUndoBtn) {
    coachUndoBtn.addEventListener("click", () => {
      coachSilence();
      undo();
    });
  }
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
    selectTimeControl($("timeControl").value);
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
