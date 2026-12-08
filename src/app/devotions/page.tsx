'use client';

import React, { useState } from 'react';
import { initialDevotionals, Devotional } from '@/lib/data';
import { BookOpen, Calendar, Share2, Heart, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

export default function DevotionsPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentDevotion: Devotional = initialDevotionals[currentIndex] || initialDevotionals[0];

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: currentDevotion.title,
        text: `"${currentDevotion.verseText}" — ${currentDevotion.scripture}\nRead today's devotion on The Rock Lutheran Church.`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="bg-rock-page min-h-screen py-8 pb-24 md:py-16 md:pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        {/* Top Header Badge */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 bg-compass-navy text-compass-cyan text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Word from The Rock
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-compass-navy">
            Daily Scripture & Reflection
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Anchoring your day in God&apos;s unchanging promises.
          </p>
        </div>

        {/* Devotional Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-6">
          
          {/* Top Meta & Share */}
          <div className="flex justify-between items-center pb-4 border-b border-slate-100 text-xs text-slate-400">
            <span className="flex items-center gap-1.5 font-bold text-compass-teal">
              <Calendar className="w-4 h-4" /> {currentDevotion.date}
            </span>
            <button
              onClick={handleShare}
              className="flex items-center gap-1 text-slate-500 hover:text-compass-navy font-bold p-1 rounded-lg transition-colors"
            >
              <Share2 className="w-4 h-4" /> Share
            </button>
          </div>

          {/* Title */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-compass-navy">
              {currentDevotion.title}
            </h2>
            <span className="inline-block mt-1 text-xs font-bold text-compass-teal bg-compass-teal/10 px-2.5 py-0.5 rounded-md">
              {currentDevotion.scripture}
            </span>
          </div>

          {/* Scripture Verse Box */}
          <div className="bg-compass-navy text-white rounded-2xl p-6 sm:p-8 space-y-2 relative overflow-hidden">
            <div className="absolute right-3 top-3 text-compass-cyan/15 text-6xl font-serif select-none pointer-events-none">
              “
            </div>
            <p className="text-base sm:text-lg font-serif italic text-slate-100 leading-relaxed">
              &ldquo;{currentDevotion.verseText}&rdquo;
            </p>
            <span className="text-xs font-bold text-compass-cyan block text-right">
              — {currentDevotion.scripture}
            </span>
          </div>

          {/* Devotional Body */}
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4 pt-2">
            <p>{currentDevotion.content}</p>
          </div>

          {/* Prayer Section */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2">
            <span className="text-xs font-bold text-compass-navy uppercase tracking-wider flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-compass-teal fill-current" /> Prayer of the Day
            </span>
            <p className="text-xs sm:text-sm text-slate-600 italic leading-relaxed">
              {currentDevotion.prayer}
            </p>
          </div>

          {/* Author Tag */}
          <div className="pt-2 flex justify-between items-center text-xs text-slate-400">
            <span>Written by <strong>{currentDevotion.author}</strong></span>
          </div>

          {/* Navigation between days */}
          <div className="pt-6 border-t border-slate-100 flex justify-between items-center">
            <button
              disabled={currentIndex >= initialDevotionals.length - 1}
              onClick={() => setCurrentIndex(currentIndex + 1)}
              className="flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-compass-navy disabled:opacity-30 disabled:pointer-events-none"
            >
              <ArrowLeft className="w-4 h-4" /> Previous Day
            </button>
            <span className="text-[11px] text-slate-400">
              {currentIndex + 1} of {initialDevotionals.length}
            </span>
            <button
              disabled={currentIndex <= 0}
              onClick={() => setCurrentIndex(currentIndex - 1)}
              className="flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-compass-navy disabled:opacity-30 disabled:pointer-events-none"
            >
              Next Day <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
