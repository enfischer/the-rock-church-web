'use client';

import React, { useState } from 'react';
import { initialEvents, EventItem } from '@/lib/data';
import { Calendar, Clock, MapPin, Tag, Plus, CheckCircle2 } from 'lucide-react';

export default function EventsPage() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Worship', 'Community', 'Study'];

  const filteredEvents = initialEvents.filter(
    e => filter === 'All' || e.category === filter
  );

  return (
    <div className="bg-rock-page py-12 sm:py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-compass-teal text-xs font-black uppercase tracking-widest bg-compass-teal/10 px-3.5 py-1 rounded-full">
            Gatherings & Community
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-compass-navy mt-4">
            The Rock Events & Calendar
          </h1>
          <p className="text-slate-600 mt-4 text-base sm:text-lg">
            Stay connected with what&apos;s happening in our mission family—from preview worship gatherings and community cookouts to Bible studies.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                filter === cat
                  ? 'bg-compass-navy text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat === 'All' ? 'All Events' : cat}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="max-w-4xl mx-auto space-y-6">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:border-compass-teal transition-all flex flex-col sm:flex-row justify-between gap-6"
            >
              <div className="space-y-2 flex-grow">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold bg-compass-navy text-white px-2.5 py-1 rounded-md uppercase">
                    {event.category}
                  </span>
                  {event.isFeatured && (
                    <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      ★ Featured Gathering
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-compass-navy">{event.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">{event.description}</p>

                <div className="pt-3 flex flex-wrap gap-4 text-xs text-slate-500 font-medium">
                  <span className="flex items-center gap-1 text-compass-teal font-semibold">
                    <Calendar className="w-4 h-4" /> {event.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-slate-400" /> {event.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-slate-400" /> {event.location}
                  </span>
                </div>
              </div>

              <div className="flex sm:flex-col justify-end items-end gap-2 flex-shrink-0">
                <a
                  href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&details=${encodeURIComponent(event.description)}&location=${encodeURIComponent(event.location)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-slate-100 hover:bg-slate-200 text-compass-navy font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" /> Add to Google Calendar
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
