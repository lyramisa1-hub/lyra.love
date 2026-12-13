import React, { useState } from 'react';
import { SITE_META } from '../data/siteData';

interface FooterProps {
  onOpenPrivacy?: () => void;
  onOpenLaw?: () => void;
  lang?: 'ja' | 'en';
}

export const Footer: React.FC<FooterProps> = ({ lang = 'ja' }) => {
  const [modalType, setModalType] = useState<'privacy' | 'law' | null>(null);

  return (
    <footer role="contentinfo" className="w-full bg-[#f8f6f1] border-t border-[#ede7de] mt-24 py-16">
      <div className="max-w-[800px] mx-auto px-4 text-center space-y-8">
        {/* SNS Links */}
        <div className="flex items-center justify-center space-x-6 text-[13px] u-font text-[#6e685f] tracking-wide">
          <a
            href={SITE_META.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#2a2824] transition-colors"
          >
            {lang === 'en' ? 'Official LINE' : '公式LINE'}
          </a>
          <span className="text-[#d8d1c5]">|</span>
          <a
            href={SITE_META.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#2a2824] transition-colors"
          >
            Instagram
          </a>
          <span className="text-[#d8d1c5]">|</span>
          <a
            href="https://www.youtube.com/watch?v=pSY5CKBLJ0A"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#2a2824] transition-colors"
          >
            YouTube
          </a>
        </div>

        {/* Shop & Legal Links */}
        <div className="flex items-center justify-center space-x-4 text-[12px] u-font text-[#868177]">
          <button
            onClick={() => setModalType('privacy')}
            className="hover:underline cursor-pointer"
          >
            {lang === 'en' ? 'Privacy Policy' : 'プライバシーポリシー'}
          </button>
          <span>/</span>
          <button
            onClick={() => setModalType('law')}
            className="hover:underline cursor-pointer"
          >
            {lang === 'en' ? 'Commercial Transaction Act' : '特定商取引法に基づく表記'}
          </button>
        </div>

        {/* Copyright */}
        <p className="text-[12px] u-font text-[#969187] tracking-wider">
          <small>Copyright © 2018 Lyra. All Rights Reserved.</small>
        </p>
      </div>

      {/* Privacy Policy Modal */}
      {modalType === 'privacy' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-[#fcfbfa] border border-[#ede7de] max-w-lg w-full max-h-[80vh] overflow-y-auto p-8 rounded-[8px] shadow-xl text-left u-font text-xs text-[#555048] space-y-4">
            <div className="flex justify-between items-center border-b border-[#ede7de] pb-3">
              <h3 className="text-sm font-medium text-[#2a2824]">プライバシーポリシー</h3>
              <button
                onClick={() => setModalType(null)}
                className="text-base text-[#969187] hover:text-[#2a2824] cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p>
              1. 取得する個人情報<br />
              住所、氏名、電話番号、電子メールアドレス
            </p>
            <p>
              2. 利用目的<br />
              サービスの提供（商品の発送や管理、資料の提供等）や、お問い合わせに対する回答に利用します。
            </p>
            <p>
              3. 個人情報の第三者への提供<br />
              法令に基づく場合を除き、あらかじめご本人の同意を得ないで第三者に提供しません。
            </p>
          </div>
        </div>
      )}

      {/* Law Modal */}
      {modalType === 'law' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-[#fcfbfa] border border-[#ede7de] max-w-lg w-full max-h-[80vh] overflow-y-auto p-8 rounded-[8px] shadow-xl text-left u-font text-xs text-[#555048] space-y-4">
            <div className="flex justify-between items-center border-b border-[#ede7de] pb-3">
              <h3 className="text-sm font-medium text-[#2a2824]">特定商取引法に基づく表記</h3>
              <button
                onClick={() => setModalType(null)}
                className="text-base text-[#969187] hover:text-[#2a2824] cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p>
              <strong>屋号：</strong>Lyra / Blessing of Life<br />
              <strong>支払方法：</strong>クレジットカード決済、銀行振込<br />
              <strong>支払時期：</strong>お申し込み時およびご予約確定時<br />
              <strong>提供時期：</strong>各セッション・ワークショップ実施日程
            </p>
          </div>
        </div>
      )}
    </footer>
  );
};
