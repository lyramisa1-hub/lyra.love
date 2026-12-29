import React from 'react';
import { SITE_META } from '../data/siteData';
import { OptimizedImage } from '../components/OptimizedImage';

interface MauiPageProps {
  onOpenBooking: (serviceName?: string) => void;
  lang?: 'ja' | 'en';
}

export const MauiPage: React.FC<MauiPageProps> = ({ onOpenBooking, lang = 'ja' }) => {
  if (lang === 'en') {
    return <MauiPageEn onOpenBooking={onOpenBooking} />;
  }

  return (
    <div className="w-full bg-[#fcfbfa]">
      <div className="max-w-[840px] mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-24 sm:space-y-32">
        {/* Title */}
        <section className="text-center">
          <h1 className="text-3xl sm:text-4xl font-light tracking-[3px] text-[#2c2a26] u-font mb-8 sm:mb-12">
            Maui
          </h1>
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <OptimizedImage
              src={SITE_META.mauiHeroImage}
              alt="Maui"
              variant="landscape"
              priority
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font my-8 sm:my-10">
            地球と 自分に 還る場所
          </h2>
        </section>

        {/* Text 1 */}
        <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
          <p>
            「マウイに来て、人生が変わった」<br />
            という人が、たくさんいます。<br />
            なぜでしょうか。
          </p>
          <p>
            それは、<strong className="text-[#2b2925]">マウイにいるだけで、自然とハートが開いていく</strong>からでしょう。<br />
            ハワイ諸島は、地球のハートチャクラ。<br />
            その中でも、マウイは母性豊かな場所。<br />
            まるでホームに帰ってきたような深い安心感に満ちています。
          </p>
          <p>
            そのままの自分を受け入れてくれるホームにいると、<br />
            ハートが自然と開いていきます。<br />
            ハートの扉の向こうには、<br />
            あなたの真実の姿があります。<br />
            本来の自分自身に還る場所。
          </p>
          <p>
            そんな深い癒しの島でありながらも、<br />
            母親が優しく子供を育んでいくように、<br />
            人生に成長と変化を自然と起こしていく島なのです。
          </p>
        </div>

        {/* Photo 2: Rainbow */}
        <div className="photo-container-landscape my-12 sm:my-16 overflow-hidden">
          <OptimizedImage
            src={SITE_META.mauiRainbowImage}
            alt="Maui Rainbow"
            variant="landscape"
            className="w-full h-auto object-cover mx-auto organic-photo"
          />
        </div>

        {/* Text continued */}
        <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
          <p>
            マウイに来て人生が変わった人たちが、<br />
            共通して大切にしているポイントが１つあります。<br />
            それは、
          </p>
          <p className="text-center font-normal text-base sm:text-lg text-[#2c2a26] py-4 tracking-wider">
            マウイで、誰と、どう過ごすのか？
          </p>
          <p>
            ということです。<br />
            マウイは通称「マジックアイランド」とも呼ばれる<br />
            ちょっとトリッキーな島であり、<br />
            誰と過ごすか、どういう意図のもと過ごすかによって、<br />
            見えてくる景色が全然違う島です。
          </p>
          <p>
            それはまるで、テレビのチャンネルに例えることができます。<br />
            同じテレビを持っていても、<br />
            つけるチャンネルによって見えるものは違います。<br />
            ある人はお笑い番組を見て笑い、<br />
            ある人は教養番組で学ぶように、<br />
            全く違う世界を体験します。
          </p>
          <p>
            マウイは、このチャンネル感が特別強い島です。<br />
            同じ場所に、同じタイミングにいたとしても、<br />
            同じチャンネルにチューニングしている人にしか会わなかったり、<br />
            そのチャンネルでしか体験できない出来事がおきる。<br />
            その差がとてもはっきりしている島なのです。
          </p>
          <p>
            だからこそ、<br />
            誰と、どんな意図を持って過ごすのか、<br />
            どのチャンネルにチューニングするのか<br />
            ということが、<br />
            とても重要になってきます。
          </p>
          <p>
            あなたは、どんなチャンネルを体験したいですか？<br />
            ありのままの自分に還ること<br />
            自分の真実を生きること<br />
            母なる大地と繋がること<br />
            宇宙や自然とシンクロしながら暮らすこと
          </p>
          <p>
            マウイに住むオーラソーマティーチャー<br />
            Lyra の提供する３つの旅のスタイルは、<br />
            どれもその体験に満ちています。<br />
            あなたにぴったりなのは、どの旅ですか？
          </p>
        </div>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* 1. マウイツアー */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font mb-8 sm:mb-10">
            マウイツアー
          </h2>
          <div className="my-8 sm:my-10 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-4 text-justify">
            <p>
              命と向き合い、遊びの中に生きるLyraだからこそ創れる、独創的なマウイ島ツアー。あなたとマウイにチューニングして、呼ばれている場所にお連れします。行きたい場所のリクエストがあるようでしたら、そちらも考慮します。
            </p>
            <div className="pt-4 border-t border-[#ede7de] space-y-2">
              <p className="font-bold text-[#2c2a26]">＜こんな人におすすめ＞</p>
              <p>・マウイの大自然を楽しみたい！</p>
              <p>・行きたい場所、やりたいことを叶えて欲しい。</p>
              <p>・普通とはちょっと違うツアーに参加してみたい。</p>
            </div>
          </div>
          <div className="pt-4">
            <button
              onClick={() => onOpenBooking('マウイツアー相談')}
              className="btn__item"
            >
              詳しくはこちらから
            </button>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* 2. マウイ暮らしのおすそわけ */}
        <section className="text-center">
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <OptimizedImage
              src={SITE_META.mauiDailyImage}
              alt="Maui Daily Life"
              variant="landscape"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font my-8 sm:my-10">
            マウイ暮らしのおすそわけ【ただいま受付休止中】
          </h2>
          <div className="my-8 sm:my-10 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-4 text-justify">
            <p>
              朝日とともに目を覚まし、その日の天気ですることを決める。美しい夕日を眺めながら、お庭で取れた野菜の夕飯を食べる。満天の星を見ながら眠りにつく。そんなマウイ暮らしは、私に「たどり着かなければならないゴールはない」「今ここを生きる」ことの美しさと豊かさを教えてくれました。観光では見えてこない、ゆっくりした日常を体験する時間。
            </p>
            <div className="pt-4 border-t border-[#ede7de] space-y-2">
              <p className="font-bold text-[#2c2a26]">＜こんな人におすすめ＞</p>
              <p>・マウイでの暮らしを経験してみたい。</p>
              <p>・のんびりした時間を過ごしたい。</p>
              <p>・Lyraのプライベートを覗いてみたい。</p>
            </div>
          </div>
          <div className="pt-4">
            <button
              onClick={() => onOpenBooking('マウイ暮らしのおすそわけ問い合わせ')}
              className="btn__item"
            >
              詳しくはこちらから
            </button>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* 3. マウイリトリート */}
        <section className="text-center">
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <OptimizedImage
              src={SITE_META.mauiRetreatImage}
              alt="Maui Retreat"
              variant="landscape"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font my-8 sm:my-10">
            マウイリトリート
          </h2>
          <div className="my-8 sm:my-10 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-4 text-justify">
            <p>
              マウイの深い懐に身を委ね、癒しと気づきを人生に起こしていく、３泊４日〜７泊８日の少人数リトリートです。マウイ島ツアー、使命を思い出すオーラソーマ、本質的な命とつながるボディーワークなど、その時に必要と思われるものを、その時の流れで行っていく、何が出るかわからない福袋形式♪
            </p>
            <div className="pt-4 border-t border-[#ede7de] space-y-2">
              <p className="font-bold text-[#2c2a26]">＜こんな人におすすめ＞</p>
              <p>・遊ぶだけでなく、学びや癒しも欲しい。</p>
              <p>・直観や流れに身を委ねることを体験したい。</p>
              <p>・本当の自分と繋がり直すサポートが欲しい。</p>
            </div>
          </div>
        </section>

        {/* Schedule */}
        <div className="max-w-[640px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-4 my-12 rounded-[8px] border border-[#e8e2d7] bg-[#faf8f3] p-8 sm:p-12 shadow-xs text-center">
          <p className="font-normal text-sm sm:text-base text-[#2c2a26] tracking-wider mb-2">
            ＜＜ツアー・リトリート開催スケジュール＞＞
          </p>
          <p className="text-[#6e685f]">
            現在公募しているものはありませんが、あなたのご希望に沿って作る事ができます。<br />
            お気軽にお問い合わせ下さい。
          </p>
          <div className="space-y-3 pt-6 border-t border-[#ede7de] text-left">
            <p>【2月19日〜25日 魚座新月】→終了しました<br /><span className="text-[#777]">遊び倒しツアー クジラ×ハレアカラ</span></p>
            <p>【11月21日〜27日 射手座新月】→終了しました<br /><span className="text-[#777]">リトリート 内なる火山に触れる×ハナ</span></p>
            <p>【6月12日〜17日 射手座満月】→終了しました<br /><span className="text-[#777]">イノチの解放〜直観とセクシャリティリトリート</span></p>
            <p>【1月17日〜21日 しし座満月】→終了しました<br /><span className="text-[#777]">イノチの声をあげよ〜私はここにいるリトリート</span></p>
            <p>【12月18日〜24日 冬至・蟹座満月】→終了しました<br /><span className="text-[#777]">イノチの源に還る〜ご先祖様リトリート</span></p>
          </div>
          <div className="pt-8">
            <button
              onClick={() => onOpenBooking('マウイについてお問い合わせ')}
              className="btn__item"
            >
              お問い合わせはこちら
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const MauiPageEn: React.FC<MauiPageProps> = ({ onOpenBooking }) => {
  return (
    <div className="w-full bg-[#fcfbfa]">
      <div className="max-w-[840px] mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-24 sm:space-y-32">
        {/* Title */}
        <section className="text-center">
          <h1 className="text-3xl sm:text-4xl font-light tracking-[3px] text-[#2c2a26] u-font mb-8 sm:mb-12">
            Maui
          </h1>
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <OptimizedImage
              src={SITE_META.mauiHeroImage}
              alt="Maui"
              variant="landscape"
              priority
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font my-8 sm:my-10">
            A Place to Return to Earth and Yourself
          </h2>
        </section>

        {/* Text 1 */}
        <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
          <p>
            So many people say:<br />
            "Coming to Maui transformed my entire life."<br />
            Why is that?
          </p>
          <p>
            Perhaps it is because <strong className="text-[#2b2925]">simply being on Maui allows the heart to open naturally</strong>.<br />
            The Hawaiian Islands are the Heart Chakra of our Earth.<br />
            Among them, Maui embodies a deeply maternal, welcoming presence.<br />
            It is filled with the profound peace of finally coming home.
          </p>
          <p>
            When you rest in a sanctuary that embraces you just as you are,<br />
            the door of your heart gently swings open.<br />
            Beyond that doorway lies your authentic truth.<br />
            A sacred space to return to who you truly are.
          </p>
          <p>
            While Maui is an island of profound healing,<br />
            just as a mother lovingly fosters her children,<br />
            it is also an island that naturally invites growth and transformation into your life.
          </p>
        </div>

        {/* Photo 2: Rainbow */}
        <div className="photo-container-landscape my-12 sm:my-16 overflow-hidden">
          <OptimizedImage
            src={SITE_META.mauiRainbowImage}
            alt="Maui Rainbow"
            variant="landscape"
            className="w-full h-auto object-cover mx-auto organic-photo"
          />
        </div>

        {/* Text continued */}
        <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
          <p>
            Those whose lives were transformed on Maui<br />
            share one common, essential insight.<br />
            That is:
          </p>
          <p className="text-center font-normal text-base sm:text-lg text-[#2c2a26] py-4 tracking-wider">
            With whom, and with what intention, do you spend your time on Maui?
          </p>
          <p>
            Maui is affectionately called the "Magic Island"—<br />
            a subtle, responsive place where the reality you see<br />
            shifts completely depending on whom you are with and what you intend.
          </p>
          <p>
            It can be compared to television channels.<br />
            Even with the exact same television set,<br />
            changing the channel shows a totally different world.<br />
            One person laughs with comedy, while another learns from science.<br />
            Two entirely different realities coexist.
          </p>
          <p>
            Maui's resonant frequency works in this vivid way.<br />
            Even if you stand in the exact same place at the same moment,<br />
            you will only meet people tuned to your frequency,<br />
            and encounter events unique to that channel.
          </p>
          <p>
            That is why who you spend time with,<br />
            what intention you hold, and which frequency you tune to<br />
            becomes deeply meaningful.
          </p>
          <p>
            What channel do you wish to experience?<br />
            Returning to your effortless self<br />
            Living your inner truth<br />
            Connecting intimately with Mother Earth<br />
            Flowing in synchronicity with nature and the cosmos
          </p>
          <p>
            The three journeys offered by Lyra, an Aura-Soma teacher living on Maui,<br />
            are each filled with this living resonance.<br />
            Which journey calls to your soul?
          </p>
        </div>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* 1. Maui Island Tour */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font mb-8 sm:mb-10">
            Maui Private Tour
          </h2>
          <div className="my-8 sm:my-10 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-4 text-justify">
            <p>
              An intuitive, deeply resonant Maui tour created by Lyra, who lives in celebration of life. By tuning into your energy and the spirit of Maui, Lyra guides you to the sacred sanctuaries calling your name. Personal requests and wishes are welcomed and woven in.
            </p>
            <div className="pt-4 border-t border-[#ede7de] space-y-2">
              <p className="font-bold text-[#2c2a26]">Recommended for:</p>
              <p>・Those who wish to fully immerse in Maui's majestic nature</p>
              <p>・Those who want their personal travel wishes honored with care</p>
              <p>・Those seeking an authentic, off-the-beaten-path island journey</p>
            </div>
          </div>
          <div className="pt-4">
            <button
              onClick={() => onOpenBooking('Maui Tour Inquiry')}
              className="btn__item"
            >
              Inquire About Tours
            </button>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* 2. Sharing Maui Daily Life */}
        <section className="text-center">
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <OptimizedImage
              src={SITE_META.mauiDailyImage}
              alt="Maui Daily Life"
              variant="landscape"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font my-8 sm:my-10">
            Sharing Maui Daily Life [Currently on Hiatus]
          </h2>
          <div className="my-8 sm:my-10 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-4 text-justify">
            <p>
              Waking with the dawn, choosing the day's flow by the wind and rain. Savoring garden-fresh dinners while watching the golden sunset, and drifting off to sleep under a canopy of stars. Living on Maui teaches us that "there is no distant goal we must rush toward—living in the Present Moment is the true treasure."
            </p>
            <div className="pt-4 border-t border-[#ede7de] space-y-2">
              <p className="font-bold text-[#2c2a26]">Recommended for:</p>
              <p>・Those who want to taste genuine local island living</p>
              <p>・Those desiring slow, restful, and peaceful time</p>
              <p>・Those curious to experience Lyra's daily life on Maui</p>
            </div>
          </div>
          <div className="pt-4">
            <button
              onClick={() => onOpenBooking('Maui Daily Life Inquiry')}
              className="btn__item"
            >
              Inquire
            </button>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* 3. Maui Retreat */}
        <section className="text-center">
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <OptimizedImage
              src={SITE_META.mauiRetreatImage}
              alt="Maui Retreat"
              variant="landscape"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font my-8 sm:my-10">
            Maui Retreat
          </h2>
          <div className="my-8 sm:my-10 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-4 text-justify">
            <p>
              Surrendering into Maui's nurturing embrace for an intimate 3-night/4-day to 7-night/8-day retreat. Inviting healing and profound clarity into your life. Combining custom island explorations, Aura-Soma to remember your calling, and somatic embodiment work attuned to each moment's organic flow.
            </p>
            <div className="pt-4 border-t border-[#ede7de] space-y-2">
              <p className="font-bold text-[#2c2a26]">Recommended for:</p>
              <p>・Those seeking deep rest, healing, and soulful inspiration</p>
              <p>・Those ready to surrender to intuition and divine flow</p>
              <p>・Those desiring loving support to reconnect with their authentic core</p>
            </div>
          </div>
        </section>

        {/* Schedule */}
        <div className="max-w-[640px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-4 my-12 rounded-[8px] border border-[#e8e2d7] bg-[#faf8f3] p-8 sm:p-12 shadow-xs text-center">
          <p className="font-normal text-sm sm:text-base text-[#2c2a26] tracking-wider mb-2">
            Tour & Retreat Schedule
          </p>
          <p className="text-[#6e685f]">
            While there are no open group dates currently listed, private customized tours and retreats can be created according to your requested dates and intentions.<br />
            Please feel free to reach out.
          </p>
          <div className="pt-8">
            <button
              onClick={() => onOpenBooking('Maui General Inquiry')}
              className="btn__item"
            >
              Inquire About Maui
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

