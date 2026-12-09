// 品詞で意味が変わる語(5):英検準1・1級レベル
const RAW_POLY5 = `
advocate|動|擁護する / 主張する(発音 ǽdvəkeit)
advocate|名|擁護者 / 弁護士(発音 ǽdvəkət)
affect|動|影響を与える / 装う
affect|名|(心理)感情・情動
alloy|名|合金
alloy|動|合金にする / 質を落とす
anchor|名|錨 / 頼みの綱 / ニュースキャスター
anchor|動|錨を下ろす / 固定する / キャスターを務める
appropriate|形|適切な(発音 əpróupriət)
appropriate|動|充当する / 横領・盗用する(発音 əpróuprieit)
assume|動|仮定する / (役割を)引き受ける / 装う
attribute|名|属性・特質(発音 ǽtribjuːt)
attribute|動|〜のせいにする(attribute A to B)(発音 ətríbjuːt)
august|形|威厳のある / 荘厳な(発音 ɔːgʌ́st)
august|名|8月(発音 ɔ́ːgəst)
bolster|動|補強する / 支える
bolster|名|長枕 / 支え
bound|形|〜行きの / きっと〜する(be bound to) / 縛られた
bound|動|跳ねる / 境を接する
bound|名|跳躍 / (bounds)限界・境界
clip|名|クリップ / 短い映像 / 弾倉
clip|動|留める / 刈る / 切り抜く
clamp|名|締め具・留め金
clamp|動|締めつける / 抑え込む(clamp down)
compound|名|化合物 / 複合語 / 構内(発音 kɑ́mpaund)
compound|形|複合の(発音 kɑ́mpaund)
compound|動|悪化させる / 混ぜ合わせる(発音 kəmpáund)
conduct|名|行為・品行 / 運営(発音 kɑ́ndʌkt)
conduct|動|行う / 指揮する / (電気を)伝える / 案内する(発音 kəndʌ́kt)
console|名|操作盤 / ゲーム機(発音 kɑ́nsoul)
console|動|慰める(発音 kənsóul)
contest|名|競争・コンテスト(発音 kɑ́ntest)
contest|動|争う / 異議を唱える(発音 kəntést)
contract|名|契約(発音 kɑ́ntrækt)
contract|動|収縮する / 契約する / (病気に)かかる(発音 kəntrǽkt)
convert|動|転換する / 改宗させる(発音 kənvə́ːrt)
convert|名|改宗者(発音 kɑ́nvəːrt)
convict|動|有罪と宣告する(発音 kənvíkt)
convict|名|受刑者(発音 kɑ́nvikt)
cripple|動|(組織・経済などを)麻痺させる / 不自由にする
crush|動|押しつぶす / 打ち砕く / 圧倒する
crush|名|雑踏 / (口語)のぼせ上がり / 果汁飲料
dash|動|突進する / 打ち砕く / (希望を)くじく
dash|名|疾走 / 少量 / ダッシュ(―) / 気力
defect|名|欠陥(発音 díːfekt)
defect|動|亡命する / 離反する(発音 difékt)
digest|動|消化する / 理解する(発音 daidʒést)
digest|名|要約・要覧(発音 dáidʒest)
discharge|動|退院・解雇させる / 放出する / 果たす
discharge|名|退院・除隊 / 放出 / 排出物
entrance|名|入口 / 入学 / 入場(発音 éntrəns)
entrance|動|うっとりさせる(発音 intrǽns)
exploit|動|利用する / 搾取する / 開発する(発音 iksplɔ́it)
exploit|名|偉業・功績(発音 éksplɔit)
extract|動|抽出する / 抜き取る(発音 ikstrǽkt)
extract|名|抽出物 / 抜粋(発音 ékstrækt)
fence|名|柵 / 盗品売買人
fence|動|囲う / フェンシングをする / 巧みにかわす
flag|名|旗 / 目印
flag|動|弱る / 合図する / 印をつける
forge|動|偽造する / 築く(forge a relationship) / 鍛造する / 着実に進む(forge ahead)
forge|名|鍛冶場 / 炉
foster|動|育成する / 促進する / 里子として育てる
foster|形|里親の(foster parent)
gauge|名|計器・規格 / 判断基準
gauge|動|測定する / 判断する
glance|動|ちらっと見る
glance|名|一瞥
grill|名|焼き網 / 鉄板焼きの料理
grill|動|焼く / (口語)厳しく尋問する
grip|名|握り / 理解力 / 支配
grip|動|しっかり握る / 心をつかむ
hamper|動|妨げる
hamper|名|ふた付きの籠 / 洗濯籠
haul|動|引きずる / 運搬する
haul|名|運搬 / 獲得物 / 一網
hedge|名|生け垣 / 予防策・ヘッジ
hedge|動|予防線を張る / はぐらかす / 垣根で囲む
hinge|名|蝶番 / 要点
hinge|動|(hinge on)〜次第である
incense|名|香(発音 ínsens)
incense|動|激怒させる(発音 inséns)
insult|動|侮辱する(発音 insʌ́lt)
insult|名|侮辱(発音 ínsʌlt)
intimate|形|親密な / 詳しい(発音 íntəmət)
intimate|動|ほのめかす(発音 íntəmeit)
invalid|名|病弱者(発音 ínvəlid)
invalid|形|無効な・根拠のない(発音 inválid)
jar|名|瓶・壺 / 衝撃
jar|動|ぶつける / ぎくりとさせる / 耳障りな音を出す
jolt|動|ガタンと揺する / 衝撃を与える
jolt|名|急な揺れ / 衝撃
kindle|動|火をつける / かき立てる
leak|動|漏れる / (情報を)漏らす
leak|名|漏れ口 / 漏洩
lodge|動|宿泊する / 提出する(lodge a complaint) / ひっかかる
lodge|名|山小屋 / 支部
minute|名|分 / ちょっとの間 / (minutes)議事録(発音 mínit)
minute|形|微細な / 詳細な(発音 mainjúːt)
mock|動|あざける / まねて嘲る
mock|形|偽の / 模擬の
moderate|形|穏やかな / 適度な(発音 mɑ́dərət)
moderate|動|和らげる / 司会する(発音 mɑ́dəreit)
moderate|名|穏健派
nurse|名|看護師 / 乳母
nurse|動|看護する / (感情を)抱く / 授乳する
perfect|形|完璧な / 全くの(発音 pə́ːrfikt)
perfect|動|完成させる / 磨きをかける(発音 pərfékt)
permit|動|許可する(発音 pərmít)
permit|名|許可証(発音 pə́ːrmit)
pin|名|ピン / 留め針 / 暗証番号(PIN)
pin|動|留める / 動けなくする / (責任などを)負わせる
plunge|動|飛び込む / 突き落とす / 急落する
plunge|名|飛び込み / 急落
polish|動|磨く / 洗練する
polish|名|つや出し / 洗練
probe|動|徹底的に調べる / 探る
probe|名|探針・探査機 / 徹底調査
prompt|形|迅速な / 時間通りの
prompt|動|促す / 刺激する / 引き起こす
prompt|名|(コンピュータの)プロンプト / せりふを教えること
quest|名|探求 / 冒険の旅
quest|動|探し求める
rally|名|集会 / ラリー / 反発・持ち直し
rally|動|結集する / 回復する / 元気づける
rattle|動|ガタガタ鳴る / 動揺させる / 早口で言う
rattle|名|ガラガラ(赤ん坊の玩具) / ガタガタ音
rig|名|装置 / 掘削装置 / 大型トラック
rig|動|不正操作する / 装備する
sap|名|樹液 / 活力
sap|動|(体力などを)奪う / 弱らせる
scan|動|精査する / ざっと目を通す / スキャンする
scan|名|スキャン・検査 / 精査
scrap|名|切れ端・くず / (口語)小競り合い
scrap|動|廃棄する / (計画を)取りやめる
shatter|動|粉々にする / 打ち砕く
shelter|名|避難所 / 保護
shelter|動|かくまう / 避難する
sketch|名|スケッチ / 概略 / 寸劇
sketch|動|スケッチする / 大まかに述べる
slump|名|不振・暴落 / スランプ
slump|動|急落する / どさっと座り込む
snub|動|冷たくあしらう / 無視する
snub|名|冷遇
sober|形|しらふの / まじめな / 地味な
sober|動|酔いをさます / 冷静にさせる(sober up)
spark|名|火花 / きっかけ / 輝き
spark|動|火花を出す / 引き起こす
sponsor|名|後援者・スポンサー / 保証人
sponsor|動|後援する / 資金を提供する
stem|名|茎 / 語幹 / (グラスの)脚
stem|動|食い止める / 生じる(stem from)
stir|動|かき混ぜる / 動く / かき立てる
stir|名|かき混ぜること / 騒ぎ(cause a stir)
strain|名|緊張・負担 / 肉離れ / 種類・系統
strain|動|引っ張る / 酷使する / こす / 痛める
strand|名|(糸などの)より糸 / 浜辺
strand|動|立ち往生させる / 座礁させる
sway|動|揺れる / 動かす / 左右する
sway|名|揺れ / 支配力
tide|名|潮 / 潮流 / 時流
tide|動|(tide over)乗り切らせる
toll|名|通行料 / 犠牲者数(death toll) / 鐘の音
toll|動|(鐘を)ゆっくり鳴らす
trace|動|たどる / 追跡する / なぞる / 起源を調べる
trace|名|跡 / 痕跡 / 微量
trail|名|小道 / 跡 / 尾
trail|動|引きずる / 追跡する / 負けている
tread|動|踏む / 歩く
tread|名|足音 / (タイヤなどの)溝 / 踏み段
trial|名|裁判 / 試験・試み / 苦難
trial|形|試験的な
trigger|名|引き金 / きっかけ
trigger|動|引き起こす / 作動させる
tuck|動|押し込む / 折り込む
tuck|名|ひだ / 縫い上げ
twist|動|ねじる / 曲げる / 歪曲する
twist|名|ねじり / 意外な展開 / ひねり
undermine|動|(土台を)徐々に弱める / 害する
vault|名|金庫室 / 丸天井 / 跳馬
vault|動|跳び越える
veil|名|ベール / 覆い隠すもの
veil|動|覆い隠す
void|形|無効の / 空の
void|名|空虚 / 空間
void|動|無効にする / 排泄する
wage|名|賃金
wage|動|(戦争・運動を)行う
warrant|名|令状 / 正当な理由 / 保証
warrant|動|正当化する / 保証する
wrap|動|包む / 巻く / (撮影を)終える
wrap|名|包み / ショール / (料理の)ラップ / 撮影終了
`;
