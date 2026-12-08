import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, ArrowRight, Heart } from 'lucide-react';
import { churchData } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-compass-navy-deep text-slate-300 border-t border-white/10">
      {/* Scripture Beacon Banner */}
      <div className="bg-compass-navy py-8 px-4 border-b border-white/5 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 text-compass-cyan text-xs font-bold tracking-widest uppercase mb-2">
            <Heart className="w-4 h-4 text-compass-cyan" /> Scripture Foundation
          </div>
          <p className="text-xl md:text-2xl font-serif italic text-slate-100">
            &ldquo;{churchData.scriptureVerse}&rdquo;
          </p>
          <span className="text-sm font-semibold text-compass-teal block mt-2">
            — {churchData.scriptureRef}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: Identity & Mission */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-11 h-11 rounded-xl bg-white border border-white/20 flex items-center justify-center shadow-md p-1 overflow-hidden">
                <img
                  src="/branding/the_rock_logo_192.png"
                  alt="The Rock Lutheran Church Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="text-xl font-black tracking-wider text-white">THE ROCK</span>
                <span className="block text-[10px] font-semibold text-compass-teal tracking-widest uppercase">
                  Built On The Unshakable
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              The Rock is a new WELS mission church in Eau Claire, Wisconsin. We exist to help you build your life on the unchanging foundation of God&apos;s Word, rooted in the finished work of Jesus Christ.
            </p>
            <div className="pt-2">
              <Link 
                href="/plan-a-visit"
                className="inline-flex items-center text-xs font-bold text-compass-cyan hover:text-white uppercase tracking-wider gap-1 group"
              >
                Plan your first visit <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Col 2: Gathering Times & Campus */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase mb-4 border-l-2 border-compass-cyan pl-2.5">
              Worship & Gathering
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-compass-cyan mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-slate-200 block">Sundays @ 10:00 AM</strong>
                  <span>Coffee & Fellowship Before and After Services</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-compass-cyan mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-slate-200 block">{churchData.address.facility}</strong>
                  <span>{churchData.address.street}</span>
                  <span className="block">{churchData.address.city}, {churchData.address.state} {churchData.address.zip}</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase mb-4 border-l-2 border-compass-cyan pl-2.5">
              Explore & Connect
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/plan-a-visit" className="hover:text-compass-cyan transition-colors">Plan a Visit (Visitor Guide)</Link>
              </li>
              <li>
                <Link href="/messages" className="hover:text-compass-cyan transition-colors">Messages & Media Archive</Link>
              </li>
              <li>
                <Link href="/groups" className="hover:text-compass-cyan transition-colors">The Rock Small Groups</Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-compass-cyan transition-colors">Upcoming Events & BBQ</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-compass-cyan transition-colors">What We Believe (Confessions)</Link>
              </li>
              <li>
                <Link href="/give" className="hover:text-compass-cyan transition-colors">Support the Mission (Give)</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Denomination & Outreach */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase mb-4 border-l-2 border-compass-cyan pl-2.5">
              Affiliation & Contact
            </h3>
            <div className="mb-4">
              <a 
                href="https://wels.net" 
                target="_blank" 
                rel="noreferrer" 
                className="inline-block bg-white p-2.5 rounded-xl hover:opacity-95 transition-opacity shadow-sm"
              >
                <img 
                  src="/branding/wels_logo.png" 
                  alt="Wisconsin Evangelical Lutheran Synod (WELS)" 
                  className="h-9 w-auto object-contain" 
                />
              </a>
            </div>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              The Rock is a mission congregation of the <a href="https://wels.net" target="_blank" rel="noreferrer" className="text-compass-teal hover:underline font-semibold">Wisconsin Evangelical Lutheran Synod (WELS)</a>.
            </p>
            <div className="space-y-2 text-sm text-slate-400">
              <a href="tel:7157709102" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-compass-cyan" /> {churchData.contact.phone}
              </a>
              <a href={`mailto:${churchData.contact.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-compass-cyan" /> {churchData.contact.email}
              </a>
            </div>
            <div className="mt-4 pt-4 border-t border-white/10">
              <span className="text-xs text-slate-500 block">Meeting at:</span>
              <a href="https://cornerstonelhs.org" target="_blank" rel="noreferrer" className="text-xs text-compass-cyan hover:underline font-medium">
                Cornerstone Lutheran High School Campus
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} The Rock Lutheran Church. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="/about" className="hover:text-slate-400">Statement of Faith</Link>
            <Link href="/plan-a-visit" className="hover:text-slate-400">Plan a Visit</Link>
            <a href="https://wels.net" target="_blank" rel="noreferrer" className="hover:text-slate-400">WELS.net</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
