import React from 'react';

interface AuraSomaPageProps {
  onNavigate: (pageId: string) => void;
  onOpenBooking?: (serviceName?: string) => void;
  lang?: 'ja' | 'en';
}

export const AuraSomaPage: React.FC<AuraSomaPageProps> = ({ onNavigate, onOpenBooking, lang = 'ja' }) => {
  if (lang === 'en') {
    return <AuraSomaPageEn onNavigate={onNavigate} onOpenBooking={onOpenBooking} />;
  }

  return (
    <div className="w-full bg-[#fcfbfa]">
      <div className="max-w-[840px] mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-24 sm:space-y-32">
        {/* Title & Top Banner */}
        <section className="text-center">
          <h1 className="text-3xl sm:text-4xl font-light tracking-[3px] text-[#2c2a26] u-font mb-8 sm:mb-12">
            Aura-Soma
          </h1>
          {/* Photo 1: Bottle Shelf (Landscape) */}
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <img
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/e490d7394a28927f65ea6b4bf4fc98fc_93b21e5ca43738fba926812dc350526b.jpg"
              alt="Aura-Soma Bottles"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 sm:pt-6">
            <button
              onClick={() => onNavigate('session')}
              className="btn__item"
            >
              オーラソーマ個人セッション
            </button>
            <button
              onClick={() => onNavigate('essentials')}
              className="btn__item"
            >
              エッセンシャルズプレゼンターコース
            </button>
            <button
              onClick={() => onNavigate('aura-soma-level1')}
              className="btn__item"
            >
              オーラソーマレベル１
            </button>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* アイを学ぶ */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font mb-10 sm:mb-12">
            アイを学ぶ
          </h2>

          {/* Photo 2: Portrait (ratio 0.67) - balanced to max-w-[330px] */}
          <div className="photo-container-portrait my-10 sm:my-14 overflow-hidden">
            <img
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/f0728260a989c21b1de8a2917d475ea6_a8c6dcc9716ad67323fbea4f86374040.jpg"
              alt="アイを学ぶ"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>

          {/* Text block with generous breathing room */}
          <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
            <p>
              オーラソーマを学ぶということは<br />
              アイを学ぶということ。
            </p>
            <p>
              <strong className="text-[#2b2925]">アイは、I 。私のこと。</strong><br />
              自分の才能・使命・願いは何なのか。<br />
              オーラソーマが鏡となって、本当のあなたを映し出します。
            </p>
            <p>
              <strong className="text-[#2b2925]">アイは、愛。愛すること。</strong><br />
              自分自身を愛するとは。無条件の愛とは。<br />
              あなたの中にある愛に繋がり直します。
            </p>
            <p>
              <strong className="text-[#2b2925]">アイは、eye。観ること。</strong><br />
              自分や周りを評価せず、ありのまま観ることを学びます。
            </p>
            <p>
              <strong className="text-[#2b2925]">アイは、藍。宇宙のこと。</strong><br />
              深い藍色の宇宙、それはすべての魂の原点でもあります。<br />
              宇宙法則が刻まれたオーラソーマと親しむことで、宇宙と魂について学びます。
            </p>
          </div>

          {/* Photo 3: Landscape */}
          <div className="photo-container-landscape my-12 sm:my-16 overflow-hidden">
            <img
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/613d0a449ec438f4709d12353ee09913_056d1e94ad8167fc772083b130a91e67.jpg"
              alt="Learning Aura-Soma"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* リアル な スピリチュアリティ */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font mb-10 sm:mb-12">
            リアル　な　スピリチュアリティ
          </h2>

          {/* Photo 4: Landscape */}
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <img
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/26ff5ceab0bfcbf5a0216ee3c55fea5c_b34f565a5fbf8189a34b3910633f2b1a.jpg"
              alt="Real Spirituality"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>

          {/* Text block */}
          <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
            <p>
              オーラソーマはスピリチュアルなものに偏っているように思われがちですが、実は<strong className="text-[#2b2925]">見える世界、見えない世界の両方</strong>をとても大切にしています。
            </p>
            <p>
              オーラソーマの根幹でもある、２層に分かれたイクイリブリアムボトルがそれを象徴しています。
            </p>
            <p>
              上層（<strong className="text-[#2b2925]">意識</strong>）と下層（<strong className="text-[#2b2925]">無意識</strong>）が同じ分量で入っていること、
            </p>
            <p>
              ボトル（色とハーブとクリスタル）という<strong className="text-[#2b2925]">物質的</strong>なものを通じて、心や魂という<strong className="text-[#2b2925]">霊的</strong>なものを扱っていること、
            </p>
            <p>
              統計学的に現れた知識によって<strong className="text-[#2b2925]">頭の理解</strong>をサポートし、ボトルを<strong className="text-[#2b2925]">体に塗る</strong>ことで、<strong className="text-[#2b2925]">肉体レベル</strong>で変化を起こすなど。
            </p>
            <p>
              イクイリブリアムとは、均衡を意味し、魂の世界と日常の暮らし、体・心・頭・魂、全ての側面が<strong className="text-[#2b2925]">バランスと調和</strong>へと戻ることを促します。
            </p>
            <p>
              リアルとスピリチュアル、魂の世界と現実世界、その両方を大事にしているオーラソーマだからこそ、<strong className="text-[#2b2925]">現実レベルでの変容と癒しを起こしていける</strong>のです。
            </p>
            <div className="pt-4 space-y-1 text-center font-normal text-[#2b2925]">
              <p><strong className="text-[#2b2925]">本当の自分</strong>を思い出したい人</p>
              <p>ありのままの<strong className="text-[#2b2925]">自分を愛したい</strong>人</p>
              <p>人生を<strong className="text-[#2b2925]">より豊かに</strong>創造していきたい人</p>
              <p>オーラソーマを<strong className="text-[#2b2925]">仕事</strong>にしたい人etc...</p>
            </div>
            <h3 className="text-center font-normal text-sm sm:text-base text-[#2c2a26] pt-6 tracking-wide">
              オーラソーマに惹きつけられる全ての人にオススメします。
            </h3>
          </div>

          {/* Photo 5: Equilibrium bottle */}
          <div className="photo-container-detail my-12 sm:my-16 overflow-hidden">
            <img
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/4261cd8ff5696f6ec0c83acd72aece42_ebeadfdfebbbd9383f001d70fd3c496f.jpg"
              alt="Equilibrium bottle"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover mx-auto organic-photo shadow-sm"
            />
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* オーラソーマがもたらす、４つのギフト */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font mb-16 sm:mb-20">
            オーラソーマがもたらす、４つのギフト
          </h2>

          <div className="space-y-24 sm:space-y-32">
            {/* Gift 1 */}
            <div>
              <h3 className="text-base sm:text-lg font-normal text-[#2b2925] tracking-wide u-font mb-8 sm:mb-10">
                １）自分自身を知り、ありのままの自分で生きる
              </h3>
              {/* Photo 6: Portrait - balanced */}
              <div className="photo-container-portrait my-10 sm:my-14 overflow-hidden">
                <img
                  src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/d9d1a8adef47b40a558919dd46d8e7bc_775151a88bcf1e69722c209e76c915cd.jpg"
                  alt="Gift 1"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover mx-auto organic-photo"
                />
              </div>
              {/* Text block with generous spacing */}
              <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
                <p>
                  自分が本当は<strong className="text-[#2b2925]">何を感じ、何を望んで</strong>いるのか。<br />
                  どんな<strong className="text-[#2b2925]">才能</strong>と<strong className="text-[#2b2925]">使命</strong>を持っているのか。<br />
                  今起きてる<strong className="text-[#2b2925]">チャレンジ</strong>は何を学ぶためなのか、どんな<strong className="text-[#2b2925]">未来</strong>へと進んでいるのか。
                </p>
                <p>
                  オーラソーマという鏡を通じて、深いところからあなたに呼びかけてくるありのままのあなたの<strong className="text-[#2b2925]">本当の声</strong>に出会い、繋がりましょう。
                </p>
                <p>
                  そこにはあなたがずっと出会いたかった、<strong className="text-[#2b2925]">ありのままの自分</strong>がいます。<br />
                  日常の忙しさや恐れから、ずっと向き合うことのできなかった<strong className="text-[#2b2925]">本音</strong>があります。
                </p>
                <p>
                  オーラソーマのアプローチは<strong className="text-[#2b2925]">ホリスティック</strong>（包括的）で、<strong className="text-[#2b2925]">体・心・頭・魂</strong>という自分自身の様々な側面や、<strong className="text-[#2b2925]">過去・現在・未来</strong>という時系列的側面、そのすべてに働きかけます。
                </p>
                <p>
                  あなたの中で置き去りになっている人生の側面を再びご自身の中に統合していくことは、<strong className="text-[#2b2925]">深い自己理解と大きな癒し</strong>をもたらしてくれるでしょう。
                </p>
                <p>
                  自分自身と深くつながると、自然と<strong className="text-[#2b2925]">深く癒され</strong>ます。<br />
                  自分自身と深くつながると、自然と<strong className="text-[#2b2925]">人生に大きな変容</strong>が訪れます。
                </p>
                <p>
                  ありのままの自分で、<strong className="text-[#2b2925]">人生を豊かに生きていきたい</strong>なら、オーラソーマはあなたのためのものです。
                </p>
              </div>
              {/* Photo 7: Detail */}
              <div className="photo-container-detail my-12 sm:my-16 overflow-hidden">
                <img
                  src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/bb7d8a5577776c8da661c97ebd78fc17_933478588ac96faf5fc2ae2b447b7cd7.jpg"
                  alt="Gift 1 detail"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover mx-auto organic-photo shadow-sm"
                />
              </div>
            </div>

            <div className="w-16 h-[1px] bg-[#e4ddd2] mx-auto" />

            {/* Gift 2 */}
            <div>
              <h3 className="text-base sm:text-lg font-normal text-[#2b2925] tracking-wide u-font mb-8 sm:mb-10">
                2）宇宙の秩序を知り、宇宙とシンクロして生きる
              </h3>
              {/* Photo 8: Portrait - balanced */}
              <div className="photo-container-portrait my-10 sm:my-14 overflow-hidden">
                <img
                  src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/41aba2b11448dcce216b6d709b75b8b5_ca2aa7d3b728dcdd432a4cc36fa2ba1c.jpg"
                  alt="Gift 2"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover mx-auto organic-photo"
                />
              </div>
              {/* Text block */}
              <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
                <p>
                  宇宙には<strong className="text-[#2b2925]">オーガニックオーダー</strong>（有機的な自然の順序）があります。
                </p>
                <p>
                  例えば、日本だと四季がありますね。<br />
                  春→夏→秋→冬という順序があります。
                </p>
                <p>
                  四季の順序と性質を知っていれば、どのタイミングにどんな種を蒔けば、<strong className="text-[#2b2925]">最小の努力で最大の実り</strong>を受け取れるかわかります。
                </p>
                <p>
                  ですが、その順序や性質を知らない人は、<strong className="text-[#2b2925]">宇宙のエネルギーを上手に使いこなす</strong>ことができません。<br />
                  寒さに弱い種を冬にまいて死なせてしまったり、なんとか温めようと真冬に暖房を入れて石油を消費したり。随分と労力がかかる割に、実りも少なくなることでしょう。
                </p>
                <p className="text-center font-normal text-[#2b2925] py-2">
                  <strong className="text-[#2b2925]">オーガニックオーダーを知ることは、宇宙のエネルギーを味方につけることです。</strong>
                </p>
                <p>
                  オーラソーマは、宇宙のオーガニックオーダーを、<strong className="text-[#2b2925]">数秘やタロットや占星術などの古代の叡智</strong>とともに、<strong className="text-[#2b2925]">美しい色</strong>を通して、<strong className="text-[#2b2925]">目に見える形で教えて</strong>くれます。
                </p>
                <p>
                  オーラソーマを通じて、オーガニックオーダーを学び、それに沿った生き方をすると、<strong className="text-[#2b2925]">宇宙と共鳴</strong>し始め、<strong className="text-[#2b2925]">たくさんのシンクロニシティー</strong>が起きはじめます。<br />
                  その経験を重ねるほどに、<strong className="text-[#2b2925]">宇宙と繋がっている確信</strong>と、<strong className="text-[#2b2925]">宇宙に守られる</strong>感覚の中で生きていくことができるようになります。
                </p>
              </div>
              {/* Photo 9: Landscape */}
              <div className="photo-container-landscape my-12 sm:my-16 overflow-hidden">
                <img
                  src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/eb8540371370430521a1b31e2d5de968_70ac3867681b3ee465e5c67442c793c7.jpg"
                  alt="Gift 2 Nature"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover mx-auto organic-photo shadow-sm"
                />
              </div>
            </div>

            <div className="w-16 h-[1px] bg-[#e4ddd2] mx-auto" />

            {/* Gift 3 */}
            <div>
              <h3 className="text-base sm:text-lg font-normal text-[#2b2925] tracking-wide u-font mb-8 sm:mb-10">
                ３）色の叡智を知り、日常を豊かに生きる
              </h3>
              {/* Photo 10: Portrait - balanced */}
              <div className="photo-container-portrait my-10 sm:my-14 overflow-hidden">
                <img
                  src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/2db4bc2258016a48e710dfbaa3654c3d_1b2a0695715a2ac8a0179e9d5827a7f8.jpg"
                  alt="Gift 3"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover mx-auto organic-photo"
                />
              </div>
              {/* Text block */}
              <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
                <p>
                  色の性質を知ることは、日常生活を生きて行く上でも<strong className="text-[#2b2925]">非常に役立ちます</strong>。
                </p>
                <p>
                  例えばブルーという色。<br />
                  「安心」や「くつろぎ」という意味のあるブルーは、「原色の中の原色」と呼ばれ、そのあと展開していくすべての色の基盤となります。<br />
                  このことを知っていれば、課題や悩みにぶつかった時にくつろぎという基盤に立ち還り、そこから向き合うことができるでしょう。
                </p>
                <p>
                  どんな色が補色関係にあるかを知っているかも、非常に役立ちます。
                </p>
                <p>
                  例えばターコイズとコーラルという色。<br />
                  解放的で爽やかなターコイズに対して、コーラルはベタベタと粘着質。その真逆な性質は、一見仲違いしてしまいそう。<br />
                  ですが、南国のターコイズ色の海は、海底に珊瑚（コーラル）があることで生まれますし、ターコイズ色が生まれる浅瀬でなければ、珊瑚は生きていけません。<br />
                  <strong className="text-[#2b2925]">お互いが、お互いを、支え合っている</strong>のです。
                </p>
                <p>
                  ターコイズはハートを開いた真実のコミュニケーションを、コーラルは人間関係に傷つきやすい繊細さを表します。
                </p>
                <p>
                  もしあなたが、<strong className="text-[#2b2925]">本音で語る</strong>ターコイズ的コミュニケーションをしたいなら、自分のコーラル的性質である、<strong className="text-[#2b2925]">繊細さを受け入れる</strong>必要があることを、この補色関係は教えてくれます。
                </p>
                <p>
                  逆に言うと、その<strong className="text-[#2b2925]">傷つきやすさや繊細があるからこそ</strong>、本当にハートとハートでつながり合うコミュニケーションができるのです。<br />
                  この事実を知ることは、それまで弱点としか思えなかった繊細さを、<strong className="text-[#2b2925]">素晴らしい才能</strong>へと変え、今までとは異なる行動を取れるようになるでしょう。
                </p>
                <p>
                  オーラソーマの色の叡智は、私たちに<strong className="text-[#2b2925]">新たなる可能性</strong>を開き、日常的な暮らしを<strong className="text-[#2b2925]">具体的に変え</strong>、豊かなものにしてくれます。
                </p>
              </div>
              {/* Photo 11: Detail */}
              <div className="photo-container-detail my-12 sm:my-16 overflow-hidden">
                <img
                  src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/eabac8c23b26703222ffe3dca779be9e_061696adfcee3a451a870048efdad6c9.jpg"
                  alt="Gift 3 Blue bottle"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover mx-auto organic-photo shadow-sm"
                />
              </div>
            </div>

            <div className="w-16 h-[1px] bg-[#e4ddd2] mx-auto" />

            {/* Gift 4 */}
            <div>
              <h3 className="text-base sm:text-lg font-normal text-[#2b2925] tracking-wide u-font mb-8 sm:mb-10">
                ４）ありのままで、世界に貢献して生きる
              </h3>
              {/* Photo 12: Landscape */}
              <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
                <img
                  src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/a7031a375247980ae414290bd1d68d07_d8c51ecbf0ba1d7193886f448fdeadff.jpg"
                  alt="Gift 4"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover mx-auto organic-photo"
                />
              </div>
              {/* Text block */}
              <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
                <p>
                  オーラソーマは、「ありのまま」のその人の姿を映し出し、その自分で生きていくことを強力にサポートします。
                </p>
                <p>
                  今の世の中、いったいどれだけ「ありのまま」の自分を無条件に映し出してくれる機会があるでしょう。
                </p>
                <p>
                  悲しいことですが、今の社会は「これが正しい」か「それは間違っている」とか、「女なんだから」「いい歳なんだから」といった様々な<strong className="text-[#2b2925]">評価や条件付け</strong>にあふれています。
                </p>
                <p>
                  でも、もしもあなたの側に、ありのままの自分を生きている人がいたら？<br />
                  もしその人が、ありのままのあなたをジャッジすることなくアイしてくれたとしたら？<br />
                  それは、大きな大きな、<strong className="text-[#2b2925]">勇気と癒し</strong>になることでしょう。
                </p>
                <p>
                  相手のありのままを観て、愛せる人は、自分のありのままを<strong className="text-[#2b2925]">観て、愛して、生きている</strong>人です。
                </p>
                <p>
                  あなたが自分のハートに正直になり、ありのままを愛し生きることは、周りへの<strong className="text-[#2b2925]">大きなギフト</strong>になるでしょう。<br />
                  そしてそれは周りの人だけでなく、<strong className="text-[#2b2925]">地球への贈り物</strong>でもあります。
                </p>
                <p>
                  ハート（<strong className="text-[#2b2925]">Heart</strong>）と地球（<strong className="text-[#2b2925]">Earth</strong>）。<br />
                  同じスペルでつながっているこの二つは色の叡智からもそのままつながっています。<br />
                  （ハートはグリーン、地球はレッドの、補色関係）
                </p>
                <p>
                  ストレスのないハートは、ストレスのない地球を創ります。<br />
                  <strong className="text-[#2b2925]">生き生きしたハート</strong>は、<strong className="text-[#2b2925]">生き生きとした地球</strong>を創ります。
                </p>
                <p>
                  <strong className="text-[#2b2925]">自分を愛することは、世界を愛すること。</strong><br />
                  大いなる貢献に繋がっていくでしょう。
                </p>
              </div>
              {/* Photo 13: Detail */}
              <div className="photo-container-detail my-12 sm:my-16 overflow-hidden">
                <img
                  src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/b75c9e4fdd2d07c89b1f988977844ba2_028528eb8e62da977c222840a0ecab3d.jpg"
                  alt="Gift 4 bottle"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover mx-auto organic-photo shadow-sm"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* オーラソーマを学びたい */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font mb-10 sm:mb-12">
            オーラソーマを学びたい
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('essentials')}
              className="btn__item"
            >
              エッセンシャルズプレゼンターコース
            </button>
            <button
              onClick={() => onNavigate('aura-soma-level1')}
              className="btn__item"
            >
              オーラソーマレベル１
            </button>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* オーラソーマを受けたい */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font mb-10 sm:mb-12">
            オーラソーマを受けたい
          </h2>
          <div className="flex justify-center pt-2">
            <button
              onClick={() => onNavigate('session')}
              className="btn__item"
            >
              個人セッション
            </button>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* Aura-Somaミニ講座 */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font mb-12 sm:mb-16">
            Aura-Somaミニ講座
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative aspect-video w-full bg-black rounded-[8px] overflow-hidden border border-[#ede7de] shadow-xs">
              <iframe
                src="https://www.youtube.com/embed/jcNlRhPGcdM"
                title="Aura-Soma ミニ講座 1"
                className="w-full h-full border-0"
                allowFullScreen
              />
            </div>
            <div className="relative aspect-video w-full bg-black rounded-[8px] overflow-hidden border border-[#ede7de] shadow-xs">
              <iframe
                src="https://www.youtube.com/embed/pSY5CKBLJ0A"
                title="Aura-Soma ミニ講座 2"
                className="w-full h-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

const AuraSomaPageEn: React.FC<AuraSomaPageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full bg-[#fcfbfa]">
      <div className="max-w-[840px] mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-24 sm:space-y-32">
        {/* Title & Top Banner */}
        <section className="text-center">
          <h1 className="text-3xl sm:text-4xl font-light tracking-[3px] text-[#2c2a26] u-font mb-8 sm:mb-12">
            Aura-Soma
          </h1>
          {/* Photo 1: Bottle Shelf (Landscape) */}
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <img
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/e490d7394a28927f65ea6b4bf4fc98fc_93b21e5ca43738fba926812dc350526b.jpg"
              alt="Aura-Soma Bottles"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>
          <div className="flex items-center justify-center pt-4 sm:pt-6">
            <button
              onClick={() => onNavigate('session')}
              className="btn__item"
            >
              Aura-Soma Private Session
            </button>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* Grounded Spirituality */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font mb-10 sm:mb-12">
            Grounded Spirituality
          </h2>

          {/* Photo 4: Landscape */}
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <img
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/26ff5ceab0bfcbf5a0216ee3c55fea5c_b34f565a5fbf8189a34b3910633f2b1a.jpg"
              alt="Real Spirituality"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>

          <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
            <p>
              When people hear the word "spirituality," they may imagine floating in the clouds, detachment, or escaping from everyday reality.
            </p>
            <p>
              Yet, authentic spirituality is deeply grounded in physical life right here on Earth.<br />
              <strong className="text-[#2b2925]">Embodying spirit into the physical body.</strong><br />
              Expressing love through daily actions, wholesome food, relationships, and presence.
            </p>
            <p>
              Aura-Soma is not merely an intellectual concept—it is a tangible sensory and energetic experience.<br />
              When you apply the living energies of color, biodynamic herbs, and crystal vibrations onto your skin, your cells awaken and remember their innate harmony.
            </p>
          </div>

          {/* Photo 5: Landscape */}
          <div className="photo-container-landscape my-12 sm:my-16 overflow-hidden">
            <img
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/df74720970176c1bb18b456ce4376c99_2b0fb2c42c3dcf52a32195f0fb453fa8.jpg"
              alt="Grounded Aura-Soma"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* The 4 Gifts of Aura-Soma */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font mb-10 sm:mb-12">
            The 4 Gifts of Aura-Soma
          </h2>

          <div className="space-y-24 sm:space-y-32">
            {/* Gift 1 */}
            <div>
              <h3 className="text-base sm:text-lg font-normal text-[#2b2925] tracking-wide u-font mb-8 sm:mb-10">
                1) Knowing Yourself, and Living as Your Authentic Self
              </h3>
              {/* Photo 6: Portrait */}
              <div className="photo-container-portrait my-10 sm:my-14 overflow-hidden">
                <img
                  src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/d9d1a8adef47b40a558919dd46d8e7bc_775151a88bcf1e69722c209e76c915cd.jpg"
                  alt="Gift 1"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover mx-auto organic-photo"
                />
              </div>
              {/* Text block */}
              <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
                <p>
                  What do you <strong className="text-[#2b2925]">truly feel, and what do you truly desire</strong>?<br />
                  What unique <strong className="text-[#2b2925]">talents</strong> and <strong className="text-[#2b2925]">soul calling</strong> do you carry?<br />
                  What are the <strong className="text-[#2b2925]">challenges</strong> happening right now here to teach you, and toward what <strong className="text-[#2b2925]">future</strong> are you moving?
                </p>
                <p>
                  Through the mirror of Aura-Soma, let us meet and reconnect with your <strong className="text-[#2b2925]">true voice</strong> calling to you from deep within.
                </p>
                <p>
                  There, you will find the <strong className="text-[#2b2925]">authentic self</strong> you have always longed to meet.<br />
                  You will uncover your <strong className="text-[#2b2925]">honest feelings</strong>—the ones you were unable to face for so long amidst fear and the busyness of daily life.
                </p>
                <p>
                  Aura-Soma’s approach is <strong className="text-[#2b2925]">holistic</strong> (comprehensive), working across all dimensions of yourself—<strong className="text-[#2b2925]">body, heart, mind, and soul</strong>—as well as the timeline of <strong className="text-[#2b2925]">past, present, and future</strong>.
                </p>
                <p>
                  Reintegrating the aspects of your life that have been left behind brings <strong className="text-[#2b2925]">profound self-understanding and immense healing</strong>.
                </p>
                <p>
                  When you connect deeply with yourself, <strong className="text-[#2b2925]">deep healing</strong> unfolds naturally.<br />
                  When you connect deeply with yourself, <strong className="text-[#2b2925]">a monumental transformation</strong> naturally arrives in your life.
                </p>
                <p>
                  If you wish to live your life richly as your <strong className="text-[#2b2925]">authentic self</strong>, Aura-Soma is for you.
                </p>
              </div>
              {/* Photo 7: Detail */}
              <div className="photo-container-detail my-12 sm:my-16 overflow-hidden">
                <img
                  src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/bb7d8a5577776c8da661c97ebd78fc17_933478588ac96faf5fc2ae2b447b7cd7.jpg"
                  alt="Gift 1 detail"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover mx-auto organic-photo shadow-sm"
                />
              </div>
            </div>

            <div className="w-16 h-[1px] bg-[#e4ddd2] mx-auto" />

            {/* Gift 2 */}
            <div>
              <h3 className="text-base sm:text-lg font-normal text-[#2b2925] tracking-wide u-font mb-8 sm:mb-10">
                2) Knowing the Cosmic Order, and Living in Synch with the Universe
              </h3>
              {/* Photo 8: Portrait */}
              <div className="photo-container-portrait my-10 sm:my-14 overflow-hidden">
                <img
                  src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/41aba2b11448dcce216b6d709b75b8b5_ca2aa7d3b728dcdd432a4cc36fa2ba1c.jpg"
                  alt="Gift 2"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover mx-auto organic-photo"
                />
              </div>
              {/* Text block */}
              <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
                <p>
                  The universe has an <strong className="text-[#2b2925]">organic order</strong> (a natural, organic sequence).
                </p>
                <p>
                  For example, in Japan there are four distinct seasons:<br />
                  Spring → Summer → Autumn → Winter.
                </p>
                <p>
                  When you know the sequence and nature of the seasons, you understand at what timing to sow which seeds to reap the <strong className="text-[#2b2925]">maximum harvest with minimal effort</strong>.
                </p>
                <p>
                  However, those who do not understand this sequence and nature cannot <strong className="text-[#2b2925]">harness the energies of the universe</strong>.<br />
                  They might sow cold-sensitive seeds in winter only to watch them perish, or burn fuel trying to heat them artificially in midwinter. Despite immense effort, the harvest is meager.
                </p>
                <p className="text-center font-normal text-[#2b2925] py-2">
                  <strong className="text-[#2b2925]">Knowing the organic order means making the energy of the universe your ally.</strong>
                </p>
                <p>
                  Aura-Soma reveals this cosmic organic order in a <strong className="text-[#2b2925]">tangible, visible form</strong> through <strong className="text-[#2b2925]">ancient wisdoms such as numerology, tarot, and astrology</strong>, woven together with <strong className="text-[#2b2925]">living colors</strong>.
                </p>
                <p>
                  By learning the organic order through Aura-Soma and living aligned with it, you begin to <strong className="text-[#2b2925]">resonate with the cosmos</strong>, and <strong className="text-[#2b2925]">countless synchronicities</strong> begin to unfold.<br />
                  As you accumulate these experiences, you will live with an unshakable conviction of <strong className="text-[#2b2925]">being connected to the universe</strong> and a deep sense of <strong className="text-[#2b2925]">being divinely protected</strong>.
                </p>
              </div>
              {/* Photo 9: Landscape */}
              <div className="photo-container-landscape my-12 sm:my-16 overflow-hidden">
                <img
                  src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/eb8540371370430521a1b31e2d5de968_70ac3867681b3ee465e5c67442c793c7.jpg"
                  alt="Gift 2 Nature"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover mx-auto organic-photo shadow-sm"
                />
              </div>
            </div>

            <div className="w-16 h-[1px] bg-[#e4ddd2] mx-auto" />

            {/* Gift 3 */}
            <div>
              <h3 className="text-base sm:text-lg font-normal text-[#2b2925] tracking-wide u-font mb-8 sm:mb-10">
                3) Knowing the Wisdom of Color, and Living Daily Life Richly
              </h3>
              {/* Photo 10: Portrait */}
              <div className="photo-container-portrait my-10 sm:my-14 overflow-hidden">
                <img
                  src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/2db4bc2258016a48e710dfbaa3654c3d_1b2a0695715a2ac8a0179e9d5827a7f8.jpg"
                  alt="Gift 3"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover mx-auto organic-photo"
                />
              </div>
              {/* Text block */}
              <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
                <p>
                  Understanding the qualities of color is <strong className="text-[#2b2925]">extraordinarily practical</strong> in living our daily lives.
                </p>
                <p>
                  Take the color Blue, for example.<br />
                  Carrying the meaning of "peace of mind" and "deep relaxation," Blue is called the "primary color among primary colors"—the foundation from which all subsequent colors unfold.<br />
                  Knowing this allows you, when faced with challenges or worries, to return to the foundation of inner peace, and navigate life from that calm space.
                </p>
                <p>
                  Knowing which colors are in complementary relationships is also immensely helpful.
                </p>
                <p>
                  For example, Turquoise and Coral.<br />
                  While Turquoise is expansive and refreshing, Coral is sticky and adhesive. At first glance, their diametrically opposite qualities might seem in conflict.<br />
                  Yet, a tropical turquoise ocean only exists because of the coral reef on the seabed, and coral cannot thrive except in the sunlit shallows where turquoise light is born.<br />
                  <strong className="text-[#2b2925]">They continuously support and nourish one another.</strong>
                </p>
                <p>
                  Turquoise represents open-hearted, authentic communication; Coral represents delicate vulnerability and sensitivity in human relationships.
                </p>
                <p>
                  If you desire <strong className="text-[#2b2925]">honest, heart-to-heart communication</strong> (Turquoise), this complementary pairing teaches us that you must first <strong className="text-[#2b2925]">accept your own vulnerability</strong> (Coral).
                </p>
                <p>
                  Conversely, it is <strong className="text-[#2b2925]">precisely because of that sensitivity and vulnerability</strong> that true heart-to-heart connection is born.<br />
                  Recognizing this fact transforms what once seemed only like a weakness into an <strong className="text-[#2b2925]">extraordinary talent</strong>, empowering you to move through the world in a completely new way.
                </p>
                <p>
                  The wisdom of color in Aura-Soma opens <strong className="text-[#2b2925]">new possibilities</strong> within us, <strong className="text-[#2b2925]">tangibly transforming</strong> our everyday lives into something rich and meaningful.
                </p>
              </div>
              {/* Photo 11: Detail */}
              <div className="photo-container-detail my-12 sm:my-16 overflow-hidden">
                <img
                  src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/eabac8c23b26703222ffe3dca779be9e_061696adfcee3a451a870048efdad6c9.jpg"
                  alt="Gift 3 Blue bottle"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover mx-auto organic-photo shadow-sm"
                />
              </div>
            </div>

            <div className="w-16 h-[1px] bg-[#e4ddd2] mx-auto" />

            {/* Gift 4 */}
            <div>
              <h3 className="text-base sm:text-lg font-normal text-[#2b2925] tracking-wide u-font mb-8 sm:mb-10">
                4) Living Authentically, and Contributing to the World
              </h3>
              {/* Photo 12: Landscape */}
              <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
                <img
                  src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/a7031a375247980ae414290bd1d68d07_d8c51ecbf0ba1d7193886f448fdeadff.jpg"
                  alt="Gift 4"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover mx-auto organic-photo"
                />
              </div>
              {/* Text block */}
              <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] space-y-6 text-justify">
                <p>
                  Aura-Soma mirrors who you truly are in your unmasked essence, and powerfully supports you in living fully as that person.
                </p>
                <p>
                  In this day and age, how many opportunities do we truly have where our authentic self is reflected without condition?
                </p>
                <p>
                  Sadly, modern society is flooded with endless <strong className="text-[#2b2925]">evaluations and conditionings</strong>: "this is right, that is wrong," "because you are a woman," "at your age," and so on.
                </p>
                <p>
                  Yet, what if someone beside you is living as their true, authentic self?<br />
                  What if that person loves you unconditionally, without judgment?<br />
                  That presence becomes an immense source of <strong className="text-[#2b2925]">courage and healing</strong>.
                </p>
                <p>
                  One who can truly see and love others as they are is someone who <strong className="text-[#2b2925]">sees, loves, and lives</strong> their own authentic self.
                </p>
                <p>
                  When you become honest with your heart and live as you truly are, it becomes a <strong className="text-[#2b2925]">magnificent gift</strong> to everyone around you.<br />
                  And it is not only a gift to people—it is an <strong className="text-[#2b2925]">offering to Mother Earth</strong>.
                </p>
                <p>
                  <strong className="text-[#2b2925]">Heart</strong> and <strong className="text-[#2b2925]">Earth</strong>.<br />
                  Connected by the exact same spelling, these two are also directly linked in color wisdom.<br />
                  (Heart is Green, Earth is Red—a complementary relationship.)
                </p>
                <p>
                  A stress-free heart creates a stress-free Earth.<br />
                  A <strong className="text-[#2b2925]">vibrant heart</strong> creates a <strong className="text-[#2b2925]">vibrant Earth</strong>.
                </p>
                <p>
                  <strong className="text-[#2b2925]">To love yourself is to love the world.</strong><br />
                  It will lead to the greatest contribution of all.
                </p>
              </div>
              {/* Photo 13: Detail */}
              <div className="photo-container-detail my-12 sm:my-16 overflow-hidden">
                <img
                  src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/b75c9e4fdd2d07c89b1f988977844ba2_028528eb8e62da977c222840a0ecab3d.jpg"
                  alt="Gift 4 bottle"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover mx-auto organic-photo shadow-sm"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* Receive Aura-Soma (No "Learn Aura-Soma" section in English as requested) */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font mb-10 sm:mb-12">
            Receive Aura-Soma
          </h2>
          <div className="flex justify-center pt-2">
            <button
              onClick={() => onNavigate('session')}
              className="btn__item"
            >
              Private Session
            </button>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* Aura-Soma Video Introductions */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font mb-12 sm:mb-16">
            Aura-Soma Video Series
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative aspect-video w-full bg-black rounded-[8px] overflow-hidden border border-[#ede7de] shadow-xs">
              <iframe
                src="https://www.youtube.com/embed/jcNlRhPGcdM"
                title="Aura-Soma Intro 1"
                className="w-full h-full border-0"
                allowFullScreen
              />
            </div>
            <div className="relative aspect-video w-full bg-black rounded-[8px] overflow-hidden border border-[#ede7de] shadow-xs">
              <iframe
                src="https://www.youtube.com/embed/pSY5CKBLJ0A"
                title="Aura-Soma Intro 2"
                className="w-full h-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

