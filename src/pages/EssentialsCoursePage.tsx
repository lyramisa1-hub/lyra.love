import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { SITE_META } from '../data/siteData';
import { OptimizedImage } from '../components/OptimizedImage';

interface EssentialsCoursePageProps {
  onNavigate: (pageId: string) => void;
  onOpenBooking: (serviceName?: string) => void;
}

export const EssentialsCoursePage: React.FC<EssentialsCoursePageProps> = ({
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
            オーラソーマ®エッセンシャルズ プレゼンターコース
          </h1>
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <OptimizedImage
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/26ff5ceab0bfcbf5a0216ee3c55fea5c_b34f565a5fbf8189a34b3910633f2b1a.jpg"
              alt="オーラソーマ エッセンシャルズ"
              variant="landscape"
              priority
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>
        </section>

        {/* Subtle Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* ”本質に、還る” */}
        <section className="text-center">
          <h2 className="text-xl sm:text-2xl font-light tracking-[2px] text-[#2c2a26] u-font mb-8 sm:mb-10">
            ”本質に、還る”
          </h2>

          <div className="my-10 sm:my-14 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
            <p className="text-center font-normal text-sm sm:text-base text-[#2c2a26] py-4">
              自分を惹きつけるボトルを見て、<br />
              体に塗って味わい、<br />
              自分自身を思い出す。
            </p>
            <p>
              オーラソーマは、このような非常にシンプルな仕組みから始まりました。
            </p>
            <p>
              それから３３年あまり。<br />
              色とボトルに関するたくさんの素晴らしい知識と経験が集結し、オーラソーマは色だけでなく数秘、占星術、カバラ、タロットという古代からの叡智をも含む、膨大なシステムへと成長しました。
            </p>
          </div>

          <div className="photo-container-landscape my-12 sm:my-16 overflow-hidden">
            <OptimizedImage
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/f8e7f3937b500ef014fd155a9c139ed0_b398fc4cd005798af36fd9861948ceef.jpg"
              alt="オーラソーマの叡智"
              variant="landscape"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>

          <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
            <p>
              その深遠な世界に魅了されながらも、いつからか膨大に増えた知識の海の中で、ボトルを「感じ・味わう」という最も重要なことが置き去りにされることも増えてきました。
            </p>
            <p>
              豊かな知識は豊かなコンサルテーションに貢献もしましたが、枝葉に気を取られ、肝心な幹の部分が見えにくくもなりました。
            </p>
            <p>
              そこで、<strong className="text-[#2b2925]">オーラソーマの原点に戻る</strong>べく誕生したのが、このエッセンシャルズコースです。<br />
              オーラソーマの知識を手放し、エッセンスにのみ触れる作業は、あなたの持っている肩書きや能力を超えた先にある、自分自身の<strong className="text-[#2b2925]">本質に還る旅</strong>なのです。
            </p>
            <p>
              また、オーラソーマをこれから学びたい方は、知識がない真っさらな状態で色のエネルギーに触れられる<strong className="text-[#2b2925]">たった一度</strong>の素晴らしい機会です。
            </p>
            <p>
              すでにオーラソーマを学んでいる方にとっては、知識によって生まれた枠を超えて色の世界とさらに深みを持つ最善の機会であり、オーラソーマの<strong className="text-[#2b2925]">初心に還る</strong>、素晴らしいギフトとなるでしょう。
            </p>
          </div>
        </section>

        {/* Subtle Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* ”感じる” */}
        <section className="text-center">
          <h2 className="text-xl sm:text-2xl font-light tracking-[2px] text-[#2c2a26] u-font mb-8 sm:mb-10">
            ”感じる”
          </h2>

          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <OptimizedImage
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/7c0908aaf39fcb8a7b3a734f743e9238_92d07c66015d4e5899aa79c9717487a9.jpg"
              alt="感じる"
              variant="landscape"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>

          <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
            <p>
              オーラソーマエッセンシャルズコースは、深遠で美しいオーラソーマカラーケアシステムの最も本質（エッセンス）である<strong className="text-[#2b2925]">「オーラソーマを感じる」こと</strong>に意識を向けた３日間のコースです。
            </p>
            <p>
              オーラソーマの美しいボトルを始めとした様々なプロダクツたち。その中には、<strong className="text-[#2b2925]">クリスタルと、ハーブと、色</strong>が詰まっており、それぞれに独自のバイブレーションとエネルギーを持っています。
            </p>
            <p>
              そのプロダクツたちを<strong className="text-[#2b2925]">ふんだんに</strong>使いながら、このコースのために作られた<strong className="text-[#2b2925]">特別な音楽</strong>をも取り入れ、色の<strong className="text-[#2b2925]">奥深い世界</strong>を３日間かけてじっくり味わっていきます。
            </p>
          </div>
        </section>

        {/* Subtle Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* ”教えない学校” */}
        <section className="text-center">
          <h2 className="text-xl sm:text-2xl font-light tracking-[2px] text-[#2c2a26] u-font mb-8 sm:mb-10">
            ”教えない学校”
          </h2>

          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <OptimizedImage
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/aae4f9935fca28dc030112b1f14154b8_fee3712472dc9e2185bc60b928b74e5f.jpg"
              alt="教えない学校"
              variant="landscape"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>

          <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
            <p>
              本コースの特徴は、「教えない」ことにあります。<br />
              なぜか。<br />
              それは<br />
              <strong className="text-[#2b2925]">「偉大な教師は、あなたの中にいる」</strong><br />
              というのが、オーラソーマの大前提だからです。
            </p>
            <p>
              オーラソーマは、鏡のようなもの。<br />
              顔は生まれた時からずっと自分と共にありますが、自分では直接見ることができないので、鏡を使って自分の顔を知ります。<br />
              自分の魂も同じこと。<br />
              生まれた時からずっと共にあるのですが、自分では直接見るのが難しいので、オーラソーマという鏡を使って自分を知っていくのです。
            </p>
            <p>
              オーラソーマのボトルたちはサポーターであり、大切なのは<br />
              <strong className="text-[#2b2925]">「あなたの中にすでに答えはある。」</strong><br />
              ということを、心から感じられることです。
            </p>
            <p>
              すべての人が、自分自身の中にある答えを映し出している色を<strong className="text-[#2b2925]">選ぶ力</strong>があり、色からのメッセージを<strong className="text-[#2b2925]">受け取る力がある</strong>。<br />
              そのことを、体感的に気づいてもらうことが、このコースの最大の特徴だから、あえて”教えない”のです。
            </p>
            <p>
              自分の中にある答えを<strong className="text-[#2b2925]">信頼する力</strong>。<br />
              それを世界と<strong className="text-[#2b2925]">分かち合っていく力</strong>。<br />
              これらを身につけていくコースです。
            </p>
          </div>
        </section>

        {/* Subtle Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* ”ただ、在る” */}
        <section className="text-center">
          <h2 className="text-xl sm:text-2xl font-light tracking-[2px] text-[#2c2a26] u-font mb-8 sm:mb-10">
            ”ただ、在る”
          </h2>

          {/* Portrait photo - balanced max-w-[330px] */}
          <div className="photo-container-portrait my-10 sm:my-14 overflow-hidden">
            <OptimizedImage
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/07e38ff9e80b8124245a04a910af4bff_c880f47e2bcfea620adb71270c6aef19.jpg"
              alt="ただ、在る"
              variant="portrait"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>

          <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
            <p>
              「色の知識を使う」ことを一度止め、「色とともに在り、そのヴァイブレーションを感じる」ことは、<br />
              <strong className="text-[#2b2925]">「何かをする」</strong>ことに価値を置いた世界から、<strong className="text-[#2b2925]">「自分自身としてただそこに在る」</strong>世界への素晴らしい移行の始まりです。
            </p>
            <p>
              <strong className="text-[#2b2925]">全てのDoingを超えたところにある、Being。</strong><br />
              それこそが、<strong className="text-[#2b2925]">あなたの本質</strong>、エッセンスです。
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
            <p>＊自分自身の<strong className="text-[#2b2925]">本質</strong>を思い出したい！</p>
            <p>＊オーラソーマの本質を<strong className="text-[#2b2925]">体感</strong>したい！</p>
            <p>＊「する」でなく<strong className="text-[#2b2925]">「在る」ことのパワフルさ</strong>を体感したい！</p>
            <p>＊自分の中に<strong className="text-[#2b2925]">「偉大な教師」</strong>がいることを実感したい！</p>
            <p>＊<strong className="text-[#2b2925]">直感</strong>によるセッションができるようになりたい！</p>
            <p>＊自分の仕事に、オーラソーマの<strong className="text-[#2b2925]">エッセンス</strong>を取り入れたい！</p>
            <p>＊<strong className="text-[#2b2925]">色やクリスタルやハーブ</strong>の持つエネルギーを味わいたい！</p>
            <p>＊オーラソーマをもう一度<strong className="text-[#2b2925]">学び直し</strong>たい！</p>
            <p>＊本質で繋がれる<strong className="text-[#2b2925]">仲間</strong>が欲しい！</p>
            <p className="pt-6 text-center font-normal text-[#2b2925] border-t border-[#ede7de]">
              オーラソーマエッセンシャルズコースは、あなたのこの願いをサポートします。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[640px] mx-auto my-12 sm:my-16">
            <div className="overflow-hidden">
              <OptimizedImage
                src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/ad87720c9cd45c1cf41098f18ead876c_8f17517e6f4137ed82aa84d83e840e34.jpg"
                alt="エッセンシャルズ 1"
                variant="card"
                className="w-full h-auto object-cover organic-photo"
              />
            </div>
            <div className="overflow-hidden">
              <OptimizedImage
                src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/ef6d7a2240fc9946a6141d318fcccc99_c7c0e9db422869b989baa11062220bed.jpg"
                alt="エッセンシャルズ 2"
                variant="card"
                className="w-full h-auto object-cover organic-photo"
              />
            </div>
          </div>

          <div className="my-10 sm:my-14 max-w-[640px] mx-auto text-xs sm:text-[13px] text-[#555048] u-font leading-[2.5] p-8 bg-[#fdfcf9] rounded-[8px] border border-[#e8e2d7] text-left">
            <p className="font-medium text-[#2c2a26] pb-2">このコースを修了すると...</p>
            <p>
              オーラソーマの他のコースをまだ学ばれていない方も、マイク・ブース氏による2日間のインストラクターコースに参加し、このエッセンシャルズ プレゼンターコース(３日間）を開催するインストラクターの資格を得ることが出来ます。
            </p>
          </div>

          <div className="photo-container-landscape my-12 sm:my-16 overflow-hidden">
            <OptimizedImage
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/5b6908ca00dfcc53c99d14ead9151c91_6c71c40c490063973c23221fe16de977.jpg"
              alt="インストラクター"
              variant="landscape"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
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
              onClick={() => onOpenBooking('エッセンシャルズプレゼンターコース問い合わせ')}
              className="btn__item"
            >
              エッセンシャルズコース問い合わせ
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

        {/* ティーチャープロフィール */}
        <section className="text-center">
          <h2 className="text-xl sm:text-2xl font-light tracking-[2px] text-[#2c2a26] u-font mb-10 sm:mb-12">
            ＜ティーチャープロフィール＞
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

        {/* Link to Level 1 page within the site */}
        <div className="pt-10 border-t border-[#ede7de] text-center space-y-6">
          <p className="text-xs text-[#716c63] u-font">
            続いてレベル１コースについて知りたい方はこちら
          </p>
          <button
            onClick={() => onNavigate('aura-soma-level1')}
            className="btn__item"
          >
            オーラソーマレベル１についてはこちら
          </button>
        </div>
      </div>
    </div>
  );
};
