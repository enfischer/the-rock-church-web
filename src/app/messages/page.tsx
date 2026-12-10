'use client';

import React, { useState } from 'react';
import { initialSermons, Sermon } from '@/lib/data';
import AudioPlayer from '@/components/AudioPlayer';
import { BookOpen, Search, Calendar, User, Download, FileText, CheckCircle2 } from 'lucide-react';

export default function MessagesPage() {
  const [selectedSermon, setSelectedSermon] = useState<Sermon>(initialSermons[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSeries, setSelectedSeries] = useState('All');

  const seriesList = ['All', ...Array.from(new Set(initialSermons.map(s => s.series)))];

  const filteredSermons = initialSermons.filter(sermon => {
    const matchesSearch = sermon.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          sermon.speaker.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          sermon.scripture.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeries = selectedSeries === 'All' || sermon.series === selectedSeries;
    return matchesSearch && matchesSeries;
  });

  return (
    <div className="bg-rock-page min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-compass-teal text-xs font-black uppercase tracking-widest bg-compass-teal/10 px-3.5 py-1 rounded-full">
            Scripture & Teaching
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-compass-navy mt-4">
            Messages & Media
          </h1>
          <p className="text-slate-600 mt-3 text-base sm:text-lg">
            Practical, Christ-centered Gospel teaching to guide your week. Listen online, download audio, or study the sermon notes.
          </p>
        </div>

        {/* Featured Player */}
        <div className="max-w-4xl mx-auto mb-16">
          <AudioPlayer sermon={selectedSermon} />

          {/* Interactive Outline / Study Notes */}
          {selectedSermon.notesOutline && (
            <div className="mt-8 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-compass-navy flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-compass-teal" /> Message Outline & Key Takeaways
              </h3>
              <ul className="space-y-3">
                {selectedSermon.notesOutline.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                    <CheckCircle2 className="w-4 h-4 text-compass-teal mt-0.5 flex-shrink-0" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
          {/* Series Pills */}
          <div className="flex flex-wrap gap-2">
            {seriesList.map(series => (
              <button
                key={series}
                onClick={() => setSelectedSeries(series)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedSeries === series
                    ? 'bg-compass-navy text-white shadow-md'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {series === 'All' ? 'All Series' : `Series: ${series}`}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search by topic, speaker, or Bible verse..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-compass-teal text-xs bg-white"
            />
          </div>
        </div>

        {/* Sermon Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSermons.map((sermon) => {
            const isCurrent = sermon.id === selectedSermon.id;
            return (
              <div
                key={sermon.id}
                className={`bg-white rounded-2xl overflow-hidden border transition-all flex flex-col justify-between ${
                  isCurrent
                    ? 'border-compass-teal ring-2 ring-compass-teal/30 shadow-lg'
                    : 'border-slate-200 hover:shadow-md'
                }`}
              >
                <div className="relative h-44 bg-slate-900 overflow-hidden">
                  <img
                    src={sermon.thumbnail}
                    alt={sermon.title}
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute top-3 left-3 bg-compass-navy/90 text-compass-cyan text-[11px] font-bold px-2.5 py-1 rounded-md">
                    {sermon.series}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/70 text-white text-[11px] font-mono px-2 py-0.5 rounded">
                    {sermon.duration}
                  </div>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                      <Calendar className="w-3.5 h-3.5" /> {sermon.date}
                    </div>
                    <h3 className="font-bold text-lg text-compass-navy mb-2 line-clamp-2">
                      {sermon.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-3 mb-4 leading-relaxed">
                      {sermon.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-compass-teal">
                      {sermon.scripture}
                    </span>
                    <button
                      onClick={() => {
                        setSelectedSermon(sermon);
                        window.scrollTo({ top: 200, behavior: 'smooth' });
                      }}
                      className="text-xs font-bold bg-compass-navy hover:bg-compass-navy-deep text-white px-3.5 py-2 rounded-lg transition-colors"
                    >
                      {isCurrent ? 'Now Playing' : 'Play Audio'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
