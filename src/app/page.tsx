import React from 'react';
import Link from 'next/link';
import { 
  MapPin, 
  Clock, 
  Calendar, 
  ArrowRight, 
  CheckCircle2, 
  Heart, 
  Sparkles, 
  Coffee, 
  Smile, 
  Users, 
  BookOpen, 
  ShieldCheck,
  Play
} from 'lucide-react';
import { churchData, initialSermons, initialEvents, initialGroups } from '@/lib/data';
import AudioPlayer from '@/components/AudioPlayer';

export default function HomePage() {
  const latestSermon = initialSermons[0];
  const featuredEvents = initialEvents.filter(e => e.isFeatured);

  return (
    <div>
      {/* 1. HERO SECTION (LUMINOUS, AIRY DAYLIGHT WITH ARCHITECTURAL FOUNDATION BLUEPRINT) */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-b from-[#f0f7fc] via-[#e4f2fd] to-[#f8fafc] text-slate-900 overflow-hidden py-20 px-4 sm:px-6 lg:px-8 border-b border-sky-200/70">
        
        {/* Layer 1: Ambient Luminous Color Radiance Blobs */}
        <div className="absolute -top-36 -left-36 w-[650px] h-[650px] bg-gradient-to-br from-sky-400/20 via-teal-300/15 to-transparent rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-gradient-to-bl from-cyan-300/25 via-sky-200/20 to-transparent rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute -bottom-36 left-1/2 -translate-x-1/2 w-[850px] h-[500px] bg-sky-300/15 rounded-full blur-[140px] pointer-events-none" />

        {/* Layer 2: PROMINENT & NOTICEABLE ARCHITECTURAL BEDROCK FOUNDATION LATTICE */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-85">
          <svg className="w-full h-full max-w-7xl" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              {/* Luminous Blueprint Dot Grid Pattern */}
              <pattern id="rockGridLight" width="48" height="48" patternUnits="userSpaceOnUse">
                <circle cx="24" cy="24" r="1.5" fill="#0095da" opacity="0.3" />
                <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#0095da" strokeWidth="0.6" opacity="0.12" />
              </pattern>
              
              <linearGradient id="rockBeamGradLight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0095da" stopOpacity="0.65" />
                <stop offset="50%" stopColor="#00b4d8" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#00a896" stopOpacity="0.65" />
              </linearGradient>

              <radialGradient id="rockCenterGlowLight" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#0095da" stopOpacity="0.12" />
                <stop offset="70%" stopColor="#00e3cc" stopOpacity="0.04" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Dot Grid Background */}
            <rect width="100%" height="100%" fill="url(#rockGridLight)" />

            {/* Central Radial Radiance */}
            <circle cx="600" cy="400" r="380" fill="url(#rockCenterGlowLight)" />

            {/* Architectural Foundation Geometric Rings & Bedrock Lines */}
            <g transform="translate(600, 400)">
              <circle cx="0" cy="0" r="160" stroke="url(#rockBeamGradLight)" strokeWidth="2" strokeDasharray="6 8" />
              <circle cx="0" cy="0" r="280" stroke="#0095da" strokeWidth="1.5" strokeOpacity="0.4" />
              <circle cx="0" cy="0" r="420" stroke="url(#rockBeamGradLight)" strokeWidth="2" strokeDasharray="12 12" />
              <circle cx="0" cy="0" r="560" stroke="#0077b6" strokeWidth="1" strokeOpacity="0.25" />

              {/* Foundation Crossbeams & Keystone Alignment Lines */}
              <line x1="0" y1="-580" x2="0" y2="580" stroke="#0095da" strokeWidth="1.5" strokeOpacity="0.3" strokeDasharray="8 6" />
              <line x1="-580" y1="0" x2="580" y2="0" stroke="#0095da" strokeWidth="1.5" strokeOpacity="0.3" strokeDasharray="8 6" />
              
              {/* 45-degree Foundation Rays */}
              <line x1="-440" y1="-440" x2="440" y2="440" stroke="#00b4d8" strokeWidth="1.2" strokeOpacity="0.25" />
              <line x1="440" y1="-440" x2="-440" y2="440" stroke="#00b4d8" strokeWidth="1.2" strokeOpacity="0.25" />

              {/* Keystone Markings */}
              <text x="0" y="-295" textAnchor="middle" fill="#006097" fontSize="13" fontWeight="800" letterSpacing="3">✦ CHRIST OUR ROCK ✦</text>
              <text x="310" y="5" textAnchor="start" fill="#006097" fontSize="13" fontWeight="800" letterSpacing="3">✦ FAITH ALONE ✦</text>
              <text x="0" y="315" textAnchor="middle" fill="#006097" fontSize="13" fontWeight="800" letterSpacing="3">✦ MATTHEW 7:24 ✦</text>
              <text x="-310" y="5" textAnchor="end" fill="#006097" fontSize="13" fontWeight="800" letterSpacing="3">✦ GRACE ALONE ✦</text>

              {/* Decorative Keystone Points */}
              <circle cx="210" cy="-210" r="4" fill="#0095da" />
              <circle cx="-210" cy="-210" r="4" fill="#0095da" />
              <circle cx="210" cy="210" r="4" fill="#0095da" />
              <circle cx="-210" cy="210" r="4" fill="#0095da" />
            </g>
          </svg>
        </div>

        <div className="relative max-w-5xl mx-auto text-center z-10 flex flex-col items-center">
          
          {/* PROMINENT HERO EMBLEM & LOGO */}
          <div className="mb-6 flex flex-col items-center">
            {/* Glowing Logo Icon Medallion */}
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 mb-4 rounded-3xl bg-compass-navy-deep border-2 border-compass-cyan/80 p-3 shadow-[0_12px_40px_rgba(0,149,218,0.25)] flex items-center justify-center backdrop-blur-xl hover:scale-105 transition-all">
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-400/25 to-teal-300/30 rounded-3xl -z-10 blur-xl" />
              <svg className="w-full h-full text-compass-cyan drop-shadow-[0_0_15px_rgba(0,227,204,0.5)]" viewBox="0 0 512 512" fill="none">
                {/* 1. Foundation Rings */}
                <circle cx="256" cy="256" r="184" stroke="#ffffff" strokeWidth="4" strokeOpacity="0.2" />
                <circle cx="256" cy="256" r="164" stroke="#00e3cc" strokeWidth="2" strokeOpacity="0.4" strokeDasharray="8 8" />
                <circle cx="256" cy="256" r="146" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.15" />
                
                {/* 2. Cardinal Rays */}
                <line x1="256" y1="64" x2="256" y2="92" stroke="#00e3cc" strokeWidth="6" strokeLinecap="round" />
                <line x1="448" y1="256" x2="420" y2="256" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.6" />
                <line x1="256" y1="448" x2="256" y2="420" stroke="#0095da" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.6" />
                <line x1="64" y1="256" x2="92" y2="256" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.6" />

                {/* 3. Geometric Faceted Bedrock Boulder */}
                <polygon points="120,380 216,290 256,340 230,410" fill="#001424" />
                <polygon points="230,410 256,340 256,416" fill="#001d34" />
                <polygon points="256,416 256,340 282,410" fill="#0c3559" />
                <polygon points="392,380 296,290 256,340 282,410" fill="#134773" />
                <polygon points="216,290 256,220 256,340" fill="#0a2a47" />
                <polygon points="296,290 256,220 256,340" fill="#154e7d" />

                {/* Chiseled Ridges */}
                <polyline points="120,380 216,290 256,220 296,290 392,380" fill="none" stroke="#00e3cc" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="256" y1="220" x2="256" y2="416" stroke="#0095da" strokeWidth="4" />
                <line x1="216" y1="290" x2="256" y2="340" stroke="#00e3cc" strokeWidth="2.5" strokeOpacity="0.8" />
                <line x1="296" y1="290" x2="256" y2="340" stroke="#00e3cc" strokeWidth="2.5" strokeOpacity="0.8" />
                <rect x="110" y="408" width="292" height="14" rx="7" fill="#001222" stroke="#00e3cc" strokeWidth="3" />

                {/* 4. Rising Christian Cross */}
                <rect x="238" y="96" width="36" height="148" rx="8" fill="#ffffff" />
                <rect x="180" y="140" width="152" height="36" rx="8" fill="#ffffff" />
                <line x1="194" y1="158" x2="318" y2="158" stroke="#0095da" strokeWidth="8" strokeLinecap="round" />
                <line x1="256" y1="110" x2="256" y2="230" stroke="#0095da" strokeWidth="8" strokeLinecap="round" />
                <circle cx="256" cy="158" r="14" fill="#001d34" stroke="#ffffff" strokeWidth="3" />
                <circle cx="256" cy="158" r="6" fill="#00e3cc" />
              </svg>
            </div>

            {/* Prominent THE ROCK Wordmark + Tagline */}
            <div className="flex flex-col items-center">
              <div className="flex items-baseline space-x-3">
                <span className="text-4xl sm:text-5xl md:text-6xl font-black tracking-widest text-compass-navy">
                  THE ROCK
                </span>
                <a
                  href="https://wels.net"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white hover:bg-slate-50 px-2.5 py-1 rounded-md transition-all shadow-sm border border-slate-200 flex items-center gap-1.5"
                  title="Wisconsin Evangelical Lutheran Synod"
                >
                  <img src="/branding/wels_logo.png" alt="WELS" className="h-4 w-auto object-contain" />
                </a>
              </div>
              <span className="text-xs sm:text-sm font-black text-compass-teal tracking-[0.25em] uppercase mt-1">
                Built On The Unshakable
              </span>
            </div>
          </div>

          {/* Mission Tag */}
          <div className="inline-flex items-center gap-2 bg-white/85 border border-sky-300 px-4 py-1.5 rounded-full text-xs md:text-sm font-extrabold text-[#006097] tracking-wider uppercase mb-5 shadow-sm backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-[#0095da]" /> WELS Mission Congregation • Eau Claire, WI
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.15] mb-5 text-compass-navy">
            Built on Christ. <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0077b6] via-[#0095da] to-[#00a896]">Grounded in Grace.</span> Ready for Life.
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mb-9 leading-relaxed font-normal">
            When life feels unpredictable and culture keeps shifting, Jesus is our unshakable Rock. We are a welcoming, Christ-centered family discovering the freedom of grace and building our lives together on God&apos;s Word.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <Link
              href="/plan-a-visit"
              className="w-full sm:w-auto bg-gradient-to-r from-compass-teal to-compass-cyan text-compass-navy font-black px-8 py-4 rounded-xl text-base sm:text-lg shadow-xl shadow-compass-cyan/25 hover:shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <ArrowRight className="w-5 h-5" />
              Plan Your Visit
            </Link>
            <Link
              href="/messages"
              className="w-full sm:w-auto bg-white hover:bg-slate-50 text-compass-navy font-bold px-8 py-4 rounded-xl text-base sm:text-lg border border-slate-300 shadow-md hover:shadow-lg backdrop-blur-md transition-all flex items-center justify-center gap-2 hover:border-sky-400"
            >
              <Play className="w-5 h-5 fill-current text-compass-teal" />
              Listen to Messages
            </Link>
          </div>

          {/* Quick Highlights / Stats (FROSTED GLASS CARDS WITH ENHANCED DEPTH) */}
          <div className="mt-14 pt-8 border-t border-slate-300/70 grid grid-cols-1 sm:grid-cols-3 gap-5 text-left max-w-4xl mx-auto w-full">
            <div className="flex items-start gap-3.5 bg-white/75 hover:bg-white/95 p-5 rounded-2xl border border-white hover:border-sky-300 shadow-[0_8px_30px_rgba(0,149,218,0.08)] hover:shadow-[0_12px_35px_rgba(0,149,218,0.18)] backdrop-blur-xl transition-all duration-300 group">
              <div className="w-11 h-11 rounded-xl bg-sky-100 text-compass-teal flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:bg-compass-teal group-hover:text-white transition-all shadow-sm">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-compass-navy">Saturdays @ 4:00 PM</h4>
                <p className="text-xs text-slate-600 mt-0.5">Coffee &amp; snacks @ After Services</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 bg-white/75 hover:bg-white/95 p-5 rounded-2xl border border-white hover:border-sky-300 shadow-[0_8px_30px_rgba(0,149,218,0.08)] hover:shadow-[0_12px_35px_rgba(0,149,218,0.18)] backdrop-blur-xl transition-all duration-300 group">
              <div className="w-11 h-11 rounded-xl bg-sky-100 text-compass-teal flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:bg-compass-teal group-hover:text-white transition-all shadow-sm">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-compass-navy">Cornerstone LHS Campus</h4>
                <p className="text-xs text-slate-600 mt-0.5">1825 N Clairemont Ave</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 bg-white/75 hover:bg-white/95 p-5 rounded-2xl border border-white hover:border-sky-300 shadow-[0_8px_30px_rgba(0,149,218,0.08)] hover:shadow-[0_12px_35px_rgba(0,149,218,0.18)] backdrop-blur-xl transition-all duration-300 group">
              <div className="w-11 h-11 rounded-xl bg-sky-100 text-compass-teal flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:bg-compass-teal group-hover:text-white transition-all shadow-sm">
                <Smile className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-compass-navy">Come As You Are</h4>
                <p className="text-xs text-slate-600 mt-0.5">Warm, casual, zero pressure</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WELCOME & CORE MISSION (922 MINISTRIES STYLE) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-compass-teal text-xs font-black uppercase tracking-widest bg-compass-teal/10 px-3 py-1 rounded-full">
              Who We Are
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-compass-navy mt-3">
              A Church for People Who Don&apos;t Have It All Figured Out
            </h2>
            <p className="text-slate-600 mt-4 text-base sm:text-lg">
              Whether you have been following Jesus for decades or are stepping into a church for the very first time, you are welcome here.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 hover:shadow-lg transition-all">
              <div className="w-12 h-12 rounded-xl bg-compass-navy text-compass-cyan flex items-center justify-center mb-6">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-compass-navy mb-3">God&apos;s Word as Our Bedrock</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                We believe the Bible is God&apos;s enduring Word and unchanging foundation for life. Every sermon and conversation points back to the rock-solid promises of Scripture (Matthew 7:24).
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 hover:shadow-lg transition-all">
              <div className="w-12 h-12 rounded-xl bg-compass-teal text-white flex items-center justify-center mb-6">
                <Coffee className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-compass-navy mb-3">Casual & Transparent</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                No stuffy traditions or dress codes. Wear what feels comfortable, grab a hot cup of coffee, and worship in a real, uplifting environment with modern music and practical teaching.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 hover:shadow-lg transition-all">
              <div className="w-12 h-12 rounded-xl bg-compass-navy-card text-compass-cyan flex items-center justify-center mb-6">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-compass-navy mb-3">Community Over Isolation</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Sunday is only the beginning. Through The Rock Small Groups, families, young adults, and seekers build authentic friendships and support each other through the week.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LATEST SERMON SECTION */}
      <section className="py-20 bg-compass-navy text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            
            <div className="lg:w-1/2 space-y-6">
              <span className="text-xs font-bold text-compass-cyan uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full border border-compass-cyan/30">
                Latest Message
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                Experience the Message from Anywhere
              </h2>
              <p className="text-slate-300 leading-relaxed">
                Missed a Sunday or want to explore our teaching before visiting in person? Listen to our latest message or browse our complete library of Gospel teaching.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-compass-cyan flex-shrink-0" />
                  <span>Practical, verse-by-verse application for real life</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-compass-cyan flex-shrink-0" />
                  <span>Available on mobile app, Spotify, & Apple Podcasts</span>
                </div>
              </div>
              <div>
                <Link
                  href="/messages"
                  className="inline-flex items-center gap-2 text-sm font-bold text-compass-cyan hover:text-white uppercase tracking-wider group pt-4"
                >
                  Browse all messages & series <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Audio Player Card */}
            <div className="lg:w-1/2 w-full">
              <AudioPlayer sermon={latestSermon} />
            </div>

          </div>
        </div>
      </section>

      {/* 4. PLAN A VISIT CALLOUT */}
      <section className="py-20 bg-gradient-to-br from-slate-100 to-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-xs font-bold text-compass-teal uppercase tracking-widest">
                First Time Here?
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-compass-navy mt-2">
                Let Us Treat You to Coffee & Save You a Seat
              </h2>
              <p className="text-slate-600 mt-4 text-sm sm:text-base leading-relaxed">
                Visiting a new church can feel intimidating. We want to remove all the guesswork. When you plan a visit, our team will meet you at the door, show you around, and answer any questions.
              </p>
              
              <ul className="mt-6 space-y-3 text-sm text-slate-700 font-medium">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-compass-teal" /> Dedicated parking and easy entry
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-compass-teal" /> Safe, fun environment for kids
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-compass-teal" /> 60-minute service with clear teaching
                </li>
              </ul>

              <div className="mt-8">
                <Link
                  href="/plan-a-visit"
                  className="inline-flex items-center gap-2 bg-compass-navy hover:bg-compass-navy-deep text-white font-bold px-7 py-3.5 rounded-xl text-base shadow-lg transition-all"
                >
                  Plan Your Visit Now <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Visual Campus Details */}
            <div className="bg-compass-navy text-white rounded-2xl p-6 sm:p-8 space-y-6 shadow-inner">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-compass-cyan/20 flex items-center justify-center text-compass-cyan">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-base text-white">Campus Location</h4>
                  <p className="text-xs text-slate-400">{churchData.address.facility}</p>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4 text-sm space-y-1">
                <p className="text-slate-200 font-semibold">{churchData.address.street}</p>
                <p className="text-slate-400">{churchData.address.city}, {churchData.address.state} {churchData.address.zip}</p>
              </div>

              <div className="border-t border-white/10 pt-4 flex justify-between items-center text-xs">
                <div>
                  <span className="text-slate-400 block">Service Time</span>
                  <span className="text-compass-cyan font-bold text-sm">Saturdays @ 4:00 PM</span>
                </div>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent('1825 N Clairemont Ave, Eau Claire, WI 54703')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white/10 hover:bg-white/20 px-3.5 py-2 rounded-lg font-bold text-white transition-colors flex items-center gap-1"
                >
                  Get Directions <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. UPCOMING EVENTS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-compass-teal text-xs font-black uppercase tracking-widest bg-compass-teal/10 px-3 py-1 rounded-full">
                What&apos;s Happening
              </span>
              <h2 className="text-3xl font-extrabold text-compass-navy mt-3">
                Upcoming Community Gatherings
              </h2>
            </div>
            <Link
              href="/events"
              className="mt-4 md:mt-0 text-sm font-bold text-compass-teal hover:underline flex items-center gap-1"
            >
              View Full Event Calendar <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredEvents.map((event) => (
              <div
                key={event.id}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-compass-teal transition-all"
              >
                <div>
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <span className="text-xs font-bold bg-compass-navy text-white px-3 py-1 rounded-full uppercase tracking-wider">
                      {event.category}
                    </span>
                    <span className="text-xs font-bold text-compass-teal flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {event.date}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-compass-navy mb-2">{event.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">{event.description}</p>
                </div>
                <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 font-medium">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-compass-teal" /> {event.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-compass-teal" /> {event.location}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MOBILE APP PROMO BANNER */}
      <section className="py-16 bg-compass-navy-deep text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-compass-navy-card to-compass-navy rounded-3xl p-8 sm:p-12 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <span className="text-xs font-bold text-compass-cyan uppercase tracking-widest">
                Stay Connected 7 Days a Week
              </span>
              <h2 className="text-3xl font-extrabold text-white">
                Download The Rock Church Mobile App
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Take God&apos;s Word wherever you go. Enjoy daily devotions, offline sermon audio, interactive sermon notes, and prayer requests right from your Android or iPhone device.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-lg text-xs font-bold text-slate-200">
                  📱 Android (Google Play) Ready
                </span>
                <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-lg text-xs font-bold text-slate-200">
                  🍎 iOS (Apple App Store) Ready
                </span>
              </div>
            </div>
            <div>
              <Link
                href="/plan-a-visit"
                className="bg-gradient-to-r from-compass-teal to-compass-cyan text-compass-navy font-black px-8 py-4 rounded-xl text-base shadow-lg hover:scale-105 transition-all inline-block whitespace-nowrap"
              >
                Join the Mission
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
