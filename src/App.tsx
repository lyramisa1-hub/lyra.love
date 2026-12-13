/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { MauiPage } from './pages/MauiPage';
import { AuraSomaPage } from './pages/AuraSomaPage';
import { SessionPage } from './pages/SessionPage';
import { InochiPage } from './pages/InochiPage';
import { RedTentPage } from './pages/RedTentPage';
import { BlogPage } from './pages/BlogPage';
import { EssentialsCoursePage } from './pages/EssentialsCoursePage';
import { Level1CoursePage } from './pages/Level1CoursePage';
import { VideoModal } from './components/VideoModal';
import { BlogReaderModal } from './components/BlogReaderModal';
import { BookingModal } from './components/BookingModal';
import { BlogPost, VideoItem } from './data/siteData';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [lang, setLang] = useState<'ja' | 'en'>('ja');
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  // Sync hash with current page on load and hashchange
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
      const validPages = [
        'home',
        'maui',
        'aura-soma',
        'session',
        'inochi',
        'redtent',
        'blog',
        'essentials',
        'aura-soma-level1'
      ];
      if (validPages.includes(hash)) {
        setCurrentPage(hash);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (pageId: string) => {
    setCurrentPage(pageId);
    window.location.hash = pageId === 'home' ? '' : `#${pageId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleLang = (newLang: 'ja' | 'en') => {
    setLang(newLang);
    if (newLang === 'en') {
      // In English, only maui, aura-soma, and session exist
      if (!['maui', 'aura-soma', 'session'].includes(currentPage)) {
        handleNavigate('aura-soma');
      }
    }
  };

  const handleOpenBooking = (service?: string) => {
    setPreselectedService(service);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfbfa] text-[#2f2e2b] u-font">
      {/* 1. Header Navigation */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        currentLang={lang}
        onToggleLang={handleToggleLang}
      />

      {/* 2. Main Body */}
      <main className="flex-1 w-full animate-fade-in">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenBlog={(post) => setSelectedBlogPost(post)}
            onOpenVideo={(video) => setSelectedVideo(video)}
          />
        )}

        {currentPage === 'maui' && (
          <MauiPage
            onOpenBooking={handleOpenBooking}
            lang={lang}
          />
        )}

        {currentPage === 'aura-soma' && (
          <AuraSomaPage
            onNavigate={handleNavigate}
            onOpenBooking={handleOpenBooking}
            lang={lang}
          />
        )}

        {currentPage === 'session' && (
          <SessionPage
            onNavigate={handleNavigate}
            onOpenBooking={handleOpenBooking}
            lang={lang}
          />
        )}

        {currentPage === 'inochi' && (
          <InochiPage
            onOpenBooking={handleOpenBooking}
          />
        )}

        {currentPage === 'redtent' && (
          <RedTentPage
            onOpenBooking={handleOpenBooking}
          />
        )}

        {currentPage === 'blog' && (
          <BlogPage
            onOpenBlog={(post) => setSelectedBlogPost(post)}
          />
        )}

        {currentPage === 'essentials' && (
          <EssentialsCoursePage
            onNavigate={handleNavigate}
            onOpenBooking={handleOpenBooking}
          />
        )}

        {currentPage === 'aura-soma-level1' && (
          <Level1CoursePage
            onNavigate={handleNavigate}
            onOpenBooking={handleOpenBooking}
          />
        )}
      </main>

      {/* 3. Footer */}
      <Footer lang={lang} />

      {/* Modals */}
      <VideoModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />

      <BlogReaderModal
        post={selectedBlogPost}
        onClose={() => setSelectedBlogPost(null)}
      />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedService={preselectedService}
      />
    </div>
  );
}
