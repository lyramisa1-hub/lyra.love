import React from 'react';
import { SITE_META } from '../data/siteData';

interface SessionPageProps {
  onNavigate: (pageId: string) => void;
  onOpenBooking: (serviceName?: string) => void;
  lang?: 'ja' | 'en';
}

export const SessionPage: React.FC<SessionPageProps> = ({ onNavigate, onOpenBooking, lang = 'ja' }) => {
  if (lang === 'en') {
    return <SessionPageEn onNavigate={onNavigate} onOpenBooking={onOpenBooking} />;
  }

  return (
    <div className="w-full bg-[#fcfbfa]">
      <div className="max-w-[840px] mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-24 sm:space-y-32">
        {/* Title */}
        <section className="text-center">
          <h1 className="text-3xl sm:text-4xl font-light tracking-[3px] text-[#2c2a26] u-font mb-8 sm:mb-12">
            Private Session
          </h1>

          {/* First Photo: Exact URL from the original site */}
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <img
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/74f853e19e07ba3264ac6609d3206b9e_9ec27a23349a9ef788a7aa129a7b67d9.jpg"
              alt="Private Session"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>

          <div className="my-10 sm:my-14 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font">
              ”わたし” を 思い出す
            </h2>
            <h3 className="text-xs sm:text-[14px] text-[#716c63] u-font max-w-[620px] mx-auto leading-[2.7] tracking-wide pt-4">
              どこかから聴こえてくる声。。。<br />
              胸の奥から、私を呼んでいる。​﻿<br />
              ずっと会いたかった。ずっとずっと、聴きたかった。<br />
              私自身に出会う旅。
            </h3>
          </div>
        </section>

        {/* 4 Pillars Card with generous padding */}
        <div className="max-w-[640px] mx-auto rounded-[8px] border border-[#e8e2d7] bg-[#fbf9f4] p-8 sm:p-12 space-y-6 shadow-xs text-center my-12">
          <div className="space-y-2 text-sm sm:text-base text-[#3a3731] font-medium tracking-wider u-font">
            <p>・オーラソーマ</p>
            <p>・NVC（共感コミュニケーション）</p>
            <p>・聖なる契約</p>
            <p>・ファミリーコンステレーション</p>
          </div>
          <p className="text-xs sm:text-[13.5px] text-[#555048] u-font leading-[2.7] tracking-[0.06em] text-justify pt-6 border-t border-[#ede7de]">
            Lyraの個人セッションは、これらの叡智をふんだんに盛り込んで行われます。<br />
            オーラソーマをメインにLyraがお届けする 個人セッション と、NVCをメインにForest＆Lyraの2人でお届けするセッション「旅するくじら」。
          </p>
        </div>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* オーラソーマとは */}
        <section className="text-center">
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <img
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/96b9a57ffdad76cf987002dd0370171d_83ce606065757c22660adf270850031c.jpg"
              alt="Aura-Soma bottles"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font my-8 sm:my-10">
            オーラソーマとは
          </h2>
          <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] text-justify space-y-4">
            <p>
              オーラソーマは1983年にイギリスで発祥したカラー・ケア・システムです。<br />
              そのシステムの中心にあるのは 120本を超える美しいボトルたちですが、その中に含まれる叡智はカバラや数秘、占星術、ハーブやクリスタルなど多岐に渡ります。
            </p>
            <p>
              「類は友を呼ぶ」ように、私たちは自分と同じ周波数（色）を持っているボトルに惹きつけられます。<br />
              自分が選んだボトルを通して、自分の内側の世界を探求し、より自分らしく生きていくための気づきと癒しを受け取ることができます。
            </p>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* オリジナルonlineセッション */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font mb-12 sm:mb-16">
            オリジナルonlineセッション
          </h2>

          <div className="max-w-[640px] mx-auto space-y-16 text-left u-font">
            {/* Menu 1 */}
            <div className="space-y-6">
              <div className="photo-container-detail my-8 sm:my-10 overflow-hidden">
                <img
                  src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/33895866ea6701c0565478371c39597c_99d9b9d890db16f4db4a930d6d2a41e5.jpg"
                  alt="Online Session"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover mx-auto organic-photo"
                />
              </div>
              <div className="rounded-[8px] border border-[#e8e2d7] bg-[#fdfcf9] p-6 sm:p-8 space-y-4 shadow-xs">
                <h3 className="text-sm sm:text-base font-normal text-[#2b2925] tracking-wide">
                  オーラソーマ単発セッション（90-120分） ¥ 23,000
                </h3>
                <h3 className="text-sm sm:text-base font-normal text-[#2b2925] tracking-wide">
                  オーラソーマ継続セッション（90分×3回パック） ¥ 56,000
                </h3>
                <p className="text-xs sm:text-[13px] text-[#555048] leading-[2.4] pt-2 border-t border-[#ede7de]">
                  オーラソーマのボトルをメインに、あなたの魂の目的、本質、今の状態や未来について見ていきます。じっくり自分と対話し、深い癒しと変化を求めている方には、継続セッションをオススメします。
                </p>
              </div>
            </div>

            {/* Menu 2 */}
            <div className="space-y-6 pt-4">
              <div className="photo-container-detail my-8 sm:my-10 overflow-hidden">
                <img
                  src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/a40022beca1428a0646bb06b35d81757_8e8a79451d99b2898b3561f5eedc902d.jpg"
                  alt="Traveling Whale with forest and lyra"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover mx-auto organic-photo"
                />
              </div>
              <div className="rounded-[8px] border border-[#e8e2d7] bg-[#faf8f3] p-6 sm:p-8 space-y-4 shadow-xs">
                <h3 className="text-sm sm:text-base font-normal text-[#2b2925] tracking-wide">
                  【新規募集停止中】 旅するくじら with forest & lyra（75分）
                </h3>
                <p className="text-xs sm:text-[13px] text-[#6e685f]">
                  1回 ¥ 52,000 ／ 3回 ¥ 143,000
                </p>
                <p className="text-xs sm:text-[13px] text-[#555048] leading-[2.4] pt-2 border-t border-[#ede7de]">
                  Lyra自身が長年にわたって受けているforestの個人セッションを日本の方にも提供したい！と始めたオンラインセッション。深い変容を起こしたい方、触れたことのない深みにある神聖さを共にしたい方にオススメです。
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8">
            <a
              href={SITE_META.reserveStockUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn__item"
            >
              オーラソーマオンラインセッションに申し込む
            </a>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* オーラソーマコンサルテーション（対面） */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font mb-8 sm:mb-10">
            オーラソーマコンサルテーション（対面）
          </h2>
          <div className="my-8 sm:my-10 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] text-justify">
            <p>
              対面によるオーラソーマコンサルテーションは、Lyraのいる場所に応じてPop up形式で行います。詳細は公式ラインにてお知らせしますので、ご登録ください。
            </p>
          </div>
          <div className="pt-4">
            <a
              href={SITE_META.inquiryFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn__item"
            >
              対面セッション問い合わせ
            </a>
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
              エッセンシャルズ プレゼンターコース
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

        {/* Aura-Somaミニ講座 */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font mb-12 sm:mb-16">
            Aura-Somaミニ講座
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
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

const SessionPageEn: React.FC<SessionPageProps> = () => {
  return (
    <div className="w-full bg-[#fcfbfa]">
      <div className="max-w-[840px] mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-24 sm:space-y-32">
        {/* Title */}
        <section className="text-center">
          <h1 className="text-3xl sm:text-4xl font-light tracking-[3px] text-[#2c2a26] u-font mb-8 sm:mb-12">
            Private Session
          </h1>

          {/* First Photo */}
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <img
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/74f853e19e07ba3264ac6609d3206b9e_9ec27a23349a9ef788a7aa129a7b67d9.jpg"
              alt="Private Session"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>

          <div className="my-10 sm:my-14 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font">
              Remembering "Who I am"
            </h2>
            <h3 className="text-xs sm:text-[14px] text-[#716c63] u-font max-w-[620px] mx-auto leading-[2.7] tracking-wide pt-4">
              A quiet voice calling softly from within...<br />
              Whispering to me from the depths of my heart.<br />
              I have longed to meet you. The sacred journey of returning home to myself.
            </h3>
          </div>
        </section>

        {/* 4 Modalities Card (No mention of 旅するくじら) */}
        <div className="max-w-[640px] mx-auto rounded-[8px] border border-[#e8e2d7] bg-[#fbf9f4] p-8 sm:p-12 space-y-6 shadow-xs text-center my-12">
          <div className="space-y-2 text-sm sm:text-base text-[#3a3731] font-medium tracking-wider u-font">
            <p>・Aura-Soma Color System</p>
            <p>・NVC (Nonviolent / Compassionate Communication)</p>
            <p>・Sacred Contracts & Archetypes</p>
            <p>・Family Constellations</p>
          </div>
          <p className="text-xs sm:text-[13.5px] text-[#555048] u-font leading-[2.7] tracking-[0.06em] text-justify pt-6 border-t border-[#ede7de]">
            Lyra’s private sessions weave these profound wisdom streams together to provide personalized insight, emotional clarity, and deep soul alignment.
          </p>
        </div>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* What is Aura-Soma */}
        <section className="text-center">
          <div className="photo-container-landscape my-10 sm:my-14 overflow-hidden">
            <img
              src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/96b9a57ffdad76cf987002dd0370171d_83ce606065757c22660adf270850031c.jpg"
              alt="Aura-Soma bottles"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover mx-auto organic-photo"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font my-8 sm:my-10">
            What is Aura-Soma?
          </h2>
          <div className="my-12 sm:my-16 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] text-justify space-y-4">
            <p>
              Created in England in 1983, Aura-Soma is a non-intrusive, self-selective color-care system.<br />
              At its center are more than 120 jewel-like dual-colored Equilibrium bottles, each combining essential oils, biodynamic plant extracts, and crystal energies.
            </p>
            <p>
              "You are the colors you choose." Just as like attracts like, we are naturally drawn to the bottles that mirror our unique energetic frequency.<br />
              Through your chosen bottles, you uncover deep insights into your inner landscape, awakening greater joy, clarity, and authenticity.
            </p>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* Original Online Session (Exclusively Aura-Soma, strictly NO 旅するくじら) */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font mb-12 sm:mb-16">
            Aura-Soma Online Sessions
          </h2>

          <div className="max-w-[640px] mx-auto space-y-16 text-left u-font">
            <div className="space-y-6">
              <div className="photo-container-detail my-8 sm:my-10 overflow-hidden">
                <img
                  src="https://cdn.amebaowndme.com/madrid-prd/madrid-web/images/sites/543585/33895866ea6701c0565478371c39597c_99d9b9d890db16f4db4a930d6d2a41e5.jpg"
                  alt="Online Session"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover mx-auto organic-photo"
                />
              </div>
              <div className="rounded-[8px] border border-[#e8e2d7] bg-[#fdfcf9] p-6 sm:p-8 space-y-4 shadow-xs">
                <h3 className="text-sm sm:text-base font-normal text-[#2b2925] tracking-wide">
                  Aura-Soma Single Session (90–120 min) $150
                </h3>
                <h3 className="text-sm sm:text-base font-normal text-[#2b2925] tracking-wide">
                  Aura-Soma Ongoing Package (90 min × 3 sessions) $360
                </h3>
                <p className="text-xs sm:text-[13px] text-[#555048] leading-[2.4] pt-2 border-t border-[#ede7de]">
                  Focusing on your chosen Equilibrium bottles, we explore your soul purpose, innate talents, present state, and emerging potential. An ongoing series is recommended for those seeking profound self-inquiry and lasting transformation.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8">
            <a
              href={SITE_META.reserveStockUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn__item"
            >
              Book an Online Session
            </a>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* In-Person Consultation */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font mb-8 sm:mb-10">
            Aura-Soma Consultation (In-Person)
          </h2>
          <div className="my-8 sm:my-10 max-w-[620px] mx-auto text-xs sm:text-[13.5px] text-[#444039] u-font leading-[2.7] tracking-[0.06em] text-justify">
            <p>
              In-person consultations are offered pop-up style depending on Lyra's current location (Maui, Japan, or travels). For inquiries or to arrange a session, please reach out via the inquiry form.
            </p>
          </div>
          <div className="pt-4">
            <a
              href={SITE_META.inquiryFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn__item"
            >
              Inquire for In-Person Consultation
            </a>
          </div>
        </section>

        {/* Subtle Organic Divider */}
        <div className="w-24 h-[1px] bg-[#dcd5c9] mx-auto" />

        {/* Aura-Soma Video Introductions */}
        <section className="text-center">
          <h2 className="text-2xl sm:text-3xl font-light tracking-[3px] text-[#2c2a26] u-font mb-12 sm:mb-16">
            Aura-Soma Video Series
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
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

