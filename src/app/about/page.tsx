import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Heart, BookOpen, ShieldCheck, MapPin, ArrowRight } from 'lucide-react';
import { churchData } from '@/lib/data';

export default function AboutPage() {
  const pillars = [
    {
      title: "Grace Alone (Sola Gratia)",
      desc: "God loves you unconditionally. We cannot earn forgiveness or clean ourselves up to be loved by God; salvation is 100% a free gift through Jesus Christ."
    },
    {
      title: "Faith Alone (Sola Fide)",
      desc: "Trust in Jesus is all that is required. By trusting in His life, death, and resurrection, we receive total peace and eternal certainty."
    },
    {
      title: "Scripture Alone (Sola Scriptura)",
      desc: "The Bible is our unchanging foundation. It is God's inspired, errorless Word—our bedrock truth in a confusing and shifting world (Matthew 7:24)."
    }
  ];

  return (
    <div className="bg-rock-page py-12 sm:py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-compass-teal text-xs font-black uppercase tracking-widest bg-compass-teal/10 px-3.5 py-1 rounded-full">
            Our Story & Faith
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-compass-navy mt-4">
            Who We Are & What We Believe
          </h1>
          <p className="text-slate-600 mt-4 text-base sm:text-lg">
            The Rock is a new mission congregation founded on the belief that Jesus Christ is our unshakable foundation and eternal hope.
          </p>
        </div>

        {/* Mission & Vision Section */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-md mb-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-extrabold text-compass-navy">
              Built on Christ in a Shifting World
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Why the name <strong>The Rock</strong>? In a culture of shifting sands, rapid changes, and uncertain futures, Jesus taught that anyone who builds their life on His Word is like a wise builder whose house stood firm through torrential rains and rising floods (Matthew 7:24-25).
            </p>
            <p className="text-slate-600 text-base leading-relaxed">
              When life feels fragile or overwhelming, Christ is our bedrock fortress. As 1 Corinthians 10:4 reminds us, &ldquo;that Rock was Christ.&rdquo; In Him, we find unconditional forgiveness that never expires, peace that never fades, and a community built to last.
            </p>
            <div className="p-4 bg-slate-50 border-l-4 border-compass-cyan rounded-r-xl">
              <p className="text-sm font-serif italic text-slate-800">
                &ldquo;The LORD is my rock, my fortress, and my deliverer; my God, my rock, in whom I take refuge.&rdquo;
              </p>
              <span className="text-xs font-bold text-compass-teal block mt-1">— Psalm 18:2</span>
            </div>
          </div>

          <div className="bg-compass-navy text-white rounded-2xl p-8 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-compass-cyan" />
                <h3 className="text-xl font-bold text-white">Our Denominational Family</h3>
              </div>
              <a 
                href="https://wels.net" 
                target="_blank" 
                rel="noreferrer" 
                className="bg-white p-2 rounded-lg hover:opacity-90 transition-opacity"
              >
                <img 
                  src="/branding/wels_logo.png" 
                  alt="WELS Logo" 
                  className="h-7 w-auto object-contain" 
                />
              </a>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              The Rock is a mission congregation of the <strong>Wisconsin Evangelical Lutheran Synod (WELS)</strong>. WELS is a worldwide church body united in biblical truth, world missions, and Christian education.
            </p>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-compass-cyan" /> Faithful to the Historic Lutheran Confessions
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-compass-cyan" /> Supporting global missions in 40+ countries
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-compass-cyan" /> Dedicated to Christ-centered schools and academies
              </div>
            </div>
            <div className="pt-2">
              <a
                href="https://wels.net"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center text-xs font-bold text-compass-cyan hover:underline uppercase tracking-wider gap-1"
              >
                Learn more about WELS <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* 3 Core Confessions */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-extrabold text-compass-navy">The Three Solas</h2>
            <p className="text-slate-600 mt-2 text-sm">The historic biblical truths that guide everything we teach and do.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-compass-navy text-compass-cyan flex items-center justify-center font-bold mb-4">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-bold text-compass-navy mb-2">{pillar.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Campus Location & Partnership */}
        <div className="bg-gradient-to-r from-compass-navy to-compass-navy-deep rounded-3xl p-8 sm:p-12 text-white border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-bold text-compass-cyan uppercase tracking-widest">
              Campus Partnership
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Meeting at Cornerstone Lutheran High School
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              We are blessed to partner with and gather on the beautiful campus of Cornerstone Lutheran High School at <strong>1825 N Clairemont Ave, Eau Claire, WI</strong>.
            </p>
          </div>
          <div>
            <Link
              href="/plan-a-visit"
              className="bg-gradient-to-r from-compass-teal to-compass-cyan text-compass-navy font-bold px-7 py-3.5 rounded-xl text-sm shadow-lg inline-block whitespace-nowrap"
            >
              Plan Your Visit This Saturday
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
