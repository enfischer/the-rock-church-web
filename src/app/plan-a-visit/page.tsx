'use client';

import React, { useState } from 'react';
import { 
  MapPin, 
  Clock, 
  Coffee, 
  Smile, 
  Heart, 
  CheckCircle2, 
  HelpCircle, 
  Send, 
  Users, 
  Baby, 
  Car 
} from 'lucide-react';
import { churchData } from '@/lib/data';

export default function PlanVisitPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dateAttending: '2027-01-16',
    kidsCount: '0',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'mailto' | 'error'>('idle');

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Plan a Visit RSVP - ${formData.name || 'New Guest'}`);
    const body = encodeURIComponent(
      [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        formData.phone ? `Phone: ${formData.phone}` : null,
        `Saturday Visiting: ${formData.dateAttending}`,
        `Kids: ${formData.kidsCount}`,
        formData.message ? `Notes: ${formData.message}` : null,
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `mailto:${churchData.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

    if (!formEndpoint) {
      window.location.href = buildMailtoHref();
      setStatus('mailto');
      return;
    }

    setStatus('loading');
    try {
      const res = await fetch(formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          type: 'visit_plan',
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          dateAttending: formData.dateAttending,
          kidsCount: formData.kidsCount,
          message: formData.message,
        }),
      });

      if (res.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const faqs = [
    {
      q: "What should I wear?",
      a: "Wear whatever makes you comfortable! Most people dress casually in jeans, t-shirts, flannels, or casual dresses. Come as you are."
    },
    {
      q: "Where do I park?",
      a: "There is ample free parking right in front of Cornerstone Lutheran High School. Follow The Rock parking flags to the main entrance."
    },
    {
      q: "What about my kids?",
      a: "We love kids! We have a safe, clean, and fun Rock Kids area during the sermon with age-appropriate Bible lessons, activities, and background-checked volunteers."
    },
    {
      q: "How long is the service?",
      a: "Our worship gathering lasts about 60 minutes. It includes contemporary Christian music, prayer, a children's message, and practical 20-25 minute teaching from God's Word."
    },
    {
      q: "Will I be singled out as a visitor?",
      a: "Never. We won't make you stand up, wear a visitor badge, or put you on the spot. You can participate as much or as little as you feel comfortable."
    }
  ];

  return (
    <div className="bg-rock-page py-12 sm:py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-compass-teal text-xs font-black uppercase tracking-widest bg-compass-teal/10 px-3.5 py-1 rounded-full">
            Zero Guesswork • 100% Welcoming
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-compass-navy mt-4">
            Plan Your First Visit to The Rock
          </h1>
          <p className="text-slate-600 mt-4 text-lg leading-relaxed">
            We know visiting a new church can be intimidating. Let us know you&apos;re coming so we can meet you at the door, show you around, and make your Saturday visit effortless.
          </p>
        </div>

        {/* 2-Column Section: Form + Location Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Form Column */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200">
            <h2 className="text-2xl font-bold text-compass-navy mb-2 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-compass-teal" /> Let Us Know You&apos;re Coming
            </h2>
            <p className="text-sm text-slate-500 mb-8">
              We&apos;ll have a fresh cup of coffee ready and save a seat for you and your family!
            </p>

            {status === 'success' || status === 'mailto' ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-emerald-900">We Can&apos;t Wait to Meet You!</h3>
                <p className="text-sm text-emerald-700 max-w-md mx-auto">
                  {status === 'mailto'
                    ? `Your email app should open with your RSVP pre-filled for ${churchData.contact.email}. Just hit Send — we look forward to welcoming you at ${churchData.address.street}!`
                    : `Your visit details have been received. We look forward to welcoming you at ${churchData.address.street} this Saturday!`}
                </p>
                {status === 'mailto' && (
                  <div className="pt-1">
                    <a
                      href={buildMailtoHref()}
                      className="inline-block text-xs font-bold bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
                    >
                      Open Email Draft Again
                    </a>
                  </div>
                )}
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-4 block mx-auto text-xs font-bold text-emerald-800 underline uppercase tracking-wider"
                >
                  Submit another RSVP
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-compass-teal text-base sm:text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-compass-teal text-base sm:text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      placeholder="(715) 555-0199"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-compass-teal text-base sm:text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Bringing Kids?
                    </label>
                    <select
                      value={formData.kidsCount}
                      onChange={(e) => setFormData({ ...formData, kidsCount: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-compass-teal text-base sm:text-sm bg-white"
                    >
                      <option value="0">No kids this time</option>
                      <option value="1">1 child</option>
                      <option value="2">2 children</option>
                      <option value="3">3+ children</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Which Saturday are you planning to visit?
                  </label>
                  <input
                    type="date"
                    value={formData.dateAttending}
                    onChange={(e) => setFormData({ ...formData, dateAttending: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-compass-teal text-base sm:text-sm bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Any questions or special notes?
                  </label>
                  <textarea
                    rows={3}
                    placeholder="E.g. Where is the best entrance for strollers? We have a food allergy..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-compass-teal text-base sm:text-sm"
                  />
                </div>

                {status === 'error' && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-900">
                    Could not submit online right now. You can{' '}
                    <a href={buildMailtoHref()} className="font-bold underline">
                      send your RSVP directly by email
                    </a>{' '}
                    to {churchData.contact.email}.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-gradient-to-r from-compass-teal to-compass-cyan text-compass-navy font-black py-4 rounded-xl shadow-lg hover:opacity-95 transition-all text-base flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  {status === 'loading' ? 'Saving Your Visit Details...' : 'Plan My Visit'}
                </button>
              </form>
            )}
          </div>

          {/* Quick Details Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-compass-navy text-white rounded-3xl p-8 shadow-xl space-y-6">
              <h3 className="text-xl font-bold text-compass-cyan">Campus Location & Times</h3>
              
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-compass-cyan mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-white block">Saturdays @ 4:00PM</strong>
                    <span className="text-slate-400">Coffee Socials: Before and After Services</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-compass-cyan mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-white block">{churchData.address.facility}</strong>
                    <span className="text-slate-300 block">{churchData.address.street}</span>
                    <span className="text-slate-400">{churchData.address.city}, {churchData.address.state} {churchData.address.zip}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent('1825 N Clairemont Ave, Eau Claire, WI 54703')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-3 rounded-xl border border-white/20 text-sm flex items-center justify-center gap-2 transition-all"
                >
                  <MapPin className="w-4 h-4 text-compass-cyan" /> Open in Google Maps
                </a>
              </div>
            </div>

            {/* Quick 3 Points */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-compass-teal/10 text-compass-teal flex items-center justify-center font-bold">1</div>
                <p className="text-sm font-semibold text-compass-navy">Dedicated guest parking right in front</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-compass-teal/10 text-compass-teal flex items-center justify-center font-bold">2</div>
                <p className="text-sm font-semibold text-compass-navy">Friendly hosts to hand you coffee & guide you</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-compass-teal/10 text-compass-teal flex items-center justify-center font-bold">3</div>
                <p className="text-sm font-semibold text-compass-navy">Zero awkwardness or singled-out moments</p>
              </div>
            </div>
          </div>

        </div>

        {/* Frequently Asked Questions */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-compass-navy">What to Expect: Common Questions</h2>
            <p className="text-slate-600 mt-2 text-sm">Everything you might be wondering about your first Saturday with us.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <h3 className="text-base font-bold text-compass-navy flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-compass-teal flex-shrink-0" />
                  {faq.q}
                </h3>
                <p className="text-slate-600 text-sm mt-2 pl-6 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
