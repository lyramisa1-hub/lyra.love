import React from 'react';
import { SITE_META } from '../data/siteData';

interface RedTentPageProps {
  onOpenBooking: (serviceName?: string) => void;
}

export const RedTentPage: React.FC<RedTentPageProps> = () => {
  return (
    <div className="w-full bg-[#fcfbfa]">
      <div className="max-w-[840px] mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-24 sm:space-y-32">
        {/* Title */}
        <section className="text-center">
          <h1 className="text-3xl sm:text-4xl font-light tracking-[3px] text-[#2c2a26] u-font mb-8 sm:mb-12">
            Red Tent
          </h1>
          {/* Photo 1: Landscape */}
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <img
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/ea2cb8cce3bd9c1ab8edf3ef567054dd_449f62cf208651ca995ed2f5ba36e469.jpg"
              alt="Red Tent"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font my-8 sm:my-10">
            聖なる性の集う場所
          </h2>
        </section>

        {/* Text 1 */}
        <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
          <p>
            その昔、人々は性を、聖なるものとして扱っていた。<br />
            月経を迎えた女性たちは、静かに集い、<br />
            ともに性について語り、肉体を慈しみ、<br />
            宇宙と魂を分かち合った。
          </p>
          <p>
            体から流れ出す赤い血液は、<br />
            今、ここに生きている、命。<br />
            細胞から溢れるセクシャリティは、<br />
            今、ここに生きることの、喜び。
          </p>
          <p>
            あなたの命を、育む場所。<br />
            あなたのセイと、繋がる場所。<br />
            そのセイなる場所の名は、 RedTent.
          </p>
        </div>

        {/* Image 2: Portrait - balanced */}
        <div className="photo-container-portrait my-12 sm:my-16 overflow-hidden">
          <img
            src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/3fff36b9c6992303f68670e03d35e3b5_2f2fcec7804afb8da5b6d993c527cac9.jpg"
            alt="Red Tent"
            referrerPolicy="no-referrer"
            className="w-full h-auto object-cover mx-auto organic-photo"
          />
        </div>

        {/* Text 2: セクシャリティ(性) とは */}
        <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
          <p>
            セクシャリティ(性) とはなんでしょうか。<br />
            性という漢字を辞書で調べてみると、<br />
            「身体的特徴による本能の動き」<br />
            「うまれつきの性質」<br />
            「天から与えられた本質」<br />
            「運命」<br />
            とあります。
          </p>
          <p>
            自分の性を生きるとは、<br />
            自分の本質を生きるということ。<br />
            天から与えられた 唯一無二の自分自身を生きるということ。<br />
            与えられた常識にとらわれることなく、<br />
            自分の運命を生きるということ。
          </p>
          <p>
            性は、あなたのいのち。<br />
            性は、あなたの本物さ。<br />
            性は、あなたをあなたたらしめる、<br />
            いのちの炎、そのものなのです。
          </p>
        </div>

        {/* Image 3: Landscape */}
        <div className="photo-container-detail my-12 sm:my-16 overflow-hidden">
          <img
            src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/70a1be29224e64bef06d3c2dbeb7c4d9_e952878096d748ef72a40c8e31f58252.jpg"
            alt="Red Tent"
            referrerPolicy="no-referrer"
            className="w-full h-auto object-cover mx-auto organic-photo"
          />
        </div>

        {/* Text 3: 性 と 生 と 聖 */}
        <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
          <p>
            性 と 生 と 聖。<br />
            星 と 政 と 祭。<br />
            その言葉の響きが似ているのは、<br />
            偶然ではありません。<br />
            現れる形は違っても、<br />
            その根源が同じであることを、<br />
            私たちのご先祖様たちは知っていたのです。
          </p>
          <p>
            私たちは、いつからそのことを忘れ、<br />
            性＝「セ ックスと性器」という<br />
            部分的な捉え方をするようになったのでしょう。<br />
            いつから汚らわしいものだとタブーにし、<br />
            そこにある、本来の神聖さ、深み、本質を<br />
            見失ってしまったのでしょう。
          </p>
        </div>

        {/* Image 4: Landscape */}
        <div className="photo-container-detail my-12 sm:my-16 overflow-hidden">
          <img
            src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/d67c450a7c944888df003b1e60762bb2_5ef9c337b7274c39b61fabca9c4f2b03.jpg"
            alt="Red Tent Gathering"
            referrerPolicy="no-referrer"
            className="w-full h-auto object-cover mx-auto organic-photo"
          />
        </div>

        {/* Text 4: 神聖なウーマンズサークル */}
        <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
          <p>
            ネイティブアメリカンの女性たちはレッドテントやムーンロッジと呼ばれる場所に、<br />
            日本の古来の女性たちは月経小屋と呼ばれる場所に集い、<br />
            セイについての経験や叡智を分かち合い、学びを深めあい、慈しみあってきました。
          </p>
          <p>
            女神性と神秘<br />
            美しさとパワー<br />
            セクシャリティとスピリチュアリティ<br />
            暮らしとまつりごと<br />
            地球と宇宙
          </p>
          <p>
            その神聖なウーマンズサークルは、<br />
            子宮の中に抱かれる、優しくもパワフルな場所でした。<br />
            その記憶は、頭は忘れていたとしても、<br />
            体の中に、ちゃんとあります。<br />
            私の中にも。<br />
            あなたの中にも。
          </p>
        </div>

        {/* Image 5: Landscape */}
        <div className="photo-container-detail my-12 sm:my-16 overflow-hidden">
          <img
            src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/211f92258eb3853e42b57ea9c9078c1d_80c19a22e5118bb852f6fcee54b25227.jpg"
            alt="Connection"
            referrerPolicy="no-referrer"
            className="w-full h-auto object-cover mx-auto organic-photo"
          />
        </div>

        {/* Text 5: 3つの形 */}
        <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-8 text-justify">
          <p>
            私たちは、性を通じて愛する人と繋がりますが、<br />
            性が繋ぐのは、恋人だけではありません。<br />
            自分の頭と心がつながり、魂と体が繋がっていく。<br />
            兄弟姉妹とつながり、コミュニティと繋がっていく。<br />
            ご先祖様たちとつながり、大地と宇宙と繋がっていく。<br />
            性を生きるようになるほどに、あなたは世界との繋がりを取り戻していくでしょう。
          </p>

          <p className="font-normal text-center text-sm sm:text-base text-[#2c2a26] pt-6 tracking-wider">
            Lyraが主催する Red Tent は、主に３つの形があります。
          </p>

          <div className="rounded-[8px] border border-[#e8e2d7] bg-[#fdfcf9] p-8 space-y-4 shadow-xs">
            <h3 className="font-normal text-[#2c2a26] text-sm sm:text-base tracking-wide">
              ① RedTent work shop
            </h3>
            <p className="text-xs sm:text-[13px] text-[#555048] leading-[2.5]">
              数時間から数日かけて、じっくり自分の命と向き合っていくワークショップ。<br />
              オンライン・対面両方で提供しています。<br />
              開催のお知らせはSNSや公式ラインからご確認ください。
            </p>
          </div>

          <div className="rounded-[8px] border border-[#e8e2d7] bg-[#faf8f3] p-8 space-y-4 shadow-xs">
            <h3 className="font-normal text-[#2c2a26] text-sm sm:text-base tracking-wide">
              ② Red Tent オンラインコミュニティ 「いのちのうぶごや」
            </h3>
            <p className="text-xs sm:text-[13px] text-[#555048] leading-[2.5]">
              Facebookの非公開グループの中で、性やパートナーシップについて、Lyraの実体験や学んできたことをシェアしたり、Zoomによるトーキングサークルをしています。<br />
              参加者のみなさんも安心して深いことをシェアしあえるように、新規入会を制限しています。<br />
              詳しくは公式LINEのメッセージにてお問い合わせ下さい。<br />
              <span className="text-[11px] text-[#868177]">※現在活動休止中です。YouTubeにてエッセンスを味わっていただけると幸いです。</span>
            </p>
          </div>

          <div className="rounded-[8px] border border-[#e8e2d7] bg-[#fdfcf9] p-8 space-y-4 shadow-xs">
            <h3 className="font-normal text-[#2c2a26] text-sm sm:text-base tracking-wide">
              ③ 公式 LINE 「黒ライラのここだけの話♡」
            </h3>
            <p className="text-xs sm:text-[13px] text-[#555048] leading-[2.5]">
              Lyraと面識がない方や、コミュニティが苦手な方におすすめなのがこちらのスタイル。<br />
              ブログ最新情報の他に、表で話すのはちょっと躊躇するようなプライベートなことは、こちらでつぶやきます♡
            </p>
            <div className="pt-4 text-center">
              <a
                href={SITE_META.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn__item"
              >
                公式LINEに登録する
              </a>
            </div>
          </div>
        </div>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* Video */}
        <section className="text-center">
          <h2 className="text-xl sm:text-2xl font-light tracking-[3px] text-[#2c2a26] u-font mb-10 sm:mb-12">
            【RedTent TV 】Vol.1 セクシャリティってなぁに？
          </h2>
          <div className="max-w-[620px] mx-auto aspect-video bg-black rounded-[8px] overflow-hidden border border-[#ede7de] shadow-xs">
            <iframe
              src="https://www.youtube.com/embed/Wvfnmb5dYc4"
              title="RedTent TV"
              className="w-full h-full border-0"
              allowFullScreen
            />
          </div>
        </section>
      </div>
    </div>
  );
};
