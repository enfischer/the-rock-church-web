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
      {/* 1. HERO SECTION (THE ROCK WATERCOLOR LANDSCAPE & ARCHED CROSS) */}
      <section className="relative min-h-[82vh] sm:min-h-[90vh] flex items-center justify-center bg-rock-hero text-slate-900 overflow-hidden py-12 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-amber-200/70">

        <div className="relative max-w-5xl mx-auto text-center z-10 flex flex-col items-center">
          
          {/* PROMINENT HERO EMBLEM & LOGO */}
          <div className="mb-8 flex flex-col items-center">
            {/* Hero Logo Medallion */}
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 mb-6 rounded-3xl bg-white/95 border-2 border-amber-200/90 p-3 shadow-[0_14px_40px_rgba(0,29,52,0.12)] flex items-center justify-center hover:scale-105 transition-all">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-300/25 to-sky-300/20 rounded-3xl -z-10 blur-xl" />
              <img
                src="/branding/the_rock_logo.png"
                alt="The Rock Lutheran Church Logo"
                className="w-full h-full object-contain"
              />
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
                  className="bg-white hover:bg-slate-50 px-2.5 py-1 rounded-md transition-all shadow-sm border border-amber-200/80 flex items-center gap-1.5"
                  title="Wisconsin Evangelical Lutheran Synod"
                >
                  <img src="/branding/wels_logo.png" alt="WELS" className="h-4 w-auto object-contain" />
                </a>
              </div>
              <span className="text-xs sm:text-sm font-black text-amber-700 tracking-[0.25em] uppercase mt-1.5">
                Built On The Unshakable
              </span>
            </div>
          </div>

          {/* Mission Tag */}
          <div className="inline-flex items-center gap-2 bg-white/85 border border-amber-300/80 px-4 py-1.5 rounded-full text-xs md:text-sm font-extrabold text-compass-navy tracking-wider uppercase mb-5 shadow-sm backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-amber-600" /> WELS Mission Congregation • Eau Claire, WI
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.15] mb-5 text-compass-navy">
            Built on Christ. <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#92400e] via-[#c47a1e] to-[#d97706]">Grounded in Grace.</span> Ready for Life.
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-slate-700 max-w-3xl mx-auto mb-9 leading-relaxed font-normal bg-white/40 backdrop-blur-[2px] rounded-2xl px-4 py-2">
            When life feels unpredictable and culture keeps shifting, Jesus is our unshakable Rock. We are a welcoming, Christ-centered family discovering the freedom of grace and building our lives together on God&apos;s Word.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <Link
              href="/plan-a-visit"
              className="w-full sm:w-auto bg-compass-navy hover:bg-compass-navy-deep text-white font-black px-8 py-4 rounded-xl text-base sm:text-lg shadow-xl shadow-compass-navy/20 hover:shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <ArrowRight className="w-5 h-5 text-amber-400" />
              Plan Your Visit
            </Link>
            <Link
              href="/messages"
              className="w-full sm:w-auto bg-white/90 hover:bg-white text-compass-navy font-bold px-8 py-4 rounded-xl text-base sm:text-lg border border-amber-300/80 shadow-md hover:shadow-lg backdrop-blur-md transition-all flex items-center justify-center gap-2 hover:border-amber-500"
            >
              <Play className="w-5 h-5 fill-current text-amber-600" />
              Listen to Messages
            </Link>
          </div>

          {/* Quick Highlights / Stats (FROSTED GLASS CARDS OVER WATERCOLOR LANDSCAPE) */}
          <div className="mt-14 pt-8 border-t border-amber-900/15 grid grid-cols-1 sm:grid-cols-3 gap-5 text-left max-w-4xl mx-auto w-full">
            <div className="flex items-start gap-3.5 bg-white/85 hover:bg-white/95 p-5 rounded-2xl border border-amber-200/80 hover:border-amber-400 shadow-[0_8px_30px_rgba(0,29,52,0.08)] hover:shadow-[0_12px_35px_rgba(0,29,52,0.14)] backdrop-blur-md transition-all duration-300 group">
              <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:bg-compass-navy group-hover:text-amber-400 transition-all shadow-sm">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-compass-navy">Saturdays @ 4:00 PM</h4>
                <p className="text-xs text-slate-600 mt-0.5">Coffee &amp; snacks @ After Services</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 bg-white/85 hover:bg-white/95 p-5 rounded-2xl border border-amber-200/80 hover:border-amber-400 shadow-[0_8px_30px_rgba(0,29,52,0.08)] hover:shadow-[0_12px_35px_rgba(0,29,52,0.14)] backdrop-blur-md transition-all duration-300 group">
              <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:bg-compass-navy group-hover:text-amber-400 transition-all shadow-sm">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-compass-navy">Cornerstone LHS Campus</h4>
                <p className="text-xs text-slate-600 mt-0.5">1825 N Clairemont Ave</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 bg-white/85 hover:bg-white/95 p-5 rounded-2xl border border-amber-200/80 hover:border-amber-400 shadow-[0_8px_30px_rgba(0,29,52,0.08)] hover:shadow-[0_12px_35px_rgba(0,29,52,0.14)] backdrop-blur-md transition-all duration-300 group">
              <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:bg-compass-navy group-hover:text-amber-400 transition-all shadow-sm">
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
