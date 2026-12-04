// 部屋ごとのデータ
// 新しい部屋を追加するときは、この配列に1件足すだけでOKです。
// null のままにしている値は「まだ決まっていない情報」です。決まったら埋めてください。
window.ROOMS = [
  {
    id: '103',
    floor: 1,
    keyboxSide: 'right', // ドアに向かって右側
    hero: 'images/listing/103/hero.jpg', // トップ画面に大きく出す部屋写真
    wifi: {
      ssid5: 'BCW720J-57CBA-A',
      ssid24: 'BCW720J-57CBA-G',
      pass: '8f358f7fc3ee4'
    },
    hasRiceCooker: true,
    microwaveWattageKnown: true, // 103号室のみ、レンジのワット数を確認済み
    photos: {
      wifiQr5: 'images/103/wifi-qr-5g.png',
      applianceKettle: 'images/common/appliance-kettle-nitori-{lang}.png', // ニトリ AB2G01（103と202で共通）
      applianceMicrowave: 'images/common/appliance-microwave-nitori-{lang}.png', // ニトリ BK2G02（103と201で共通）
      // ドルチェ グスト（2026-11-17に103にも設置。201と同じ機種なので201の図を共用）
      dolceMachine: 'images/201/dolcegusto-machine.png',
      dolceWater: 'images/201/dolcegusto-fig-water.png',
      dolcePower: 'images/201/dolcegusto-fig-power-{lang}.png',
      dolceLevel: 'images/201/dolcegusto-fig-level-{lang}.png',
      dolceCapsule: 'images/201/dolcegusto-fig-capsule.png',
      dolceBrew: 'images/201/dolcegusto-fig-brew.png',
      dolceFinish: 'images/201/dolcegusto-fig-finish.png',
      wifiQr24: 'images/103/wifi-qr-24g.png'
    }
  },
  {
    id: '202',
    floor: 2,
    keyboxSide: 'left', // ドアに向かって左側
    hero: 'images/listing/202/01.jpg', // トップ画面に大きく出す部屋写真
    wifi: {
      ssid5: 'BCW720J-0FF68-A',
      ssid24: 'BCW720J-0FF68-G',
      pass: '8478c44eaee58'
    },
    hasRiceCooker: true,
    microwaveWattageKnown: false,
    photos: {
      wifiQr5: 'images/202/wifi-qr-5g.png', // 2026-11-17 部屋データ（SSID・パスワード）から作り直し
      wifiQr24: 'images/202/wifi-qr-24g.png',
      applianceMicrowave: 'images/202/appliance-microwave-{lang}.png', // アイリスオーヤマ IMB-T178（{lang} は表示中の言語に置き換わる）
      applianceKettle: 'images/common/appliance-kettle-nitori-{lang}.png', // ニトリ AB2G01（103と202で共通）
      // ドルチェ グスト（2026-11-28に202にも設置。201と同じ機種なので201の図を共用）。ドリップコーヒーの写真 appliance-coffee.png は使わなくなった（ファイルは残してある）
      dolceMachine: 'images/201/dolcegusto-machine.png',
      dolceWater: 'images/201/dolcegusto-fig-water.png',
      dolcePower: 'images/201/dolcegusto-fig-power-{lang}.png',
      dolceLevel: 'images/201/dolcegusto-fig-level-{lang}.png',
      dolceCapsule: 'images/201/dolcegusto-fig-capsule.png',
      dolceBrew: 'images/201/dolcegusto-fig-brew.png',
      dolceFinish: 'images/201/dolcegusto-fig-finish.png',
      applianceRiceCooker: 'images/202/appliance-ricecooker.jpg',
      applianceWasher: 'images/202/appliance-washer.png',
      applianceIron: 'images/202/appliance-iron.jpg' // ニトリ スチームアイロン ランス2 ES-2350（ホワイト）。ニトリネット公式の商品画像（2026-11-20）
    }
  },
  {
    id: '201',
    floor: 2,
    hero: 'images/listing/201/01.jpg', // トップ画面に大きく出す部屋写真
    keyboxSide: 'right', // ドアに向かって右側
    wifi: {
      ssid5: 'BCW720J-F04F6-A',
      ssid24: 'BCW720J-F04F6-G',
      pass: '8e8aaa7a4383a'
    },
    hasRiceCooker: true,
    microwaveWattageKnown: false,
    // TODO: エアコン・IH以外の家電は写真がまだ無いため、201では項目ごと非表示にしています
    //       （写真を追加したら、ここに登録し、data/content.js の rooms に '201' を足してください）
    photos: {
      wifiQr5: 'images/201/wifi-qr-5g.png',
      applianceKettle: 'images/201/appliance-kettle-{lang}.png', // アイリスオーヤマ IKE-C601T
      applianceMicrowave: 'images/common/appliance-microwave-nitori-{lang}.png', // ニトリ BK2G02（103と201で共通）
      wifiQr24: 'images/201/wifi-qr-24g.png',
      // カプセル式コーヒーメーカー（ドルチェ グスト ジェニオ2）。公式の取扱説明書の図から、イラスト部分だけを切り出したもの。
      // {lang} の付いた図は、図の中の文字を言語ごとに入れた4枚（-en / -ja / -zh-Hant / -ko）がある
      dolceMachine: 'images/201/dolcegusto-machine.png',
      dolceWater: 'images/201/dolcegusto-fig-water.png',
      dolcePower: 'images/201/dolcegusto-fig-power-{lang}.png',
      dolceLevel: 'images/201/dolcegusto-fig-level-{lang}.png',
      dolceCapsule: 'images/201/dolcegusto-fig-capsule.png',
      dolceBrew: 'images/201/dolcegusto-fig-brew.png',
      dolceFinish: 'images/201/dolcegusto-fig-finish.png',
      // プロジェクター（JMGO PicoPlay+）のリモコンと本体の端子の図（言語別。tools/make-projector-*.py で作る）
      projectorRemote: 'images/201/projector-remote-{lang}.png',
      projectorPorts: 'images/201/projector-ports-{lang}.png'
    }
  }
];

window.getRoom = function (id) {
  return window.ROOMS.find(function (r) { return r.id === id; }) || null;
};
