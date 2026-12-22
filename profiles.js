// Pilot profiles, keyed by the game id in missions.js. Read 2026-12-21 from acecombat.wiki.gg and Japanese Wikipedia.
// Distances are not stored here: they come from missions.js.
// call    -> callsign: flight name and number.
// tac     -> TAC name (the pilot's own); null when no source gives one, shown as unknown.
// route   -> which missions the distance counts, when not simply all of them.
// names   -> epithets: [name, who uses it].
// wing    -> wingmen: [callsign, name, position, aircraft, what happened]; null when no source says.
// emblems -> [file in emblems/web, whose emblem]; the first one is shown large.
// known   -> the one epithet of the movie's profile, when not the first of names ("" for none).
// movie   -> the large emblem of the movie, when not the first of emblems.
// badge   -> a second, small emblem at the lower right of the large one in the movie (file in emblems/movie).
// big     -> the name in large letters in the movie, when the game's ace name is not a TAC name or callsign.
// src     -> pages of https://acecombat.wiki.gg/wiki/<src>; ja -> Japanese Wikipedia article.
window.PROFILES = {
  zero: {
    call: "ガルム1", tac: "サイファー", units: ["ウスティオ空軍 第6航空師団 第66飛行隊「ガルム」 1番機"], base: "ヴァレー空軍基地",
    names: [["円卓の鬼神", "敵味方の双方"], ["鬼神", "敵味方の双方"], ["相棒", "ピクシー"]],
    wing: [
      ["ピクシー", "ラリー・フォルク「片羽の妖精」", "ガルム2", "F-15C", "6月6日に離反。アヴァロンダムで対決し、生存"],
      ["PJ", "パトリック・ジェームズ・ベケット", "クロウ3 → ガルム2", "F-16C", "12月31日、アヴァロンダムで戦死"]
    ],
    awacs: "イーグルアイ", emblems: [["galm", "ガルム隊"]], src: ["Cipher", "Galm_Team", "Larry_Foulke", "Patrick_James_Beckett"], ja: "エースコンバット・ゼロ ザ・ベルカン・ウォー"
  },
  ac3d: {
    movie: "phoenix",
    route: "分岐は代表の1ルート",
    call: "スカーフェイス1", tac: "フェニックス", units: ["ユージア同盟空軍 第37空軍 第18戦闘航空団 特殊戦術戦闘飛行隊 第1小隊「スカーフェイス」 1番機"], base: null,
    names: [],
    wing: [
      ["エッジ", "永瀬ケイ", "スカーフェイス2", null, null],
      ["スラッシュ", "ジョン・ハーバート", "スカーフェイス2", null, null]
    ],
    awacs: "キーノート(作戦司令官 ウルリッヒ・オルセン)", emblems: [["phoenix", "フェニックス"], ["scarface", "スカーフェイス隊"]], src: ["Phoenix", "Scarface_Squadron"], ja: "エースコンバット2"
  },
  ac04: {
    call: "メビウス1", tac: null, units: ["ISAF空軍 第118戦術航空隊「メビウス」 1番機"], base: null,
    names: [["リボン付き", "エルジア軍の兵士"], ["リボン", "エルジア軍の兵士"], ["死神", "エルジア軍の兵士"]],
    wing: [["メビウス2~8ほか", null, "メビウス中隊", "F-22A / ラファールM / タイフーン", "メガリス攻略で共に出撃。それまでは単機"]],
    awacs: "スカイアイ", emblems: [["mobius", "メビウス隊"]], src: ["Mobius_1", "Mobius_Squadron"], ja: "エースコンバット04 シャッタードスカイ"
  },
  ac5: {
    known: "ラーズグリーズの悪魔",
    route: "分岐は代表の1ルート",
    call: "ウォードッグ1 → ラーズグリーズ1", tac: "ブレイズ", units: ["オーシア国防空軍 第108戦術戦闘飛行隊 サンド島分遣隊「ウォードッグ」", "ラーズグリーズ戦闘機部隊 1番機"], base: "サンド島基地 → 空母ケストレル",
    names: [["ブービー", "バートレット"], ["ラーズグリーズの悪魔", "ユークトバニア軍"], ["ラーズグリーズ海峡の英雄", "オーシア軍の将兵"], ["ラーズグリーズの亡霊", "事情を知らない人々"]],
    wing: [
      ["ハートブレイク・ワン", "ジャック・バートレット", "ウォードッグ隊長", null, "開戦直後に撃墜され、捕虜に。のちに再会"],
      ["エッジ", "ケイ・ナガセ", "2番機", "F-14A", "生存。のちに宇宙飛行士"],
      ["チョッパー", "アルヴィン・H・ダヴェンポート", "ウォードッグ3", "F-14A", "11月29日、ノヴェンバーシティで戦死"],
      ["アーチャー", "ハンス・グリム", "4番機", "F-14A", "補充兵として合流。生存"],
      ["ソーズマン", "マーカス・スノー", "ラーズグリーズ3", "F-14A", "海軍から合流。生存"]
    ],
    awacs: "サンダーヘッド → オーカ・ニエーバ", emblems: [["razgriz", "ラーズグリーズ隊"], ["wardog", "ウォードッグ隊"]], src: ["Blaze", "Wardog_Squadron", "Razgriz_Squadron"], ja: "エースコンバット5 ジ・アンサング・ウォー"
  },
  ac6: {
    call: "ガルーダ1", tac: "タリズマン", units: ["エメリア空軍 東部防空軍 第8航空団 第28飛行隊「ガルーダ」 1番機"], base: "グレースメリア空軍基地",
    names: [],
    wing: [["シャムロック", "マーカス・ランパート", "ガルーダ2", "F-15E", "シャンデリア突入で被弾し、脱出。脚を負傷したが生存"]],
    awacs: "ゴーストアイ", emblems: [["garuda", "ガルーダ隊"]], src: ["Talisman", "Garuda_Team"], ja: "エースコンバット6 解放への戦火"
  },
  ac7: {
    known: "大馬鹿野郎",
    badge: "trigger", // the strikes large, his own emblem small
    call: "メイジ2 → スペア15 → ストライダー1", tac: "トリガー", units: ["第508戦術戦闘飛行隊「メイジ」 2番機", "第444航空基地飛行隊「スペア」 15番機", "長距離戦略打撃群 第124戦術戦闘飛行隊「ストライダー」 1番機"], base: "フォートグレイス基地 → 第444航空基地 → 各地",
    names: [["三本線", "敵味方の双方"], ["罪線", "スペア隊で尾翼に引かれた線"], ["大馬鹿野郎", "バンドッグ、エイブリルたち"]],
    wing: [
      ["クラウン", null, "メイジ1", "F-16C", null],
      ["カウント", null, "スペア2 → ストライダー2", null, "軌道エレベーターの地下に胴体着陸し、生還"],
      ["スカルド", null, "ストライダー2", "F-15C", "のちにサイクロプス2。生存"],
      ["イェーガー", null, "ストライダー3", "F-15C", "生存"],
      ["ランツァ", null, "ストライダー4", "F-15C", "のちにサイクロプス4。生存"],
      ["フーシェン", null, "サイクロプス4 → ストライダー4", "F-15C", "生存"],
      ["ワイズマン", null, "サイクロプス1 / 中隊長", "F-15C", "ファーバンティで戦死"]
    ],
    awacs: "スカイキーパー → バンドッグ → ロングキャスター", emblems: [["strikes", "三本線"], ["trigger", "トリガー"], ["mage", "メイジ隊"], ["spare", "スペア隊"], ["strider", "ストライダー隊"]], src: ["Trigger", "Mage_Squadron", "Spare_Squadron", "Strider_Squadron"], ja: "エースコンバット7 スカイズ・アンノウン"
  },
  acx: {
    route: "分岐は代表の1ルート",
    call: "グリフィス1", tac: null, units: ["オーレリア空軍「グリフィス隊」 1番機"], base: "オーブリー基地",
    names: [["凶星(ネメシス)", "レサス軍"], ["南十字星", "機体のマークから"]],
    wing: [["グリフィス2", "リック", "2番機", "F-1", "グレイプニルのSWBMで戦死"], ["グリフィス3", "ロイ", "3番機", null, "グレイプニルのSWBMで戦死"]],
    awacs: "クラックス(通信士 ユジーン・ソラーノ)", emblems: [["gryphus", "グリフィス隊"]], src: ["Gryphus_1", "Gryphus_Squadron"], ja: "エースコンバットX スカイズ・オブ・デセプション"
  },
  ac8: {
    known: "シーヴの翼",
    movie: "fivewings", badge: "joker", // the wings large, the squadron small
    call: "ジョーカー1", tac: "レックス", units: ["FCU海軍 第6空母航空団 第830艦隊航空隊 第2飛行隊「ジョーカー」 1番機"], base: "空母エンデュランス",
    names: [["シーヴの翼", "ジャン・コープから継承"], ["五枚羽", "味方"], ["希望の手", "味方"], ["砕命の五指", "ソトア軍"], ["レイ", "ターシャ、バクスター"]],
    wing: [
      ["レックス", "ジャン・コープ", "先代ジョーカー1", "F/A-18F", "主人公を後席に乗せて出撃し、撃墜されて死亡"],
      ["プロフェッサー", "エリントン・バクスター", "ジョーカー2", "F/A-18F", "2030年3月24日に死亡"],
      ["ピンキー", "アナスタシア・セヴェルスカヤ「ターシャ」", "ジョーカー3", null, "生存"],
      ["ノイズ", "ウィリアム・コスター", "ジョーカー4 → 2", null, "生存"],
      ["リトル・ビー", "キャサリン・エバンズ「ケイト」", "クィーン隊隊長 → ジョーカー4", "F/A-18C", "撃墜されたのち救助され、合流"]
    ],
    awacs: "ディーラー", emblems: [["fivewings", "五枚羽"], ["joker", "ジョーカー隊"]], src: ["Rex", "Joker_Flight", "Terminus_Fingers", "Ellington_Baxter"], ja: "エースコンバット8 ウイングス・オブ・シーヴ"
  },
  ac3: {
    route: "5つの結末のうち、いちばん長いルート",
    call: "SARF-FOUR", tac: null, real: "ネモ(ラテン語で「誰でもない」。名前は変更できる)", units: ["UPEO 特別航空部隊「SARF」 4番機", "選ぶ道により、ゼネラルリソース(HOPEFUL) / ニューコム(FIREMAN) / ウロボロス"], base: null,
    names: [],
    wing: [
      ["SARF-ONE", "紘瀬玲名(レナ)", "SARF隊長", "Su-37", null],
      ["SARF-TWO", "フィオナ・クリス・フィッツジェラルド", "SARF 2番機", null, null],
      ["SARF-THREE", "エーリッヒ・イェーガー", "SARF 3番機", "Su-37", null],
      ["ABYSS", "アビサル・ディジョン", "ゼネラルリソース GRDF隊長", "F-15S/MT", "どの結末でも倒される"],
      ["MADCAP", "キース・ブライアン", "ゼネラルリソース GRDF", null, null],
      ["PRIEST", "シンシア・ブリジット・フィッツジェラルド", "ニューコム", "R-102 → R-103", null]
    ],
    awacs: null, emblems: [["upeo", "UPEO"], ["general", "ゼネラルリソース"], ["neucom", "ニューコム"], ["ouroboros", "ウロボロス"]], src: ["Nemo", "Ace_Combat_3:_Electrosphere"], ja: "エースコンバット3 エレクトロスフィア"
  },
  acx2: {
    known: "",
    route: "分岐は代表の1ルート",
    call: "アンタレス1", tac: null, units: ["マーティネズ・セキュリティー社 M42飛行中隊 第2小隊「アンタレス」 1番機"], base: null,
    names: [["赤いサソリ", "ヴァラヒア兵"]],
    wing: [["アンタレス2~4", null, "僚機", null, "名前は語られない"]],
    awacs: "カノープス(フレドリック・バーフォード中佐)", emblems: [["antares", "アンタレス隊"]], src: ["Antares_One", "Antares_Squadron"], ja: "エースコンバットX2 ジョイントアサルト"
  },
  acah: {
    big: "WARWOLF 1", // Bishop is his surname
    route: "ビショップ本人が飛ぶミッションだけ",
    call: "ウォーウルフ1", tac: null, real: "ウィリアム・ビショップ 中佐", units: ["アメリカ空軍 / NATO連合軍 第108任務部隊「ウォーウルフ」 1番機"], base: null,
    names: [],
    wing: [["ガッツ", "ホセ・グティエレス 大尉", "ウォーウルフ2", "F-15E", "マイアミでビショップをかばって被弾し、脱出。生存"]],
    awacs: "マジック", emblems: [["warwolf", "ウォーウルフ隊"]], src: ["William_Bishop", "Warwolf_Squadron"], ja: "エースコンバット アサルト・ホライゾン"
  },
  acinf: {
    known: "リボン付きの死神",
    route: "入隊前の訓練は含まない",
    call: "ボーンアロー4 → ボーンアロー1", tac: "リーパー", units: ["アローズ社「ボーンアロー隊」", "国連軍 タスクフォース118「アローブレイズ」"], base: "サンディエゴ",
    names: [["死神", "敵味方の双方"], ["リボン付き", "∞マークを受け継いだあと"], ["リボンちゃん", "蝶使い"]],
    wing: [
      ["ヴァイパー", null, "ボーンアロー1", "MiG-21bis", "極東戦線のあと引退し、隊長の座と∞マークを譲る"],
      ["オメガ", null, "ボーンアロー2", "タイフーン", null],
      ["ブロンコ", null, "ボーンアロー3", "F-16F", null],
      ["ゼブ", null, "ボーンアロー4(ヴァイパー引退後)", "MiG-29A", null]
    ],
    awacs: "スカイアイ", emblems: [["reaper", "リーパー"], ["bonearrow", "ボーンアロー隊"], ["arrowblades", "アローブレイズ"]], src: ["Reaper", "Bone_Arrow_Squadron", "Task_Force_118"], ja: "エースコンバット インフィニティ"
  }
};
