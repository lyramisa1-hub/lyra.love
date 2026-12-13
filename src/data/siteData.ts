export interface BlogPost {
  id: string;
  title: string;
  date: string;
  url: string;
  excerpt: string;
  content: string;
  tags?: string[];
}

export interface EquilibriumBottle {
  id: number;
  name: string;
  nameEn: string;
  upperColor: string;
  lowerColor: string;
  upperHex: string;
  lowerHex: string;
  theme: string;
  message: string;
  affirmation: string;
}

export interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  duration?: string;
  description: string;
}

export const SITE_META = {
  title: 'Lyra / Blessing of Life',
  subtitle: 'いのちを祝おう。 いのちを歌おう。',
  lead: 'あなたの「い(生)」「の」「ち(叡智)」を解き放つ。',
  description: 'Lyraが提供しているオーラソーマ、ワークショップ、ヒーリングについてお届けします。',
  quote: 'いのちを祝おう。 いのちを歌おう。歓びは生まれながらにしての権利なのだから。',
  lineUrl: 'https://lin.ee/CetUMgd',
  lineName: '黒ライラのここだけの話♡（公式LINE）',
  instagramUrl: 'https://www.instagram.com/lyra_maui/',
  instagramHandle: '@lyra_maui',
  reserveStockUrl: 'https://resast.jp/inquiry/102668',
  inquiryFormUrl: 'https://www.reservestock.jp/page/inquiry_form/33759',
  coverImage: 'https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/87db5d6e017a32adf4fda4dca4fa7515_4d70709d7930b1239d89835690e58596.jpg',
  ogImage: 'https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/d8895163cf83c9a3eae07761628715d1_fa4e68a8a2591591771635ea74b48d4c.jpg',
  profileImage: 'https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/b6bee626e62c73aa509dd3d88b5398fe_c89779ec1f67cd2739786c67f27cce1d.jpg',
  auraSomaImage: 'https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/96b9a57ffdad76cf987002dd0370171d_83ce606065757c22660adf270850031c.jpg',
  motherEarthImage: 'https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/f736b914329ca8e2e0afda55e00adf76_b6befedb6d4603d0785b1a7d44078677.jpg',
  redTentImage: 'https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/70a1be29224e64bef06d3c2dbeb7c4d9_e952878096d748ef72a40c8e31f58252.jpg',
  beeThePeaceImage: 'https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/b2fcf4bac770afa57650974d9b751108_f4cb82345a84d5bacd5f63178836eaa2.jpg',
  mauiHeroImage: 'https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/363a093798dd2f4032444756e84b1853_f9eecd350ad3e524bd2971081b98a68a.jpg',
  mauiRainbowImage: 'https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/5184a0b91756479c423c43467cc2f139_1494bd8addd19f486ad956e282b956cd.jpg',
  mauiDailyImage: 'https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/12b1639399ddf74f4774b3b1fa56d389_e30706dd90c5ed739133d9a902820d7a.jpg',
  mauiRetreatImage: 'https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/65221bb57f35184f56c3053becffbfdf_c9ff3c5aeaaf057d2553860c3f081a9a.jpg',
  instagramImage: 'https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/5cb6fd7e943d601be7b9b387ee594a89_cd5b37d56cc0788040962888a7c5f342.jpg'
};

export const NAV_ITEMS = [
  { id: 'maui', label: 'マウイ', path: '/pages/2203821/maui' },
  { id: 'aura-soma', label: 'オーラソーマ', path: '/pages/2203702/Aura-Soma' },
  { id: 'session', label: '個人セッション', path: '/pages/2203882/session' },
  { id: 'inochi', label: '遠隔チューニング', path: '/pages/2205155/inochi' },
  { id: 'redtent', label: '聖なる性', path: '/pages/3012088/redtent' },
  { id: 'home', label: 'HOME', path: '/' }
];

export const PROFILE_INFO = {
  name: 'Lyra',
  title: 'Artist of LIFE',
  subtitle: 'いのちのアーティスト',
  bioPoints: [
    '広島生まれ。規格外の両親と7人の兄弟姉妹の波乱万丈な家庭で育つ。',
    '１３歳の時にワンネス意識を体験。宇宙の神秘についての探求が加速。',
    '早稲田大学入学。「本質を生きる」をテーマに精神世界×科学を探究。哲学、宗教、量子力学、脳科学、芸術など多様なアプローチから人間とは何か、命とは何かを見つめていくことに没頭する。',
    '大学卒業後、幼い頃からの家庭内不和、両親の離婚、警察沙汰、精神病、死などでボロボロになった自身を癒す過程を通じ、人が癒され解放されていくプロセスを学ぶ。',
    '2006年、国連のユースサミット「Peace and Spirituality」に日本代表として参加。',
    '2007年、大手企業の研修講師デビュー。ビジネスの世界に愛と精神性を含めていくチャレンジの日々を送る。',
    '2008年、結婚。体調不良をきっかけにそれまでのキャリアを手放し、スピリチュアルの世界ど真ん中に舵を切る。オーラソーマの個人セッションやワークショップを全国に提供。',
    '2014年、オーラソーマティーチャーとなり、国内外で多数のリトリートやコースを行う。',
    '2016年、株式会社設立。代表取締役に就任。2018年、離婚とともに退任。',
    '2022年、15年以上にわたり「セラピスト」として磨いてきたキャリアを全て手放し、「いのちとして在る」世界へと移行。「価値を提供する対価として収入を得る」働き方を終え、大自然とともに豊かさをクリエイトする実験を開始。',
    '東京、大阪、広島、福岡、熊本、宮崎、マウイに出没しがち。'
  ],
  works: [
    'ありのままの命を丸々生きること',
    '個人セッションやワークショップ（国内外＆オンライン）',
    '歌や絵や言葉etcの分かち合い'
  ],
  identity: [
    'いのちマニア・本物フェチ',
    'LGBTQ+',
    'アメリカ人 × 日本人',
    '知性 × 野性'
  ]
};

export const YOUTUBE_VIDEOS: VideoItem[] = [
  {
    id: 'pan',
    youtubeId: 'pSY5CKBLJ0A',
    title: '世界はオンナのパワーを求めてる！新ボトル「パン」からのメッセージ',
    description: 'オーラソーマのイクイリブリアムボトル「パン」を通して紐解く、女性性の解放と大自然のエネルギーについて。'
  },
  {
    id: 'maui-video',
    youtubeId: 'iimpZslI6F4',
    title: 'マウイ島 *Maui, Hawaii',
    description: '地球のハートチャクラと呼ばれるハワイ・マウイ島。大自然の息吹と生命のくつろぎの映像記録。'
  },
  {
    id: 'wind-age',
    youtubeId: 'jcNlRhPGcdM',
    title: 'New Age has come!! 風の時代到来！母なる地球ガイアが教えてくれた大切なポイント',
    description: '激動の時代において私たちが自分自身の中心に還り、宇宙の有機的秩序とともに生きるヒント。'
  },
  {
    id: 'redtent-tv',
    youtubeId: 'Wvfnmb5dYc4',
    title: '【RedTent TV 】Vol.1 セクシャリティってなぁに？',
    description: '聖なる性の集う場所「Red Tent」。タブーを超えて命とセクシャリティを祝うトークシリーズ。'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '59299136',
    title: 'ありのままは綺麗事？',
    date: '2026.10.05 10:43',
    url: 'https://lyramisa.theblog.me/posts/59299136',
    tags: ['Bee the Peace', 'オーラソーマ', 'エッセイ'],
    excerpt: 'Bee the Peace 誕生秘話② オーラソーマの叡智の中に、名前（氏名）から使命を導き出すというものがある。3年前のラハイナ火災の時、その出来事に圧倒された私は、ラハイナが身を挺して伝えてくれているメッセージは何かを読み解こうとした...',
    content: `Bee the Peace 誕生秘話②

オーラソーマの叡智の中に、
名前（氏名）から使命を導き出す
というものがある。

3年前のラハイナ火災の時
その出来事に圧倒された私は、
ラハイナが身を挺して伝えてくれているメッセージは何か
それを読み解くことでなんとか心を落ち着けようとした。

使命ボトルは６本ほど出てくるのだが、
それらを読み解くと、
「世界平和」「集合無意識の癒し」「女性性の解放」
など、壮大すぎるテーマが並んでいた。

そしてその根底に流れていたのは、
『ありのままの自分で生きる』
ということだった。

「ありのまま」って、耳触りはいいけれど、
本当のところ、綺麗事なんだろうか？

私たちが自分を取り繕うのをやめて、
弱さも、醜さも、怒りも、悲しみも、
そして美しさも、途方もない才能も、
そのすべてを丸ごと受け止めてそこに立つとき。

それは甘えでも逃げでもなく、
最も勇気のいる、神聖な祈りなのだと私は思う。`
  },
  {
    id: '59290020',
    title: 'Bee the Peace 誕生秘話',
    date: '2026.10.02 08:56',
    url: 'https://lyramisa.theblog.me/posts/59290020',
    tags: ['Bee the Peace', '遠隔チューニング', 'マウイ'],
    excerpt: 'Bee the peace. Bee the piece. ただ自分のままで そこにある。8、という数字が気になり出したのは、2026年の年初め。その年がどんな一年になるかを割り出している時だった...',
    content: `Bee the peace. Be the piece.
ただ自分のままで そこにある。

8、という数字が気になり出したのは、
2026年の年初め。
その年がどんな一年になるかを
割り出している時だった。

2026年として見たら、10（2＋0＋2＋6）。
グリーン×グリーンの10番ボトル。
26年（2＋6）や令和で言うと、8。

8という数字は、蜂（Bee）のダンス。
メビウスの輪。無限の循環。
そして、蜂たちの生態系。

数万匹の個体が、誰からの指示も受けず、
ただ自らのいのちを全うすることで
全体として完璧なハーモニーを奏でている。

誰かが誰かをコントロールすることのない世界。
それぞれがそれぞれのピース（piece）として輝き、
全体としてピース（peace）を創り出す。

この調律を、世界中の人たちと分かち合いたい。
そうして「Bee the Peace」は生まれました。`
  },
  {
    id: '52466692',
    title: '対立を超えた世界の色合い',
    date: '2024.03.28 10:27',
    url: 'https://lyramisa.theblog.me/posts/52466692',
    tags: ['オーラソーマ', '意識の変容', '色彩'],
    excerpt: '白か黒か、正しいか間違っているか。二元論の世界に疲れてしまったあなたへ。オーラソーマが教えてくれる、虹のグラデーションの真実...',
    content: `白か黒か、善か悪か、敵か味方か。
私たちの社会は、常に対立の構図を作り出します。

けれど、光をプリズムに通したとき、
そこに現れるのは分離ではなく
途切れのない美しいグラデーションです。

レッドからバイオレットへ。
どの色も、隣の色を否定することなく、
自然に移り変わっていく。

オーラソーマのボトルを見つめていると、
対立していたはずの２つの極が、
上下の層として１つのガラスの中に溶け合っていることに気づきます。

意識（上層）と無意識（下層）。
光（Visible）と影（Invisible）。
両方があって、初めて「全体」になる。

対立を超える道は、どちらかを排除することではなく、
両方を抱きしめられるだけの器へと
私たちが拡がっていくことなのです。`
  },
  {
    id: '37431443',
    title: '逢いたかった自分が待っていた',
    date: '2022.09.13 10:07',
    url: 'https://lyramisa.theblog.me/posts/37431443',
    tags: ['個人セッション', '気づき', '魂の旅'],
    excerpt: 'セッションを通じて人が本来の輝きを取り戻す瞬間に立ち会うたび、胸が熱くなります。外側に答えを探し疲れた旅人が、最後にたどり着く場所...',
    content: `「ずっと、外側に正解を探していました」

セッションを終えたクライアントさんが、
涙を拭いながらそうおっしゃいました。

いい娘でいなきゃ。
立派な母でいなきゃ。
役に立つ人間でいなきゃ。

たくさんの役割の鎧を着込んで、
息も絶え絶えになっていた彼女が、
直感で選んだ４本のボトル。

そこに映し出されていたのは、
傷つきながらもずっと奥底で光り続けていた、
純粋で無邪気な、本来の魂の姿でした。

「ずっと逢いたかったのは、
誰でもない、自分自身だったんですね」

その微笑みを見たとき、
この仕事をしていて本当によかったと
心から感謝が湧き上がってきます。`
  },
  {
    id: '37328911',
    title: '私の体は生きている',
    date: '2022.09.08 13:40',
    url: 'https://lyramisa.theblog.me/posts/37328911',
    tags: ['身体', 'いのち', 'Red Tent'],
    excerpt: '頭ばかりで生きていませんか？呼吸を止め、肩に力を入れ、未来の不安と過去の後悔を行ったり来たり。でも、あなたの肉体は今この瞬間に鼓動を刻んでいます...',
    content: `頭ばかりで生きていませんか？

タスクをこなすため、
スケジュールを守るため、
期待に応えるため。

呼吸は浅くなり、お腹は冷え、
子宮の声はかき消されていく。

けれど、耳をすませてみてください。
トクトクと脈打つ心臓。
吸っては吐いていく温かな空気。
何十兆もの細胞が、休むことなく
あなたを生かし続けてくれています。

体は、魂の神殿です。
性を慈しむことも、
美味しいものを味わうことも、
風の心地よさに目を細めることも、
肉体があるからこそ体験できる、この星の最高のギフト。

今日は一度、自分の胸やお腹に優しく手を当てて、
「いつも生きていてくれてありがとう」と
声をかけてあげてください。`
  },
  {
    id: '37173707',
    title: '愛し方を覚え直してこい',
    date: '2022.09.04 09:54',
    url: 'https://lyramisa.theblog.me/posts/37173707',
    tags: ['パートナーシップ', '愛', '聖なる性'],
    excerpt: '痛烈なタイトルのこの言葉は、かつて私が大自然とスピリットから突きつけられた、最大の愛のメッセージでした...',
    content: `「愛し方を覚え直してこい」

かつて人生の大きな壁にぶつかり、
絶望の中で大自然に身を投げ出したとき、
ハートの奥底に雷鳴のように響いた言葉です。

それまで私が「愛」だと思っていたものは、
相手をコントロールすることだったり、
見捨てられないための取引だったり、
自己犠牲を相手に押し付けることだったりしました。

それは愛ではなく、恐れの変形だったのです。

本当の愛とは、相手を自由にすること。
そして何より、自分自身を自由にしてあげること。

相手の境界線を尊重し、
自分の境界線も大切に慈しむこと。

奪い合う愛から、
溢れ出たものを分かち合う愛へ。
私たちは今、その愛のレッスンを生きているのだと思います。`
  }
];

export const EQUILIBRIUM_BOTTLES: EquilibriumBottle[] = [
  {
    id: 1,
    name: 'フィジカルレスキュー',
    nameEn: 'Physical Rescue',
    upperColor: 'ブルー',
    lowerColor: 'ディープマゼンタ',
    upperHex: '#2563EB',
    lowerHex: '#4C0519',
    theme: '日常のあらゆる緊急時に。平安と深い愛のケア。',
    message: '高い意志と神聖な愛が結びつき、肉体とオーラ全体に深い安らぎと滋養をもたらします。',
    affirmation: '「私は全宇宙の愛に包まれ、今ここで深い安らぎの中にくつろぎます。」'
  },
  {
    id: 5,
    name: 'サンライズ / サンセット',
    nameEn: 'Sunrise / Sunset',
    upperColor: 'イエロー',
    lowerColor: 'レッド',
    upperHex: '#FBBF24',
    lowerHex: '#DC2626',
    theme: 'エネルギーの再生。喜びと情熱の融合。',
    message: '第1チャクラと第3チャクラを活性化し、地に足をつけながら生命の歓喜をスパークさせます。',
    affirmation: '「私の内なる太陽が昇り、生命の情熱が歓びとなって溢れ出します。」'
  },
  {
    id: 10,
    name: '行って木を抱きなさい',
    nameEn: 'Go Hug a Tree',
    upperColor: 'グリーン',
    lowerColor: 'グリーン',
    upperHex: '#15803D',
    lowerHex: '#166534',
    theme: 'ハートのスペース。カルマの解消と新しい方向性。',
    message: 'マウイの大自然のようにハートを無限に広げ、決断と前進のための静寂なスペースを創ります。',
    affirmation: '「私のハートには広大なスペースがあり、私は真実の道を歩んでいます。」'
  },
  {
    id: 20,
    name: 'チャイルドレスキュー / スターチャイルド',
    nameEn: 'Child Rescue / Star Child',
    upperColor: 'ブルー',
    lowerColor: 'ピンク',
    upperHex: '#60A5FA',
    lowerHex: '#F472B6',
    theme: '無条件の愛。インナーチャイルドの癒しと無垢な信頼。',
    message: '自分自身をありのままに無条件に愛すること。傷ついた子ども心をあたたかく抱擁します。',
    affirmation: '「私はありのままの自分を愛し、子ども時代からの無垢な光を取り戻します。」'
  },
  {
    id: 26,
    name: 'エーテルレスキュー / ハミングバード',
    nameEn: 'Etheric Rescue / Humpty Dumpty',
    upperColor: 'オレンジ',
    lowerColor: 'オレンジ',
    upperHex: '#F97316',
    lowerHex: '#EA580C',
    theme: 'ショックとトラウマの解放。タイムラインの修復。',
    message: '過去のあらゆるショックをエーテル体から解き放ち、洞察と歓喜のエッセンスへと昇華します。',
    affirmation: '「私は過去のショックを手放し、今この瞬間の歓びを受け入れます。」'
  },
  {
    id: 44,
    name: '守護天使',
    nameEn: 'The Guardian Angel',
    upperColor: 'ライラック',
    lowerColor: 'ペールブルー',
    upperHex: '#C084FC',
    lowerHex: '#93C5FD',
    theme: '天界の変容。神聖な保護と平穏なコミュニケーション。',
    message: '高次のスピリットとつながり、言葉にならない想いを優美な愛のメッセージへと昇華させます。',
    affirmation: '「私は天使たちの守護の中にあり、平和な言葉を世界と分かち合います。」'
  },
  {
    id: 52,
    name: 'レディ ナダ',
    nameEn: 'Lady Nada',
    upperColor: 'ペールピンク',
    lowerColor: 'ペールピンク',
    upperHex: '#FBCFE8',
    lowerHex: '#F472B6',
    theme: '無条件の愛の受容。自分自身を深く慈しむこと。',
    message: '音なき音、聖なる愛の周波数。女性性の神聖さを目覚めさせ、ハートの奥底を優しく溶かします。',
    affirmation: '「私は愛そのものです。私はありのままの私を全面的に認め、愛します。」'
  },
  {
    id: 67,
    name: '愛の小瓶',
    nameEn: 'Love in the Little Things',
    upperColor: 'マゼンタ',
    lowerColor: 'マゼンタ',
    upperHex: '#9D174D',
    lowerHex: '#831843',
    theme: '小さなことへの愛。細部に宿る神聖さ。',
    message: '日々のささやかな瞬間や日常の営みの中に、途方もない宇宙の愛と叡智を見出す力。',
    affirmation: '「私は日常のささやかな瞬間に神聖な愛を見出し、感謝と喜びを捧げます。」'
  },
  {
    id: 87,
    name: '愛の叡智',
    nameEn: 'Wisdom of Love',
    upperColor: 'ペールコーラル',
    lowerColor: 'ペールコーラル',
    upperHex: '#FCA5A5',
    lowerHex: '#F87171',
    theme: '報われない愛の克服。真の共感と相互受容。',
    message: '過去の悲しみを超え、自分と他者が対等に響き合う、成熟した愛の叡智を開きます。',
    affirmation: '「私は愛を受け取り、愛を与え、宇宙の調和の中で安心して輝きます。」'
  },
  {
    id: 110,
    name: '大天使アンビエル',
    nameEn: 'Archangel Ambiel',
    upperColor: 'ペールローズピンク',
    lowerColor: 'ディープマゼンタ',
    upperHex: '#F9A8D4',
    lowerHex: '#4C0519',
    theme: '真実の愛の明晰さ。自己受容を通じた覚醒。',
    message: '深淵なる神聖な源泉から、微細な愛の光が立ち昇り、すべてをあるがままに祝福します。',
    affirmation: '「私は自己の影をも愛し、真理の光とともに軽やかに生きることを選びます。」'
  },
  {
    id: 117,
    name: 'パン',
    nameEn: 'Pan',
    upperColor: 'ターコイズ',
    lowerColor: 'レッド',
    upperHex: '#0D9488',
    lowerHex: '#DC2626',
    theme: '大自然のスピリット。創造性と個性の覚醒。',
    message: 'ハートとグラウンディングの統合。野性的な生命力とクリエイティブな表現が一体となります。',
    affirmation: '「私は母なる地球と一体となり、私の真実の歌を歓びの中で響かせます。」'
  },
  {
    id: 119,
    name: 'ケレス',
    nameEn: 'Ceres',
    upperColor: 'オレンジ',
    lowerColor: 'ディープマゼンタ',
    upperHex: '#F97316',
    lowerHex: '#4C0519',
    theme: '母なる大地の癒し。豊かな実りと女性性の救済。',
    message: '大地と子宮の深い絆を取り戻し、自分自身を豊かに養う力。あらゆる喪失からの再生。',
    affirmation: '「私は母なる大地の恵みを受け入れ、豊かな実りを人生にもたらします。」'
  }
];
