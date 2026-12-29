import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { SITE_META } from '../data/siteData';
import { OptimizedImage } from '../components/OptimizedImage';

interface Level1CoursePageProps {
  onNavigate: (pageId: string) => void;
  onOpenBooking: (serviceName?: string) => void;
}

export const Level1CoursePage: React.FC<Level1CoursePageProps> = ({
  onNavigate,
  onOpenBooking,
}) => {
  return (
    <div className="w-full bg-[#fcfbfa]">
      <div className="max-w-[840px] mx-auto px-4 sm:px-6 py-12 sm:py-20 space-y-24 sm:space-y-32">
        {/* Back Link */}
        <div>
          <button
            onClick={() => onNavigate('aura-soma')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] text-[#716c63] hover:text-[#2a2824] transition-colors cursor-pointer u-font tracking-wide"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Aura-Soma に戻る</span>
          </button>
        </div>

        {/* Title */}
        <section className="text-center">
          <h1 className="text-2xl sm:text-3xl font-light tracking-[2px] text-[#2c2a26] u-font leading-relaxed mb-8 sm:mb-12">
            オーラソーマ®ファウンデーションコース（レベル１）
          </h1>
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <OptimizedImage
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/565b4d5bdea9192d0f22ff3ed099a895_f379c0c5f4f7ecd8067c1b4258be4bee.jpg"
              alt="オーラソーマ レベル１"
              variant="landscape"
              priority
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>
        </section>

        {/* Subtle Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* すべては”くつろぎ”から始まる */}
        <section className="text-center">
          <h2 className="text-xl sm:text-2xl font-light tracking-[2px] text-[#2c2a26] u-font mb-8 sm:mb-10">
            すべては”くつろぎ”から始まる
          </h2>

          <div className="my-10 sm:my-14 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-4 text-justify">
            <p className="text-center font-normal text-sm sm:text-base text-[#2c2a26] py-4">
              オーラソーマレベル１は青のコースとも呼ばれており、<br />
              <strong className="text-[#2b2925]">くつろぎの中から生きる</strong>こと、<br />
              自分の<strong className="text-[#2b2925]">自然体につながり直す</strong>ことを大切にしています。
            </p>
          </div>

          <div className="photo-container-landscape my-12 sm:my-16 overflow-hidden">
            <OptimizedImage
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/d241bae0ca7be47147934dbb4a61bb70_1a602382ce5f6f7d5bc04bc1edad362d.jpg"
              alt="くつろぎ"
              variant="landscape"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>

          <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
            <p>
              クラスでは毎日、ポマンダーのワークによってまず自分自身に<strong className="text-[#2b2925]">保護と滋養</strong>を与えていきます。
            </p>
            <p>
              そのくつろぎのスペースの中から、その日何に意識を向けるかのシェアリングや瞑想をします。
            </p>
            <p>
              この作業は、私たちを自分自身やクラスメイトと繋げるだけでなく、より<strong className="text-[#2b2925]">大いなる存在との繋がり</strong>も深めてくれます。<br />
              それは、より大きな力の中で守られている、という<strong className="text-[#2b2925]">深い安心感</strong>をあなたに与えるでしょう。
            </p>
            <p>
              自分自身の魂や、サムシンググレートとともに生きる感覚を養っていきます。
            </p>
          </div>
        </section>

        {/* Subtle Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* オーラソーマの基盤を学ぶ */}
        <section className="text-center">
          <h2 className="text-xl sm:text-2xl font-light tracking-[2px] text-[#2c2a26] u-font mb-8 sm:mb-10">
            オーラソーマの基盤を学ぶ
          </h2>

          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <OptimizedImage
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/12e9781e17b6bf72760af78623dfd1f6_7a2386c95f1d0c62e0629a84126cd86d.jpg"
              alt="オーラソーマの基盤"
              variant="landscape"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>

          <div className="my-10 sm:my-14 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
            <p>
              オーラソーマを三段階で学んでいく、最初のコースです。<br />
              ここではオーラソーマのファウンデーション＝基礎を学んでいきます。
            </p>

            <div className="space-y-4 p-8 bg-[#faf8f3] rounded-[8px] border border-[#e8e2d7] text-left">
              <p>
                <strong className="text-[#2b2925]">＊オーラソーマの基本原理</strong><br />
                「無理強いしない、自分で選ぶ、魂のセラピー」<br />
                「偉大なる教師はあなたの中にいる」<br />
                「何をするかではなく、どう在るか」etc...
              </p>
              <p>
                <strong className="text-[#2b2925]">＊オーラソーマ誕生秘話</strong><br />
                「わからない」からのスタートと、シンクロによる導き
              </p>
              <p>
                <strong className="text-[#2b2925]">＊色の理論とメッセージ</strong><br />
                色には宇宙の真理が隠されている
              </p>
              <p>
                <strong className="text-[#2b2925]">＊サトルアナトミーと３つのスター</strong><br />
                エネルギー的解剖学から明らかになる、使命を生きるコツ
              </p>
              <p>
                <strong className="text-[#2b2925]">＊チャクラの基本</strong><br />
                チャクラを通じて見えてくるエネルギーの世界
              </p>
              <p>
                <strong className="text-[#2b2925]">＊コンサルテーションの基本</strong><br />
                １〜４本目のボトルをそれぞれどう読むか<br />
                選ばれたボトルのより深くにあるものを見ていく
              </p>
              <p>
                <strong className="text-[#2b2925]">＊各プロダクトと特徴と使い方</strong><br />
                植物界、鉱物界、人間界からの贈り物<br />
                プロダクツは生きている<br />
                オーラソーマの５本柱（イクイリブリアムボトル、ポマンダー、クイントエッセンス、カラーエッセンス、アークエンジェロイ）の特徴を知る
              </p>
              <p className="text-[#888]">etc...</p>
            </div>

            <div className="p-8 bg-[#fdfcf9] rounded-[8px] border border-[#e8e2d7] space-y-3 text-left">
              <p className="font-medium text-[#2c2a26]">【レベル１を修了した方には】</p>
              <p>＊イギリスのオーラソーマアカデミーより、レベル１コース修了証が発行されます。</p>
              <p>＊友人や近しい人たちに、無料のオーラソーマコンサルテーションを提供できます。</p>
              <p>＊レベル２コースの受講資格が得られます。（レベル３を修了し、イギリスに開業申請することでプロとして活動できます。）</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[640px] mx-auto my-12 sm:my-16">
            <div className="overflow-hidden">
              <OptimizedImage
                src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/128e658db645adbb764edf6ed34cd3ba_0995bbd193f307d95590f916a70621bd.jpg"
                alt="ボトルワーク"
                variant="card"
                className="w-full h-auto object-cover organic-photo"
              />
            </div>
            <div className="overflow-hidden">
              <OptimizedImage
                src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/b44122b1b01c59e2966eada145b9a4eb_4b9e60fd7b2db7ac65c6326aa2f09294.jpg"
                alt="コース風景"
                variant="card"
                className="w-full h-auto object-cover organic-photo"
              />
            </div>
          </div>

          <div className="my-10 sm:my-14 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
            <p>
              オーラソーマは生き物だから、それを学ぶコースも生き物。<br />
              Lyraのオーラソーマコースは<strong className="text-[#2b2925]">ライブ形式</strong>です！
            </p>
            <p>
              多くの知識を分かち合いますが、情報の塊として覚えるのではなく、たくさんの実演と実践を通じて、<strong className="text-[#2b2925]">生き生きとした叡智</strong>を分かち合います。
            </p>
            <p>
              どこの分野にどれだけ時間をかけるか、どんなことがわかち合われるかは、毎回変わるので、コースを何度も再受講される方もいるくらいです。<br />
              その瞬間にしか語られないもの、出会えない世界を一緒に旅していきましょう。
            </p>
          </div>
        </section>

        {/* Subtle Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* あなたの願いは、何ですか？ */}
        <section className="text-center">
          <h2 className="text-xl sm:text-2xl font-light tracking-[2px] text-[#2c2a26] u-font mb-10 sm:mb-12">
            あなたの願いは、何ですか？
          </h2>

          <div className="my-10 sm:my-14 max-w-[640px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-3 text-left bg-[#faf8f3] rounded-[8px] border border-[#e8e2d7] p-8 sm:p-12 shadow-xs">
            <p>＊ありのままの<strong className="text-[#2b2925]">自分を愛したい</strong>！</p>
            <p>＊<strong className="text-[#2b2925]">使命を知り</strong>、それを生きていく力をつけたい！</p>
            <p>＊自分自身をより<strong className="text-[#2b2925]">深く理解</strong>し、癒したい！</p>
            <p>＊大切な人を理解し、<strong className="text-[#2b2925]">癒しのサポート</strong>になる知識と技法を学びたい！</p>
            <p>＊<strong className="text-[#2b2925]">色やクリスタルやハーブ</strong>にもっと親しみたい！</p>
            <p>＊<strong className="text-[#2b2925]">チャクラ</strong>やエネルギーの基本について学びたい！</p>
            <p>＊自分の<strong className="text-[#2b2925]">仕事</strong>にオーラソーマを生かしたい！</p>
            <p>＊オーラソーマの<strong className="text-[#2b2925]">プロ</strong>になりたい！</p>
            <p>＊ハートを分かち合える<strong className="text-[#2b2925]">仲間</strong>が欲しい！</p>
            <p className="pt-6 text-center font-normal text-[#2b2925] border-t border-[#ede7de]">
              オーラソーマレベル１は、あなたのこの願いをサポートします。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[640px] mx-auto my-12 sm:my-16">
            <div className="overflow-hidden">
              <OptimizedImage
                src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/756505efcc3c17dec526a03540a7a06c_56a9a2798574372eca945cb31b418f7a.jpg"
                alt="レベル１ 1"
                variant="card"
                className="w-full h-auto object-cover organic-photo"
              />
            </div>
            <div className="overflow-hidden">
              <OptimizedImage
                src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/75ef1cbaec5bac31bec5c3dd48bec198_6ca4df8325dac2bc1fd1330699592f36.jpg"
                alt="レベル１ 2"
                variant="card"
                className="w-full h-auto object-cover organic-photo"
              />
            </div>
          </div>
        </section>

        {/* Subtle Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* お客様の声 */}
        <section className="text-center">
          <h2 className="text-xl sm:text-2xl font-light tracking-[2px] text-[#2c2a26] u-font mb-10 sm:mb-12">
            ＜お客様の声＞
          </h2>
          <div className="photo-container-landscape my-8 sm:my-12 overflow-hidden">
            <OptimizedImage
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/fae2b2b5d7f8936efbed6f78ee124b46_575f6e53b2a607fa329d66db9be09068.png"
              alt="お客様の声"
              variant="landscape"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>
        </section>

        {/* Subtle Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* スケジュール & お問い合わせ */}
        <section className="text-center">
          <h2 className="text-xl sm:text-2xl font-light tracking-[2px] text-[#2c2a26] u-font mb-6 sm:mb-8">
            ＜スケジュール＞
          </h2>
          <p className="text-xs sm:text-sm text-[#66625a] u-font leading-relaxed mb-8 sm:mb-10">
            日程や開催リクエストについては、お気軽にお問い合わせください。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onOpenBooking('オーラソーマレベル１問い合わせ')}
              className="btn__item"
            >
              オーラソーマレベル１問い合わせ
            </button>
            <a
              href={SITE_META.inquiryFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn__item"
            >
              リザストフォームから問い合わせ
            </a>
          </div>
        </section>

        {/* Subtle Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* プロフィール */}
        <section className="text-center">
          <h2 className="text-xl sm:text-2xl font-light text-center tracking-[2px] text-[#2c2a26] u-font mb-10 sm:mb-12">
            ＜プロフィール＞
          </h2>

          <div className="photo-container-portrait my-10 sm:my-14 overflow-hidden">
            <OptimizedImage
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/95d7a1180f3237fa1a2f00bbe3a58972_2d59f421e6d9d77dce1326ff5ca799f8.jpg"
              alt="Lyra"
              variant="portrait"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>

          <h3 className="text-base sm:text-lg font-normal text-center text-[#2c2a26] u-font my-8">
            Lyra　∞　いのちのことほぎ人　∞
          </h3>

          <div className="my-10 sm:my-14 max-w-[620px] mx-auto text-xs sm:text-[13px] text-[#444039] u-font leading-[2.6] space-y-4 text-justify">
            <p>✵広島生まれ。規格外の両親と7人の兄弟姉妹の波乱万丈な家庭で育つ。</p>
            <p>✵１３歳の時にワンネス意識を体験。宇宙の神秘についての探求が加速。</p>
            <p>✵早稲田大学入学。「本質を生きる」をテーマに精神世界×科学を探究。哲学、宗教、量子力学、脳科学、芸術など多様なアプローチから人間とは何か、命とは何かを見つめていくことに没頭する。</p>
            <p>✵大学卒業後、幼い頃からの家庭内不和、両親の離婚、警察沙汰、精神病、死などでボロボロになった自身を癒す過程を通じ、人が癒され解放されていくプロセスを学ぶ。</p>
            <p>✵2006年、国連のユースサミット「Peace and Spirituality」に日本代表として参加。</p>
            <p>✵2007年、大手企業の研修講師デビュー。ビジネスの世界に愛と精神性を含めていくチャレンジの日々を送る。</p>
            <p>✵2008年、結婚。体調不良をきっかけにそれまでのキャリアを手放し、スピリチュアルの世界ど真ん中に舵を切る。オーラソーマの個人セッションやワークショップを全国に提供。</p>
            <p>✵2014年、オーラソーマティーチャーとなり、国内外で多数のワークショップや資格認定コースを行う。</p>
            <p>✵2016年、株式会社設立。代表取締役に就任。2018年、離婚とともに退任。</p>
            <p>✵2022年、15年以上にわたり「セラピスト」として磨いてきたキャリアを全て手放し、「いのちとして在る」世界へと移行。「価値を提供する対価として収入を得る」働き方を終え、大自然とともに豊かさをクリエイトする実験を開始。</p>
            <p>✵マウイ、東京、大阪、広島、福岡、熊本、宮崎に出没しがち。</p>
            <div className="pt-6 border-t border-[#ede7de] space-y-2">
              <p className="font-bold text-[#2a2824]">【works】</p>
              <p>✵ありのままの命を丸々生きること</p>
              <p>✵個人セッションやワークショップ（国内外＆オンライン）</p>
              <p>✵歌や絵や言葉etcの分かち合い</p>
            </div>
            <div className="pt-4 border-t border-[#ede7de] space-y-2">
              <p className="font-bold text-[#2a2824]">【I am】</p>
              <p>✵いのちマニア・本物フェチ</p>
              <p>✵LGBTQ+</p>
              <p>✵アメリカ人×日本人</p>
              <p>✵知性×野性</p>
            </div>
          </div>
        </section>

        {/* Link to Essentials page within the site */}
        <div className="pt-10 border-t border-[#ede7de] text-center space-y-6">
          <p className="text-xs text-[#716c63] u-font">
            エッセンシャルズコースについて知りたい方はこちら
          </p>
          <button
            onClick={() => onNavigate('essentials')}
            className="btn__item"
          >
            エッセンシャルズコースについてはこちら
          </button>
        </div>
      </div>
    </div>
  );
};
