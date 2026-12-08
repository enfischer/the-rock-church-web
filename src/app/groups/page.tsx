'use client';

import React, { useState } from 'react';
import { initialGroups } from '@/lib/data';
import { Users, MapPin, Clock, Heart, CheckCircle2, Send } from 'lucide-react';

export default function GroupsPage() {
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="bg-rock-page py-12 sm:py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-compass-teal text-xs font-black uppercase tracking-widest bg-compass-teal/10 px-3.5 py-1 rounded-full">
            Circles Over Rows
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-compass-navy mt-4">
            The Rock Small Groups
          </h1>
          <p className="text-slate-600 mt-4 text-base sm:text-lg">
            Real life happens in community. Our small groups gather in homes and coffee shops across Eau Claire and the Chippewa Valley to eat together, study God&apos;s Word, and support one another.
          </p>
        </div>

        {/* Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {initialGroups.map((group) => (
            <div
              key={group.id}
              className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-compass-teal/10 text-compass-teal flex items-center justify-center mb-4">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-compass-navy mb-2">{group.name}</h3>
                <span className="inline-block text-xs font-bold text-compass-teal bg-slate-100 px-2.5 py-1 rounded-md mb-4">
                  {group.focus}
                </span>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {group.description}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-100 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-compass-teal flex-shrink-0" />
                  <span>{group.schedule}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-compass-teal flex-shrink-0" />
                  <span>{group.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-compass-teal flex-shrink-0" />
                  <span>Led by {group.leader}</span>
                </div>

                <button
                  onClick={() => setSelectedGroup(group.name)}
                  className="w-full mt-4 bg-compass-navy hover:bg-compass-navy-deep text-white font-bold py-2.5 rounded-xl transition-colors text-xs"
                >
                  Join This Group
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal / Contact Box for Joining */}
        {selectedGroup && (
          <div className="max-w-xl mx-auto bg-white rounded-3xl p-8 border border-slate-200 shadow-xl">
            <h3 className="text-xl font-bold text-compass-navy mb-2">
              Connect with {selectedGroup}
            </h3>
            <p className="text-sm text-slate-500 mb-6">
              Enter your contact info and the group leader will reach out with the location and next meeting details.
            </p>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                <h4 className="font-bold text-emerald-900">You&apos;re Connected!</h4>
                <p className="text-xs text-emerald-700">The group leader will email or text you soon.</p>
                <button
                  onClick={() => { setSelectedGroup(null); setSubmitted(false); }}
                  className="text-xs font-bold text-emerald-800 underline mt-2"
                >
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Alex Smith"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-compass-teal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="alex@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-compass-teal"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedGroup(null)}
                    className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-compass-teal text-white font-bold px-5 py-2 rounded-xl text-xs shadow hover:opacity-90 flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Submit Request
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
