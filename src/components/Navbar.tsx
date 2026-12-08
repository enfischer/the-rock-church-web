'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Heart, Calendar, BookOpen, Users, MapPin } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: '/plan-a-visit', label: 'Plan a Visit', highlight: true },
    { href: '/messages', label: 'Messages & Media' },
    { href: '/groups', label: 'The Rock Groups' },
    { href: '/events', label: 'Events' },
    { href: '/about', label: 'About & Faith' },
    { href: '/give', label: 'Give' },
  ];

  return (
    <>
      {/* Top Pre-Header Bar */}
      <div className="bg-compass-navy-deep text-slate-300 text-xs py-2 px-4 border-b border-white/10 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1.5 text-compass-cyan font-medium">
              <MapPin className="w-3.5 h-3.5" /> 1825 N Clairemont Ave, Eau Claire, WI
            </span>
            <span className="text-slate-500">•</span>
            <span>Saturdays @ 4:00 PM (Coffee Before and After Services)</span>
          </div>
          <div className="flex items-center space-x-3">
            <a 
              href="https://wels.net" 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
            >
              <img 
                src="/branding/wels_logo.png" 
                alt="WELS Logo" 
                className="h-4 w-auto object-contain brightness-110" 
              />
              <span className="text-[11px] font-semibold text-slate-400">Wisconsin Evangelical Lutheran Synod</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <header className="sticky top-0 z-50 glass-nav border-b border-white/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo Lockup */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-11 h-11 rounded-xl bg-compass-navy-card border border-compass-cyan/30 flex items-center justify-center shadow-md group-hover:border-compass-cyan transition-colors p-1">
                <svg className="w-full h-full text-compass-cyan" viewBox="0 0 512 512" fill="none">
                  <circle cx="256" cy="256" r="184" stroke="#ffffff" strokeWidth="14" strokeOpacity="0.2" />
                  <circle cx="256" cy="256" r="160" stroke="#00e3cc" strokeWidth="8" strokeOpacity="0.4" strokeDasharray="10 8" />
                  
                  {/* Bedrock Facets */}
                  <polygon points="120,380 216,290 256,340 230,410" fill="#00172a" />
                  <polygon points="230,410 256,340 256,416" fill="#001d34" />
                  <polygon points="256,416 256,340 282,410" fill="#0c3559" />
                  <polygon points="392,380 296,290 256,340 282,410" fill="#134773" />
                  <polygon points="216,290 256,220 256,340" fill="#0a2a47" />
                  <polygon points="296,290 256,220 256,340" fill="#1a598e" />

                  {/* Chiseled Ridges */}
                  <polyline points="120,380 216,290 256,220 296,290 392,380" fill="none" stroke="#00e3cc" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                  <line x1="256" y1="220" x2="256" y2="416" stroke="#0095da" strokeWidth="4" />
                  <rect x="110" y="408" width="292" height="14" rx="7" fill="#001222" stroke="#00e3cc" strokeWidth="3" />

                  {/* Christian Cross */}
                  <rect x="238" y="96" width="36" height="148" rx="8" fill="#ffffff" />
                  <rect x="180" y="140" width="152" height="36" rx="8" fill="#ffffff" />
                  <line x1="194" y1="158" x2="318" y2="158" stroke="#0095da" strokeWidth="8" strokeLinecap="round" />
                  <line x1="256" y1="110" x2="256" y2="230" stroke="#0095da" strokeWidth="8" strokeLinecap="round" />
                  <circle cx="256" cy="158" r="14" fill="#001d34" stroke="#ffffff" strokeWidth="3" />
                  <circle cx="256" cy="158" r="6" fill="#00e3cc" />
                </svg>
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline space-x-1.5 leading-none">
                  <span className="text-2xl font-black tracking-wider text-white">THE ROCK</span>
                  <span className="text-[10px] font-bold text-compass-cyan tracking-widest uppercase">WELS</span>
                </div>
                <span className="text-[10px] font-semibold text-slate-400 tracking-wider uppercase mt-1">
                  Built On The Unshakable
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                if (link.highlight) {
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="ml-2 bg-gradient-to-r from-compass-teal to-compass-cyan text-compass-navy font-bold px-5 py-2.5 rounded-lg shadow-md hover:opacity-95 transition-all text-sm flex items-center gap-1.5"
                    >
                      <MapPin className="w-4 h-4" />
                      {link.label}
                    </Link>
                  );
                }
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-compass-cyan font-bold bg-white/5'
                        : 'text-slate-200 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 focus:outline-none"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {isOpen && (
          <div className="lg:hidden bg-compass-navy-deep border-b border-white/10 px-4 pt-3 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-lg text-base font-medium ${
                  link.highlight
                    ? 'bg-gradient-to-r from-compass-teal to-compass-cyan text-compass-navy font-bold text-center mt-2'
                    : pathname === link.href
                    ? 'text-compass-cyan bg-white/10 font-bold'
                    : 'text-slate-200 hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
