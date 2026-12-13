import React, { useState, useEffect } from 'react';
import { X, CheckCircle, MessageCircle, ExternalLink, Calendar, Heart } from 'lucide-react';
import { SITE_META } from '../data/siteData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

const SERVICE_OPTIONS = [
  'オーラソーマ単発オンラインセッション（90-120分 / ¥23,000）',
  'オーラソーマ継続セッション（90分×3回 / ¥56,000）',
  '対面オーラソーマコンサルテーション（Pop up開催）',
  'Bee the Peace 遠隔チューニング（¥3,800）',
  'Red Tent ワークショップ / いのちのうぶごや参加希望',
  'マウイツアー / リトリート オーダーメイド相談',
  'その他のお問い合わせ・メッセージ'
];

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preselectedService
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(preselectedService || SERVICE_OPTIONS[0]);
  const [timing, setTiming] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    setTiming('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div
        className="relative w-full max-w-xl max-h-[90vh] bg-[#faf9f6] rounded-2xl shadow-2xl border border-[#e5e0d8] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#f4f2ec] border-b border-[#e2ddd3] shrink-0">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-[#2c5f62]" />
            <h3 className="text-base font-medium text-[#222222]">
              ご予約・お問い合わせ
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#666666] hover:text-[#222222] hover:bg-[#eae5db] rounded-lg transition-colors cursor-pointer"
            aria-label="閉じる"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          {submitted ? (
            <div className="text-center py-8 space-y-4 animate-fade-in">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#e3f4ea] text-[#1b7a42] flex items-center justify-center">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-medium text-[#222222]">
                メッセージを受け付けました
              </h4>
              <p className="text-sm text-[#555555] leading-relaxed max-w-md mx-auto">
                ありがとうございます。{name}様からのメッセージを大切に受け取りました。<br />
                内容を確認のうえ、ご入力いただいたメールアドレス宛にご案内をお送りいたします。
              </p>
              <div className="pt-4 p-4 bg-[#edf6f2] rounded-xl border border-[#cbe8d6] max-w-md mx-auto text-left text-xs text-[#2c5a3d] space-y-2">
                <p className="font-semibold flex items-center gap-1.5">
                  <MessageCircle className="w-4 h-4 text-[#06c755]" />
                  公式LINEでのご連絡もスムーズです
                </p>
                <p>
                  お急ぎの場合や最新日程の確認は、公式LINE「黒ライラのここだけの話♡」からも直接メッセージいただけます。
                </p>
                <a
                  href={SITE_META.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#06c755] font-semibold underline pt-1"
                >
                  <span>LINE友だち追加する</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="pt-6">
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 bg-[#2c5f62] text-white text-sm font-medium rounded-lg hover:bg-[#20484a] transition-colors"
                >
                  閉じる
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Quick Channels Strip */}
              <div className="p-4 bg-[#f0f5f5] rounded-xl border border-[#d2e5e6] space-y-2">
                <p className="text-xs font-medium text-[#275355]">
                  外部サービスから直接お申し込みも可能です：
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <a
                    href={SITE_META.reserveStockUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-white text-[#275355] border border-[#bcd8da] rounded-md hover:bg-[#e4eff0] transition-colors"
                  >
                    <span>リザストで日程を選ぶ</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={SITE_META.lineUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#06c755] text-white rounded-md hover:bg-[#05b34c] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>公式LINEで問い合わせる</span>
                  </a>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#444444] mb-1">
                    お名前 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="例：山田 華子"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#dedad2] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#2c5f62] focus:border-[#2c5f62]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#444444] mb-1">
                    メールアドレス <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your-email@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#dedad2] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#2c5f62] focus:border-[#2c5f62]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#444444] mb-1">
                    ご希望のメニュー・内容 <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#dedad2] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#2c5f62] focus:border-[#2c5f62]"
                  >
                    {SERVICE_OPTIONS.map((opt, i) => (
                      <option key={i} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#444444] mb-1">
                    ご希望日時・時期（任意）
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={timing}
                      onChange={(e) => setTiming(e.target.value)}
                      placeholder="例：平日午前中、11月中旬希望、など"
                      className="w-full px-3.5 py-2.5 pl-9 text-sm bg-white border border-[#dedad2] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#2c5f62] focus:border-[#2c5f62]"
                    />
                    <Calendar className="w-4 h-4 text-[#888888] absolute left-3 top-3" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#444444] mb-1">
                    メッセージ・ご質問・現在のテーマ
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="今気になっていること、セッションで探求したいことなど、自由にご記入ください。"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#dedad2] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#2c5f62] focus:border-[#2c5f62]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#2c5f62] text-white text-sm font-medium rounded-lg hover:bg-[#20484a] transition-colors shadow-xs cursor-pointer"
                  >
                    送信する
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
