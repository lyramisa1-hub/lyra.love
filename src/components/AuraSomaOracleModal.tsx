import React, { useState, useEffect } from 'react';
import { X, Sparkles, RotateCcw, ArrowRight, Heart } from 'lucide-react';
import { EQUILIBRIUM_BOTTLES, EquilibriumBottle } from '../data/siteData';

interface AuraSomaOracleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookSession: () => void;
}

const STEP_LABELS = [
  { step: 1, title: '第1ボトル：魂の目的・本質', desc: 'あなたが生まれ持ってきた魂の資質と使命' },
  { step: 2, title: '第2ボトル：ギフトと課題', desc: '最大のギフトとなり得る、現在乗り越えつつあるテーマ' },
  { step: 3, title: '第3ボトル：今、ここ', desc: '現在のエネルギー状態と、今起きているプロセス' },
  { step: 4, title: '第4ボトル：未来の可能性', desc: '魂が引き寄せようとしている未来のヴィジョンと目覚め' }
];

export const AuraSomaOracleModal: React.FC<AuraSomaOracleModalProps> = ({
  isOpen,
  onClose,
  onBookSession
}) => {
  const [selectedBottles, setSelectedBottles] = useState<EquilibriumBottle[]>([]);
  const [activeTab, setActiveTab] = useState<'select' | 'result'>('select');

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

  const handleSelectBottle = (bottle: EquilibriumBottle) => {
    if (selectedBottles.find((b) => b.id === bottle.id)) {
      // Deselect
      setSelectedBottles(selectedBottles.filter((b) => b.id !== bottle.id));
      return;
    }
    if (selectedBottles.length < 4) {
      const next = [...selectedBottles, bottle];
      setSelectedBottles(next);
      if (next.length === 4) {
        setActiveTab('result');
      }
    }
  };

  const handleReset = () => {
    setSelectedBottles([]);
    setActiveTab('select');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-xs animate-fade-in">
      <div
        className="relative w-full max-w-4xl max-h-[92vh] bg-[#faf8f5] rounded-2xl shadow-2xl border border-[#e5dfd3] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#f2ede4] border-b border-[#ded7ca] shrink-0">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#356567]" />
            <h3 className="text-base font-medium text-[#222222] font-serif-jp">
              オーラソーマ 直感4本リーディング
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#666666] hover:text-[#222222] hover:bg-[#e4ddce] rounded-lg transition-colors cursor-pointer"
            aria-label="閉じる"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab & Step Banner */}
        <div className="px-6 py-3 bg-[#e8e2d5]/60 border-b border-[#ded7ca] flex items-center justify-between text-xs text-[#555555]">
          <div>
            {selectedBottles.length < 4 ? (
              <span>
                直感で心惹かれるボトルをあと{' '}
                <strong className="text-[#2b585a] font-semibold">
                  {4 - selectedBottles.length}本
                </strong>{' '}
                選んでください
              </span>
            ) : (
              <span className="text-[#2b585a] font-semibold">
                4本のボトルが揃いました。あなたの魂のストーリーを読み解きます。
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {selectedBottles.length > 0 && (
              <button
                onClick={handleReset}
                className="flex items-center gap-1 text-[#666666] hover:text-[#222222] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>リセット</span>
              </button>
            )}
            {selectedBottles.length === 4 && (
              <button
                onClick={() => setActiveTab(activeTab === 'select' ? 'result' : 'select')}
                className="font-medium text-[#2b585a] hover:underline cursor-pointer"
              >
                {activeTab === 'select' ? 'リーディングを見る →' : '← ボトル一覧に戻る'}
              </button>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto p-4 sm:p-8 space-y-8">
          {activeTab === 'select' ? (
            <div className="space-y-6">
              {/* Selected Slots Preview */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[0, 1, 2, 3].map((idx) => {
                  const b = selectedBottles[idx];
                  const step = STEP_LABELS[idx];
                  return (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        b
                          ? 'bg-white border-[#cadcdb] shadow-xs'
                          : 'bg-[#f4efe5]/60 border-dashed border-[#d5cdbe]'
                      }`}
                    >
                      <span className="text-[11px] text-[#777777] block mb-1 font-medium">
                        {step.title.split('：')[0]}
                      </span>
                      {b ? (
                        <div className="flex flex-col items-center">
                          {/* Mini Bottle preview */}
                          <div className="w-9 h-14 rounded-md border border-[#999999]/30 shadow-inner overflow-hidden flex flex-col mb-1.5 bg-white">
                            <div
                              className="h-1/2 w-full transition-colors"
                              style={{ backgroundColor: b.upperHex }}
                            />
                            <div
                              className="h-1/2 w-full transition-colors"
                              style={{ backgroundColor: b.lowerHex }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-[#222222] truncate max-w-full">
                            B{b.id} {b.name}
                          </span>
                        </div>
                      ) : (
                        <div className="h-14 flex items-center justify-center text-xs text-[#999999]">
                          未選択
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Bottles Grid */}
              <div>
                <h4 className="text-sm font-medium text-[#444444] mb-3 font-serif-jp">
                  イクイリブリアムボトル一覧（クリックして選択）
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
                  {EQUILIBRIUM_BOTTLES.map((bottle) => {
                    const isSelected = selectedBottles.some((b) => b.id === bottle.id);
                    const selIndex = selectedBottles.findIndex((b) => b.id === bottle.id);
                    return (
                      <button
                        key={bottle.id}
                        onClick={() => handleSelectBottle(bottle)}
                        className={`group relative p-3 rounded-xl border text-center transition-all flex flex-col items-center cursor-pointer ${
                          isSelected
                            ? 'bg-white border-[#2b585a] ring-2 ring-[#2b585a]/20 shadow-md scale-[1.02]'
                            : 'bg-white/80 border-[#e3dcd1] hover:border-[#2b585a]/50 hover:bg-white hover:shadow-sm'
                        }`}
                      >
                        {isSelected && (
                          <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#2b585a] text-white text-[11px] font-bold flex items-center justify-center">
                            {selIndex + 1}
                          </div>
                        )}

                        {/* Realistic Bottle Representation */}
                        <div className="relative w-12 h-20 rounded-md border border-neutral-300 shadow-md overflow-hidden flex flex-col bg-white mb-2 group-hover:scale-105 transition-transform">
                          {/* Cap */}
                          <div className="w-4 h-1.5 bg-[#dedede] border border-[#bbb] mx-auto rounded-t-xs -mb-[1px] z-10" />
                          {/* Glass bottle container */}
                          <div className="w-full h-full flex flex-col relative">
                            {/* Glass reflection highlight */}
                            <div className="absolute inset-y-0 left-1 w-1 bg-white/40 blur-[0.5px] z-20 pointer-events-none" />
                            {/* Upper liquid */}
                            <div
                              className="h-1/2 w-full"
                              style={{ backgroundColor: bottle.upperHex }}
                            />
                            {/* Divider line in bottle */}
                            <div className="h-[1px] w-full bg-black/10 z-10" />
                            {/* Lower liquid */}
                            <div
                              className="h-1/2 w-full"
                              style={{ backgroundColor: bottle.lowerHex }}
                            />
                          </div>
                        </div>

                        <span className="text-[11px] font-mono text-[#888888] block">
                          B{bottle.id}
                        </span>
                        <span className="text-xs font-medium text-[#222222] block truncate max-w-full">
                          {bottle.name}
                        </span>
                        <span className="text-[10px] text-[#777777] block mt-0.5">
                          {bottle.upperColor} / {bottle.lowerColor}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            /* Results View */
            <div className="space-y-8 animate-fade-in">
              <div className="text-center space-y-2 pb-4 border-b border-[#ded7ca]">
                <h4 className="text-xl sm:text-2xl font-serif-jp text-[#222222]">
                  あなたが選んだ４本のボトルの物語
                </h4>
                <p className="text-xs sm:text-sm text-[#666666] max-w-xl mx-auto font-serif-jp">
                  オーラソーマでは、「あなたが選ぶ色は、あなた自身です」。
                  4本のボトルはあなたの魂の過去・現在・未来を優しく映し出しています。
                </p>
              </div>

              {/* 4 Cards Detail */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedBottles.map((bottle, idx) => {
                  const step = STEP_LABELS[idx];
                  return (
                    <div
                      key={idx}
                      className="p-5 bg-white rounded-xl border border-[#ded7ca] shadow-xs space-y-3"
                    >
                      <div className="flex items-start gap-4">
                        {/* Bottle view */}
                        <div className="w-12 h-20 shrink-0 rounded-md border border-neutral-300 shadow-sm overflow-hidden flex flex-col bg-white">
                          <div
                            className="h-1/2 w-full"
                            style={{ backgroundColor: bottle.upperHex }}
                          />
                          <div
                            className="h-1/2 w-full"
                            style={{ backgroundColor: bottle.lowerHex }}
                          />
                        </div>

                        <div className="space-y-1">
                          <span className="text-xs font-semibold text-[#2b585a] block">
                            {step.title}
                          </span>
                          <h5 className="text-sm sm:text-base font-medium text-[#222222]">
                            B{bottle.id} {bottle.name}
                          </h5>
                          <span className="text-xs text-[#777777] block">
                            {bottle.upperColor} / {bottle.lowerColor} ({bottle.nameEn})
                          </span>
                          <p className="text-xs text-[#666666] italic">
                            {step.desc}
                          </p>
                        </div>
                      </div>

                      <div className="pt-2 text-xs text-[#444444] space-y-1.5 border-t border-[#f0ede6]">
                        <p className="font-medium text-[#222222]">{bottle.theme}</p>
                        <p className="leading-relaxed text-[#555555]">{bottle.message}</p>
                        <p className="text-[#2b585a] font-serif-jp italic pt-1">
                          {bottle.affirmation}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Synthesis & Call to Action */}
              <div className="p-6 bg-[#f0f5f5] rounded-2xl border border-[#d2e4e6] space-y-4 text-center max-w-2xl mx-auto">
                <Heart className="w-6 h-6 text-[#2b585a] mx-auto" />
                <h5 className="text-base font-medium text-[#222222] font-serif-jp">
                  魂の旅路をさらに深く紐解くために
                </h5>
                <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                  120本以上ある実際のオーラソーマボトルから選ぶ対面・オンラインセッションでは、
                  あなたの生年月日や名前の数秘、カバラの生命の樹とも統合しながら、
                  より多次元的で深いリーディングをお届けしています。
                </p>
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={() => {
                      onClose();
                      onBookSession();
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 bg-[#2b585a] text-white text-xs sm:text-sm font-medium rounded-lg hover:bg-[#1f4244] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Lyraの個人セッションに申し込む</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleReset}
                    className="w-full sm:w-auto px-4 py-2.5 bg-white text-[#555555] text-xs sm:text-sm font-medium rounded-lg border border-[#ded7ca] hover:bg-[#faf9f6] transition-colors cursor-pointer"
                  >
                    もう一度選ぶ
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
