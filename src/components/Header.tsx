import React, { useState } from 'react';
import { NAV_ITEMS } from '../data/siteData';

interface HeaderProps {
  currentPage: string;
  onNavigate: (pageId: string) => void;
  currentLang: 'ja' | 'en';
  onToggleLang: (lang: 'ja' | 'en') => void;
}

const EN_NAV_ITEMS = [
  { id: 'maui', label: 'Maui' },
  { id: 'aura-soma', label: 'Aura-Soma' },
  { id: 'session', label: 'Private Session' },
];

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  currentLang,
  onToggleLang,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = currentLang === 'ja' ? NAV_ITEMS : EN_NAV_ITEMS;

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLangChange = (lang: 'ja' | 'en') => {
    onToggleLang(lang);
    setMobileMenuOpen(false);
  };

  return (
    <header role="navigation" className="sticky top-0 z-50 bg-[#fcfbfa]/95 backdrop-blur-sm border-b border-[#ede7de] w-full">
      <div className="max-w-[1100px] mx-auto px-4">
        <div className="flex items-center justify-between lg:justify-center h-[54px] relative">
          {/* Centered Desktop Nav */}
          <div className="hidden lg:flex items-center justify-center space-x-8 text-[13.5px] u-font tracking-[1.5px]">
            <ul className="flex items-center space-x-8">
              {navItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <li key={item.id} className="relative py-2">
                    <button
                      onClick={() => handleNavClick(item.id)}
                      className={`transition-colors cursor-pointer u-font ${
                        isActive
                          ? 'text-[#2a2824] font-medium'
                          : 'text-[#6e685f] hover:text-[#2a2824]'
                      }`}
                    >
                      {item.label}
                    </button>
                    {isActive && (
                      <div className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#2a2824]" />
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Language Switcher Desktop */}
            <div className="flex items-center space-x-1.5 text-[11.5px] tracking-[1.5px] u-font text-[#787168] pl-5 border-l border-[#e5dfd5]">
              <button
                onClick={() => handleLangChange('ja')}
                className={`cursor-pointer transition-colors py-1 ${
                  currentLang === 'ja'
                    ? 'text-[#2a2824] font-semibold underline underline-offset-4 decoration-[#2a2824]'
                    : 'text-[#9c9489] hover:text-[#2a2824]'
                }`}
                title="日本語"
              >
                JA
              </button>
              <span className="text-[#dcd5c9] text-[10px] select-none">/</span>
              <button
                onClick={() => handleLangChange('en')}
                className={`cursor-pointer transition-colors py-1 ${
                  currentLang === 'en'
                    ? 'text-[#2a2824] font-semibold underline underline-offset-4 decoration-[#2a2824]'
                    : 'text-[#9c9489] hover:text-[#2a2824]'
                }`}
                title="English"
              >
                EN
              </button>
            </div>
          </div>

          {/* Mobile Brand Name on the left (visible on small screens) */}
          <div className="lg:hidden">
            <button
              onClick={() => handleNavClick(currentLang === 'ja' ? 'home' : 'maui')}
              className="text-[13.5px] font-normal text-[#2a2824] u-font tracking-wider cursor-pointer"
            >
              Lyra / Blessing of Life
            </button>
          </div>

          {/* Mobile Right Controls: Lang toggle + Hamburger */}
          <div className="lg:hidden flex items-center space-x-3">
            {/* Language Switcher Mobile */}
            <div className="flex items-center space-x-1 text-[11px] tracking-wider u-font text-[#787168] px-2 py-1 rounded bg-[#f4f0e9]/80 border border-[#ede7de]">
              <button
                onClick={() => handleLangChange('ja')}
                className={`cursor-pointer px-1 ${
                  currentLang === 'ja' ? 'text-[#2a2824] font-semibold' : 'text-[#9c9489]'
                }`}
              >
                JA
              </button>
              <span className="text-[#dcd5c9] select-none">/</span>
              <button
                onClick={() => handleLangChange('en')}
                className={`cursor-pointer px-1 ${
                  currentLang === 'en' ? 'text-[#2a2824] font-semibold' : 'text-[#9c9489]'
                }`}
              >
                EN
              </button>
            </div>

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#6e685f] hover:text-[#2a2824] focus:outline-none cursor-pointer"
              aria-label="メニュー"
            >
              <div className="w-5 h-4 flex flex-col justify-between items-center">
                <span className={`w-full h-[1.5px] bg-[#6e685f] transition-transform ${mobileMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
                <span className={`w-full h-[1.5px] bg-[#6e685f] transition-opacity ${mobileMenuOpen ? 'opacity-0' : ''}`} />
                <span className={`w-full h-[1.5px] bg-[#6e685f] transition-transform ${mobileMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#fcfbfa] border-t border-[#ede7de] px-6 py-5 animate-fade-in shadow-sm">
          <ul className="flex flex-col space-y-3">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left py-2.5 px-3 text-sm u-font tracking-wider rounded-[4px] ${
                      isActive
                        ? 'text-[#2a2824] font-medium bg-[#f2eee7]'
                        : 'text-[#6e685f] hover:text-[#2a2824]'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
};

