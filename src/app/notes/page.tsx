'use client';

import React, { useState, useEffect } from 'react';
import { initialSermons } from '@/lib/data';
import { FileText, Save, Send, CheckCircle2, RotateCcw, Share2, Sparkles } from 'lucide-react';

export default function SermonNotesPage() {
  const currentSermon = initialSermons[0];

  const [notes, setNotes] = useState<{ [key: string]: string }>({
    blank1: '',
    blank2: '',
    blank3: '',
    personalNotes: '',
  });

  const [saved, setSaved] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [emailSent, setEmailSent] = useState(false);

  // Load saved notes from localStorage if available
  useEffect(() => {
    try {
      const stored = localStorage.getItem(`rock_notes_${currentSermon.id}`) || localStorage.getItem(`compass_notes_${currentSermon.id}`);
      if (stored) {
        setNotes(JSON.parse(stored));
      }
    } catch {}
  }, [currentSermon.id]);

  const handleSave = () => {
    try {
      localStorage.setItem(`rock_notes_${currentSermon.id}`, JSON.stringify(notes));
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {}
  };

  const handleEmailNotes = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) return;
    setEmailSent(true);
    setTimeout(() => {
      setEmailSent(false);
      setEmailInput('');
    }, 4000);
  };

  return (
    <div className="bg-rock-page min-h-screen py-8 pb-24 md:py-16 md:pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 bg-compass-teal text-white text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" /> Saturday Live Worship Notes
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-compass-navy">
            {currentSermon.title}
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            {currentSermon.speaker} • {currentSermon.scripture} • {currentSermon.date}
          </p>
        </div>

        {/* Interactive Notes Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-8">
          
          <div className="flex justify-between items-center pb-4 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Tap any blank line to fill in your notes
            </span>
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 bg-compass-navy hover:bg-compass-navy-deep text-white text-xs font-bold px-3.5 py-1.5 rounded-lg shadow transition-all"
            >
              <Save className="w-3.5 h-3.5" /> {saved ? 'Saved!' : 'Save Notes'}
            </button>
          </div>

          {/* Point 1 */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-compass-navy flex items-start gap-2">
              <span className="w-6 h-6 rounded-full bg-compass-navy text-compass-cyan text-xs flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
              <span>The Fog of Modern Culture</span>
            </h3>
            <p className="text-sm text-slate-600 pl-8 leading-relaxed">
              When we try to navigate life based on our internal feelings alone, we inevitably experience disorientation. God&apos;s Word provides an anchor outside ourselves:
            </p>
            <div className="pl-8">
              <input
                type="text"
                placeholder="Fill in blank: 'Truth is rooted in ______ not feelings'"
                value={notes.blank1}
                onChange={e => setNotes({ ...notes, blank1: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-compass-teal text-sm bg-slate-50 focus:bg-white transition-colors"
              />
            </div>
          </div>

          {/* Point 2 */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-compass-navy flex items-start gap-2">
              <span className="w-6 h-6 rounded-full bg-compass-navy text-compass-cyan text-xs flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
              <span>The Word as a Lamp (Psalm 119:105)</span>
            </h3>
            <p className="text-sm text-slate-600 pl-8 leading-relaxed">
              A handheld oil lamp in biblical times did not illuminate miles down the highway. It illuminated:
            </p>
            <div className="pl-8">
              <input
                type="text"
                placeholder="Fill in blank: 'The very next ______'"
                value={notes.blank2}
                onChange={e => setNotes({ ...notes, blank2: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-compass-teal text-sm bg-slate-50 focus:bg-white transition-colors"
              />
            </div>
          </div>

          {/* Point 3 */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-compass-navy flex items-start gap-2">
              <span className="w-6 h-6 rounded-full bg-compass-navy text-compass-cyan text-xs flex items-center justify-center flex-shrink-0 mt-0.5">3</span>
              <span>True North is a Person</span>
            </h3>
            <p className="text-sm text-slate-600 pl-8 leading-relaxed">
              Christianity is not merely a set of navigational rules; it is a living relationship with:
            </p>
            <div className="pl-8">
              <input
                type="text"
                placeholder="Fill in blank: 'Jesus Christ, who is ______'"
                value={notes.blank3}
                onChange={e => setNotes({ ...notes, blank3: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-compass-teal text-sm bg-slate-50 focus:bg-white transition-colors"
              />
            </div>
          </div>

          {/* Personal Notes Textarea */}
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Personal Thoughts & Application
            </label>
            <textarea
              rows={4}
              placeholder="Type your own notes, thoughts, or prayer points from today's sermon..."
              value={notes.personalNotes}
              onChange={e => setNotes({ ...notes, personalNotes: e.target.value })}
              className="w-full p-4 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-compass-teal text-sm"
            />
          </div>

          {/* Email / Save Actions */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3">
            <h4 className="text-xs font-bold text-compass-navy uppercase tracking-wider">
              Email These Notes to Yourself
            </h4>
            {emailSent ? (
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Notes sent! Check your inbox.
              </div>
            ) : (
              <form onSubmit={handleEmailNotes} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="your.email@example.com"
                  value={emailInput}
                  onChange={e => setEmailInput(e.target.value)}
                  className="flex-grow px-3.5 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-compass-teal"
                />
                <button
                  type="submit"
                  className="bg-compass-teal hover:bg-compass-teal/90 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all flex items-center gap-1"
                >
                  <Send className="w-3.5 h-3.5" /> Send
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
