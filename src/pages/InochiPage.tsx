import React from 'react';
import { OptimizedImage } from '../components/OptimizedImage';

interface InochiPageProps {
  onOpenBooking: (serviceName?: string) => void;
}

export const InochiPage: React.FC<InochiPageProps> = ({ onOpenBooking }) => {
  return (
    <div className="w-full bg-[#fcfbfa]">
      <div className="max-w-[840px] mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-24 sm:space-y-32">
        {/* Title */}
        <section className="text-center">
          <h1 className="text-3xl sm:text-4xl font-light tracking-[3px] text-[#2c2a26] u-font mb-8 sm:mb-12">
            Bee the Peace
          </h1>
          {/* Photo 1: Landscape */}
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <OptimizedImage
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/b2fcf4bac770afa57650974d9b751108_f4cb82345a84d5bacd5f63178836eaa2.jpg"
              alt="Bee the Peace"
              variant="landscape"
              priority
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font my-8 sm:my-10">
            いのちに還る
          </h2>
        </section>

        {/* Text 1 */}
        <div className="my-10 sm:my-14 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-4 text-center">
          <p className="font-normal text-base sm:text-lg text-[#2c2a26] tracking-wider">
            Be the peace. Be the piece.<br />
            ただ自分のままで そこにある。
          </p>
        </div>

        {/* Image 2: Portrait - balanced */}
        <div className="photo-container-portrait my-12 sm:my-16 overflow-hidden">
          <OptimizedImage
            src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/9bd3ac21d72ff3c03ae0afc03309f7da_8d871ece2c4a24b4f4b8f965fa868894.jpg"
            alt="Nature relaxing"
            variant="portrait"
            className="w-full h-auto object-cover mx-auto organic-photo"
          />
        </div>

        {/* Text 2 */}
        <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
          <p>
            くつろぎの中にある時、<br />
            私たちはその真価を発揮する。<br />
            いつの間にかDoingの魔術に取り憑かれ、<br />
            Beingの魔法を忘れてしまった。
          </p>
          <p>
            だけどくつろぎこそが<br />
            次の世界への渡し船。<br />
            自分のまま そこにあることが<br />
            次の次元を生きる魔法。
          </p>
          <p className="font-medium text-[#2c2a26] pt-4 text-center">
            Doingの世界から Beingの世界へ。<br />
            エゴの世界から いのちの世界へ。
          </p>
        </div>

        {/* Image 3: Landscape */}
        <div className="photo-container-landscape my-12 sm:my-16 overflow-hidden">
          <OptimizedImage
            src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/f7e298fd6c1c645346aab71c9eb10215_c4387655f96bcb580ae98aebef68bcce.jpg"
            alt="Life wisdom"
            variant="landscape"
            className="w-full h-auto object-cover mx-auto organic-photo"
          />
        </div>

        {/* Text 3: いのちの言霊 */}
        <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
          <p>
            いのち。<br />
            それは<br />
            <strong className="text-[#2b2925]">い 生</strong><br />
            <strong className="text-[#2b2925]">の</strong><br />
            <strong className="text-[#2b2925]">ち 智。</strong><br />
            いのちは、生きた叡智。<br />
            人智を遥かに超えた偉大なる存在。
          </p>
          <p>
            そして同時に<br />
            <strong className="text-[#2b2925]">い 五</strong><br />
            <strong className="text-[#2b2925]">の</strong><br />
            <strong className="text-[#2b2925]">ち 地。</strong><br />
            ５次元の世界。<br />
            時空間を超えた、<br />
            ワンネスと調和の世界。
          </p>
        </div>

        {/* Image 4: Portrait - balanced */}
        <div className="photo-container-portrait my-12 sm:my-16 overflow-hidden">
          <OptimizedImage
            src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/6d93876798e21fe7c80f7600df3f2cf1_e22e5dafc02e0e3ada69420551641f03.jpg"
            alt="Honeybees"
            variant="portrait"
            className="w-full h-auto object-cover mx-auto organic-photo"
          />
        </div>

        {/* Text 4: Bee wisdom */}
        <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
          <p>
            Bee the peace. Bee the piece.<br />
            蜂たちが私たちに呼びかける。<br />
            数万匹の個体による蜂の群れは、<br />
            まるで一つの生命体のように振る舞う。<br />
            特定のリーダーによる指示も管理もない中で、<br />
            それぞれの個が自律的に役割を果たし、<br />
            大きな生命体として調和を生み出す。<br />
            花の蜜は彼らの命を繋ぎ、<br />
            彼らによる受粉で豊かな森が育まれる。
          </p>
        </div>

        {/* Image 5: Portrait - balanced */}
        <div className="photo-container-portrait my-12 sm:my-16 overflow-hidden">
          <OptimizedImage
            src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/49cb13b3946e7cd106d2397332ed9396_6021258b243e90b41ddc7bac4ffebaf2.jpg"
            alt="Meditation"
            variant="portrait"
            className="w-full h-auto object-cover mx-auto organic-photo"
          />
        </div>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* Event Section */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font mb-10 sm:mb-12">
            Bee the Peace<br />いのちに還る遠隔チューニング
          </h2>
          <div className="max-w-[640px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-4 text-justify rounded-[8px] border border-[#e8e2d7] bg-[#faf8f3] p-8 sm:p-12 shadow-xs my-8">
            <p>
              【期間】<br />
              10月8日(木) 10:08 〜 10月10日(土) 23:59<br />
              <span className="text-[#777]">※期間中、ご自身の都合の良い時間にいつでも受け取っていただけます。</span>
            </p>
            <p>
              【場所】<br />
              世界中どこでも<br />
              <span className="text-[#777]">※画面や通話をつなぐ必要はありません</span>
            </p>
            <p>
              【参加費】<br />
              3,800円（ミツバチ価格 / 銀行振込）<br />
              <span className="text-[#777]">※売上の38％を令和8年 熊本震災復興支援へ寄付いたします。</span>
            </p>
          </div>
          <div className="pt-6">
            <button
              onClick={() => onOpenBooking('Bee the Peace 遠隔チューニング')}
              className="btn__item"
            >
              遠隔チューニングに申し込む
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
