import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../components/Breadcrumb";

export const metadata: Metadata = {
  title: "【2026年最新】光回線おすすめ8選を徹底比較｜スマホセット割でさらにお得",
  description:
    "2026年最新の光回線おすすめ8社を徹底比較。月額料金・通信速度・セット割・キャッシュバック・工事費・契約期間を一覧で比較し、あなたに最適な光回線を見つけられます。",
};

type HikariProvider = {
  rank: number;
  name: string;
  slug: string;
  monthlyFeeApartment: string;
  monthlyFeeHouse: string;
  speed: string;
  speedActual: string;
  setCampaign: string;
  setCampaignDetail: string;
  constructionFee: string;
  constructionFeeNote: string;
  cashback: string;
  cashbackDetail: string;
  contractPeriod: string;
  contractPenalty: string;
  area: string;
  features: string[];
  pros: string[];
  cons: string[];
  recommendation: string;
  detailDescription: string;
};

const providers: HikariProvider[] = [
  {
    rank: 1,
    name: "ドコモ光",
    slug: "docomo-hikari",
    monthlyFeeApartment: "4,400円",
    monthlyFeeHouse: "5,720円",
    speed: "最大1Gbps",
    speedActual: "下り平均: 270Mbps",
    setCampaign: "ドコモスマホ セット割",
    setCampaignDetail: "ドコモのギガプラン利用で永年最大1,100円/月割引（家族全員対象）。irumoは0.5GBプランを除き550円〜1,100円割引。eximoは1,100円割引。",
    constructionFee: "戸建て: 22,000円 / マンション: 22,000円",
    constructionFeeNote: "新規申込で工事費完全無料キャンペーン実施中",
    cashback: "最大65,000円",
    cashbackDetail: "GMOとくとくBBからの申し込みで最大65,000円キャッシュバック。オプション加入なしでも38,000円。開通後5ヶ月目に届くメールから申請。",
    contractPeriod: "2年（自動更新）",
    contractPenalty: "戸建て: 5,500円 / マンション: 4,180円",
    area: "全国（NTTフレッツ光エリア）",
    features: [
      "NTTドコモが提供する光コラボレーション",
      "v6プラス対応で混雑時も安定した速度",
      "24社のプロバイダから選べる",
      "dポイントが貯まる・使える",
    ],
    pros: [
      "ドコモユーザーなら家族全員のスマホ代が割引",
      "工事費が完全無料（実質無料ではなく完全無料）",
      "全国どこでも申し込みできるエリアの広さ",
      "高額キャッシュバックキャンペーン",
    ],
    cons: [
      "ドコモユーザー以外にはメリットが少ない",
      "月額料金は光コラボの中ではやや高め",
      "10ギガプランの提供エリアが限定的",
    ],
    recommendation:
      "ドコモのスマホを使っている方に最もおすすめ。家族でドコモを使っているなら、セット割の恩恵が最大化されます。工事費完全無料とキャッシュバックで初期費用の負担もほぼゼロに。",
    detailDescription:
      "ドコモ光は、NTTドコモが提供する光コラボレーションモデルの光回線サービスです。NTTフレッツ光の回線を使用しているため、全国ほぼすべてのエリアで利用可能です。最大の魅力は、ドコモスマホとのセット割「ドコモ光セット割」。家族全員のスマホ料金から毎月最大1,100円が割引されるため、家族でドコモを使っている世帯ほどお得になります。例えば、家族4人でドコモを使っている場合、セット割だけで年間52,800円の節約になります。また、GMOとくとくBBなどの指定プロバイダ経由で申し込むと、最大65,000円の高額キャッシュバックを受けられるのも大きなポイント。v6プラス対応のWi-Fiルーターも無料レンタルできるため、通信速度も安定しています。工事費は「完全無料」で、他社の「実質無料」と異なり途中解約しても工事費の残債が発生しません。これはドコモ光だけの大きなメリットです。",
  },
  {
    rank: 2,
    name: "auひかり",
    slug: "au-hikari",
    monthlyFeeApartment: "4,180円〜",
    monthlyFeeHouse: "5,610円〜",
    speed: "最大1Gbps（10Gbpsプランあり）",
    speedActual: "下り平均: 520Mbps",
    setCampaign: "auスマートバリュー",
    setCampaignDetail: "auスマホ利用で永年最大1,100円/月割引（家族最大10回線）。UQモバイルの場合も「自宅セット割」で最大1,100円割引。",
    constructionFee: "戸建て: 41,250円 / マンション: 33,000円",
    constructionFeeNote: "初期費用相当額割引で実質無料（月額料金から分割値引き）",
    cashback: "最大72,000円",
    cashbackDetail: "GMOとくとくBBからの申し込みで最大72,000円キャッシュバック。au/UQモバイルユーザーは+10,000円増額。開通11ヶ月目と23ヶ月目の2回に分けて付与。",
    contractPeriod: "3年（戸建て）/ 2年（マンション）",
    contractPenalty: "戸建て: 4,730円 / マンション: 2,290円",
    area: "全国（一部エリアを除く）",
    features: [
      "KDDIの独自回線で混雑しにくい",
      "最大10Gbpsの超高速プランあり",
      "他社違約金を最大30,000円まで負担",
      "auスマートバリュー対応",
    ],
    pros: [
      "独自回線のため夜間でも速度が安定",
      "au・UQモバイルユーザーはセット割でお得",
      "キャッシュバック金額が業界最高水準",
      "他社からの乗り換え費用を負担してくれる",
    ],
    cons: [
      "マンションタイプは建物によって速度が異なる",
      "関西・東海の戸建ては提供エリア外",
      "工事費が「実質無料」のため途中解約で残債発生",
    ],
    recommendation:
      "auまたはUQモバイルユーザーに強くおすすめ。独自回線による安定した通信速度と高額キャッシュバックが魅力。オンラインゲームや動画配信を頻繁に利用する方にも最適です。",
    detailDescription:
      "auひかりは、KDDIが提供する光回線サービスです。NTTのフレッツ光とは異なる独自の光ファイバー網を使用しているため、利用者の多い夜間帯でも速度が低下しにくいのが最大の特長です。実測値で下り平均520Mbps程度と、フレッツ光系の回線と比較して高い通信速度を誇ります。auスマートバリューによるセット割は家族最大10回線まで適用されるため、家族でauスマホを使っている世帯は大幅な節約が可能です。さらに、UQモバイルユーザーも「自宅セット割」で同様の割引を受けられます。キャッシュバックは最大72,000円と業界最高水準。他社からの乗り換え時の違約金や撤去工事費も最大30,000円まで負担してもらえるため、乗り換えのハードルが低いのもメリットです。ただし、関西エリアの戸建てではeo光、東海エリアではコミュファ光がKDDI系列として提供されているため、auひかりの戸建てプランは提供されていません。マンションタイプは全国で利用可能ですが、建物内の配線方式によって最大速度が異なるため事前確認が必要です。10Gbpsプランも一部エリアで提供されており、超高速通信を求める方にも対応しています。",
  },
  {
    rank: 3,
    name: "ソフトバンク光",
    slug: "softbank-hikari",
    monthlyFeeApartment: "4,180円",
    monthlyFeeHouse: "5,720円",
    speed: "最大1Gbps（10Gbpsプランあり）",
    speedActual: "下り平均: 310Mbps",
    setCampaign: "おうち割 光セット",
    setCampaignDetail: "ソフトバンクスマホ利用で永年最大1,100円/月割引（家族最大10回線）。ワイモバイルの場合も「おうち割 光セット(A)」で最大1,650円割引。",
    constructionFee: "戸建て: 31,680円 / マンション: 31,680円",
    constructionFeeNote: "乗り換えの場合は工事費実質無料キャンペーン適用可能",
    cashback: "最大40,000円",
    cashbackDetail: "公式サイトからの新規申し込みで最大40,000円キャッシュバック。転用・事業者変更の場合は19,000円。開通後5ヶ月目に届くメールから申請。",
    contractPeriod: "2年（自動更新）",
    contractPenalty: "戸建て: 5,720円 / マンション: 4,180円",
    area: "全国（NTTフレッツ光エリア）",
    features: [
      "光BBユニットでIPv6高速通信対応",
      "他社違約金・撤去工事費を満額負担",
      "ワイモバイルとのセット割にも対応",
      "開通前にWi-Fi機器を無料レンタル",
    ],
    pros: [
      "ソフトバンク・ワイモバイルユーザーは大幅割引",
      "他社からの乗り換え費用を全額負担",
      "開通前のネット環境もサポート",
      "全国エリア対応で申し込みやすい",
    ],
    cons: [
      "光BBユニットのレンタル（月額513円）が必要",
      "オプション加入がセット割の条件",
      "キャッシュバック金額は他社より少なめ",
    ],
    recommendation:
      "ソフトバンクまたはワイモバイルユーザーに最適。特にワイモバイルとの組み合わせはコスパ抜群です。他社からの乗り換え時の違約金を全額負担してくれるため、乗り換え先としても人気です。",
    detailDescription:
      "ソフトバンク光は、ソフトバンクが提供するNTTフレッツ光の光コラボレーションサービスです。「おうち割 光セット」により、ソフトバンクスマホの月額料金から永年最大1,100円が割引されます。家族最大10回線まで適用されるため、家族でソフトバンクを使っている世帯は大きな節約が可能です。さらに注目すべきは、ワイモバイルとのセット割「おうち割 光セット(A)」。ワイモバイルのシンプル2 Mプランなら1,100円、シンプル2 Lプランなら1,650円が割引されます。格安SIM並みの料金のワイモバイルと組み合わせることで、スマホ+光回線のトータルコストを大幅に抑えられます。ソフトバンク光の大きな特徴として、他社からの乗り換え時の違約金・撤去工事費を最大10万円まで全額負担する「あんしん乗り換えキャンペーン」があります。現在の回線に不満があるけれど解約金が心配という方でも安心して乗り換えられます。通信速度に関しては、光BBユニット（月額513円）をレンタルしてIPv6高速ハイブリッド接続を利用するのがおすすめです。光BBユニットなしだとIPv4接続となり、速度が遅くなる可能性があるため注意が必要です。なお、おうち割光セットの適用にはオプションパック（月額550円）への加入が必要ですが、光BBユニットのレンタル料が含まれているため実質的な追加負担はありません。",
  },
  {
    rank: 4,
    name: "NURO光",
    slug: "nuro-hikari",
    monthlyFeeApartment: "5,200円（2ギガ 3年契約）",
    monthlyFeeHouse: "5,200円（2ギガ 3年契約）",
    speed: "最大2Gbps（10Gbps・20Gbpsプランあり）",
    speedActual: "下り平均: 590Mbps",
    setCampaign: "NUROモバイルセット割",
    setCampaignDetail: "NUROモバイルとのセットで1年間NUROモバイル基本料無料。ソフトバンクスマホとのおうち割光セット（最大1,100円/月割引）も適用可能。",
    constructionFee: "44,000円",
    constructionFeeNote: "特典適用で実質無料（月額料金から分割値引き）",
    cashback: "最大60,000円",
    cashbackDetail: "公式サイトからの申し込みで60,000円キャッシュバック。開通後6ヶ月後に届くメールから申請。",
    contractPeriod: "3年（自動更新）/ 2年プランもあり",
    contractPenalty: "3年契約: 3,850円 / 2年契約: 3,740円",
    area: "北海道・関東・東海・関西・中国・九州（一部エリア）",
    features: [
      "下り最大2Gbpsの超高速回線",
      "独自回線で混雑時も高速",
      "ONU一体型Wi-Fiルーター無料",
      "セキュリティソフト無料",
    ],
    pros: [
      "業界最速クラスの通信速度（実測値トップレベル）",
      "月額料金に対して圧倒的なコスパ",
      "Wi-Fiルーター・セキュリティソフトが無料",
      "ソフトバンクスマホとのセット割にも対応",
    ],
    cons: [
      "提供エリアが限定的",
      "開通までに1〜3ヶ月程度かかる（工事が2回必要）",
      "マンションでは導入条件が厳しい場合がある",
    ],
    recommendation:
      "通信速度を最重視する方におすすめ。オンラインゲーム・4K動画配信・テレワークなど、高速回線が必要な方に最適です。ただし提供エリアが限られるため、まずはエリア確認を。",
    detailDescription:
      "NURO光は、ソニーネットワークコミュニケーションズが提供する光回線サービスです。NTTのダークファイバー（使用していない光ファイバー）を利用し、独自の通信技術「G-PON」を採用することで、下り最大2Gbpsという超高速通信を実現しています。実測値でも下り平均590Mbps程度と、他の光回線と比較してもトップクラスの速度を誇ります。月額5,200円（3年契約）で2Gbpsの回線を利用でき、Wi-FiルーターやセキュリティソフトのS入っているため、追加費用がかからないのも大きなメリットです。キャッシュバックも60,000円と高額で、実質的な月額料金はさらに安くなります。ソフトバンクスマホとの「おうち割 光セット」にも対応しているため、ソフトバンクユーザーにもおすすめです。一方で、提供エリアが限定的というデメリットがあります。2026年現在、北海道・関東・東海・関西・中国・九州の一部エリアでのみ提供されています。また、開通工事が「宅内工事」と「屋外工事」の2回に分かれるため、申し込みから開通まで1〜3ヶ月程度かかることがあります。マンションについては、「NURO光 for マンション」が導入されている建物であれば月額2,090円〜2,750円と非常にリーズナブルですが、導入されていない場合は戸建てプラン（月額5,200円）の契約が必要です。速度を最重視する方、特にオンラインゲームのプレイヤーやストリーマー、テレワーク環境を整えたい方に強くおすすめできる光回線です。",
  },
  {
    rank: 5,
    name: "GMOとくとくBB光",
    slug: "gmo-hikari",
    monthlyFeeApartment: "3,773円",
    monthlyFeeHouse: "4,818円",
    speed: "最大1Gbps",
    speedActual: "下り平均: 260Mbps",
    setCampaign: "なし（月額料金自体が安い）",
    setCampaignDetail: "特定キャリアとのセット割はないが、基本料金が業界最安クラス。どのスマホを使っていてもお得に利用できる。",
    constructionFee: "戸建て: 26,400円 / マンション: 25,300円",
    constructionFeeNote: "36ヶ月利用で工事費実質無料",
    cashback: "最大126,000円",
    cashbackDetail: "新規契約で最大126,000円キャッシュバック（他社乗り換えの場合）。通常でも30,000円のキャッシュバック。開通後11ヶ月目に届くメールから申請。",
    contractPeriod: "なし（縛りなし）",
    contractPenalty: "0円（いつでも解約金なし）",
    area: "全国（NTTフレッツ光エリア）",
    features: [
      "契約期間の縛りなし・解約金なし",
      "v6プラス標準対応で安定した速度",
      "高性能Wi-Fiルーター永年無料レンタル",
      "格安SIMユーザーに最適な低価格設計",
    ],
    pros: [
      "業界最安クラスの月額料金",
      "契約期間の縛りがなく解約金も0円",
      "どのスマホキャリアでもお得に使える",
      "高額キャッシュバックキャンペーン",
    ],
    cons: [
      "特定キャリアとのセット割がない",
      "知名度が大手キャリアに比べて低い",
      "キャッシュバックの申請が開通11ヶ月後と遅い",
    ],
    recommendation:
      "格安SIMユーザーや、契約の縛りを嫌う方に最適。月額料金が安いため、セット割がなくてもトータルコストで有利になるケースが多いです。",
    detailDescription:
      "GMOとくとくBB光は、GMOインターネットグループが提供する光コラボレーションサービスです。最大の特徴は、業界最安クラスの月額料金と契約期間の縛りがないこと。マンションタイプは月額3,773円、戸建てタイプは月額4,818円と、主要光回線の中で最も安い部類に入ります。しかも契約期間の縛りがなく、いつ解約しても違約金は0円です。v6プラスに標準対応しているため、混雑時間帯でも安定した通信速度を維持できます。高性能Wi-Fiルーターも永年無料でレンタルでき、追加費用を気にする必要がありません。特定のスマホキャリアとのセット割はありませんが、その分月額料金自体が安く設定されています。格安SIM（IIJmio、mineo、ahamo、povoなど）を使っているユーザーにとっては、セット割の恩恵がない分、月額料金が安いGMOとくとくBB光が最もコスパの良い選択肢になります。キャッシュバックは最大126,000円（他社乗り換えの場合）と非常に高額ですが、申請が開通11ヶ月後になるため忘れないよう注意が必要です。カレンダーにリマインダーを設定しておくことをおすすめします。フレッツ光や他の光コラボからの事業者変更であれば、工事不要で簡単に切り替えられるのもメリットです。",
  },
  {
    rank: 6,
    name: "ビッグローブ光",
    slug: "biglobe-hikari",
    monthlyFeeApartment: "4,378円",
    monthlyFeeHouse: "5,478円",
    speed: "最大1Gbps",
    speedActual: "下り平均: 240Mbps",
    setCampaign: "au・UQモバイル セット割",
    setCampaignDetail: "auスマートバリュー（最大1,100円/月割引）、UQモバイル自宅セット割（最大1,100円/月割引）に対応。BIGLOBEモバイルとのセット割（220円/月割引）もあり。",
    constructionFee: "戸建て: 28,600円 / マンション: 28,600円",
    constructionFeeNote: "特典適用で実質無料",
    cashback: "最大57,000円",
    cashbackDetail: "公式サイトからの申し込みで最大57,000円キャッシュバック。または月額料金大幅値引きも選択可能。開通後11ヶ月目に届くメールから申請。",
    contractPeriod: "3年（自動更新）",
    contractPenalty: "戸建て: 4,230円 / マンション: 3,360円",
    area: "全国（NTTフレッツ光エリア）",
    features: [
      "KDDIグループのBIGLOBEが運営",
      "IPv6対応で安定した通信速度",
      "au・UQモバイルのセット割に対応",
      "引越し時の工事費が何度でも無料",
    ],
    pros: [
      "auひかり提供エリア外のauユーザーに最適",
      "引越し時の移転工事費が無料",
      "キャッシュバックか月額割引を選べる",
      "BIGLOBEモバイルとの割引もあり",
    ],
    cons: [
      "3年契約と長めの縛りがある",
      "通信速度は他社と比較してやや平凡",
      "キャッシュバック受取までに時間がかかる",
    ],
    recommendation:
      "auひかりが提供エリア外のau・UQモバイルユーザーに特におすすめ。引越しが多い方にも、移転工事費が何度でも無料になる点が魅力です。",
    detailDescription:
      "ビッグローブ光は、KDDIグループのBIGLOBEが提供する光コラボレーションサービスです。NTTフレッツ光の回線を使用しているため全国で利用可能ですが、KDDIグループであるためau・UQモバイルとのセット割に対応しているのが大きな特徴です。auひかりが提供されていないエリア（関西の戸建てなど）に住んでいるauユーザーにとって、ビッグローブ光はauスマートバリューが適用できる貴重な選択肢です。UQモバイルの自宅セット割にも対応しているため、UQモバイルユーザーにもおすすめです。また、BIGLOBEモバイルを利用している場合は月額220円の割引が受けられます。ビッグローブ光ならではのメリットとして、引越し時の移転工事費が何度でも無料になる点が挙げられます。転勤が多い方や、将来引越しの予定がある方にとっては大きなメリットです。キャッシュバックは最大57,000円で、月額料金の大幅値引きと選択できるのも特徴です。値引きを選ぶと、マンションタイプで月額2,750円、戸建てタイプで月額3,850円と非常にリーズナブルな料金で利用できます（1年間の値引き期間中）。IPv6接続（IPoE方式）にも対応しているため、混雑時間帯でも比較的安定した通信が可能です。ただし、契約期間が3年と長めに設定されているため、短期間での利用を考えている方は注意が必要です。",
  },
  {
    rank: 7,
    name: "楽天ひかり",
    slug: "rakuten-hikari",
    monthlyFeeApartment: "4,180円",
    monthlyFeeHouse: "5,280円",
    speed: "最大1Gbps",
    speedActual: "下り平均: 210Mbps",
    setCampaign: "楽天モバイルとのセット特典",
    setCampaignDetail: "楽天モバイルユーザーは楽天市場でのポイント倍率が+4倍（SPU対象）。直接的な月額割引はないが、楽天経済圏でのメリットが大きい。",
    constructionFee: "戸建て: 22,000円 / マンション: 22,000円",
    constructionFeeNote: "工事費は有料（キャンペーンで実質無料になる場合あり）",
    cashback: "なし",
    cashbackDetail: "キャッシュバックはなし。代わりに楽天ポイント付与や月額料金割引キャンペーンが実施されることがある。",
    contractPeriod: "2年（自動更新）",
    contractPenalty: "戸建て: 5,280円 / マンション: 4,180円",
    area: "全国（NTTフレッツ光エリア）",
    features: [
      "楽天グループが提供する光コラボ",
      "楽天モバイルとの併用でSPU+4倍",
      "IPv6（クロスパス）対応",
      "楽天ポイントが貯まる",
    ],
    pros: [
      "楽天経済圏ユーザーはポイント還元でお得",
      "月額料金はフレッツ光と比較して安い",
      "IPv6（クロスパス）で安定した速度",
      "楽天モバイルとの相性が抜群",
    ],
    cons: [
      "キャッシュバックがない",
      "セット割による直接的な月額割引がない",
      "通信速度が他社と比較してやや遅め",
    ],
    recommendation:
      "楽天モバイルユーザー、および楽天経済圏を活用している方におすすめ。SPUのポイント倍率アップにより、楽天市場でのお買い物が実質的にお得になります。",
    detailDescription:
      "楽天ひかりは、楽天モバイル株式会社が提供する光コラボレーションサービスです。NTTフレッツ光の回線を使用し、全国で利用可能です。楽天ひかりの最大の特徴は、楽天モバイルとの併用によるSPU（スーパーポイントアッププログラム）のポイント倍率アップです。楽天ひかりと楽天モバイルを両方契約すると、楽天市場でのお買い物時のポイント倍率が+4倍になります。例えば、毎月楽天市場で3万円のお買い物をする場合、+4倍で毎月1,200ポイント（年間14,400ポイント）が追加で貯まる計算です。月額料金はマンションタイプ4,180円、戸建てタイプ5,280円と、光コラボの中では平均的な価格帯です。直接的なスマホの月額割引（セット割）はありませんが、楽天経済圏でのポイント還元を含めて考えると、楽天ユーザーにとっては十分にメリットがあります。IPv6（クロスパス）にも対応しており、混雑時間帯でも比較的安定した通信が可能です。ただし、実測値は下り平均210Mbps程度と、他社と比較するとやや控えめです。一般的なウェブ閲覧やSNS、動画視聴には十分な速度ですが、高速通信を重視する方は他の選択肢も検討することをおすすめします。キャッシュバックキャンペーンは基本的に実施されていないため、初期費用の面では他社より不利な場合があります。楽天カードでの支払いで楽天ポイントが貯まる点も含め、楽天のサービスを日常的に利用している方に向いている光回線です。",
  },
  {
    rank: 8,
    name: "So-net光",
    slug: "sonet-hikari",
    monthlyFeeApartment: "4,928円",
    monthlyFeeHouse: "6,138円",
    speed: "最大1Gbps",
    speedActual: "下り平均: 250Mbps",
    setCampaign: "NUROモバイルセット割",
    setCampaignDetail: "NUROモバイルとのセットで1年間NUROモバイル基本料無料。auスマートバリュー・UQモバイル自宅セット割にも対応（最大1,100円/月割引）。",
    constructionFee: "戸建て: 26,400円 / マンション: 26,400円",
    constructionFeeNote: "工事費実質無料キャンペーン適用可能",
    cashback: "最大50,000円",
    cashbackDetail: "公式サイトからの申し込みで最大50,000円キャッシュバック。開通後3ヶ月目と12ヶ月目の2回に分けて付与。",
    contractPeriod: "2年（自動更新）",
    contractPenalty: "戸建て: 4,580円 / マンション: 3,480円",
    area: "全国（NTTフレッツ光エリア）",
    features: [
      "ソニーネットワークコミュニケーションズが運営",
      "v6プラス標準対応で安定した速度",
      "S-SAFE（セキュリティソフト）無料",
      "au・UQモバイルのセット割に対応",
    ],
    pros: [
      "セキュリティソフトが無料で付属",
      "v6プラス対応で混雑時も安定",
      "au・UQモバイルユーザーはセット割でお得",
      "サポート体制が充実",
    ],
    cons: [
      "月額料金が他社と比較して高め",
      "キャッシュバックの申請が2回に分かれている",
      "契約期間内の解約で違約金が発生",
    ],
    recommendation:
      "セキュリティやサポートを重視する方におすすめ。au・UQモバイルユーザーで、auひかりが使えないエリアの方にも適しています。",
    detailDescription:
      "So-net光（So-net光プラス）は、ソニーネットワークコミュニケーションズが提供する光コラボレーションサービスです。NTTフレッツ光の回線を使用し、全国で利用可能です。So-net光の特徴として、セキュリティソフト「S-SAFE」が無料で利用できる点が挙げられます。通常月額550円相当のセキュリティソフトが最大7台まで無料で使えるため、セキュリティを重視する方にとっては大きなメリットです。v6プラスに標準対応しているため、混雑時間帯でも安定した通信速度を維持できます。実測値は下り平均250Mbps程度で、一般的な利用には十分な速度です。KDDIグループのソニーネットワークコミュニケーションズが運営しているため、auスマートバリューおよびUQモバイルの自宅セット割に対応しています。NUROモバイルとのセット割では、1年間NUROモバイルの基本料が無料になる特典もあります。キャッシュバックは最大50,000円ですが、開通3ヶ月目と12ヶ月目の2回に分けて申請・受取が必要です。申請を忘れるとキャッシュバックが受け取れないため注意が必要です。月額料金は戸建て6,138円、マンション4,928円と、光コラボの中ではやや高めの設定です。ただし、セキュリティソフトの無料利用やサポート体制の充実を考慮すると、総合的なコスパは悪くありません。インターネットのセキュリティに不安がある方や、手厚いサポートを求める方に向いている光回線です。",
  },
];

export default function RankingPage() {
  return (
    <>
      <div className="bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "光回線おすすめランキング" }]} />
        </div>
      </div>

      {/* Hero */}
      <section className="bg-[var(--color-section-bg)] pb-12 pt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block px-3 py-1 text-xs font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)] rounded-full mb-4">
              2026年4月最新
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
              光回線おすすめ8選を徹底比較
              <br className="hidden sm:block" />
              <span className="text-[var(--color-primary)]">スマホセット割でさらにお得</span>
            </h1>
            <p className="mt-4 text-base text-[var(--color-text-light)] max-w-2xl mx-auto leading-relaxed">
              月額料金・通信速度・キャッシュバック・工事費・セット割・契約期間を一覧で比較。あなたのスマホキャリアに合った最適な光回線が見つかります。
            </p>
          </div>
        </div>
      </section>

      {/* 目次 */}
      <section className="py-8 bg-white border-b border-[var(--color-border)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[var(--color-section-bg)] rounded-lg p-6 border border-[var(--color-border)]">
            <h2 className="text-lg font-bold text-[var(--color-text)] mb-4">この記事の目次</h2>
            <nav>
              <ol className="space-y-2 text-sm">
                <li>
                  <a href="#comparison-table" className="text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] hover:underline">
                    1. 光回線8社の比較一覧表
                  </a>
                </li>
                <li>
                  <a href="#selection-guide" className="text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] hover:underline">
                    2. スマホキャリア別おすすめ光回線
                  </a>
                </li>
                {providers.map((p) => (
                  <li key={p.slug}>
                    <a href={`#${p.slug}`} className="text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] hover:underline">
                      {p.rank + 2}. 第{p.rank}位: {p.name}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#how-to-choose" className="text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] hover:underline">
                    11. 光回線の選び方5つのポイント
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] hover:underline">
                    12. よくある質問
                  </a>
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section id="comparison-table" className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-8">
            光回線8社の比較一覧表
          </h2>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[900px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-3 text-left font-semibold whitespace-nowrap">順位</th>
                  <th className="px-3 py-3 text-left font-semibold whitespace-nowrap">光回線</th>
                  <th className="px-3 py-3 text-left font-semibold whitespace-nowrap">月額<br/>（マンション）</th>
                  <th className="px-3 py-3 text-left font-semibold whitespace-nowrap">月額<br/>（戸建て）</th>
                  <th className="px-3 py-3 text-left font-semibold whitespace-nowrap">最大速度</th>
                  <th className="px-3 py-3 text-left font-semibold whitespace-nowrap">実測値</th>
                  <th className="px-3 py-3 text-left font-semibold whitespace-nowrap">セット割</th>
                  <th className="px-3 py-3 text-left font-semibold whitespace-nowrap">キャッシュバック</th>
                  <th className="px-3 py-3 text-left font-semibold whitespace-nowrap">契約期間</th>
                </tr>
              </thead>
              <tbody>
                {providers.map((p, i) => (
                  <tr
                    key={p.slug}
                    className={`border-b border-[var(--color-border)] ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-section-bg)]"}`}
                  >
                    <td className="px-3 py-3 font-bold text-[var(--color-primary)]">{p.rank}位</td>
                    <td className="px-3 py-3 font-bold whitespace-nowrap">
                      <a href={`#${p.slug}`} className="text-[var(--color-accent)] hover:underline">
                        {p.name}
                      </a>
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">{p.monthlyFeeApartment}</td>
                    <td className="px-3 py-3 whitespace-nowrap">{p.monthlyFeeHouse}</td>
                    <td className="px-3 py-3 whitespace-nowrap">{p.speed}</td>
                    <td className="px-3 py-3 whitespace-nowrap">{p.speedActual}</td>
                    <td className="px-3 py-3">{p.setCampaign}</td>
                    <td className="px-3 py-3 whitespace-nowrap">{p.cashback}</td>
                    <td className="px-3 py-3 whitespace-nowrap">{p.contractPeriod}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-[var(--color-text-light)]">
            ※ 料金は税込表示です。キャッシュバック金額は時期やキャンペーンにより変動する場合があります。（2026年4月時点の情報）
          </p>
        </div>
      </section>

      {/* Selection Guide by Carrier */}
      <section id="selection-guide" className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-8">
            スマホキャリア別おすすめ光回線
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 border border-[var(--color-border)]">
              <h3 className="text-lg font-bold text-[var(--color-text)] mb-3">ドコモユーザー</h3>
              <p className="text-sm text-[var(--color-text-light)] mb-3">
                ドコモ光一択です。セット割で家族全員のスマホ代が最大1,100円/月割引。工事費完全無料も魅力。
              </p>
              <Link href="#docomo-hikari" className="text-sm font-semibold text-[var(--color-accent)] hover:underline">
                ドコモ光の詳細を見る →
              </Link>
            </div>
            <div className="bg-white rounded-lg p-6 border border-[var(--color-border)]">
              <h3 className="text-lg font-bold text-[var(--color-text)] mb-3">au・UQモバイルユーザー</h3>
              <p className="text-sm text-[var(--color-text-light)] mb-3">
                auひかりが最優先。エリア外ならビッグローブ光やSo-net光でもauスマートバリューが使えます。
              </p>
              <Link href="#au-hikari" className="text-sm font-semibold text-[var(--color-accent)] hover:underline">
                auひかりの詳細を見る →
              </Link>
            </div>
            <div className="bg-white rounded-lg p-6 border border-[var(--color-border)]">
              <h3 className="text-lg font-bold text-[var(--color-text)] mb-3">ソフトバンク・ワイモバイルユーザー</h3>
              <p className="text-sm text-[var(--color-text-light)] mb-3">
                ソフトバンク光がベスト。NURO光もおうち割光セットに対応。ワイモバイルなら最大1,650円割引。
              </p>
              <Link href="#softbank-hikari" className="text-sm font-semibold text-[var(--color-accent)] hover:underline">
                ソフトバンク光の詳細を見る →
              </Link>
            </div>
            <div className="bg-white rounded-lg p-6 border border-[var(--color-border)]">
              <h3 className="text-lg font-bold text-[var(--color-text)] mb-3">格安SIM・楽天モバイルユーザー</h3>
              <p className="text-sm text-[var(--color-text-light)] mb-3">
                GMOとくとくBB光が最安。セット割よりも月額料金の安さで勝負。楽天モバイルなら楽天ひかりもおすすめ。
              </p>
              <Link href="#gmo-hikari" className="text-sm font-semibold text-[var(--color-accent)] hover:underline">
                GMOとくとくBB光の詳細を見る →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Individual Provider Details */}
      {providers.map((p) => (
        <section
          key={p.slug}
          id={p.slug}
          className="py-12 bg-white border-b border-[var(--color-border)]"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Provider Header */}
            <div className="flex items-center gap-4 mb-6">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-primary)] text-white text-lg font-bold">
                {p.rank}
              </span>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)]">
                  第{p.rank}位: {p.name}
                </h2>
                <p className="text-sm text-[var(--color-text-light)]">{p.setCampaign}</p>
              </div>
            </div>

            {/* Detail Description */}
            <div className="prose prose-sm max-w-none mb-8">
              <p className="text-[var(--color-text)] leading-relaxed">
                {p.detailDescription}
              </p>
            </div>

            {/* Specs Table */}
            <div className="bg-[var(--color-section-bg)] rounded-lg border border-[var(--color-border)] overflow-hidden mb-8">
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-[var(--color-border)]">
                    <th className="px-4 py-3 text-left bg-gray-50 font-semibold text-[var(--color-text)] w-1/3 sm:w-1/4">月額料金（マンション）</th>
                    <td className="px-4 py-3 text-[var(--color-text)]">{p.monthlyFeeApartment}</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)]">
                    <th className="px-4 py-3 text-left bg-gray-50 font-semibold text-[var(--color-text)]">月額料金（戸建て）</th>
                    <td className="px-4 py-3 text-[var(--color-text)]">{p.monthlyFeeHouse}</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)]">
                    <th className="px-4 py-3 text-left bg-gray-50 font-semibold text-[var(--color-text)]">最大通信速度</th>
                    <td className="px-4 py-3 text-[var(--color-text)]">{p.speed}</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)]">
                    <th className="px-4 py-3 text-left bg-gray-50 font-semibold text-[var(--color-text)]">実測値</th>
                    <td className="px-4 py-3 text-[var(--color-text)]">{p.speedActual}</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)]">
                    <th className="px-4 py-3 text-left bg-gray-50 font-semibold text-[var(--color-text)]">セット割</th>
                    <td className="px-4 py-3 text-[var(--color-text)]">{p.setCampaignDetail}</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)]">
                    <th className="px-4 py-3 text-left bg-gray-50 font-semibold text-[var(--color-text)]">工事費</th>
                    <td className="px-4 py-3 text-[var(--color-text)]">
                      <div>{p.constructionFee}</div>
                      <div className="text-xs text-[var(--color-primary)] mt-1">{p.constructionFeeNote}</div>
                    </td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)]">
                    <th className="px-4 py-3 text-left bg-gray-50 font-semibold text-[var(--color-text)]">キャッシュバック</th>
                    <td className="px-4 py-3 text-[var(--color-text)]">
                      <div className="font-bold text-[var(--color-primary)]">{p.cashback}</div>
                      <div className="text-xs text-[var(--color-text-light)] mt-1">{p.cashbackDetail}</div>
                    </td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)]">
                    <th className="px-4 py-3 text-left bg-gray-50 font-semibold text-[var(--color-text)]">契約期間</th>
                    <td className="px-4 py-3 text-[var(--color-text)]">{p.contractPeriod}</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border)]">
                    <th className="px-4 py-3 text-left bg-gray-50 font-semibold text-[var(--color-text)]">解約金</th>
                    <td className="px-4 py-3 text-[var(--color-text)]">{p.contractPenalty}</td>
                  </tr>
                  <tr>
                    <th className="px-4 py-3 text-left bg-gray-50 font-semibold text-[var(--color-text)]">提供エリア</th>
                    <td className="px-4 py-3 text-[var(--color-text)]">{p.area}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Features */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-[var(--color-text)] mb-4">{p.name}の特徴</h3>
              <ul className="space-y-2">
                {p.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                    <span className="text-[var(--color-primary)] mt-0.5 shrink-0">&#10003;</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Pros and Cons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="bg-[var(--color-primary-light)] rounded-lg p-5">
                <h4 className="text-base font-bold text-[var(--color-primary-dark)] mb-3">メリット</h4>
                <ul className="space-y-2">
                  {p.pros.map((pro, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                      <span className="text-[var(--color-primary)] mt-0.5 shrink-0">&#9675;</span>
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-red-50 rounded-lg p-5">
                <h4 className="text-base font-bold text-red-700 mb-3">デメリット</h4>
                <ul className="space-y-2">
                  {p.cons.map((con, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[var(--color-text)]">
                      <span className="text-red-500 mt-0.5 shrink-0">&#9651;</span>
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Recommendation */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
              <h4 className="text-base font-bold text-[var(--color-accent)] mb-2">こんな人におすすめ</h4>
              <p className="text-sm text-[var(--color-text)] leading-relaxed">
                {p.recommendation}
              </p>
            </div>
          </div>
        </section>
      ))}

      {/* How to Choose */}
      <section id="how-to-choose" className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-8">
            光回線の選び方5つのポイント
          </h2>
          <div className="space-y-6">
            <div className="bg-white rounded-lg p-6 border border-[var(--color-border)]">
              <h3 className="text-base font-bold text-[var(--color-text)] mb-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--color-primary)] text-white text-sm font-bold mr-2">1</span>
                スマホとのセット割を最優先に考える
              </h3>
              <p className="text-sm text-[var(--color-text-light)] leading-relaxed pl-9">
                光回線選びで最も重要なのは、お使いのスマホとのセット割です。ドコモユーザーならドコモ光、auユーザーならauひかりというように、スマホキャリアに合った光回線を選ぶことで、毎月のスマホ代が最大1,100円割引されます。家族全員に適用されるため、年間で数万円の節約になります。格安SIMユーザーはセット割にこだわらず、月額料金の安いGMOとくとくBB光などがおすすめです。
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 border border-[var(--color-border)]">
              <h3 className="text-base font-bold text-[var(--color-text)] mb-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--color-primary)] text-white text-sm font-bold mr-2">2</span>
                月額料金だけでなくトータルコストで比較する
              </h3>
              <p className="text-sm text-[var(--color-text-light)] leading-relaxed pl-9">
                月額料金だけを見て安い回線を選ぶのは得策ではありません。キャッシュバック、工事費、セット割、オプション料金、解約金などを含めた「2年間のトータルコスト」で比較しましょう。月額料金が高くてもキャッシュバックが高額な回線の方が、トータルでは安くなるケースも多いです。
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 border border-[var(--color-border)]">
              <h3 className="text-base font-bold text-[var(--color-text)] mb-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--color-primary)] text-white text-sm font-bold mr-2">3</span>
                通信速度は実測値（下り平均速度）で判断する
              </h3>
              <p className="text-sm text-[var(--color-text-light)] leading-relaxed pl-9">
                光回線の「最大1Gbps」「最大2Gbps」という数値はあくまで理論値で、実際にはその速度は出ません。重要なのは実測値（ユーザーが実際に計測した速度の平均値）です。みんなのネット回線速度などの計測サイトで実測値を確認しましょう。一般的に下り200Mbps以上あれば、4K動画視聴やオンラインゲームも快適に利用できます。
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 border border-[var(--color-border)]">
              <h3 className="text-base font-bold text-[var(--color-text)] mb-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--color-primary)] text-white text-sm font-bold mr-2">4</span>
                提供エリアと住居タイプを事前に確認する
              </h3>
              <p className="text-sm text-[var(--color-text-light)] leading-relaxed pl-9">
                光回線は提供エリアが限られている場合があります。特にNURO光やauひかりは全国対応ではないため、申し込み前にエリア確認が必要です。また、マンション・アパートの場合は建物に光回線の設備が導入されているかどうかで、利用できるプランや月額料金が変わります。不動産管理会社に確認してみましょう。
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 border border-[var(--color-border)]">
              <h3 className="text-base font-bold text-[var(--color-text)] mb-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--color-primary)] text-white text-sm font-bold mr-2">5</span>
                キャッシュバックの受取条件と時期を確認する
              </h3>
              <p className="text-sm text-[var(--color-text-light)] leading-relaxed pl-9">
                高額キャッシュバックは魅力的ですが、受取条件や申請時期をしっかり確認しましょう。多くの場合、開通後数ヶ月後に届くメールから申請が必要で、申請期限を過ぎるとキャッシュバックが無効になります。有料オプションへの加入が条件になっている場合もあるため、実質的にいくら受け取れるのかを事前に計算しておくことが大切です。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-8">
            よくある質問
          </h2>
          <div className="space-y-6">
            <div className="border border-[var(--color-border)] rounded-lg p-6">
              <h3 className="text-base font-bold text-[var(--color-text)] mb-2">
                Q. 光回線の申し込みから開通までどのくらいかかりますか？
              </h3>
              <p className="text-sm text-[var(--color-text-light)] leading-relaxed">
                A. 通常2週間〜1ヶ月程度です。繁忙期（3月〜4月の引越しシーズン）は2ヶ月以上かかることもあります。NURO光は工事が2回必要なため、1〜3ヶ月かかる場合があります。マンションで既に設備が導入されている場合は比較的早く（1〜2週間程度で）開通可能です。
              </p>
            </div>
            <div className="border border-[var(--color-border)] rounded-lg p-6">
              <h3 className="text-base font-bold text-[var(--color-text)] mb-2">
                Q. 光回線とホームルーター（置くだけWiFi）、どちらがいいですか？
              </h3>
              <p className="text-sm text-[var(--color-text-light)] leading-relaxed">
                A. 自宅でインターネットを頻繁に使う方は光回線がおすすめです。通信速度が安定しており、データ容量の制限もありません。一方、工事ができない物件や短期間の利用であれば、工事不要ですぐに使えるホームルーターが便利です。ただし、ホームルーターは光回線と比べて速度が不安定になりやすく、混雑時間帯に速度低下する傾向があります。
              </p>
            </div>
            <div className="border border-[var(--color-border)] rounded-lg p-6">
              <h3 className="text-base font-bold text-[var(--color-text)] mb-2">
                Q. フレッツ光から光コラボへの乗り換え（転用）は簡単ですか？
              </h3>
              <p className="text-sm text-[var(--color-text-light)] leading-relaxed">
                A. はい、非常に簡単です。NTT東日本・西日本に「転用承諾番号」を取得し、希望の光コラボ事業者に申し込むだけで切り替わります。工事は不要で、通常1〜2週間で切り替えが完了します。回線品質はフレッツ光と同じNTT回線を使用するため変わりませんが、プロバイダのサービスが変わるため通信速度が改善するケースもあります。
              </p>
            </div>
            <div className="border border-[var(--color-border)] rounded-lg p-6">
              <h3 className="text-base font-bold text-[var(--color-text)] mb-2">
                Q. マンションでも光回線は使えますか？
              </h3>
              <p className="text-sm text-[var(--color-text-light)] leading-relaxed">
                A. マンションに光回線の設備が導入されていれば、マンションタイプ（月額3,500円〜4,500円程度）で利用できます。設備が導入されていない場合は、管理会社やオーナーの許可を得て戸建てタイプとして個別に引き込むか、工事不要のホームルーターを検討しましょう。NTTフレッツ光系（ドコモ光、ソフトバンク光など）は多くのマンションで導入されているため、利用しやすいです。
              </p>
            </div>
            <div className="border border-[var(--color-border)] rounded-lg p-6">
              <h3 className="text-base font-bold text-[var(--color-text)] mb-2">
                Q. IPv6対応の光回線を選ぶべきですか？
              </h3>
              <p className="text-sm text-[var(--color-text-light)] leading-relaxed">
                A. はい、IPv6（IPoE方式）に対応した光回線を選ぶことを強くおすすめします。従来のIPv4（PPPoE方式）は利用者が増える夜間帯に混雑して速度が低下しやすいですが、IPv6（IPoE方式）は混雑を回避できるため、時間帯を問わず安定した速度で利用できます。現在は主要な光回線のほとんどがIPv6に対応しています。
              </p>
            </div>
            <div className="border border-[var(--color-border)] rounded-lg p-6">
              <h3 className="text-base font-bold text-[var(--color-text)] mb-2">
                Q. 光回線を解約する際の注意点は？
              </h3>
              <p className="text-sm text-[var(--color-text-light)] leading-relaxed">
                A. 契約期間内の解約には違約金が発生します（多くの回線で3,000円〜6,000円程度）。また、工事費が「実質無料」の場合、残債が一括請求される場合があります。契約更新月（多くは24ヶ月目または36ヶ月目）に解約すれば違約金はかかりません。他社への乗り換えであれば、乗り換え先が違約金を負担してくれるキャンペーンを利用するとお得です。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
            あなたに最適な光回線を見つけましょう
          </h2>
          <p className="text-sm text-emerald-100 mb-6 leading-relaxed">
            スマホとのセット割を活用すれば、毎月の通信費を大幅に節約できます。
            <br className="hidden sm:block" />
            まずはスマホキャリアに合った光回線をチェックしてみてください。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/articles/smartphone-set/"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-emerald-50 rounded-lg transition-colors"
            >
              スマホセット割ガイドを読む
            </Link>
            <Link
              href="/articles/cost-saving/"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white border border-white hover:bg-white/10 rounded-lg transition-colors"
            >
              通信費の節約方法を見る
            </Link>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="py-12 bg-[var(--color-section-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-[var(--color-text)] mb-6">
            関連記事
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link href="/articles/smartphone-set/" className="group block p-4 bg-white border border-[var(--color-border)] rounded-lg hover:border-[var(--color-primary)] transition-colors">
              <h3 className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)]">光回線×スマホセット割完全ガイド</h3>
              <p className="mt-1 text-xs text-[var(--color-text-light)]">キャリア別の最安組み合わせ</p>
            </Link>
            <Link href="/articles/living-alone/" className="group block p-4 bg-white border border-[var(--color-border)] rounded-lg hover:border-[var(--color-primary)] transition-colors">
              <h3 className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)]">一人暮らしの光回線おすすめ5選</h3>
              <p className="mt-1 text-xs text-[var(--color-text-light)]">マンション・アパート向け</p>
            </Link>
            <Link href="/articles/cheap-sim-hikari/" className="group block p-4 bg-white border border-[var(--color-border)] rounded-lg hover:border-[var(--color-primary)] transition-colors">
              <h3 className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)]">格安SIM×光回線の安い組み合わせ</h3>
              <p className="mt-1 text-xs text-[var(--color-text-light)]">セット割で節約</p>
            </Link>
            <Link href="/articles/speed-comparison/" className="group block p-4 bg-white border border-[var(--color-border)] rounded-lg hover:border-[var(--color-primary)] transition-colors">
              <h3 className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)]">光回線の速度比較ランキング</h3>
              <p className="mt-1 text-xs text-[var(--color-text-light)]">実測値で選ぶ最速回線</p>
            </Link>
            <Link href="/articles/no-construction/" className="group block p-4 bg-white border border-[var(--color-border)] rounded-lg hover:border-[var(--color-primary)] transition-colors">
              <h3 className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)]">工事不要のネット回線おすすめ</h3>
              <p className="mt-1 text-xs text-[var(--color-text-light)]">すぐ使えるインターネット</p>
            </Link>
            <Link href="/articles/wifi-vs-hikari/" className="group block p-4 bg-white border border-[var(--color-border)] rounded-lg hover:border-[var(--color-primary)] transition-colors">
              <h3 className="text-sm font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)]">WiFi vs 光回線の比較</h3>
              <p className="mt-1 text-xs text-[var(--color-text-light)]">一人暮らしにはどっち？</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
