// Strangereal ace flight records.
// lat/lon: degrees (north / east positive, west negative). Source: acecombat.wiki.gg (read 2026-11-10).
// approx: true  -> the wiki gives no usable coordinates; position estimated from its description.
// ACX: the game gives no mission dates (only Oct-Dec 2020) and the wiki has lat/lon for four places;
//      the rest were placed from the wiki's descriptions, then every point was hand-adjusted on the map (?edit), 2026-12-18.
// AC8: positions not on the wiki were read off the in-game Free Flight map (about +-2 deg), 2026-12-07.
// AC7 SP1-SP3: the DLC missions, flown between 13 and 14. Dates are from the wiki's pages on the places
//      (Artiglio Port, Anchorhead, Spring Sea), read 2026-12-19.
// AC6 09: the briefing gives 28°05'N 81°06'E, which is inland Yuktobania on the official map, so it keeps that
//      longitude and sits in the sea between Emmeria and Yuktobania.
// AC3D: dates and places from the wiki's mission list, positions read off the briefing maps (their grid lines and
//      terrain are clear) and hand-placed on map_lab/compare.html, 2026-12-19. Amber and Lambert Mountains are wide,
//      so they differ from AC3 on purpose. AC3's Sandbury Desert and St. Ark bay were moved
//      to these positions, and its Geofront to the small inlet just east of St. Ark.
// craftIs      -> what to call that aircraft when it is not the one on the package.
// alt: true     -> branch mission (not on the main route line).
// by / from     -> for a branch of several missions: the main mission flown instead, and the mission its line starts from.
// craft / shape  -> package (cover art) aircraft and the key of its silhouette in index.html.
window.GAMES = [
  {
    id: "zero", no: "ZERO", title: "ACE COMBAT ZERO", sub: "The Belkan War",
    ace: "CIPHER", unit: "ガルム隊 1番機「円卓の鬼神」", war: "ベルカ戦争", span: "1995", color: "#ff4466", craft: "F-15C", shape: "f15",
    missions: [
      { n: "01", t: "Glacial Skies", d: "1995.04.02", loc: "ヴァレー空軍基地", lat: 20.07, lon: -120.48 },
      { n: "02", t: "Annex", d: "1995.04.15", loc: "171号線(アルロン地方)", lat: 17.21, lon: -125.38 },
      { n: "03", t: "The Round Table", d: "1995.04.20", loc: "エリアB7R「円卓」", lat: 25.13, lon: -124.77 },
      { n: "04", t: "Juggernaut", d: "1995.04.24", loc: "フトゥーロ運河", lat: 16.56, lon: -128.1 },
      { n: "05", t: "Flicker of Hope", d: "1995.05.12", loc: "ソーリス・オルトゥス", lat: 18.54, lon: -123.09 },
      { n: "06", t: "Diapason", d: "1995.05.13", loc: "ウスティオ首都ディレクタス", lat: 19.44, lon: -121.22 },
      { n: "07", t: "Bastion", d: "1995.05.17", loc: "グラティサント要塞", lat: 19.5, lon: -128.22 },
      { n: "08", t: "Merlon", d: "1995.05.19", loc: "シェーン平原", lat: 22.82, lon: -131.7 },
      { n: "09", t: "Sword of Annihilation", d: "1995.05.23", loc: "タウブルグ丘陵(エクスキャリバー)", lat: 31.47, lon: -127.52 },
      { n: "10", t: "Mayhem", d: "1995.05.28", loc: "エリアB7R「円卓」", lat: 25.13, lon: -124.77 },
      { n: "11", t: "The Inferno", d: "1995.06.01", loc: "ホフヌング", lat: 27.67, lon: -121.79 },
      { n: "12", t: "The Stage of Apocalypse", d: "1995.06.06", loc: "バルトライヒ山脈", lat: 28.92, lon: -127.01 },
      { n: "13", t: "Lying in Deceit", d: "1995.06.13", loc: "シルム山", lat: 32.28, lon: -131.18 },
      { n: "14", t: "The Final Overture", d: "1995.06.20", loc: "アンファング", lat: 36.53, lon: -122.66 },
      { n: "15", t: "The Talon of Ruin", d: "1995.12.25", loc: "バルトライヒ山脈上空", lat: 28.93, lon: -127 },
      { n: "16", t: "The Demon of the Round Table", d: "1995.12.31", loc: "エリアB7R「円卓」", lat: 25.13, lon: -124.77 },
      { n: "17", t: "The Valley of Kings", d: "1995.12.31", loc: "アヴァロンダム", lat: 33.42, lon: -124.9 },
      { n: "18", t: "Zero", d: "1995.12.31", loc: "アヴァロンダム", lat: 33.42, lon: -124.9 }
    ]
  },
  {
    id: "ac3d", no: "3D", title: "ACE COMBAT 3D", sub: "Cross Rumble",
    ace: "PHOENIX", unit: "スカーフェイス隊 1番機", war: "ユージア大陸紛争", span: "1998", color: "#c8f542", craft: "F-22A", craftIs: "イメージ機", shape: "f22",
    missions: [
      { n: "01", t: "Gambit", d: "1998.03.20", loc: "トゥインクル諸島", lat: 10.64, lon: -73.86 },
      { n: "02", t: "Easy Money", d: "1998.03.31", loc: "ランバート山脈", lat: 22.82, lon: -61.01 },
      { n: "03", t: "City on Fire", d: "1998.04.05", loc: "アンカーヘッド湾", lat: 10.5, lon: -62.48 },
      { n: "04", t: "Tin Castle", d: "1998.04.14", loc: "アンバー山脈", lat: 14.84, lon: -55.89 },
      { n: "05", t: "Opera House", d: "1998.04.14", loc: "ガンター湾", lat: 3.57, lon: -53.3, alt: true },
      { n: "06", t: "Hunting Season", d: "1998.04.29", loc: "ペイトン海峡", lat: 2.81, lon: -17.55 },
      { n: "07", t: "Midnight Assassin", d: "1998.05.10", loc: "メリトン高地", lat: 22, lon: -48.99 },
      { n: "08", t: "Rising High", d: "1998.05.22", loc: "アンバー山脈", lat: 14.84, lon: -55.89 },
      { n: "09", t: "Acid Rain", d: "1998.05.22", loc: "アンカーヘッド湾", lat: 10.5, lon: -62.48, alt: true },
      { n: "10", t: "Cuckoo's Nest", d: "1998.06.01", loc: "チョピンブルグ", lat: 1.16, lon: -41.63 },
      { n: "11", t: "Groupies", d: "1998.06.22", loc: "ランバート山脈", lat: 22.82, lon: -61.01 },
      { n: "12", t: "Seagull", d: "1998.07.07", loc: "スカリー諸島", lat: -17.5, lon: -51.9 },
      { n: "13", t: "One Night Stand", d: "1998.07.18", loc: "シールズブリッジ峡谷", lat: -14.08, lon: -33.06 },
      { n: "14", t: "Green Bird", d: "1998.07.21", loc: "スクフィールズ沖", lat: -7.92, lon: -21.07 },
      { n: "15", t: "St. Elmo's Fire", d: "1998.08.03", loc: "ペイトン海峡", lat: 2.81, lon: -17.55 },
      { n: "16", t: "Visiting Hours", d: "1998.08.16", loc: "ロッキー島", lat: 6.03, lon: -5.55 },
      { n: "17", t: "Toy Box", d: "1998.08.30", loc: "コモナ諸島", lat: -17.43, lon: -16.57 },
      { n: "18", t: "Cavalry", d: "1998.08.04", loc: "サンドベリー砂漠", lat: 18.54, lon: -41.48, alt: true, by: "15", from: "14" },
      { n: "19", t: "El Dorado", d: "1998.08.13", loc: "フェイスパーク峡谷", lat: 13.19, lon: -23.05, alt: true, by: "16", from: "18" },
      { n: "20", t: "Final Countdown", d: "1998.08.30", loc: "スナイダーズトップ", lat: 27.51, lon: -29.82, alt: true, by: "17", from: "19" },
      { n: "21", t: "Kingpin", d: "1998.09.07", loc: "セントアーク", lat: 29.49, lon: -19.08 },
      { n: "22", t: "Last Resort", d: "1998.09.07", loc: "セントアーク", lat: 29.49, lon: -19.08 },
      { n: "23", t: "Fighter's Honor", d: "1998.09.18", loc: "ノースポイント(イントレランス要塞)", lat: 30.86, lon: -8.77 }
    ]
  },
  {
    id: "ac04", no: "04", title: "ACE COMBAT 04", sub: "Shattered Skies",
    ace: "MOBIUS 1", unit: "ISAF 第118戦術航空隊", war: "大陸戦争", span: "2004 – 2005", color: "#4db8ff", craft: "F-22A", shape: "f22",
    missions: [
      { n: "01", t: "Sitting Duck", d: "2004.09.19", loc: "ニューフィールド島", lat: 24.27, lon: -9.16 },
      { n: "02", t: "Imminent Threat", d: "2004.10.05", loc: "リグリー空軍基地", lat: 16.89, lon: -15.27 },
      { n: "03", t: "The Northern Eye", d: "2004.10.10", loc: "シェズナ山", lat: 33.96, lon: -23.18 },
      { n: "04", t: "Blockade", d: "2004.11.07", loc: "コンベース港 北西空域", lat: 6.18, lon: -20.53 },
      { n: "05", t: "Lifeline", d: "2004.11.19", loc: "石油化学コンビナート", lat: 4.95, lon: -17.03 },
      { n: "06", t: "Invincible Fleet", d: "2004.11.23", loc: "コンベース港", lat: 2.41, lon: -18.46 },
      { n: "07", t: "Deep Strike", d: "2004.12.16", loc: "フェイスパーク", lat: 15.09, lon: -22.99 },
      { n: "08", t: "Shattered Skies", d: "2004.12.31", loc: "コモナ諸島", lat: -17.43, lon: -16.57 },
      { n: "09", t: "Operation Bunker Shot", d: "2005.01.24", loc: "ハレ/クラウン/カランダ海岸", lat: -10.9, lon: -27.41 },
      { n: "10", t: "Tango Line", d: "2005.02.28", loc: "イスタス要塞", lat: -8.72, lon: -31.62 },
      { n: "11", t: "Escort", d: "2005.03.14", loc: "チョピンブルグ北方", lat: 3.87, lon: -41.99 },
      { n: "12", t: "Stonehenge Offensive", d: "2005.04.02", loc: "ハッティーズ砂漠(ストーンヘンジ)", lat: 9.35, lon: -49.49 },
      { n: "13", t: "Safe Return", d: "2005.05.07", loc: "ノーム幽谷", lat: 15.44, lon: -46.33 },
      { n: "14", t: "Breaking Arrows", d: "2005.06.18", loc: "アイスクリーク", lat: 34.57, lon: -30.87 },
      { n: "15", t: "Emancipation", d: "2005.07.10", loc: "サンサルバシオン", lat: 18.7, lon: -51.0 },
      { n: "16", t: "Whiskey Corridor", d: "2005.08.15", loc: "ウィスキー回廊", lat: 22.7, lon: -64.83 },
      { n: "17", t: "Siege of Farbanti", d: "2005.09.19", loc: "エルジア首都ファーバンティ", lat: 20.65, lon: -76.92 },
      { n: "18", t: "Megalith", d: "2005.09.26", loc: "トゥインクル諸島(メガリス)", lat: 12.69, lon: -74.56 }
    ]
  },
  {
    id: "ac5", no: "5", title: "ACE COMBAT 5", sub: "The Unsung War",
    ace: "BLAZE", unit: "ウォードッグ隊 → ラーズグリーズ隊", war: "環太平洋戦争", span: "2010", color: "#ffd24d", craft: "F-14A", shape: "f14",
    missions: [
      { n: "01", t: "Shorebirds", d: "2010.09.24", loc: "ランダース岬", lat: 4.7, lon: 156.01 },
      { n: "02", t: "Open War", d: "2010.09.27", loc: "サンド島", lat: 8.78, lon: 146.65 },
      { n: "03", t: "Narrow Margin", d: "2010.09.27", loc: "セントヒューレット軍港", lat: 9.67, lon: -176.87 },
      { n: "04", t: "First Flight", d: "2010.09.27", loc: "サンド島", lat: 8.78, lon: 146.65 },
      { n: "05", t: "Rendezvous", d: "2010.09.30", loc: "イーグリン海峡", lat: 17.65, lon: -164.98 },
      { n: "06", t: "White Bird (Part I)", d: "2010.10.03", loc: "バセット国際宇宙基地", lat: -2.66, lon: 172.98 },
      { n: "07", t: "Front Line", d: "2010.10.04", loc: "サンド島", lat: 8.78, lon: 146.65 },
      { n: "08", t: "Handful of Hope", d: "2010.10.22", loc: "アカーソン丘陵", lat: 8.66, lon: 172 },
      { n: "09", t: "Lit Fuse", d: "2010.10.31", loc: "バストーク半島", lat: -5.47, lon: 124.44 },
      { n: "10", t: "Blind Spot", d: "2010.11.02", loc: "ドレスデネ", lat: 0.08, lon: 117.98 },
      { n: "11A", t: "Chain Reaction", d: "2010.11.04", loc: "アピート国際空港", lat: -4.28, lon: -136.46 },
      { n: "11B", t: "Reprisal", d: "2010.11.04", loc: "バーナ学園都市", lat: -10.75, lon: -124.73, alt: true },
      { n: "12A", t: "Powder Keg", d: "2010.11.07", loc: "ドゥガ", lat: -2.09, lon: 108.25 },
      { n: "12B", t: "Four Horsemen", d: "2010.11.07", loc: "ソーンツァ", lat: 7.98, lon: 112.75, alt: true },
      { n: "13", t: "Demons of Razgriz", d: "2010.11.14", loc: "ラーズグリーズ海峡", lat: 58.06, lon: 97.73 },
      { n: "14", t: "Ice Cage", d: "2010.11.17", loc: "グルビナ", lat: 13.41, lon: 103.88 },
      { n: "15", t: "White Noise", d: "2010.11.18", loc: "グルビナ", lat: 13.41, lon: 103.88 },
      { n: "16A", t: "Desert Arrow", d: "2010.11.25", loc: "ジラーチ砂漠(北)", lat: 9.05, lon: 92.9 },
      { n: "16B", t: "Desert Lightning", d: "2010.11.25", loc: "ジラーチ砂漠(南)", lat: 8.35, lon: 92.88, alt: true },
      { n: "17", t: "Journey Home", d: "2010.11.29", loc: "ノヴェンバー市", lat: -3.42, lon: -172.24 },
      { n: "18", t: "Fortress", d: "2010.12.06", loc: "クルイーク要塞", lat: 23.54, lon: 86.71 },
      { n: "18+", t: "8492", d: "2010.12.06", loc: "ウラジミール山脈", lat: 23.34, lon: 92.35 },
      { n: "19", t: "Final Option", d: "2010.12.07", loc: "ソーロ諸島(サンド島北方)", lat: 38.66, lon: 154.9 },
      { n: "20", t: "Ancient Walls", d: "2010.12.09", loc: "シュティーア城", lat: 29.73, lon: -129.12 },
      { n: "21", t: "Solitaire", d: "2010.12.10", loc: "シルム山", lat: 32.28, lon: -131.18 },
      { n: "22", t: "Closure", d: "2010.12.12", loc: "シルム山", lat: 32.28, lon: -131.18 },
      { n: "23", t: "Ghosts of Razgriz", d: "2010.12.16", loc: "パヤヴリェーニエ峡谷", lat: 30.21, lon: 96.22 },
      { n: "24", t: "White Bird (Part II)", d: "2010.12.19", loc: "セレス海上空(アークバード)", lat: 30.99, lon: 147.09 },
      { n: "25", t: "Heartbreak One", d: "2010.12.22", loc: "ポベーダ半島", lat: 25.3, lon: 113.49 },
      { n: "26", t: "Sea of Chaos", d: "2010.12.29", loc: "セレス海", lat: 30.99, lon: 147.1 },
      { n: "27", t: "ACES", d: "2010.12.30", loc: "スーデントール", lat: 26.59, lon: -125.37 },
      { n: "27+", t: "The Unsung War", d: "2010.12.31", loc: "オーシア首都オーレッド", lat: 3.87, lon: -125.05 }
    ]
  },
  {
    id: "ac6", no: "6", title: "ACE COMBAT 6", sub: "Fires of Liberation",
    ace: "TALISMAN", unit: "エメリア空軍 ガルーダ隊 1番機", war: "エメリア・エストバキア戦争", span: "2015 – 2016", color: "#ff8a3d", craft: "F-15E", shape: "f15",
    missions: [
      { n: "01", t: "Invasion of Gracemeria", d: "2015.08.30", loc: "エメリア首都グレースメリア", lat: 47.97, lon: 95.92 },
      { n: "02", t: "Vitoze Aerial Defense", d: "2015.11.24", loc: "ケセド島 ヴィトーツェ", lat: 38.33, lon: 26.84 },
      { n: "03", t: "Sipli Field", d: "2015.11.27", loc: "ケセド島 シプリ高原", lat: 45.46, lon: 34.63 },
      { n: "04", t: "Bartolomeo Fortress", d: "2015.12.27", loc: "マルチェロ山脈(バルトロメオ要塞)", lat: 48.81, lon: 39.33 },
      { n: "05", t: "Anea Landing", d: "2016.01.26", loc: "ラルゴムビーチ(オルタラ近郊)", lat: 40.92, lon: 51.13 },
      { n: "06", t: "Siege on Silvat", d: "2016.02.07", loc: "ロウリンズ平原 シルワート", lat: 44.25, lon: 61.66 },
      { n: "07", t: "Selumna Peak", d: "2016.02.12", loc: "セルムナ連峰", lat: 50.24, lon: 69.93 },
      { n: "08", t: "San Loma Assault", d: "2016.02.15", loc: "サン・ロマ", lat: 45.4, lon: 78.84 },
      { n: "09", t: "Heavy Command Cruiser", d: "2016.02.20", loc: "フスクム海 グラバ諸島", lat: 40.3, lon: 81.1, approx: true },
      { n: "10", t: "Ragno Fortress", d: "2016.03.06", loc: "グラジオ渓谷(ラグノ要塞)", lat: 53.39, lon: 88.54 },
      { n: "11", t: "The Moloch Desert", d: "2016.03.25", loc: "モロク砂漠", lat: 51.16, lon: 90.91 },
      { n: "12", t: "Weapons of Mass Destruction", d: "2016.03.26", loc: "アルマ川", lat: 50.98, lon: 94.75 },
      { n: "13", t: "The Liberation of Gracemeria", d: "2016.03.31", loc: "エメリア首都グレースメリア", lat: 47.97, lon: 95.92 },
      { n: "14", t: "Gracemeria Patrol", d: "2016.03.31", loc: "エメリア首都グレースメリア", lat: 47.97, lon: 95.92 },
      { n: "15", t: "Chandelier", d: "2016.04.01", loc: "ソーン島(シャンデリア)", lat: 60.49, lon: 102.31 }
    ]
  },
  {
    id: "ac7", no: "7", title: "ACE COMBAT 7", sub: "Skies Unknown",
    ace: "TRIGGER", unit: "メイジ隊 → スペア隊 → ストライダー隊", war: "灯台戦争", span: "2019", color: "#b78cff", craft: "F-22A", shape: "f22",
    missions: [
      { n: "01", t: "Charge Assault", d: "2019.05.15", loc: "フォートグレイス島", lat: -8.91, lon: -8.72 },
      { n: "02", t: "Charge the Enemy", d: "2019.05.17", loc: "スクフィールズ高原", lat: -7.46, lon: -28.84 },
      { n: "03", t: "Two-pronged Strategy", d: "2019.05.30", loc: "チョピンブルグ", lat: -0.47, lon: -45.57 },
      { n: "04", t: "Rescue", d: "2019.06.06", loc: "ガンター湾(軌道エレベーター)", lat: 2.01, lon: -56.12 },
      { n: "05", t: "444", d: "2019.07.01", loc: "ザップランド(第444航空基地)", lat: -2.86, lon: -21.9 },
      { n: "06", t: "Long Day", d: "2019.07.04", loc: "ロカ・ロハ", lat: 2.4, lon: -30.56 },
      { n: "07", t: "First Contact", d: "2019.07.12", loc: "インシー渓谷", lat: 8.54, lon: -26.3 },
      { n: "08", t: "Pipeline Destruction", d: "2019.07.22", loc: "アルティーリョ港", lat: -3.37, lon: -41.39 },
      { n: "09", t: "Faceless Soldier", d: "2019.07.27", loc: "ワイアポロ山脈", lat: 15.14, lon: -24.85 },
      { n: "10", t: "Transfer Orders", d: "2019.08.05", loc: "ボルゴデレスト", lat: 12.94, lon: -14.58 },
      { n: "11", t: "Fleet Destruction", d: "2019.08.10", loc: "スナイダーズトップ", lat: 27.45, lon: -27.58 },
      { n: "12", t: "Stonehenge Defensive", d: "2019.08.19", loc: "ハッティーズ砂漠(ストーンヘンジ)", lat: 9.31, lon: -49.53 },
      { n: "13", t: "Bunker Buster", d: "2019.09.02", loc: "シエラプラタ", lat: 17.85, lon: -54.09 },
      { n: "SP1", t: "Unexpected Visitor", d: "2019.09.04", loc: "アルティーリョ港", lat: -3.37, lon: -41.39 },
      { n: "SP2", t: "Anchorhead Raid", d: "2019.09.10", loc: "アンカーヘッド", lat: 9.38, lon: -61.93 },
      { n: "SP3", t: "Ten Million Relief Plan", d: "2019.09.14", loc: "スプリング海 PX80443海域", lat: -1.42, lon: -81.63, approx: true },
      { n: "14", t: "Cape Rainy Assault", d: "2019.09.16", loc: "レイニー岬", lat: 29.52, lon: -61.95 },
      { n: "15", t: "Battle for Farbanti", d: "2019.09.19", loc: "エルジア首都ファーバンティ", lat: 20.65, lon: -76.92 },
      { n: "16", t: "Last Hope", d: "2019.10.01", loc: "アンカーヘッド", lat: 10.52, lon: -61.93 },
      { n: "17", t: "Homeward", d: "2019.10.10", loc: "タイラー島", lat: -2.04, lon: -60.66 },
      { n: "18", t: "Lost Kingdom", d: "2019.10.24", loc: "シラージ城", lat: 12.76, lon: -56.63 },
      { n: "19", t: "Lighthouse", d: "2019.10.31", loc: "ガンター湾(軌道エレベーター)", lat: 2.01, lon: -56.12 },
      { n: "20", t: "Dark Blue", d: "2019.11.01", loc: "ガンター湾(軌道エレベーター)", lat: 2.01, lon: -56.12 }
    ]
  },
  {
    id: "acx", no: "X", title: "ACE COMBAT X", sub: "Skies of Deception",
    ace: "GRYPHUS 1", unit: "オーレリア空軍 グリフィス隊 1番機", war: "オーレリア戦争", span: "2020", color: "#ff7ad9", craft: "F-22A", shape: "f22",
    missions: [
      { n: "01", t: "Skies of Deception", d: "2020", loc: "オーブリー岬(オーブリー空軍基地)", lat: -43.71, lon: 176.37, approx: true },
      { n: "02", t: "Out of the Fire", d: "2020", loc: "プナ平原", lat: -46.92, lon: 177.91, approx: true },
      { n: "03A", t: "Prelude", d: "2020", loc: "パターソン港", lat: -50.48, lon: 176.98, approx: true },
      { n: "03B", t: "Captive City", d: "2020", loc: "パターソン港", lat: -50.48, lon: 176.98, approx: true, alt: true },
      { n: "04A", t: "Last Line of Defense", d: "2020", loc: "キングスヒル", lat: -49.19, lon: -179.86, approx: true },
      { n: "04B", t: "False Target", d: "2020", loc: "キングスヒル", lat: -49.19, lon: -179.86, approx: true, alt: true },
      { n: "05A", t: "Rolling Thunder", d: "2020", loc: "スタンド渓谷", lat: -50.34, lon: -173.41, approx: true },
      { n: "05B", t: "Pinned Down", d: "2020", loc: "スタンド渓谷", lat: -50.34, lon: -173.41, approx: true, alt: true },
      { n: "06A", t: "The Midnight Sun", d: "2020", loc: "ターミナス島", lat: -53.88, lon: -171.44 },
      { n: "06B", t: "Ice Bound", d: "2020", loc: "ターミナス島", lat: -53.88, lon: -171.44, alt: true },
      { n: "07A", t: "Standoff in the Skies I", d: "2020", loc: "サンタエルバ", lat: -49.29, lon: -167.51, approx: true },
      { n: "07B", t: "Standoff in the Skies II", d: "2020", loc: "サンタエルバ", lat: -49.29, lon: -167.51, approx: true, alt: true },
      { n: "07C", t: "Time Limit", d: "2020", loc: "サンタエルバ", lat: -49.29, lon: -167.51, approx: true, alt: true },
      { n: "08A", t: "Striking Point", d: "2020", loc: "カラナ平原", lat: -46.96, lon: -170.73, approx: true },
      { n: "08B", t: "The Wasteland", d: "2020", loc: "カラナ平原", lat: -46.96, lon: -170.73, approx: true, alt: true },
      { n: "09A", t: "Blitz", d: "2020", loc: "サチャナ空軍基地", lat: -45.45, lon: -168.24, approx: true },
      { n: "09B", t: "A Diversion", d: "2020", loc: "サチャナ空軍基地", lat: -45.45, lon: -168.24, approx: true, alt: true },
      { n: "10A", t: "Joint Operation", d: "2020", loc: "モンテブリーズ工業地帯", lat: -41.18, lon: -171.76, approx: true },
      { n: "10B", t: "Break In", d: "2020", loc: "モンテブリーズ工業地帯", lat: -41.18, lon: -171.76, approx: true, alt: true },
      { n: "11A", t: "In Pursuit I", d: "2020", loc: "ネベラ山", lat: -41.64, lon: -168.67, approx: true },
      { n: "11B", t: "In Pursuit II", d: "2020", loc: "ネベラ山", lat: -41.64, lon: -168.67, approx: true, alt: true },
      { n: "12A", t: "Gaiuss Tower", d: "2020.12", loc: "首都グリスウォール", lat: -39.81, lon: -163.88 },
      { n: "12B", t: "Atmos Ring", d: "2020.12", loc: "首都グリスウォール", lat: -39.81, lon: -163.88, alt: true },
      { n: "12C", t: "Wild Card", d: "2020.12", loc: "首都グリスウォール", lat: -39.81, lon: -163.88, alt: true },
      { n: "13A", t: "Alect Squadron", d: "2020.12", loc: "ダナーン海峡", lat: -40.44, lon: -157.42, approx: true },
      { n: "13B", t: "Armada", d: "2020.12", loc: "ダナーン海峡", lat: -40.44, lon: -157.42, approx: true, alt: true },
      { n: "14A", t: "Fire Storm", d: "2020.12", loc: "コバルト洞窟", lat: -45.51, lon: -158.33 },
      { n: "14B", t: "Offline", d: "2020.12", loc: "コバルト洞窟", lat: -45.51, lon: -158.33, alt: true },
      { n: "15A", t: "End of Deception I", d: "2020.12", loc: "セントリー島(アーケロン要塞)", lat: -46.19, lon: -153.2 },
      { n: "15B", t: "End of Deception II", d: "2020.12", loc: "セントリー島(アーケロン要塞)", lat: -46.19, lon: -153.2, alt: true }
    ]
  },
  {
    id: "ac8", no: "8", title: "ACE COMBAT 8", sub: "Wings of Theve",
    ace: "REX", unit: "空母エンデュランス所属", war: "FCU 対 ソトア", span: "2029 – 2030", color: "#5dffb0", craft: "F/A-18E", shape: "f18",
    missions: [
      { n: "PR", t: "Wings of Theve", d: "2029.10.31", loc: "Straits of Adea(アデア海峡)", lat: 26.1, lon: -47.2 },
      { n: "01", t: "Jokers Wild", d: "2029.11.01", loc: "サンサルバシオン北岸", lat: 25.6, lon: -54.0 },
      { n: "02", t: "Nomad", d: "2029.11.01", loc: "Deltheim Port", lat: 22.44, lon: -52.39 },
      { n: "03", t: "Purple Magic Takes Flight", d: "2029.11.05", loc: "White Valley Base", lat: 33.28, lon: -35.24 },
      { n: "04", t: "The Fall of the Numbered Fleets", d: "2029.11.12", loc: "ニューフィールド島", lat: 24.27, lon: -9.16 },
      { n: "05", t: "Retaking of Theve", d: "2029.11.29", loc: "FCU首都シーヴ", lat: 21.65, lon: -32.45 },
      { n: "06", t: "Attack on the Drinwich Airfield", d: "2029.12.06", loc: "リグリー山脈", lat: 17.99, lon: -18.53 },
      { n: "07", t: "A Lifeline in the Desert", d: "2029.12.09", loc: "フェイスパーク峡谷", lat: 15.09, lon: -22.99 },
      { n: "08", t: "Retaking of Theve II", d: "2029.12.24", loc: "FCU首都シーヴ", lat: 21.65, lon: -32.45 },
      { n: "09", t: "The Land Battleship Blockade", d: "2029.12.26", loc: "FCU首都シーヴ", lat: 21.65, lon: -32.45 },
      { n: "10", t: "Over the Rainband", d: "2029.12.31", loc: "ニューフィールド島近海", lat: 24.27, lon: -9.16 },
      { n: "11", t: "Maximum Payload", d: "2030.01.04", loc: "ロッキー島沖", lat: 5.7, lon: 2.4 },
      { n: "12", t: "An Island in Darkness", d: "2030.01.04", loc: "フォートグレイス島", lat: -8.91, lon: -8.72 },
      { n: "13", t: "The People of the Lost Country", d: "2030.01.11", loc: "Rio Bajo(南ワイアポロ)", lat: 3.73, lon: -34.3 },
      { n: "14", t: "Two on the Run", d: "2030.01.12", loc: "Rio Bajo(南ワイアポロ)", lat: 3.73, lon: -34.3 },
      { n: "15", t: "Wings of Wax", d: "2030.01.28", loc: "スプリング海", lat: -11.09, lon: -46.17 },
      { n: "16", t: "Singer", d: "2030.01.28", loc: "セラタプラ", lat: 2.01, lon: -56.12 },
      { n: "17", t: "Land Battleship No. 3", d: "2030.01.29", loc: "ワイアポロ山脈", lat: 12.78, lon: -26.06 },
      { n: "18", t: "Moonlight and Shadows", d: "2030.01.29", loc: "コモナ宇宙基地", lat: -17.43, lon: -16.57 },
      { n: "19", t: "Clearing the Lighthouse", d: "2030.01.31", loc: "セラタプラ", lat: 2.01, lon: -56.12 },
      { n: "20", t: "Escort Orbiter", d: "2030.02.04", loc: "スプリング海", lat: -11.09, lon: -46.17 },
      { n: "21", t: "The Star-Bound Bird", d: "2030.02.08", loc: "コモナ宇宙基地", lat: -17.43, lon: -16.57 },
      { n: "22", t: "Pursuing the HSCA", d: "2030.02.10", loc: "オーラム海", lat: -0.07, lon: 20.65 },
      { n: "23", t: "The Destruction of Expo City", d: "2030.02.22", loc: "エキスポシティ", lat: 9.76, lon: -17.68 },
      { n: "24", t: "The Battle of Rocky Island, Day 1", d: "2030.03.15", loc: "ロッキー島北部", lat: 6.03, lon: -5.55 },
      { n: "25", t: "The Battle of Rocky Island, Day 2", d: "2030.03.16", loc: "ロッキー島北部", lat: 6.03, lon: -5.55 },
      { n: "26", t: "Crossing Fleets", d: "2030.03.24", loc: "Cima Island(オーラム海)", lat: 6.02, lon: 15.0 },
      { n: "27", t: "Fatsia, The Ocean Fortress", d: "2030.04.01", loc: "メガフロート Fatsia(ソトア西岸沖)", lat: -0.07, lon: 20.65 },
      { n: "28", t: "A Thousand Points of Light", d: "2030.04.01", loc: "Cima Island(オーラム海)", lat: 6.02, lon: 15.0 },
      { n: "29", t: "Selene", d: "2030.04.01", loc: "FCU首都シーヴ", lat: 21.65, lon: -32.45 },
      { n: "30", t: "Song of Wings", d: "2030.04.01", loc: "ニューフィールド島", lat: 24.27, lon: -9.16 }
    ]
  }
];

// ACE COMBAT 3 electrosphere (Japanese version): a hidden page (index.html?electrosphere).
// All five routes are here; one of them is also in GAMES (see the end of the file). Mission list: acecombat.wiki.gg "Missions (Japan)" (read 2026-12-18).
// Places that the other games already have keep those positions; the rest were read off the briefing
// images and hand-placed with ?electrosphere&edit (2026-12-18). North Point and the open sea east of
// Usea have nothing more to go on and stay where they were first put.
window.ELECTRO = (() => {
  // [name, lat, lon, fixed]: fixed = the same place in another game, whose position is used as is
  const L = {
    expo: ["エキスポシティ", 9.76, -17.68, 1], waia: ["ワイアポロ山脈", 12.78, -26.06, 1], chopin: ["チョピンブルグ", -0.47, -45.57, 1],
    rocky: ["ロッキー島", 6.03, -5.55, 1], hatties: ["ハッティーズ渓谷(ストーンヘンジ付近)", 9.31, -49.53, 1], axel: ["アクセル湾", -1.27, -53.83],
    lambert: ["ランバート山脈", 28.04, -65.23], white: ["ホワイトバレー", 33.28, -35.24, 1], comona: ["コモナ諸島", -17.43, -16.57, 1],
    sandbury: ["サンドベリー砂漠", 18.54, -41.48, 1], edwards: ["ポートエドワーズ", 21.2, -21.31], north: ["ノースポイント", 30.5, -6.5],
    scofield: ["スクフィールズ高原", -7.46, -28.84, 1], amber: ["アンバー山脈", 22.38, -57.68], petrol: ["ペトロール海岸", 21.19, -10.27],
    eusian: ["ユージア東方の海上", 14, -2], stark: ["ジオフロント(セントアーク)", 29.45, -18.8], gulf: ["セントアーク湾", 29.49, -19.08, 1],
    mega: ["メガフロート(ロッキー島沖)", 5.42, -1.49], space: ["大気圏外(コモナ上空)", -16.01, -12.99]
  };
  const M = {
    "01": ["Awakening", "expo"], "02": ["Bravado", "waia"], "03": ["Enter Dision", "chopin"], "04": ["Paper Tiger", "rocky"],
    "05": ["Broken Truce", "waia"], "06": ["Ghosts of the Past", "hatties"], "07": ["No Clearance", "expo"], "08": ["Fragile Cargo", "axel"],
    "09": ["Scylla and Charybdis", "lambert"], "10": ["Fates Intertwined", "white"], "11": ["Reaching for Stars", "comona"],
    "12": ["One-Way Ticket", "sandbury"], "13": ["Bug Hunt", "chopin"], "14": ["Pawns in the Game", "expo"], "15": ["Damage Control", "edwards"],
    "16": ["Broken Wings", "north"], "17": ["Sphyrna", "expo"], "18": ["A Canopy of Stars", "expo"], "19": ["Soldier of Fortune", "waia"],
    "20": ["Megafloat", "rocky"], "21": ["Target Acquisition", "expo"], "22": ["Partners", "scofield"], "23": ["Tainted Peace", "lambert"],
    "24": ["Stratosphere", "white"], "25": ["Welcoming Committee", "comona"], "26": ["Technology Transfer", "comona"],
    "27": ["Claustrophobia", "amber"], "28": ["Dilemma", "petrol"], "29": ["Betrayal", "eusian"], "30": ["Heart of the Serpent", "eusian"],
    "31": ["Geofront Attack", "stark"], "32": ["Casualties of War", "edwards"], "33": ["Geopelia", "edwards"], "34": ["The Orientation", "edwards"],
    "35": ["Liquidation", "mega"], "36": ["Archnemesis", "expo"], "37": ["Memory Error", "rocky"], "38": ["Electrosphere", "rocky"],
    "39": ["Power for Life", "white"], "40": ["Guardian Angel", "comona"], "41": ["Zero Gravity", "space"], "42": ["The Prize", "eusian"],
    "43": ["Utopian Dreams", "white"], "44": ["Reality Distortion", "expo"], "45": ["Counterrevolution", "eusian"], "46": ["Pursuit", "stark"],
    "47": ["Self Awareness", "edwards"], "48": ["Resistance", "edwards"], "49": ["Radio Silence", "gulf"], "50": ["Revenge", "gulf"],
    "51": ["Tunnel Vision", "stark"], "52": ["Sole Survivor", "stark"]
  };
  const run = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i).padStart(2, "0"));
  const start = run(1, 9), gr = run(1, 4).concat(run(19, 28)), neu = start.concat(run(39, 43));
  // label = menu heading; every route flies as NEMO. N / G: reached through Neucom / General
  const ROUTES = [
    ["upeo", "UPEO", "UPEO", "UPEO エンド", "#2a7fd4", start.concat(run(10, 18))],
    ["neucom", "NEUCOM", "ニューコム", "ニューコム エンド", "#d08a10", neu.concat(run(48, 52))],
    ["ouro2", "OUROBOROS N", "ウロボロス", "ウロボロス エンド(ニューコム経由)", "#2f9e5e", neu.concat(run(44, 47))],
    ["general", "GENERAL", "ゼネラル", "ゼネラル エンド", "#d23c2c", gr.concat(run(29, 33))],
    ["ouro1", "OUROBOROS G", "ウロボロス", "ウロボロス エンド(ゼネラル経由)", "#8a4fd0", gr.concat(run(34, 38))]
  ];
  // colours are mid-tone so they read on both the black land and the off-white sea of the AC3 map
  return ROUTES.map(([key, label, side, end, color, ns], i) => ({
    id: "ac3-" + key, no: String(i + 1), label, title: "ACE COMBAT 3", sub: "electrosphere — " + end,
    ace: "NEMO", unit: side + " 側で戦い抜いたシミュレーション", war: end, span: "2040", color, craft: "R-101 デルフィナス #1", shape: "r101",
    missions: ns.map((n) => { const [t, k] = M[n], [loc, lat, lon, fixed] = L[k]; return fixed ? { n, t, d: "2040", loc, lat, lon, fixed: true } : { n, t, d: "2040", loc, lat, lon, approx: true }; })
  }));
})();

// The longest of the five routes also stands for ACE COMBAT 3 on the main page and in the distance race.
// It is built from the hidden page's route, so a place moved there moves here too.
window.GAMES.push((({ missions, craft, shape }) => ({
  id: "ac3", no: "3", title: "ACE COMBAT 3", sub: "electrosphere<br>5つの結末のうち、いちばん長くなったルート",
  ace: "NEMO", unit: "UPEO → ニューコム → ウロボロス", war: "企業間戦争", span: "2040", color: "#ece5d8", craft, craftIs: "象徴の機体", shape,
  missions: missions.map((m) => ({ ...m }))
}))(window.ELECTRO.find((g) => g.id === "ac3-ouro2")));

// ---------- the real world (index.html?real) ----------
// ACE COMBAT X2 JOINT ASSAULT: dates and places from acecombat.wiki.gg (read 2026-12-19). The wiki gives no coordinates:
// named places use their real position, the rest is a guess inside the stated region (approx).
// In single player only one mission of each Alpha / Bravo pair is flown. Safe Recovery Bravo leads to Spotlight
// and Alpha skips it, so the main route takes Bravo there. Multiplayer versions and SP01 / SP02 are left out.
window.REAL = [
  {
    id: "acx2", no: "X2", title: "ACE COMBAT X2", sub: "Joint Assault",
    ace: "ANTARES 1", unit: "マーティネズ・セキュリティー M42飛行中隊", war: "対ヴァラヒア戦", span: "2010 – 2011", color: "#ff7a6b", craft: "Su-37", craftIs: "エンディングの機体", shape: "su37", // the aircraft of the last cutscene; the cover shows an F-22A
    missions: [
      { n: "01", t: "Steel Axe", d: "2010.11.13", loc: "ミッドウェー島", lat: 28.21, lon: -177.37 },
      { n: "02", t: "Bird Hunt", d: "2010.11.15", loc: "東京", lat: 35.65, lon: 139.8 },
      { n: "03", t: "Red and Black - Alpha", d: "2010.11.29", loc: "伊豆諸島 新島", lat: 34.38, lon: 139.26 },
      { n: "04", t: "Red and Black - Bravo", d: "2010.11.29", loc: "房総半島", lat: 35.2, lon: 140.2, alt: true },
      { n: "05", t: "Capital Defense", d: "2010.12.01", loc: "東京", lat: 35.65, lon: 139.8 },
      { n: "06", t: "Desert Dawn", d: "2011.01.04", loc: "エジプト中部(ナイル川沿い)", lat: 28, lon: 30.8, approx: true },
      { n: "07", t: "Safe Recovery - Alpha", d: "2011.01.26", loc: "中東の油田地帯", lat: 25.3, lon: 49.4, approx: true, alt: true, by: "08", from: "06" },
      { n: "08", t: "Safe Recovery - Bravo", d: "2011.01.26", loc: "中東の市街地", lat: 26.3, lon: 50.1, approx: true },
      { n: "09", t: "Spotlight - Alpha", d: "2011.02.21", loc: "トルコ ダーダネルス海峡", lat: 40.2, lon: 26.4 },
      { n: "10", t: "Spotlight - Bravo", d: "2011.02.21", loc: "トルコ北部(モーラ妨害施設)", lat: 41, lon: 34.5, approx: true, alt: true },
      { n: "11", t: "Raging Sea", d: "2011.03.11", loc: "アドリア海", lat: 43, lon: 15.2, approx: true },
      { n: "12", t: "Nightwatch", d: "2011.03.21", loc: "ロンドン", lat: 51.5, lon: -0.1 },
      { n: "13", t: "Cyclops Slayer", d: "2011.04.02", loc: "セルビア・ルーマニア国境", lat: 44.65, lon: 22.2, approx: true },
      { n: "14", t: "Dragon Lair", d: "2011.04.08", loc: "ルーマニア中部", lat: 45.5, lon: 24.6, approx: true },
      { n: "15", t: "Grand Flight", d: "2011.04.14", loc: "トルコ北部", lat: 41, lon: 34.5, approx: true },
      { n: "16", t: "Blockade", d: "2011.04.30", loc: "トルコ ダーダネルス海峡", lat: 40.2, lon: 26.4 },
      { n: "17", t: "Sanctify", d: "2011.05.06", loc: "中央アジア(旧ソ連の核ミサイルサイロ)", lat: 46, lon: 66, approx: true },
      { n: "18", t: "Alarm Clock", d: "2011.06.10", loc: "ミッドウェー島", lat: 28.21, lon: -177.37 },
      { n: "19", t: "Desert Gust", d: "2011.06.20", loc: "ネバダ州南部", lat: 37, lon: -115.8, approx: true },
      { n: "20", t: "Ghost Hunt", d: "2011.06.20", loc: "タホ湖", lat: 39.1, lon: -120.03 },
      { n: "21", t: "Reprisal", d: "2011.06.22", loc: "サンフランシスコ", lat: 37.8, lon: -122.42 }
    ]
  },
  {
    id: "acah", no: "AH", title: "ACE COMBAT AH", sub: "Assault Horizon",
    ace: "BISHOP", unit: "第108任務部隊 ウォーウルフ隊 1番機", war: "対SRN・新ロシア連邦", span: "2015 – 2016", color: "#4db8ff", craft: "F-22A", craftIs: "部隊表の機体", shape: "f22",
    // Only Bishop's own flights are main; the dream and the missions flown as other characters are branches.
    // A branch whose from is itself (or a mission at the same place) gets no line.
    missions: [
      { n: "01", t: "Nightmare", d: "夢の中", loc: "マイアミ", lat: 25.77, lon: -80.19, alt: true, by: "02", from: "01" },
      { n: "序", t: "Shockwave", d: "2015.12.21", loc: "東アフリカ(ヘリの銃手)", lat: 4, lon: 43.5, approx: true, alt: true, by: "02", from: "02" },
      { n: "02", t: "Inferno", d: "2015.12.21", loc: "東アフリカ", lat: 4, lon: 43.5, approx: true },
      { n: "03", t: "Red Moon", d: "2015.12.22", loc: "東アフリカの町(攻撃ヘリ)", lat: 1.7, lon: 43.8, approx: true, alt: true },
      { n: "04", t: "Spooky", d: "2015.12.23", loc: "モガディユ(AC-130)", lat: 2.04, lon: 45.34, approx: true, alt: true },
      { n: "05", t: "Blue on Blue", d: "2015.12.23", loc: "東アフリカ ハマダ", lat: 8, lon: 47, approx: true },
      { n: "06", t: "Power Play", d: "2015.12.26", loc: "ドバイ", lat: 25.2, lon: 55.27 },
      { n: "07", t: "Lock and Load", d: "2015.12.26", loc: "スエズ運河(ヘリの銃手)", lat: 30.5, lon: 32.35, alt: true, from: "06" },
      { n: "08", t: "Pipeline", d: "2015.12.31", loc: "ロシア デルベント", lat: 42.06, lon: 48.29 },
      { n: "09", t: "Siege", d: "2016.01.03", loc: "ロシア ベールイ基地", lat: 46.3, lon: 44.3, approx: true },
      { n: "10", t: "Hostile Fleet", d: "2016.01.06", loc: "黒海", lat: 43.6, lon: 36, approx: true },
      { n: "11", t: "Launch", d: "2016.01.10", loc: "ロシア カフカス地方", lat: 43.4, lon: 43.2, approx: true },
      { n: "12", t: "Motherland", d: "2016.01.15", loc: "モスクワ(攻撃ヘリ)", lat: 55.75, lon: 37.62, alt: true, by: "13", from: "13" },
      { n: "13", t: "Aftermath", d: "2016.01.15", loc: "モスクワ", lat: 55.75, lon: 37.62 },
      { n: "14", t: "Home Front", d: "2016.01.18", loc: "マイアミ", lat: 25.77, lon: -80.19 },
      { n: "15", t: "Hurricane", d: "2016.01.18", loc: "フロリダ沖", lat: 27.8, lon: -78.3, approx: true },
      { n: "16", t: "Akula", d: "2016.01.18", loc: "ワシントンD.C.", lat: 38.9, lon: -77.04 }
    ]
  },
  // ACE COMBAT INFINITY: the campaign only, from acecombat.fandom.com (read 2026-12-21). The co-op missions have no story order.
  // 00 is the undated training flight before Reaper joins the squadron: a branch without a line, not in the distance.
  // Comona: "between Cuba and Jamaica". Iyuli: Volgograd Oblast and northern Rostov Oblast, the mission is in its southwest.
  // Avalon: somewhere on the border of Russia and Mongolia. B7R: about 222 km northwest of Area 51.
  {
    id: "acinf", no: "INF", title: "ACE COMBAT INFINITY", sub: "Campaign",
    ace: "REAPER", unit: "ボーンアロー隊 → 第118任務部隊", war: "対ユージア連邦", span: "2019 – 2020", color: "#ffd24d", craft: "F-22A", craftIs: "専用機のある機体", shape: "f22",
    missions: [
      { n: "00", t: "Test Flight", d: "入隊前の訓練", loc: "サンディエゴ", lat: 32.87, lon: -117.14, alt: true, by: "01", from: "00" },
      { n: "01", t: "Lost Butterfly", d: "2019.05.01", loc: "東京", lat: 35.65, lon: 139.8 },
      { n: "02", t: "Great Migration", d: "2019.05.15", loc: "コモナ基地(キューバとジャマイカの間)", lat: 19.2, lon: -77.5, approx: true },
      { n: "03", t: "Rescue", d: "2019.06.02", loc: "ロシア南西部 イユーリ", lat: 48.6, lon: 41.5, approx: true },
      { n: "04", t: "Stonehenge", d: "2019.07.08", loc: "トルコ中部", lat: 39, lon: 34, approx: true },
      { n: "05", t: "Far Eastern Front", d: "2019.08.10", loc: "東京", lat: 35.65, lon: 139.8 },
      { n: "06", t: "Avalon", d: "2020.03.03", loc: "ロシア・モンゴル国境 アヴァロンダム", lat: 50.5, lon: 99, approx: true },
      { n: "07", t: "Area B7R", d: "2020.05.21", loc: "ネバダ州 エリアB7R", lat: 38.65, lon: -117.6, approx: true },
      { n: "08", t: "Operation Bunker Shot", d: "2020.09.19", loc: "アドリア海 ルダ島(クロアチア)", lat: 42.7, lon: 17.93 }
    ]
  }
];
// [text, lat, lon, kind, size]  kind: c = continent, n = country, o = ocean
window.REAL_LABELS = [
  ["NORTH AMERICA", 52, -103, "c"], ["SOUTH AMERICA", -22, -58, "c"], ["AFRICA", 3, 21, "c"], ["EUROPE", 59, 27, "c"], ["ASIA", 58, 92, "c"], ["OCEANIA", -20, 134, "c"],
  ["UNITED STATES", 41.5, -99, "n", 30], ["CANADA", 60, -110, "n", 28], ["MEXICO", 24, -103, "n", 20], ["CUBA", 21.9, -79, "n", 9], ["BRAZIL", -9, -52, "n", 28], ["ARGENTINA", -35, -66, "n", 20],
  ["UNITED KINGDOM", 53.5, -2, "n", 11], ["FRANCE", 47, 2.4, "n", 14], ["SPAIN", 40, -4, "n", 14], ["GERMANY", 51.3, 10.3, "n", 13], ["ITALY", 43, 12.2, "n", 10],
  ["ROMANIA", 46.6, 25, "n", 11], ["SERBIA", 43.9, 20.7, "n", 8], ["TURKEY", 38.8, 34.5, "n", 16], ["EGYPT", 25.6, 29.2, "n", 16], ["SAUDI ARABIA", 23, 44.5, "n", 16],
  ["IRAN", 32.5, 54.5, "n", 18], ["SOMALIA", 5.8, 48.6, "n", 11], ["KAZAKHSTAN", 48.8, 68, "n", 22], ["RUSSIA", 64, 100, "n", 40], ["CHINA", 35, 103, "n", 30], ["MONGOLIA", 46.5, 104, "n", 16], ["INDIA", 22, 79, "n", 24], ["JAPAN", 37.2, 138.6, "n", 13],
  ["AUSTRALIA", -27, 134, "n", 30], ["SOUTH AFRICA", -30, 23.5, "n", 16],
  ["North Pacific Ocean", 25, -145, "o"], ["North Pacific Ocean", 20, 160, "o"], ["South Pacific Ocean", -30, -125, "o"], ["North Atlantic Ocean", 35, -42, "o"], ["South Atlantic Ocean", -28, -14, "o"],
  ["Indian Ocean", -22, 80, "o"], ["Arctic Ocean", 76, -5, "o"]
];
