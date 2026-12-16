/* =========================================================
   教室カードの いちらん
   カードを ふやすときは、このファイルだけ 書きかえます。
   （画像は このファイルと 同じ場所に card_◯◯_front.png / card_◯◯_back.png）

   ぜんぶ「yomi（よみがな）」の 50音順で、あいうえおの 索引に 並びます。

   ■ シリーズもの（巻がある）… vol（巻）を書く。同じ title が 1つにまとまる
     { id: "burnham_piano1", title: "バーナム ピアノ教本", yomi: "ばーなむ ぴあのきょうほん", vol: "1" },
     巻が「導入書」のように数字でないときは、order: に 並べたい順の数字を書く

   ■ 巻のないもの（単独の冊子・発表会・認定テストなど）… vol を書かない
     { id: "happyokai", title: "発表会 参加", yomi: "はっぴょうかい さんか" },

   ■ 名前・日付の位置が ちがう カード（賞状など）… fields を書く
     fields の 1つが「入力欄 1つ ＋ 文字を書く場所」。同じ key の欄は 同じ入力を つかいます
       key    … 入力欄の なまえ（同じ key は 1つの入力で 全部に入る）
       ph     … 入力欄の 見出し     max … 入力できる 文字数    short:true … 小さい入力欄
       x, y   … 場所（カードの 幅・高さを 1 とした 割合。x は 文字の まんなか、y は 文字の 下）
       fs     … 文字の 大きさ（カードの幅を 1 とした 割合）
       w      … 文字を 入れて よい 幅（長いときは この幅に 小さくなる）
       spread:true … 文字が 少ないとき、幅いっぱいに ひろげる（リボン用）
       fw … 太さ   kaku:true … かどの ある ゴシック体
       al:"r" … x を 文字の 右はしに する（数字を 「年」の すぐ左に そろえるとき）
     color: 文字の いろ

   ■ A4の 台紙（名前・日付なし。画像を そのまま A4 に 印刷）… sheet:"a4" を書く
     cover … 表紙の 画像ファイル名（おもて面）
     inner … 中身の 画像ファイル名（うら面）
     { id: "ayumi_in1", title: "テキスト修了台紙 1枚用", yomi: "てきすとしゅうりょうだいし 1まいよう",
       sheet: "a4", cover: "card_ayumi_front.png", inner: "card_ayumi_in1.png" },

   ・id … 画像の名前（英数字と _ だけ）。card_【id】_front.png になる
   ・うら画像が まだ ないカードは、うらを 空白で 印刷します
   ・yomi … ひらがなの よみ。50音順の 並びと「さがす」に使う
   ・行のおわりの「,」を わすれずに
   ========================================================= */

/* 画像を入れかえたら、この数字（日づけ）を かえる。古い画像が のこるのを ふせぐ */
var IMG_VER = "20261216a";

/* 賞状・継続賞で つかう、日付（年・月・日）の 場所 */
var F_DATE = [
  { key: "dy", ph: "日付：年（例 2026）", max: 4, short: true, al: "r", x: 0.578, y: 0.7485, fs: 0.04, w: 0.16 },
  { key: "dm", ph: "月",                  max: 2, short: true, x: 0.659, y: 0.7485, fs: 0.04, w: 0.08 },
  { key: "dd", ph: "日",                  max: 2, short: true, x: 0.767, y: 0.7485, fs: 0.04, w: 0.08 }
];
/* 継続賞の「○年○月入会」「なまえ（さま）」 */
var F_KEIZOKU = [
  { key: "ny", ph: "入会：年（例 2023）", max: 4, short: true, al: "r", x: 0.365, y: 0.3275, fs: 0.04, w: 0.16 },
  { key: "nm", ph: "月",                  max: 2, short: true, x: 0.458, y: 0.3275, fs: 0.04, w: 0.08 },
  { key: "name", ph: "なまえ", max: 10, al: "r", x: 0.699, y: 0.390, fs: 0.07, w: 0.46 }
];

var CARDS = [
  /* バーナム ピアノ教本 */
  { id: "burnham_piano1", title: "バーナム ピアノ教本", yomi: "ばーなむ ぴあのきょうほん", vol: "1" },
  { id: "burnham_piano2", title: "バーナム ピアノ教本", yomi: "ばーなむ ぴあのきょうほん", vol: "2" },
  { id: "burnham_piano3", title: "バーナム ピアノ教本", yomi: "ばーなむ ぴあのきょうほん", vol: "3" },
  { id: "burnham_piano4", title: "バーナム ピアノ教本", yomi: "ばーなむ ぴあのきょうほん", vol: "4" },
  { id: "burnham_piano5", title: "バーナム ピアノ教本", yomi: "ばーなむ ぴあのきょうほん", vol: "5" },
  { id: "burnham_piano6", title: "バーナム ピアノ教本", yomi: "ばーなむ ぴあのきょうほん", vol: "6" },

  /* バーナム ドリル */
  { id: "burnham_drill1", title: "バーナム ドリル", yomi: "ばーなむ どりる", vol: "1" },
  { id: "burnham_drill2", title: "バーナム ドリル", yomi: "ばーなむ どりる", vol: "2" },
  { id: "burnham_drill3", title: "バーナム ドリル", yomi: "ばーなむ どりる", vol: "3" },

  /* バーナム ピアノテクニック（ミニブック → 導入書 → 1〜4巻 → 全調の練習） */
  { id: "burnham_tech_mini",  title: "バーナム ピアノテクニック", yomi: "ばーなむ ぴあのてくにっく", vol: "ミニブック", order: -2 },
  { id: "burnham_tech_intro", title: "バーナム ピアノテクニック", yomi: "ばーなむ ぴあのてくにっく", vol: "導入書",     order: -1 },
  { id: "burnham_tech1",      title: "バーナム ピアノテクニック", yomi: "ばーなむ ぴあのてくにっく", vol: "1" },
  { id: "burnham_tech2",      title: "バーナム ピアノテクニック", yomi: "ばーなむ ぴあのてくにっく", vol: "2" },
  { id: "burnham_tech3",      title: "バーナム ピアノテクニック", yomi: "ばーなむ ぴあのてくにっく", vol: "3" },
  { id: "burnham_tech4",      title: "バーナム ピアノテクニック", yomi: "ばーなむ ぴあのてくにっく", vol: "4" },
  { id: "burnham_tech_allkeys", title: "バーナム ピアノテクニック", yomi: "ばーなむ ぴあのてくにっく", vol: "全調の練習", order: 5 },

  /* バイエル・チェルニー */
  { id: "beyer_czerny1", title: "バイエル・チェルニー", yomi: "ばいえる ちぇるにー", vol: "1" },
  { id: "beyer_czerny2", title: "バイエル・チェルニー", yomi: "ばいえる ちぇるにー", vol: "2" },

  /* ソルフェージュドリル（幼児版 → 導入編1 → 導入編2） */
  { id: "solfege_youji",  title: "ソルフェージュドリル", yomi: "そるふぇーじゅどりる", vol: "幼児版",   order: 0 },
  { id: "solfege_intro1", title: "ソルフェージュドリル", yomi: "そるふぇーじゅどりる", vol: "導入編 1", order: 1 },
  { id: "solfege_intro2", title: "ソルフェージュドリル", yomi: "そるふぇーじゅどりる", vol: "導入編 2", order: 2 },

  /* 継続賞（1年だけ 文章が ちがう。2年以上は 数字を 入れる。2けたまで（例 12） */
  { id: "keizoku_1", title: "継続賞", yomi: "けいぞくしょう", vol: "1年", order: 1, color: "#333333",
    fields: F_KEIZOKU.concat(F_DATE) },
  { id: "keizoku_n", title: "継続賞", yomi: "けいぞくしょう", vol: "2年以上", order: 2, color: "#333333",
    fields: [
      { key: "num", ph: "何年（2〜99）", max: 2, short: true, al: "r", x: 0.332, y: 0.235, fs: 0.1005, w: 0.22, fw: 700, kaku: true },
      { key: "num", al: "r", x: 0.419, y: 0.479, fs: 0.042, w: 0.10, fw: 500, kaku: true }
    ].concat(F_KEIZOKU, F_DATE) },

  /* ふよみ イベント賞状（角丸カードサイズ版：背景が うすい水色） */
  { id: "fuyomi_event", title: "ふよみ イベント賞状", yomi: "ふよみ いべんとしょうじょう", color: "#5b4636",
    fields: [
      { key: "shou", ph: "リボンの文字（例：がんばり賞）", max: 12, x: 0.481, y: 0.212, fs: 0.082, w: 0.46, spread: true },
      { key: "name", ph: "なまえ", max: 10, al: "r", x: 0.599, y: 0.370, fs: 0.07, w: 0.40 },
      { key: "year", ph: "何年（例 2026）", max: 4, short: true, x: 0.554, y: 0.4695, fs: 0.05, w: 0.20 },
      { key: "dy", ph: "日付：年（例 2026）", max: 4, short: true, al: "r", x: 0.558, y: 0.7455, fs: 0.04, w: 0.16 },
      { key: "dm", ph: "月",                  max: 2, short: true, x: 0.640, y: 0.7455, fs: 0.04, w: 0.08 },
      { key: "dd", ph: "日",                  max: 2, short: true, x: 0.746, y: 0.7455, fs: 0.04, w: 0.08 }
    ] },

  /* 巻のないもの */
  { id: "tanki_beyer", title: "短期修了バイエル教本", yomi: "たんきしゅうりょう ばいえるきょうほん" },

  /* テキスト修了台紙（A4。名前・日付なし。表紙は 共通、中身は 1枚用／2枚用） */
  { id: "ayumi_in1", title: "テキスト修了台紙 1枚用", yomi: "てきすとしゅうりょうだいし 1まいよう",
    sheet: "a4", cover: "card_ayumi_front.png", inner: "card_ayumi_in1.png" },
  { id: "ayumi_in2", title: "テキスト修了台紙 2枚用", yomi: "てきすとしゅうりょうだいし 2まいよう",
    sheet: "a4", cover: "card_ayumi_front.png", inner: "card_ayumi_in2.png" },

  /* 継続賞カードの台紙（A4。表紙は 共通） */
  { id: "ayumi_keizoku", title: "継続賞カード台紙", yomi: "けいぞくしょうかーどだいし",
    sheet: "a4", cover: "card_ayumi_front.png", inner: "card_keizoku.png" },

  /* ふよみチャレンジ台紙（A4。表紙は 共通、中身は 1枚用／2枚用） */
  { id: "fuyomi_in1", title: "ふよみチャレンジ台紙 1枚用", yomi: "ふよみちゃれんじだいし 1まいよう",
    sheet: "a4", cover: "card_fuyomi_front.png", inner: "card_fuyomi_in1.png" },
  { id: "fuyomi_in2", title: "ふよみチャレンジ台紙 2枚用", yomi: "ふよみちゃれんじだいし 2まいよう",
    sheet: "a4", cover: "card_fuyomi_front.png", inner: "card_fuyomi_in2.png" },
];
